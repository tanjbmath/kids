const test=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const c=vm.createContext({});
vm.runInContext(read('js/word-match-compact.js')+'\n'+read('js/vocab-classes.js'),c);
const data=vm.runInContext('WORD_MATCH_COMPACT',c);
test('compact bank excludes long glosses and duplicate spellings independently of the archive',()=>{
 assert.equal(new Set(data.map(q=>q.id)).size,data.length);
 assert.ok(data.every(q=>typeof q.id==='string'&&['word','compound'].includes(q.compactForm)));
 for(const tier of ['easy','medium','hard']){
  const compounds=data.filter(q=>q.matchTier===tier&&q.compactForm==='compound');
  assert.ok(compounds.length<=(tier==='easy'?0:100));
 }
 const count=s=>[...s.matchAll(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)].length;
 for(const q of data.filter(q=>q.compactForm==='word'))
  assert.ok(count(q.en)===1&&count(q.ms)===1&&/^\p{Script=Han}+$/u.test(q.zh),q.en);
 const normal=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
 for(const l of ['en','ms','zh'])
  assert.equal(new Set(data.map(q=>normal(q[l]))).size,data.length);
 assert.ok(data.every(q=>q.en!=='wave someone over'&&q.zh!=='招手叫人过来'));
 for(const q of data){
  const cap=q.matchTier==='easy'?1:3;
  for(const l of ['en','ms'])assert.ok(q[l].split(/\s+/).length<=cap,q[l]);
  assert.ok(['easy','medium','hard'].includes(q.matchTier));
  assert.equal(q.matchTags.length,3);
 }
 if(read('js/word-match-compact.js').startsWith('/* Validated'))
  for(const tier of ['easy','medium','hard'])assert.equal(data.filter(q=>q.matchTier===tier).length,1000);
});
test('runtime uses identical compact card references in Mixed and tier-filtered Match',()=>{
 const cards=(lang,cat,tier)=>vm.runInContext(`wordMatchCards(${JSON.stringify(lang)},${JSON.stringify(cat)},${JSON.stringify(tier)})`,c);
 for(const [i,l] of ['en','ms','zh'].entries()){
  assert.equal(cards(l,'mixed','mixed').length,data.length);
  for(const t of ['easy','medium','hard']){
   const selection=cards(l,'noun',t);
   assert.ok(selection.length);
   assert.ok(selection.every(q=>data.includes(q)&&q.matchTier===t&&q.matchTags[i].split('+').includes('noun')));
  }
 }
});
test('unrelated legacy game keeps its own deck and starts without compact word flags',()=>{
 const code=/function startGame\(\)\{([\s\S]*?)\n\}/.exec(read('js/app.js'))[0];
 const legacy=vm.createContext({BANK:{en:{easy:['legacy-only']}},state:{lang:'en',level:'easy'},shuffle:a=>a,goTo(){},loadQuestion(){},dailyRound:(normal)=>normal});
 vm.runInContext(code+'\nstartGame();',legacy);
 assert.deepEqual(legacy.state.questions,['legacy-only']);
});
test('each ordered language pair and selectable category yields unique playable labels',()=>{
 const ev=x=>vm.runInContext(x,c);
 const labels=ev('WORD_CATEGORY_LABELS');
 const make=()=>({
  buttons:[],dataset:{},replaceChildren(){this.buttons=[];},append(node){this.buttons.push(node);},
  closest(){return this;},querySelector(){return this;},setAttribute(){}
 });
 const grid=make();
 c.document={getElementById:()=>grid,createElement:make};
 for(const baseLang of ['en','ms','zh'])for(const targetLang of ['en','ms','zh']){
  if(baseLang===targetLang)continue;
  for(const vocabCategory of Object.keys(labels[targetLang])){
   c.state={baseLang,targetLang,vocabCategory};
   ev('renderVocabDifficultyGrid()');
   for(const button of grid.buttons){
    const tier=button.dataset.difficulty;
    c.tier=tier;
    const pairs=ev('matchCategoryPairs(state.baseLang,state.targetLang,state.vocabCategory,false,tier)');
    assert.equal(button.disabled,pairs.length<10);
    if(vocabCategory==='mixed')assert.equal(button.disabled,false,`${baseLang} ${targetLang} ${tier}`);
    for(const lang of [baseLang,targetLang])
      assert.equal(new Set(pairs.map(q=>q[lang])).size,pairs.length);
   }
  }
 }
});
test('Detective uses the same card objects as Match, with its own language and tile eligibility',()=>{
 const ev=x=>vm.runInContext(x,c);
 const fn=read('js/app.js').match(/function buildDetectivePool\([\s\S]*?\n\}/)?.[0];
 assert.ok(fn);
 ev(fn+'\nconst DETECTIVE_HIDDEN_COUNT = {easy:1,medium:2,hard:3};');
 const tags=ev('WORD_CATEGORY_LABELS');
 for(const lang of ['en','ms','zh'])for(const category of Object.keys(tags[lang])){
  for(const difficulty of lang==='zh'?['easy']:['easy','medium','hard']){
   c.state={detectiveLang:lang,detectiveCategory:category,detectiveDifficulty:difficulty};
   const spec='state.detectiveLang,state.detectiveLang==="zh"?1:DETECTIVE_HIDDEN_COUNT[state.detectiveDifficulty],state.detectiveCategory,state.detectiveDifficulty';
   const selection=ev('distinctCategoryDetective('+spec+')');
   const shared=ev('wordMatchCards(state.detectiveLang,state.detectiveCategory,state.detectiveDifficulty)');
   assert.equal(ev('detectiveDifficultyAllowed(state.detectiveDifficulty)'),selection.length>=10);
   if(category==='mixed')assert.ok(selection.length>=10,`${lang} ${difficulty}`);
   assert.ok(selection.every(q=>shared.includes(q)));
   assert.ok(selection.every(q=>lang==='zh'?[...q[lang]].length>=2:[...q[lang]].filter(x=>/[a-z]/i.test(x)).length>={easy:2,medium:3,hard:4}[difficulty]));
   assert.equal(new Set(selection.map(q=>q[lang])).size,selection.length);
  }
 }
 assert.ok(data.some(q=>q.zh==='猫'));
 assert.equal(ev('buildDetectivePool("zh",1).some(q=>q.zh==="猫")'),false);
});
