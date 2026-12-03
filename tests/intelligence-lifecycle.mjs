import assert from "node:assert/strict";
import {writeFile} from "node:fs/promises";
import {resolve} from "node:path";
import {chromium} from "playwright";
import {serveBuild} from "./support/build-server.mjs";
const host=await serveBuild(resolve("dist")), browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:["--enable-unsafe-swiftshader"]});
try {
 const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
 const errors=[];p.on("pageerror",e=>errors.push(e.message));
 await p.addInitScript(()=>{
   window.contexts=new Set();const orig=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(name,...args){const ctx=orig.call(this,name,...args);if(ctx&&name.includes("webgl"))window.contexts.add(ctx);return ctx};
 });
 await p.goto(host.url+"#skills");await p.waitForSelector("html.js");
 for(const quality of ["auto","eco","balanced","ultra"])for(const motion of ["cinematic","calm","static"]){
  await p.locator("#settings-open").click();await p.selectOption("[data-preference=graphics]",quality);await p.selectOption("[data-preference=motion]",motion);await p.keyboard.press("Escape");
  await p.locator('.star-chart a[href="#star-git"]').tap();await p.waitForSelector("#object-window #star-git");await p.keyboard.press("Escape");
 }
 assert.equal(await p.evaluate(()=>window.contexts.size),0);
 await p.locator(".map-toggle").click();await p.locator('#atlas a[href="#skills"]').click();
 const star=p.locator('.star-chart a[href="#star-angular"]');
 await star.click();await p.locator('#object-window a[href="#project-routes"]').click();await p.reload();
 await p.locator('#object-window a[href="#star-angular"]').waitFor();await p.keyboard.press("Escape");
 await p.waitForSelector("#object-window #star-angular");await p.keyboard.press("Escape");
 assert.ok(await star.evaluate(a=>a===document.activeElement));
 const cdp=await p.context().newCDPSession(p),start=Date.now(),samples=[];let visits=0,next=0;
 while(visits<58||Date.now()-start<120000){
  await star.click();await p.locator('#object-window a[href="#project-routes"]').click();
  await p.locator("#object-window .moon-link").first().click();await p.locator('#object-window a[href="#star-angular"]').click();
  await p.keyboard.press("Escape");visits++;
  if(Date.now()-start>=next){await cdp.send("HeapProfiler.collectGarbage");samples.push({visits,ms:Date.now()-start,heap:(await cdp.send("Runtime.getHeapUsage")).usedSize,...await cdp.send("Memory.getDOMCounters")});next+=20000}
  await p.waitForTimeout(850);
 }
 const contexts=await p.evaluate(()=>window.contexts.size);assert.ok(contexts<=1);assert.deepEqual(errors,[]);
 const nojs=await browser.newPage({javaScriptEnabled:false});await nojs.goto(host.url+"#star-angular");await nojs.locator('#star-angular a[href="#project-flight"]').click();await nojs.goBack();assert.ok(await nojs.locator("#star-angular").isVisible());
 await writeFile("docs/evidence/intelligence/candidate/skill-soak.json",JSON.stringify({visits,ms:Date.now()-start,contexts,skillOnlyContexts:0,errors,samples},null,2));
}finally{await browser.close();await host.close()}
