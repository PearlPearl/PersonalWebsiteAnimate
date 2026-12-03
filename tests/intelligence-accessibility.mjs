import {chromium} from "playwright";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
import {writeFile} from "node:fs/promises";
import {resolve} from "node:path";
import {serveBuild} from "./support/build-server.mjs";
const host=await serveBuild(resolve("dist"));
const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
const scans=[];
try{
 for(const width of [390,1440]){
  const ctx=await b.newContext({viewport:{width,height:900},reducedMotion:"reduce"});
  const p=await ctx.newPage();
  for(const id of ["skills","star-angular","star-git"]){
   await p.goto(host.url+"#"+id);await p.waitForSelector("html.js");
   const {violations}=await new AxeBuilder({page:p}).include(id==="skills"?"#skills":"#object-window").analyze();
   scans.push({width,id,violations:violations.map(v=>v.id)});
  }
  await ctx.close();
 }
 await writeFile("docs/evidence/intelligence/candidate/skill-accessibility.json",JSON.stringify(scans,null,2)+"\n");
 assert.ok(scans.every(x=>!x.violations.length));
}finally{await b.close();await host.close()}
