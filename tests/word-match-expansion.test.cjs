const test=require("node:test"), assert=require("node:assert/strict");
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const read=f=>fs.readFileSync(path.join(__dirname,"..",f),"utf8");
const app=read("js/app.js");
const c=vm.createContext({shuffle:a=>a.slice().reverse()});
const ev=x=>vm.runInContext(x,c);
ev(app.match(/const WORD_BANK = (\[[\s\S]*?\n\]);/)[0]);
ev(read("js/word-match-expansion.js"));
ev(read("js/vocab-classes.js"));
const bank=ev("WORD_BANK"), add=ev("WORD_MATCH_EXPANSION");
const langs=["en","ms","zh"];
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu,"");
test("Archived Word Match additions are distinct in each language; legacy fallback stays intact",()=>{
 assert.equal(bank.length,1192);
 assert.equal(ev('categoryCards("en","mixed")===WORD_BANK'),true);
 assert.equal(ev('wordMatchCards("en","mixed","mixed").length'),1192+add.length);
 for(const l of langs){
  const seen=new Set(bank.map(row=>norm(row[l])));
  for(const q of add){
   assert.ok(q[l] && !seen.has(norm(q[l])),l+": "+q[l]);
   seen.add(norm(q[l]));
  }
 }
});
test("Word Match expansion honors every tier and word-type tag",()=>{
 const counts={easy:421,medium:531,hard:240};
 for(const q of add){
  assert.ok(Object.hasOwn(counts,q.matchTier));
  counts[q.matchTier]++;
  assert.equal(q.matchTags.length,3);
 }
 for(const level of Object.keys(counts)) for(const l of langs){
  assert.ok(counts[level]<=1000);
  Object.assign(c,{level,l});
  assert.equal(ev('wordMatchCards(l,"mixed",level).length'),counts[level]);
 }
 for(const [i,l] of langs.entries()) for(const type of ["noun","verb","adjective","kata_majmuk"]){
  if(type==="kata_majmuk"&&l!=="ms") continue;
  Object.assign(c,{l,type});
  assert.equal(ev('wordMatchCards(l,type).filter(c=>c.matchTier).length'),add.filter(q=>q.matchTags[i].split("+").includes(type)).length);
 }
 if(process.env.WORD_MATCH_COMPLETE==="1")assert.deepEqual(counts,{easy:1000,medium:1000,hard:1000});
});
