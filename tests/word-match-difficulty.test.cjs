const test=require("node:test"), assert=require("node:assert/strict");
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm"), crypto=require("node:crypto");
const read=f=>fs.readFileSync(path.join(__dirname,"..",f),"utf8");
const app=read("js/app.js");
const runtime=read("js/vocab-classes.js");
const c=vm.createContext({state:{}, shuffle:a=>a.slice().reverse()});
const ev=x=>vm.runInContext(x,c);
ev(app.match(/const WORD_BANK = (\[[\s\S]*?\n\]);/)[0]+"\n"+runtime);
const langs=["en","ms","zh"];
test("all original cards remain in order and receive exactly one audited Word Match tier",()=>{
 const core=ev("JSON.stringify(WORD_BANK)");
 assert.equal(crypto.createHash("sha256").update(core).digest("hex"),"cc16a4a6cb57dc97d93ba37f445cbf41186e12bdefb0bdb575c0e6aa45f6f8f4");
 const tiers=ev("WORD_MATCH_TIERS");
 assert.match(tiers,/^[123]{1192}$/);
 assert.deepEqual([...tiers].reduce((n,k)=>(n[k]++,n),{1:0,2:0,3:0}),{1:421,2:531,3:240});
 for(const [tier,words] of Object.entries({easy:["mother","water","red","eat"],medium:["library","dolphin"],hard:["estuary","constellation","unless"]}))
  for(const word of words){
   c.word=word;
   assert.equal(ev("wordMatchTier(WORD_BANK.find(w=>w.en===word))"),tier,word);
  }
});
test("category and tier intersect for all language pairs; Mixed retains its full eligible pool",()=>{
 for(const target of langs) for(const base of langs.filter(l=>l!==target)){
  Object.assign(c,{base,target});
  const categories=Array.from(ev("Object.keys(WORD_CATEGORY_LABELS[target])"));
  for(const category of categories){
   c.category=category;
   assert.ok(ev('wordMatchCards(target,category,"mixed").every(c=>categoryCards(target,category).includes(c))'));
   assert.equal(ev('wordMatchCards(target,category,"mixed").length'),ev("categoryCards(target,category).length"));
   for(const level of ["easy","medium","hard","mixed"]){
    c.level=level;
    assert.ok(ev(`(()=>{const cards=wordMatchCards(target,category,level), pairs=matchCategoryPairs(base,target,category,true,level);
     return (level==="mixed"||cards.every(card=>wordMatchTier(card)===level)) && pairs.every(card=>cards.includes(card)) &&
     [base,target].every(l=>new Set(pairs.map(card=>card[l].toLowerCase())).size===pairs.length) &&
     pairs.length===matchCategoryPairs(base,target,category,false,level).length &&
     (category!=="mixed"||pairs.length>=ROUND_WORD_COUNT);})()`),[base,target,category,level].join("/"));
   }
  }
 }
});
test("picker is in the Word Match route and selected level reaches the deck",()=>{
 assert.match(read("index.html"),/id="screen-vocab-difficulty" data-house="word-match"/);
 assert.match(runtime,/state\.vocabCategory = category;\s*state\.vocabDifficulty = "mixed";\s*goTo\("vocab-difficulty"\)/);
 assert.match(runtime,/button\.disabled = count < ROUND_WORD_COUNT/);
 assert.match(app,/matchCategoryPairs\(state.baseLang,state.targetLang,category,true,difficulty\)/);
 assert.match(app,/const VOCAB_ROUND_PAIRS = 8;/);
});
