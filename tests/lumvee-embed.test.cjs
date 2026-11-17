/* Regression contract for MiniSTEP's Lumvee-only embedded quiz. */
"use strict";
const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {execFileSync} = require("node:child_process");
const root = path.resolve(__dirname, "..");
const bridge = fs.readFileSync(path.join(root, "js/lumvee-bridge.js"), "utf8");

function embedded(game, entry, overrides={}) {
  const sent = [], screens = [], listeners = [];
  const resultCard = {appendChild(node) {this.reward = node;}};
  const parent = {postMessage(data){sent.push(data);}};
  const state = {
    lang:"en", baseLang:"en", targetLang:"ms",
    level:2, score:95, questions:Array(10).fill({}), qIndex:10,
    fillBlankCount:1, fillBlankScore:95, fillBlankQuestions:Array(10).fill({}),
    fillBlankIndex:10,
    vocabScore:95, vocabPairs:Array(10).fill({}), matchedCount:10, vocabBonusDone:true,
    detectiveLang:"en", detectiveDifficulty:"hard", detectiveScore:95,
    detectiveQuestions:Array(10).fill({}), detectiveIndex:10,
    ...overrides
  };
  const win = {
    parent, location:{search:`?game=${game}${entry ? "&entry=1" : ""}`},
    goTo(name){screens.push(name);},
    showResults(){screens.push("sentence-result");},
    showFillBlankResults(){screens.push("fillblank-result");},
    showVocabResults(){screens.push("vocab-result");},
    showDetectiveResults(){screens.push("detective-result");},
    addEventListener(_name, fn){listeners.push(fn);}
  };
  const document = {
    querySelector(selector){
      assert.equal(selector, "#screen-results .card");
      return resultCard;
    },
    createElement(tag){
      assert.equal(tag, "p");
      return {id:"",style:{},setAttribute(){},textContent:""};
    }
  };
  vm.runInNewContext(bridge, {window:win,document,state,URLSearchParams});
  return {win,state,sent,screens,dialog:resultCard.reward,parent,
    receive(data){for(const fn of listeners)fn({source:parent,data});}};
}

test("embed view remains generated from current MiniSTEP assets, without Firebase", () => {
  const temp = fs.mkdtempSync(path.join(require("node:os").tmpdir(), "ministep-embed-"));
  try {
    execFileSync(process.execPath, [path.join(root,"scripts/build-lumvee-quiz.cjs"),temp]);
    const html = fs.readFileSync(path.join(temp,"lumvee-quiz.html"),"utf8");
    for(const id of ["screen-language","screen-vocab-base","screen-detective-language","screen-results"])
      assert.ok(html.includes('id="' + id + '"'));
    assert.ok(html.includes('js/app.js'));
    assert.ok(html.includes('js/lumvee-bridge.js'));
    assert.ok(html.includes('css/lumvee-quiz.css?'));
    assert.ok(html.indexOf('href="style.css"') < html.indexOf('css/lumvee-quiz.css?'));
    assert.ok(!fs.readFileSync(path.join(root,"index.html"),"utf8").includes('css/lumvee-quiz.css'));
    assert.ok(html.includes('window.WAStudent = {beginAttempt(){}, recordAttempt(){}}'));
    assert.ok(!html.includes('src="js/firebase.js"'));
    assert.ok(!html.includes('src="js/forest-town.js"'));
    assert.ok(!html.includes('firebase-app-compat.js'));
    assert.ok(html.indexOf('window.WAStudent = ') < html.indexOf('<script src="js/app.js">'));
  } finally {
    fs.rmSync(temp, {recursive:true,force:true});
  }
});

test("MiniSTEP sentence scores report correct Lumvee tier with complete run",()=>{
  const p=embedded("sentence-builder",false);
  assert.equal(p.screens[0],"language");
  assert.equal(p.sent[0].type,"ready");
  p.win.showResults();
  const message=p.sent.at(-1);
  assert.equal(message.type,"qualified");
  assert.equal(message.tier,"2");
  assert.equal(message.score,95);
  p.receive({channel:"lumvee-learning-house",gold:160});
  assert.match(p.dialog.textContent,/160 gold/);
});

test("entry reports incomplete scores without unlocking Lumvee",()=>{
  const p=embedded("sentence-builder",true,{qIndex:3});
  p.win.showResults();
  const message=p.sent.at(-1);
  assert.equal(message.type,"entry-result");
  assert.equal(message.completed,false);
  assert.match(p.dialog.textContent,/Finish all 10/);
});

