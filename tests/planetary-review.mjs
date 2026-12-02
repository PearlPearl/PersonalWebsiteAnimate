import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { serveBuild } from "./support/build-server.mjs";

const baseline = process.env.BASELINE_DIST;
const dir = "docs/evidence/planetary/" + (baseline ? "baseline" : "candidate");
await mkdir(dir, {recursive:true});
const host = await serveBuild(resolve(baseline || "dist"));
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
const layouts=[];
try {
  for(const [name,width,height] of [["desktop",1440,900],["phone",390,844],["landscape",844,390]]) {
    const p=await browser.newPage({viewport:{width,height},reducedMotion:"reduce",hasTouch:width<900});
    await p.addInitScript(()=>localStorage.setItem("galaxy-graphics","eco"));
    await p.goto(host.url+"#projects");
    await p.waitForSelector("html.js"); await p.evaluate(()=>document.fonts.ready);
    const shot=async(id)=>{
      await p.waitForLoadState("networkidle");
      await p.screenshot({path:dir+"/"+name+"-"+id+".jpg",quality:78});
    };
    await shot("system");
    const seen=[];
    for(const link of await p.locator(".planet-anchor").all()){
      const id=(await link.getAttribute("href")).slice(1);
      await link.click();
      await p.waitForSelector("#object-window[open] #"+id);
      if(name!=="landscape" || id==="project-routes") await shot(id);
      if(!baseline) {
        assert.equal(await p.locator(".mission-orbit a").count(),3);
        assert.equal(await p.locator("#object-window").getAttribute("data-mission"),id.slice(8));
      }
      const nav=p.locator("#object-window .moon-link");
      const moons=await nav.evaluateAll(xs=>xs.map(a=>a.hash));
      for(const hash of moons) {
        await p.locator("#object-window .moon-link[href='"+hash+"']").click();
        await p.waitForSelector("#object-window "+hash);
        if(!baseline) assert.equal(await p.locator(".mission-orbit [aria-current=page]").getAttribute("href"),hash);
        if(name!=="landscape" && hash==="#moon-routes-angular") await shot("moon");
        await p.locator("#object-window .return").click();
      }
      await p.locator("#object-window .note-link").click();
      if(id==="project-routes" && name!=="landscape") await shot("note");
      await p.keyboard.press("Escape");
      assert.equal(await p.locator("dialog[open]").count(),0);
      assert.ok(await link.evaluate(el=>el===document.activeElement));
      if(id==="project-routes" && name!=="landscape") await shot("return");
      seen.push({id,moons});
    }
    layouts.push({width,height,seen});
    await p.close();
  }
  await writeFile(dir+"/exploration.json",JSON.stringify(layouts,null,2)+"\n");
} finally {await browser.close();await host.close();}
