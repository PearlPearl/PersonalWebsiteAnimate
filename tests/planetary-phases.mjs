import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { serveBuild } from "./support/build-server.mjs";

// The same production tracer records both the inherited flight and Journey suites.
const journey = process.argv.includes("--journey");
const base=process.env.BASELINE_DIST;
if(!base) throw Error("Set BASELINE_DIST to the comparison production build.");
const hosts=await Promise.all([base,"dist"].map(path=>serveBuild(resolve(path))));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:["--enable-unsafe-swiftshader"]});
try {
  for(let trial=1;trial<=3;trial++) for(const width of [390,1440]) for(const version of (trial%2?[0,1]:[1,0])) {
    const label=version?"candidate":"baseline",host=hosts[version];
    const dir=journey ? "docs/evidence/journey/"+label+"/travel" : "docs/evidence/planetary/"+label;
    await mkdir(dir,{recursive:true});
    const p=await browser.newPage({viewport:{width,height:width===390?844:900},deviceScaleFactor:1});
    await p.addInitScript(width=>{
      localStorage.setItem("galaxy-graphics",width===390?"eco":"balanced");
      window.samples={sky:[],planet:[],frames:[],events:[],long:[]};
      const clear=CanvasRenderingContext2D.prototype.clearRect;
      CanvasRenderingContext2D.prototype.clearRect=function(...args){
        if(this.canvas.id==="sky")window.samples.sky.push(performance.now());return clear.apply(this,args);
      };
      const draw=WebGLRenderingContext.prototype.drawArrays;
      WebGLRenderingContext.prototype.drawArrays=function(...args){
        window.samples.planet.push(performance.now());return draw.apply(this,args);
      };
      for(const type of ["event","longtask"])new PerformanceObserver(entries=>{
        for(const e of entries.getEntries())if(type==="longtask" || e.interactionId)
          window.samples[type==="event"?"events":"long"].push({at:e.startTime,ms:e.duration});
      }).observe({type,buffered:true,durationThreshold:16});
      requestAnimationFrame(function tick(t){window.samples.frames.push(t);requestAnimationFrame(tick)});
    },width);
    const cdp=await p.context().newCDPSession(p);await cdp.send("Performance.enable");
    if(width===390){
      await cdp.send("Emulation.setCPUThrottlingRate",{rate:4});
      await cdp.send("Network.enable");
      await cdp.send("Network.emulateNetworkConditions",{offline:false,latency:100,downloadThroughput:1_600_000/8,uploadThroughput:750_000/8});
    }
    await p.goto(host.url);await p.waitForSelector("#portrait.ready");await p.waitForLoadState("networkidle");
    const phases=[];
    async function measure(name,act,wait=450) {
      const start=await p.evaluate(()=>performance.now());
      const cpu=async()=>(await cdp.send("Performance.getMetrics")).metrics.find(v=>v.name==="TaskDuration").value;
      const before=await cpu();await act();await p.waitForTimeout(wait);
      const data=await p.evaluate(start=>{
        const end=performance.now(),ms=end-start;
        function series(a){
          const ticks=a.filter(v=>v>=start);
          const diffs=ticks.slice(1).map((t,i)=>t-ticks[i]).sort((a,b)=>a-b);
          const pct=q=>diffs.length?Number(diffs[Math.floor((diffs.length-1)*q)].toFixed(1)):null;
          return {draws:ticks.length,perSecond:Number((ticks.length*1000/ms).toFixed(1)),p50:pct(.5),p95:pct(.95),p99:pct(.99)};
        }
        const s=window.samples;
        const requests=performance.getEntriesByType("resource").filter(r=>r.responseEnd>=start);
        return {ms:Math.round(ms),sky:series(s.sky),planet:series(s.planet),raf:series(s.frames),eventMs:s.events.filter(e=>e.at>=start).map(e=>e.ms),longTasks:s.long.filter(e=>e.at>=start).map(e=>e.ms),transfer:requests.reduce((sum,r)=>sum+r.transferSize,0),resources:requests.map(r=>new URL(r.name).pathname),heap:performance.memory?.usedJSHeapSize};
      },start);
      phases.push({name,...data,taskMs:Math.round(((await cpu())-before)*1000)});
    }
    if (journey) {
      const link = id => p.locator('#object-window a[href="#'+id+'"]').first();
      await measure("discovery",()=>p.goto(host.url+"#career"));
      if (version) {
        await measure("waypoint",()=>p.locator('.trajectory a[href="#career-travel"]').click());
        await measure("skill travel",()=>link("star-logging").click());
        await measure("project travel",()=>link("project-routes").click(),900);
        await measure("contextual return",async()=>{
          await link("star-logging").click();
          await link("career-travel").click();
        });
        await measure("rapid switching",()=>p.evaluate(()=>{
          for(const id of ["career-hr","career-travel","career-workflows"])
            document.querySelector('#object-window a[href="#'+id+'"]').click();
        }));
        await p.keyboard.press("Escape");
      }
      await p.goto(host.url+"#achievements");
      await measure("event",()=>p.locator('.events a[href="#event-signal"]').click());
      await measure("event project",()=>link("project-signal").click(),900);
      await measure("event return",()=>version ? link("event-signal").click() : p.goBack());
      await measure("settled event",()=>p.waitForSelector("#object-window #event-signal"));
    } else {
      await measure("discovery",()=>p.locator('#origin a[href="#projects"]').first().click(),900);
      await measure("approach",()=>p.locator(".planet-anchor").first().click(),900);
      await measure("focused idle",()=>Promise.resolve(),1500);
      await measure("moon",()=>p.locator("#object-window .moon-link").first().click());
      await measure("departure",()=>p.keyboard.press("Escape"));
      await measure("rapid navigation",async()=>{
        await p.locator(".planet-anchor").last().click();
        await p.evaluate(()=>{for(let i=0;i<3;i++)document.querySelector("#object-window .record-nav a:last-child").click()});
      });
    }
    await p.evaluate(()=>{
      Object.defineProperty(document,"hidden",{configurable:true,value:true});
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await measure("hidden",()=>Promise.resolve());
    await measure("offscreen",async()=>{
      await p.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event("visibilitychange"))});
      await p.keyboard.press("Escape");await p.goto(host.url+"#career");
    });
    const hidden = phases.find(r=>r.name==="hidden");
    assert.equal(hidden.planet.draws,0);
    if (journey) {
      assert.equal(hidden.sky.draws,0);
      for (const phase of phases.filter(r=>["waypoint","event","skill travel","settled event"].includes(r.name))) {
        assert.equal(phase.transfer,0,phase.name+" requested assets");
        assert.equal(phase.planet.draws,0,phase.name+" rendered a world");
      }
    }
    await writeFile(dir+"/phases-"+width+"-"+trial+".json",JSON.stringify({trial,width,browser:browser.version(),phases},null,2)+"\n");
    await p.close();
  }
}finally{await browser.close();for(const h of hosts)await h.close();}
