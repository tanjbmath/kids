"use strict";
const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm"), crypto=require("node:crypto");
const dir=path.join(__dirname,"../assets/picture-pals");
test("Picture Pal loads 600 distinct WebPs, one per question across all languages",()=>{
 const ctx=vm.createContext({window:{}});
 vm.runInContext(fs.readFileSync(path.join(dir,"bank.js"),"utf8"),ctx);
 const source=fs.readFileSync(path.join(dir,"game.js"),"utf8");
 /* The lookup must use the picture's own language: a single-language card uses
    the card language, the Mixed card uses each question's language. */
 assert.match(source,/pictureSource\((?:lang|code),q\.scene\)/,"a language-aware artwork lookup is required");
 const hook="const roundSize=5;";
 assert.ok(source.includes(hook));
 vm.runInContext(source.replace(hook,"window.lookup=pictureSource;return;"),ctx);
 const paths=new Set(), hashes=new Set(), missing=[];
 for(const language of ["en","ms","zh"]){
  const questions=ctx.window.PICTURE_PALS_BANK[language];
  assert.equal(questions.length,200);
  for(const {scene} of questions){
   const url=ctx.window.lookup(language,scene);
   assert.match(url,/^\.\/art\/(?:[a-z]{2}\/)?[a-z0-9-]+\.webp(?:\?v=[a-z0-9-]+)?$/);
   const rel=url.split("?")[0];
   assert.ok(!paths.has(rel),`Shared illustration URL: ${rel}`);
   paths.add(rel);
   const asset=path.join(dir,rel);
   if(!fs.existsSync(asset)){missing.push(rel);continue;}
   const bytes=fs.readFileSync(asset);
   assert.ok(bytes.length>1000 && bytes.toString("ascii",8,12)==="WEBP",rel);
   const hash=crypto.createHash("sha256").update(bytes).digest("hex");
   assert.ok(!hashes.has(hash),`Shared illustration bytes: ${rel}`);
   hashes.add(hash);
  }
 }
 assert.equal(missing.length,0,`${missing.length} missing artwork files; first missing: ${missing.slice(0,6).join(", ")}`);
 assert.equal(paths.size,600);
 assert.equal(hashes.size,600);
});
