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
    vocabScore:95, vocabPairs:Array(8).fill({}), matchedCount:8, vocabBonusDone:true,
    detectiveLang:"en", detectiveDifficulty:"hard", detectiveScore:95,
    detectiveQuestions:Array(10).fill({}), detectiveIndex:10,
    arithmeticDifficulty:"easy",arithmeticTotalQuestions:10,arithmeticIndex:10,
    arithmeticCorrectCount:10,arithmeticWrongCount:0,arithmeticScore:100,arithmeticFinished:false,
    ...overrides
  };
  const win = {
    parent, location:{search:`?game=${game}${entry ? "&entry=1" : ""}`},
    goTo(name){screens.push(name);},
    showResults(){screens.push("sentence-result");},
    showFillBlankResults(){screens.push("fillblank-result");},
    showVocabResults(){screens.push("vocab-result");},
    showDetectiveResults(){screens.push("detective-result");},
    showArithmeticResults(){screens.push("arithmetic-result");state.arithmeticFinished=true;},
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
  vm.runInNewContext(bridge, {window:win,document,state,URLSearchParams,VOCAB_ROUND_PAIRS:8});
  return {win,state,sent,screens,dialog:resultCard.reward,parent,
    receive(data){for(const fn of listeners)fn({source:parent,data});}};
}

test("embed view remains generated from current MiniSTEP assets, without Firebase", () => {
  const temp = fs.mkdtempSync(path.join(require("node:os").tmpdir(), "ministep-embed-"));
  try {
    execFileSync(process.execPath, [path.join(root,"scripts/build-lumvee-quiz.cjs"),temp]);
    const html = fs.readFileSync(path.join(temp,"lumvee-quiz.html"),"utf8");
    for(const id of ["screen-language","screen-vocab-base","screen-detective-language","screen-arithmetic-operation","screen-arithmetic-game","screen-results"])
      assert.ok(html.includes('id="' + id + '"'));
    assert.ok(html.includes('js/app.js'));
    assert.ok(html.includes('js/lumvee-bridge.js'));
    assert.ok(html.includes('css/lumvee-quiz.css?'));
    assert.ok(html.search(/href="style\.css(?:\?[^"]*)?"/) < html.indexOf('css/lumvee-quiz.css?'));
    assert.ok(!fs.readFileSync(path.join(root,"index.html"),"utf8").includes('css/lumvee-quiz.css'));
    assert.ok(html.includes('window.WAStudent = {beginAttempt(){}, recordAttempt(){}}'));
    assert.doesNotMatch(html, /src="js\/firebase\.js(?:\?[^"]*)?"/);
    assert.ok(!html.includes('js/forest-town.js'));
    assert.doesNotMatch(html,/js\/learning-houses\.js|id="learning-header"|id="family-action-dialog"/);
    assert.doesNotMatch(html,/foxwood-3d\.(?:bundle\.mjs|css)/, 'the Lumvee embed must not load MiniSTEP’s 3D village');
    assert.ok(!html.includes('firebase-app-compat.js'));
    assert.ok(html.indexOf('window.WAStudent = ') < html.indexOf('<script src="js/app.js?'));
    assert.match(html,/<script src="js\/app\.js\?v=[a-f0-9]{12}"><\/script>/);
    assert.match(html,/<script src="js\/lumvee-bridge\.js\?v=[a-f0-9]{12}"><\/script>/);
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

test("eight-pair Word Match entry requires both rounds and all pairs",()=>{
  for (const [count, bonus, completed] of [[7,true,false],[8,false,false],[8,true,true],[10,true,false]]) {
    const p=embedded("word-match",true,{matchedCount:count,vocabBonusDone:bonus,vocabScore:100});
    p.win.showVocabResults();
    assert.equal(p.sent.at(-1).type,"entry-result");
    assert.equal(p.sent.at(-1).completed,completed);
    assert.match(p.dialog.textContent,completed ? /Check your play time/ : /all 8 pairs in both rounds/);
  }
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

test("arithmetic entry reports actual difficulty, full-round score and English base weight",()=>{
  for(const difficulty of ["easy","medium","hard"]){
    for(const score of [49,50,75,100]){
      const p=embedded("arithmetic-practice",true,{arithmeticDifficulty:difficulty,arithmeticScore:score});
      assert.equal(p.screens[0],"arithmetic-operation");
      p.win.showArithmeticResults();
      const result=p.sent.at(-1);
      assert.equal(result.type,"entry-result");
      assert.equal(result.tier,difficulty);
      assert.equal(result.language,"en");
      assert.equal(result.score,score);
      assert.equal(result.completed,true);
      const before=p.sent.length;
      p.win.showArithmeticResults();
      assert.equal(p.sent.length,before,"repeated results must not report twice");
    }
  }
});

test("arithmetic quits and invalid scores cannot qualify, and arithmetic has no house gold route",()=>{
  for(const overrides of [
    {arithmeticIndex:9,arithmeticCorrectCount:9,arithmeticScore:90},
    {arithmeticTotalQuestions:9,arithmeticIndex:9},
    {arithmeticIndex:10,arithmeticCorrectCount:9},
  ]){
    const p=embedded("arithmetic-practice",true,overrides);
    p.win.showArithmeticResults();
    assert.equal(p.sent.at(-1).completed,false);
  }
  for(const score of [-1,101,NaN,Infinity,"100"]){
    const p=embedded("arithmetic-practice",true,{arithmeticScore:score});
    p.win.showArithmeticResults();
    assert.equal(p.sent.at(-1).score,null);
  }
  const house=embedded("arithmetic-practice",false);
  assert.equal(house.sent.length,0);
  assert.equal(house.screens.length,0);
});

test("portable arithmetic fallback exports canonical gameplay with no account or remote script dependency",()=>{
  const temp=fs.mkdtempSync(path.join(require("node:os").tmpdir(),"ministep-arithmetic-"));
  try{
    execFileSync(process.execPath,[path.join(root,"scripts/build-arithmetic-fallback.cjs"),temp]);
    const html=fs.readFileSync(path.join(temp,"arithmetic.html"),"utf8");
    const runtime=fs.readFileSync(path.join(temp,"arithmetic-runtime.js"),"utf8");
    const app=fs.readFileSync(path.join(root,"js/app.js"),"utf8");
    new vm.Script(runtime);
    for(const name of ["generateArithmeticQuestion","startArithmeticGame","checkArithmeticAnswer","showArithmeticResults"]){
      const pattern=new RegExp("function "+name+"\\([\\s\\S]*?\\n\\}");
      assert.equal(runtime.match(pattern)?.[0],app.match(pattern)?.[0],name+" is copied from the canonical game");
    }
    assert.ok(html.includes('id="screen-arithmetic-game"'));
    assert.ok(!html.includes('firebase')&&!html.includes('https://'));
    assert.ok(!runtime.includes('fetch(')&&!runtime.includes('firebase.'));
    assert.equal(JSON.parse(fs.readFileSync(path.join(temp,"arithmetic-source.json"),"utf8")).source,"tanjbmath/kids");
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
});