test("Fill in the Blank modes grant Lumvee entry only for completed runs scoring at least 50",()=>{
  for(const mode of [1,2]){
    for(const [score,progress,allowed] of [
      [49,10,false],[50,10,true],[100,10,true],[100,9,false]
    ]){
      const p=embedded("sentence-builder",true,{
        fillBlankCount:mode,fillBlankScore:score,fillBlankIndex:progress
      });
      p.win.showFillBlankResults();
      assert.ok(p.screens.includes("fillblank-result"));
      const message=p.sent.at(-1);
      assert.equal(message.type,"entry-result");
      assert.equal(message.tier,String(mode));
      assert.equal(message.score,score);
      assert.equal(message.completed,progress===10);
      assert.equal(message.completed&&message.score>=50,allowed);
      assert.match(p.dialog.textContent,
        progress===10 ? /Check your play time/ : /Finish all 10/);
    }
  }
});

test("Fill in the Blank does not award Sentence Builder learning-house gold",()=>{
  const p=embedded("sentence-builder",false);
  p.win.showFillBlankResults();
  assert.ok(p.screens.includes("fillblank-result"));
  assert.equal(p.sent.length,1); // ready, no qualified result
});

test("word match only qualifies after full bonus round",()=>{
  const p=embedded("word-match",false,{vocabBonusDone:false});
  assert.equal(p.screens[0],"vocab-base");
  p.win.showVocabResults();
  assert.equal(p.sent.length,1); // ready only
  p.state.vocabBonusDone=true;
  p.win.showVocabResults();
  assert.equal(p.sent.at(-1).type,"qualified");
  assert.equal(p.sent.at(-1).tier,"standard");
});

test("word detective uses Chinese easy tier; quitting early never qualifies",()=>{
  const p=embedded("word-detective",true,{
    detectiveLang:"zh",detectiveDifficulty:"hard",detectiveIndex:5
  });
  p.win.showDetectiveResults();
  assert.equal(p.sent.at(-1).tier,"easy");
  assert.equal(p.sent.at(-1).completed,false);
  p.state.detectiveIndex=10;
  p.win.showDetectiveResults();
  assert.equal(p.sent.at(-1).completed,true);
});

test("embed home closes the Lumvee frame rather than opening MiniSTEP sign-in",()=>{
  const p=embedded("word-match",false);
  p.win.goTo("welcome");
  assert.equal(p.sent.at(-1).type,"close");
  assert.equal(p.screens.includes("welcome"),false);
});

test("the Lumvee entry gate receives completed scores of 50 without applying the gold cutoff",()=>{
  const p=embedded("sentence-builder",true,{score:50});
  p.win.showResults();
  assert.equal(p.sent.at(-1).score,50);
  assert.equal(p.sent.at(-1).completed,true);
  assert.equal(p.sent.at(-1).type,"entry-result");
  assert.match(p.dialog.textContent,/Check your play time/);
});

// Language metadata is entry-only. Lumvee derives difficulty from its trusted quiz tier.
test("entry language follows the studied language in every supported quiz",()=>{
  for(const [game,overrides,finish,expected] of [
    ["sentence-builder",{lang:"zh"}, "showResults","zh"],
    ["sentence-builder",{lang:"ms",fillBlankCount:2}, "showFillBlankResults","ms"],
    ["word-match",{baseLang:"en",targetLang:"zh"}, "showVocabResults","zh"],
    ["word-detective",{detectiveLang:"ms",detectiveDifficulty:"medium"},"showDetectiveResults","ms"],
    ["word-detective",{detectiveLang:"zh",detectiveDifficulty:"hard"},"showDetectiveResults","zh"]
  ]){
    const p=embedded(game,true,overrides);
    p.win[finish]();
    const message=p.sent.at(-1);
    assert.equal(message.type,"entry-result");
    assert.equal(message.language,expected);
    assert.equal(message.completed,true);
    if(game==="word-detective" && expected==="zh")assert.equal(message.tier,"easy");
  }
});

test("gold award messages retain their original schema and threshold",()=>{
  const p=embedded("sentence-builder",false,{lang:"zh",score:95});
  p.win.showResults();
  assert.equal(p.sent.at(-1).type,"qualified");
  assert.equal(Object.hasOwn(p.sent.at(-1),"language"),false);
});
