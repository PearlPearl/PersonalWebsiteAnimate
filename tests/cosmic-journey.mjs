import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { serveBuild } from "./support/build-server.mjs";

const host = await serveBuild(resolve("dist"));
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const records = {
  "career-hr": [],
  "career-travel": ["project-routes", "star-logging", "star-auditing"],
  "career-workflows": ["project-flight", "project-signal"],
  "event-layers": ["project-layers", "star-csharp"],
  "event-signal": ["project-signal", "star-sql-server", "star-t-sql", "star-stored-procedures"],
};
const detail = [
  "I started in HR software, working with .NET.",
  "I joined a travel portal migration and worked across booking interfaces, request protection, logging, and audit trails.",
  "My work spans the screens agents use, fare calculations, passenger and ticket grouping, and the SQL behind operational reports.",
];
const results = { layouts: [], scans: [], errors: [] };
const widths = [320,360,390,412,430,768,844,980,1024,1440,1920];
const output = "docs/evidence/journey/candidate/verification.json";
try {
  for (const width of widths) {
    const height = width === 844 ? 390 : width === 980 ? 1920 : width > 980 ? 900 : 844;
    const dpr = width === 360 ? 1.25 : width < 768 ? 2 : 1;
    const context = await browser.newContext({viewport:{width,height},deviceScaleFactor:dpr,reducedMotion:"reduce"});
    const page = await context.newPage();
    page.on("pageerror", e => results.errors.push(e.message));
    const selected = page.locator("#object-window .focus-copy > article");
    const link = id => page.locator('#object-window a[href="#' + id + '"]');
    const go = async id => { await page.goto(host.url+"#"+id); await page.waitForSelector("html.js"); };
    const inspect = async id => { await selected.locator('xpath=self::*[@id="'+id+'"]').waitFor(); };
    await go("career");
    assert.deepEqual(await page.locator(".trajectory li > p").allTextContents(), detail);
    const issues = await page.evaluate(() => {
      const ids = Array.from(document.querySelectorAll("[id]"), el => el.id);
      return [...ids.filter((id,i)=>ids.indexOf(id)!==i), ...Array.from(document.querySelectorAll('[data-journey] a'), el=>el.hash.slice(1)).filter(id=>!document.getElementById(id))];
    });
    assert.deepEqual(issues,[]);
    for (const zoom of [1,2]) {
      await page.evaluate(z=>document.documentElement.style.fontSize=z*100+"%",zoom);
      const delta = await page.locator(".waypoint-leg").evaluateAll(legs => Math.max(...legs.flatMap(leg => {
        const path = leg.firstElementChild;
        return [0,1].map((end) => {
          const marker = (end ? leg.parentElement.nextElementSibling : leg.parentElement).querySelector(".waypoint").getBoundingClientRect();
          const point = path.getPointAtLength(path.getTotalLength()*end).matrixTransform(path.getScreenCTM());
          return Math.hypot(point.x-marker.x-marker.width/2,point.y-marker.y-marker.height/2);
        });
      })));
      assert.ok(delta<=1.1, "marker alignment "+width+" "+delta);
      for (const id of Object.keys(records)) {
        await go(id); await inspect(id);
        const bounds = await page.locator("#object-window").evaluate(d => {
          const close = d.querySelector("[data-dismiss]").getBoundingClientRect();
          const links = Array.from(d.querySelectorAll("a,button")).map(el=>el.getBoundingClientRect()).filter(r=>r.width && r.height);
          return {fits:d.scrollWidth <= d.clientWidth + 1, close:close.top>=0 && close.bottom<=innerHeight,
            overlap:links.some((a,i)=>links.slice(i+1).some(b=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>1 && Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1))};
        });
        assert.deepEqual(bounds,{fits:true,close:true,overlap:false},width+" / "+zoom+" / "+id);
        assert.deepEqual(await selected.locator('a[href^="#project-"],a[href^="#star-"]').evaluateAll(a=>a.map(l=>l.hash.slice(1))),records[id]);
      }
      results.layouts.push({width,height,dpr,zoom,delta});
    }
    if ([390,1440].includes(width)) {
      await page.evaluate(()=>document.documentElement.style.fontSize="100%");
      for (const id of ["career","achievements",...Object.keys(records)]) {
        await go(id);
        const scope = records[id] ? "#object-window" : "#"+id;
        await page.locator(scope).waitFor();
        const {violations} = await new AxeBuilder({page}).include(scope).analyze();
        results.scans.push({id,width,violations:violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))});
      }
    }
    if (width===390) {
      for (const [index,id] of Object.keys(records).slice(0,3).entries()) {
        await go("waypoint-"+index); await page.reload(); await inspect(id);
        await go(id); await page.reload(); await inspect(id);
      }
      await go("career");
      const opener = page.locator('.trajectory a[href="#career-travel"]');
      await opener.focus(); const y = await page.evaluate(()=>scrollY);
      const length = await page.evaluate(()=>history.length);
      await page.keyboard.press("Space"); await inspect("career-travel");
      assert.equal(await page.evaluate(()=>history.length),length+1);
      await link("career-workflows").click(); await page.goBack(); await inspect("career-travel");
      await page.goForward(); await inspect("career-workflows");
      await link("career-travel").click(); await link("star-logging").click();
      await link("project-routes").click(); await selected.locator(".moon-link").first().click();
      await page.reload(); await link("star-logging").click(); await link("career-travel").click();
      await link("atlas").click(); await page.keyboard.press("Escape"); await inspect("career-travel");
      await page.keyboard.press("Escape");
      assert.equal(await opener.evaluate(a=>document.activeElement===a),true);
      assert.ok(Math.abs(await page.evaluate(()=>scrollY)-y)<=1);
      await go("event-signal"); await link("project-signal").click();
      await selected.locator('a[href^="#note-"],a[href^="#asteroid-"]').first().click();
      await link("event-signal").click(); await inspect("event-signal");
      await link("achievements").click(); await go("project-signal");
      assert.equal(await link("event-signal").count(),0);
      await page.evaluate(()=>history.replaceState({journey:{id:"fake",region:"career",y:10},sourceStar:"fake"},""));
      await page.reload(); await inspect("project-signal");
      assert.equal(await selected.getByText(/^Return to (HR|Booking|Enterprise)/).count(),0);
      const cdp=await page.context().newCDPSession(page); await go("event-layers");
      await cdp.send("Emulation.setPageScaleFactor",{pageScaleFactor:2});
      assert.equal(await page.evaluate(()=>visualViewport.scale),2);
      await page.keyboard.press("Escape");
    }
    await context.close();
  }
  const fallback=await browser.newPage({javaScriptEnabled:false});
  for(const [i,id] of Object.keys(records).slice(0,3).entries()){
    await fallback.goto(host.url+"#waypoint-"+i);
    await fallback.locator('#waypoint-'+i+' a').click(); assert.ok(await fallback.locator("#"+id).isVisible());
  }
  assert.deepEqual(results.errors,[]);
  assert.ok(results.scans.every(s=>!s.violations.length),JSON.stringify(results.scans.filter(s=>s.violations.length)));
} finally {
  await writeFile(output,JSON.stringify(results,null,2)+"\n");
  await browser.close(); await host.close();
}
