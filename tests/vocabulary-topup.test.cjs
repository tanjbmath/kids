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
      assert.equal(state.vocabPairs.length,8);
      assert.equal(new Set(state.leftTiles.map(tile=>tile.word)).size,8);
      assert.equal(new Set(state.rightTiles.map(tile=>tile.word)).size,8);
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

test("the lower-primary batch adds 60 cards and preserves every earlier card",()=>{
  const {bank}=game();
  const sha=value=>require("node:crypto").createHash("sha256").update(JSON.stringify(value)).digest("hex");
  assert.equal(sha(Array.from(bank.slice(0,1000))),"f7dd13f6b590d2ab4c5b95bd9f977a32c12e53235d68c46b9077f2f79b5d0442");
  const batch=bank.slice(1000,1060);
  assert.equal(batch.length,60);
  assert.ok(batch.every(row=>row.wordGamesOnly===true));
  assert.ok(batch.some(row=>row.en==="one sheet of paper"&&row.ms==="sehelai kertas"&&row.zh==="一张纸"));
  assert.ok(batch.some(row=>row.en==="give back"&&row.ms==="pulangkan"&&row.zh==="归还"));
});

test("the word-game-only additions leave all existing Sentence Builder hints unchanged",()=>{
  const {context}=game();
  const sha=source=>require("node:crypto").createHash("sha256").update(vm.runInContext(source,context)).digest("hex");
  assert.equal(sha("JSON.stringify(TOKEN_CATEGORY)"),"8c6342c3b4f42e7337fac0ae471e054b95797f3652689b0e06e56e37146870ef");
  assert.equal(sha("getTokenGloss('en','book');JSON.stringify(_glossFromBank)"),"becaf9eeda3ea04e18ac403cd5591f7bb32f8c7211b328de955aaa071e804628");
});


test("word-type top-up preserves every original card and adds unique trilingual matches",()=>{
  const {bank}=game();
  assert.equal(bank.length,1192);
  const digest=require("node:crypto").createHash("sha256").update(JSON.stringify(bank.slice(0,1060))).digest("hex");
  assert.equal(digest,"15b8de32938635d52a24045abf15155c509af8bb3fb64a2ef200bd2b01370f30");
  for(const lang of ["en","ms","zh"]){
    const words=new Set(bank.slice(0,1060).map(r=>r[lang].toLowerCase()));
    for(const row of bank.slice(1060)){
      assert.ok(row.wordGamesOnly && row[lang] && !words.has(row[lang].toLowerCase()), row[lang]);
      words.add(row[lang].toLowerCase());
    }
  }
});

test("Word Match uses eight pairs standalone, preserves ten in Lumvee, and scores both rounds exactly",()=>{
  for(const embedded of [false,true]){
    const {context,state}=game();
    context.document.body={classList:{contains: name=>embedded && name==="lumvee-quiz-embed"}};
    context.document.getElementById=()=>({style:{},children:[],classList:{add(){},remove(){}}});
    context.window.location={search:""};
    context.URLSearchParams=URLSearchParams;
    for(const fn of ["playTapSound","playMatchSound","playWrongSound","launchConfetti","setTimeout"]) context[fn]=()=>{};
    state.baseLang="en";
    state.targetLang="ms";
    const pairCount=embedded?10:8;
    for(const mistakes of [false,true]){
      const match=()=>{
        for(let pair=0;pair<pairCount;pair++){
          context.selectVocabTile("left",state.leftTiles.findIndex(x=>x.pairId===pair));
          context.selectVocabTile("right",state.rightTiles.findIndex(x=>x.pairId===pair));
        }
      };
      context.startVocabGame();
      assert.equal(state.vocabPairs.length,pairCount);
      assert.equal(state.vocabMarksPerPair,50/pairCount);
      if(mistakes){
        context.selectVocabTile("left",state.leftTiles.findIndex(x=>x.pairId===0));
        context.selectVocabTile("right",state.rightTiles.findIndex(x=>x.pairId===1));
      }
      match();
      assert.equal(state.matchedCount,pairCount);
      assert.equal(state.vocabScore,mistakes?46:50);
      assert.equal(state.vocabBonusEligible,true);
      context.startVocabBonusRound();
      assert.equal(state.leftTiles.length,pairCount);
      assert.equal(state.rightTiles.length,pairCount);
      assert.equal(state.vocabHintsDisabled,true);
      match();
      assert.equal(state.matchedCount,pairCount);
      assert.equal(state.vocabScore,mistakes?96:100);
      assert.equal(state.vocabBonusDone,true);
    }
  }
});
