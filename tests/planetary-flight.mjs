import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { serveBuild } from "./support/build-server.mjs";

const output = "docs/evidence/planetary/candidate";
await mkdir(output,{recursive:true});
const host=await serveBuild(resolve("dist"));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:["--enable-unsafe-swiftshader"]});
const checks=[];
try {
  for (const [width,height,dpr] of [[320,680,2],[360,740,1.25],[390,844,2],[430,932,1],[768,1024,1],[844,390,1],[1440,900,1]]) {
    const p=await browser.newPage({viewport:{width,height},deviceScaleFactor:dpr,hasTouch:width<900});
    const errors=[];
    p.on("pageerror",e=>errors.push(e.message));
    await p.addInitScript(()=>localStorage.setItem("galaxy-graphics","eco"));
    await p.goto(host.url+"#work");await p.waitForSelector("html.js");
    const anchor=p.locator(".planet-anchor").nth(2);
    await anchor.scrollIntoViewIfNeeded(); await anchor.focus();
    const position=await p.evaluate(()=>scrollY);
    await p.keyboard.press("Enter");
    const selected=p.locator("#object-window .focus-copy > article");
    assert.equal(await selected.getAttribute("id"),"project-flight");
    const orbit=p.locator(".mission-orbit a");
    const rects=await orbit.evaluateAll(items=>items.map(el=>{
      const b=el.getBoundingClientRect();return [b.left,b.right,b.width,b.height,b.top,b.bottom];
    }));
    for(const [left,right,w,h] of rects) assert.ok(left>=0 && right<=width+1 && w>=44 && h>=44);
    for (let i=0;i<rects.length;i++) for(let j=0;j<i;j++)
      assert.ok(rects[i][0]>=rects[j][1] || rects[j][0]>=rects[i][1] || rects[i][4]>=rects[j][5] || rects[j][4]>=rects[i][5]);
    await orbit.nth(1).focus();await p.keyboard.press("Space");
    await p.waitForSelector("#object-window #moon-flight-typescript");
    await p.locator('#object-window .focus-tools a').click();
    await p.keyboard.press("Escape");
    assert.equal(await selected.getAttribute("id"),"moon-flight-typescript");
    await p.keyboard.press("Escape");
    assert.equal(await p.locator("dialog[open]").count(),0);
    assert.ok(await anchor.evaluate(el=>el===document.activeElement));
    assert.ok(Math.abs(await p.evaluate(()=>scrollY)-position)<=1);
    await p.goto(host.url+"#moon-signal-t-sql");await p.reload();
    await p.waitForSelector("#object-window #moon-signal-t-sql");
    assert.equal(await p.locator(".mission-orbit [aria-current]").getAttribute("href"),"#moon-signal-t-sql");
    await p.locator("#object-window .return").click();
    await p.getByRole("link",{name:"Next project"}).click();
    await p.waitForSelector("#object-window #project-routes");
    await p.getByRole("link",{name:"Previous project"}).click();
    assert.equal(await selected.getAttribute("id"),"project-signal");
    // Fire several normal anchor activations before the previous travel can finish.
    await p.evaluate(()=>{
      for(let i=0;i<3;i++) document.querySelector("#object-window .record-nav a:last-child").click();
    });
    await p.waitForSelector("#object-window #project-flight");await p.waitForTimeout(800);
    assert.equal(await selected.count(),1);
    assert.equal(await p.locator(".focus-art").getAttribute("data-world"),"flight");
    await p.goBack();await p.waitForSelector("#object-window #project-layers");
    await p.goForward();await p.waitForSelector("#object-window #project-flight");
    await p.emulateMedia({reducedMotion:"reduce"});
    await p.addStyleTag({content:"html {font-size:200%}"});
    const fits=await p.locator("#object-window").evaluate(d=>d.scrollWidth<=d.clientWidth+1);
    assert.ok(fits,"Dialog horizontal overflow at "+width);
    assert.deepEqual(errors,[]);
    checks.push({width,height,dpr,missionLinks:rects,scrollRestored:true,recordHistory:true,largeTextFits:fits});
    await p.close();
  }
  await writeFile(output+"/flight.json",JSON.stringify(checks,null,2)+"\n");
}finally{await browser.close();await host.close();}
