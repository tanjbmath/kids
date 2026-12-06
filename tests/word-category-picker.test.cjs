const test=require("node:test"), assert=require("node:assert/strict");
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const read=f=>fs.readFileSync(path.join(__dirname,"..",f),"utf8");
const app=read("js/app.js"), html=read("index.html");
const bankSource=app.match(/const WORD_BANK = (\[[\s\S]*?\n\]);/)[0];
const eligibility=app.slice(app.indexOf("function buildDetectivePool("),app.indexOf("function buildDetectiveQuestion("));
function sandbox(){
 const c=vm.createContext({state:{}, shuffle:a=>a.slice().sort(()=>Math.random()-.5)});
 vm.runInContext(bankSource+"\nconst DETECTIVE_HIDDEN_COUNT = {easy:1,medium:2,hard:3};\n"+eligibility+"\n"+read("js/vocab-classes.js"),c);
 return x=>vm.runInContext(x,c);
}
const ev=sandbox();
test("all 1,192 runtime tags match the audited word entries in exact order",()=>{
 const audit=new Map(JSON.parse(read("data/vocab-grammar.json")).entries.map(r=>[JSON.stringify(r.slice(0,4)),r.slice(4)]));
 const rows=JSON.parse(ev("JSON.stringify(WORD_CLASS_ROWS)"));
 const bank=JSON.parse(ev("JSON.stringify(WORD_BANK)"));
 assert.equal(rows.length,1192);
 assert.deepEqual(rows,bank.map(c=>audit.get(JSON.stringify([c.topic,c.en,c.ms,c.zh]))));
 assert.equal(ev('categoryCards("en","mixed") === WORD_BANK'),true);
 assert.equal(ev('categoryCards("ms","kata_majmuk").some(c=>c.ms==="matahari")'),true);
 assert.equal(ev('categoryCards("ms","noun").some(c=>c.ms==="matahari")'),true);
});
test("filtered translation decks keep ten distinct pairs and use only the target language category",()=>{
 const lang=ev("Object.keys(WORD_CATEGORY_LABELS)");
 for(const target of lang) for(const base of lang.filter(x=>x!==target)){
  for(const category of ev(`Object.keys(WORD_CATEGORY_LABELS["${target}"])`).filter(x=>x!=="mixed")){
   const args=[base,target,category].map(v=>JSON.stringify(v)).join(",");
   assert.ok(ev(`(()=>{const pool=categoryCards("${target}","${category}"), pairs=matchCategoryPairs(${args},true);return pairs.every(pair=>pool.includes(pair)) && ["${base}","${target}"].every(l=>new Set(pairs.map(p=>p[l].toLowerCase())).size===pairs.length) && pairs.length===matchCategoryPairs(${args}).length})()`),args);
  }
 }
});
test("Detective categories preserve eligibility and the full-round rule",()=>{
 assert.equal(ev('state.detectiveLang="zh"; state.detectiveCategory="numeral"; detectiveDifficultyAllowed("easy")'),true);
 assert.equal(ev('state.detectiveLang="en"; state.detectiveCategory="verb"; detectiveDifficultyAllowed("hard")'),true);
 assert.ok(ev('distinctCategoryDetective("en",3,"verb").every(c=>categoryCards("en","verb").includes(c) && buildDetectivePool("en",3).includes(c))'));
 assert.equal(ev('state.detectiveCategory="mixed"; detectiveDifficultyAllowed("hard")'),true);
 assert.match(app,/if\(pool.length < 10\) \{ goTo\("detective-category"\); return; \}/);
});
test("both category pages render on the home site and are wired into the game flow",()=>{
 assert.match(html,/id="screen-vocab-category" data-house="word-match"/);
 assert.match(html,/id="screen-detective-category" data-house="word-detective"/);
 assert.ok(html.indexOf("js/vocab-classes.js") < html.indexOf("js/app.js"));
 assert.match(app,/state\.vocabCategory = "mixed"; goTo\("vocab-category"\)/);
 assert.match(app,/state\.detectiveCategory = "mixed";[\s\S]*?goTo\("detective-category"\)/);
});
test("every displayed category fills an entire round in both games, including Hard",()=>{
 for(const lang of ["en","ms","zh"]){
  for(const cat of ev(`Object.keys(WORD_CATEGORY_LABELS["${lang}"]).filter(k=>categoryCards("${lang}",k).length)`)){
   for(const base of ["en","ms","zh"].filter(x=>x!==lang)){
    assert.ok(ev(`matchCategoryPairs("${base}","${lang}","${cat}").length`)>=10,[base,lang,cat].join(":"));
   }
   for(const n of lang==="zh"?[1]:[1,2,3]){
    assert.ok(ev(`distinctCategoryDetective("${lang}",${n},"${cat}").length`)>=10,[lang,cat,n].join(":"));
   }
  }
 }
});
