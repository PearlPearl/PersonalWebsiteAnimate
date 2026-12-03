import assert from "node:assert/strict";
import {writeFile} from "node:fs/promises";
import {resolve} from "node:path";
import {chromium} from "playwright";
import {serveBuild} from "./support/build-server.mjs";

const transfers = [];
const host = await serveBuild(resolve("dist"), undefined, (response, path, bytes) => {
  transfers.push({path, bytes: bytes.length});
  response.end(bytes);
});
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:["--enable-unsafe-swiftshader"]});
const results = {cycles:0,settings:[],samples:[],errors:[]};
try {
  const page = await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
  await page.addInitScript(()=>{
    window.contexts=new Set();
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(type,...args){
      const ctx=get.call(this,type,...args);
      if (ctx && type.includes("webgl")) window.contexts.add(ctx);
      return ctx;
    };
  });
  page.on("pageerror",e=>results.errors.push(e.message));
  await page.goto(host.url+"#career");
  await page.waitForSelector("html.js");await page.waitForLoadState("networkidle");
  transfers.length=0;
  const requests=[];
  page.on("request",r=>requests.push(r.url()));
  for(const quality of ["auto","eco","balanced","ultra"]) for(const motion of ["cinematic","calm","static"]){
    await page.locator("#settings-open").click();
    await page.selectOption("[data-preference=graphics]",quality);
    await page.selectOption("[data-preference=motion]",motion);
    await page.keyboard.press("Escape");
    await page.locator('.trajectory a[href="#career-travel"]').tap();
    await page.waitForSelector("#object-window #career-travel");
    await page.keyboard.press("Escape");
    results.settings.push({quality,motion});
  }
  results.browserRequests=requests.map(url=>new URL(url).pathname);
  results.serverTransfers=transfers.slice();
  assert.equal(await page.evaluate(()=>window.contexts.size),0);
  assert.deepEqual(transfers,[]);
  const cdp=await page.context().newCDPSession(page);
  const start=Date.now();
  const click = id => page.locator('#object-window a[href="#'+id+'"]').first().click();
  for(let i=0;i<100;i++){
    await page.locator('.trajectory a[href="#career-travel"]').click();
    await click("star-logging");await click("project-routes");
    await page.locator("#object-window .moon-link").first().click();
    await click("star-logging");await click("career-travel");await page.keyboard.press("Escape");
    results.cycles++;
    if(i===0 || (i+1)%20===0){
      await cdp.send("HeapProfiler.collectGarbage");
      results.samples.push({cycles:i+1,ms:Date.now()-start,heap:(await cdp.send("Runtime.getHeapUsage")).usedSize,...await cdp.send("Memory.getDOMCounters")});
    }
  }
  results.contexts=await page.evaluate(()=>window.contexts.size);
  assert.ok(results.contexts<=1); assert.deepEqual(results.errors,[]);
  const fallback=await browser.newContext();
  await fallback.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(type,...args){return type.includes("webgl")?null:get.call(this,type,...args)};
  });
  await fallback.route("**/*.webp",route=>route.abort());
  const p=await fallback.newPage(); await p.goto(host.url+"#event-signal");
  await p.locator('#object-window a[href="#project-signal"]').click();
  await p.locator('#object-window a[href="#event-signal"]').click();
  await p.waitForSelector("#object-window #event-signal");
} finally {
  await writeFile("docs/evidence/journey/candidate/lifecycle.json",JSON.stringify(results,null,2)+"\n");
  await browser.close(); await host.close();
}
