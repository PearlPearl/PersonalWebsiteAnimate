import assert from "node:assert/strict";
import { chromium } from "playwright";
import { resolve } from "node:path";
import { mkdir,writeFile } from "node:fs/promises";
import { serveBuild } from "./support/build-server.mjs";

const baseline=process.env.BASELINE_DIST;
const dir="docs/evidence/intelligence/"+(baseline?"baseline":"candidate");
await mkdir(dir,{recursive:true});
const host=await serveBuild(resolve(baseline || "dist"));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
const expected={csharp:["layers"],"asp-net-core-mvc":["routes"],"rest-integrations":["flight"],angular:["routes","flight"],typescript:["flight"],"sql-server":["routes","signal"],"t-sql":["signal"],"stored-procedures":["signal"],"reporting-datasets":["signal"],logging:["routes"],auditing:["routes"]};
const results=[];
try {
 for(const [width,height] of [[390,844],[1440,900],[320,680],[360,740],[412,915],[430,932],[768,1024],[844,390],[980,1920],[1024,768],[1920,1080]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:"reduce",deviceScaleFactor:width===390?2:width===360?1.25:1});
  await page.goto(host.url+"#expertise");await page.waitForSelector("html.js");await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator(".cluster-map").count(),5);
  const stars=page.locator(".star-chart a");
  assert.equal(await stars.count(),21);
  const ids=await stars.evaluateAll(links=>links.map(a=>a.hash.slice(1)));
  assert.equal(new Set(ids).size,21);
  const snap=async name=>page.screenshot({path:dir+"/"+width+"-"+name+".jpg",quality:78});
  if([320,390,844,1440].includes(width))await snap("discovery");
  if([390,1440].includes(width)){
   for(const [i,cluster] of (await page.locator(".cluster-map").all()).entries())await cluster.screenshot({path:dir+"/"+width+"-domain-"+i+".jpg"});
   for(const id of ids){
    const link=page.locator('.star-chart a[href="#'+id+'"]');
    await link.click();const record=page.locator("#object-window #"+id);
    await record.waitFor();const projects=await record.locator('a[href^="#project-"]').evaluateAll(xs=>xs.map(x=>x.hash.slice(9)));
    if(!baseline){
     assert.deepEqual(projects,expected[id.slice(5)]||[]);
     for(const art of projects){
      await record.locator('a[href="#project-'+art+'"]').click();
      if(id==="star-angular" && art==="routes"){
       await snap("project");await page.locator("#object-window .moon-link").first().click();await page.locator("#object-window .return").click();
      }
      await page.locator('#object-window a[href="#'+id+'"]').click();await record.waitFor();
     }
    }
    if(["star-angular","star-git","star-sql-server"].includes(id))await snap(id);
    await page.keyboard.press("Escape");assert.ok(await link.evaluate(a=>a===document.activeElement));
   }
  }
  await page.goto(host.url+"#star-angular");await page.reload();await page.waitForSelector("#object-window #star-angular");
  await page.addStyleTag({content:"html {font-size:200%}"});
  assert.ok(await page.locator("#object-window").evaluate(d=>d.scrollWidth<=d.clientWidth+1));
  if(width===320)await snap("large-text");
  results.push({width,height,stars:ids.length});await page.close();
 }
 await writeFile(dir+"/inventory.json",JSON.stringify(results,null,2)+"\n");
}finally{await browser.close();await host.close();}
