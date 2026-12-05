"use strict";
const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const main=fs.readFileSync(path.join(__dirname,"../js/app.js"),"utf8");
const normalize=word=>word.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu,"");
const languages=["en","ms","zh"];
const previousSize=871;

function game(){
  const elements=new Map();
  const document={
    addEventListener(){},
    getElementById(id){
      if(!elements.has(id)) elements.set(id,{style:{}});
      return elements.get(id);
    }
  };
  const context=vm.createContext({document,window:{}});
  // Capture the canonical banks and exercise gameplay without drawing the background.
  const boundary=main.indexOf("function makeClouds(");
  assert.ok(boundary>0);
  vm.runInContext(main.slice(0,boundary),context);
  for(const fn of ["goTo","renderVocabBoard","updateVocabTopBar"]) context[fn]=()=>{};
  return {context,bank:vm.runInContext("WORD_BANK",context),state:vm.runInContext("state",context)};
}

test("expanded vocabulary has at least 1,000 entries; new terms are distinct in all three languages",()=>{
  const {bank}=game();
  assert.ok(bank.length>=1000);
  for(const lang of languages){
    const known=new Set(bank.slice(0,previousSize).map(row=>normalize(row[lang])));
    for(const row of bank.slice(previousSize)){
      const word=row[lang];
      assert.equal(typeof word,"string");
      assert.equal(word,word.trim());
      const key=normalize(word);
      assert.ok(key,`Empty ${lang} term`);
      assert.ok(!known.has(key),`Duplicate ${lang} term: ${word}`);
      known.add(key);
    }
  }
});

test("new entries can appear in Word Match for every language pair",()=>{
  const {context,bank,state}=game();
  let chosen=null;
  const shuffle=context.shuffle;
  context.shuffle=arr=>arr===bank?[chosen,...arr.filter(row=>row!==chosen)]:shuffle(arr);
  for(const baseLang of languages) for(const targetLang of languages){
    if(baseLang===targetLang) continue;
    state.baseLang=baseLang;
    state.targetLang=targetLang;
    for(const row of bank.slice(previousSize)){
      chosen=row;
      context.startVocabGame();
      assert.equal(state.vocabPairs[0],row);
      assert.equal(state.vocabPairs.length,10);
      assert.equal(new Set(state.leftTiles.map(tile=>tile.word)).size,10);
      assert.equal(new Set(state.rightTiles.map(tile=>tile.word)).size,10);
    }
  }
});

test("new entries fit Word Detective in all supported language difficulty pools",()=>{
  const {context,bank}=game();
  for(const lang of languages){
    const levels=lang==="zh"?[1]:[1,2,3];
    for(const hidden of levels){
      const pool=new Set(context.buildDetectivePool(lang,hidden));
      for(const row of bank.slice(previousSize)){
        const eligible=lang==="zh" ? [...row.zh].length>=2 : (row[lang].match(/[A-Za-z]/g)||[]).length>=hidden+1;
        assert.equal(pool.has(row),eligible,`${lang}: ${row[lang]} has the wrong eligibility for ${hidden} blanks`);
        if(hidden===1) assert.ok(eligible,"new terms must appear in at least the easiest pool");
        if(!eligible) continue;
        const q=context.buildDetectiveQuestion(row,lang,hidden);
        const answer=lang==="zh"?row.zh:row[lang].toUpperCase();
        assert.equal(q.blanks.length,hidden);
        for(const blank of q.blanks) assert.equal(blank.correct,answer[blank.pos]);
      }
    }
  }
});
