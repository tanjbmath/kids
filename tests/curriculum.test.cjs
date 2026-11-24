"use strict";
const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.join(__dirname,"..");
const read = p => fs.readFileSync(path.join(root,p),"utf8");
const app = vm.runInNewContext(read("js/app.js").replace(/makeClouds\(\);\s*$/, "") +
  ";({MATH_QUESTION_BANK,makeWordProblemRound,breakdownMoney,MONEY,WORD_BANK,BANK,STORY_BANK,mathQuizPool})");
test("quiz choices, rounding, year filters and current shop denominations", () => {
  const bank = app.MATH_QUESTION_BANK;
  assert.equal(new Set(bank.map(x=>x.id)).size,bank.length);
  for(const q of bank){
    assert.equal(new Set(q.options).size,4);
    assert.ok(q.options[q.correct_index] && q.scenario_zh && q.explanation_zh);
    assert.ok([1,2,3].includes(q.year));
  }
  assert.equal(app.mathQuizPool("1","数据处理").length,4);
  assert.equal(app.mathQuizPool("all").length,215);
  assert.equal(app.mathQuizPool("1").length,48);
  const rounded = bank.find(q=>q.id===129);
  assert.equal(rounded.options[rounded.correct_index],"70");
  for(const id of [66,67,68,69,70,71,72,73,74,115])assert.equal(bank.find(q=>q.id===id).year,3);
  for(let cents=0;cents<=5000;cents+=5)
    assert.equal(app.breakdownMoney(cents/100).reduce((sum,d)=>sum+Math.round(d.value*100),0),cents);
  assert.ok(!app.MONEY.some(d=>d.label==="RM2"));
});
test("both word-problem languages give ten local numeric questions in each year", () => {
  for(const lang of ["en","zh"])for(let year=1;year<=6;year++){
    const round=app.makeWordProblemRound(year,lang);
    assert.equal(round.length,10);
    for(const q of round)assert.ok(q.question && q.scenario && q.explanation && Number.isFinite(q.answer));
  }
});
test("sentence, vocabulary and cloze bank integrity in all three languages", () => {
  for(const lang of ["en","ms","zh"]){
    for(const word of app.WORD_BANK)assert.ok(word[lang].trim());
    for(const year of [1,2])for(const q of app.BANK[lang][year])assert.ok(q.tokens.length && q.tokens.every(t=>t.trim()));
    for(const s of app.STORY_BANK[lang])for(const [key,word] of Object.entries(s.answers)){
      assert.ok(s.word_bank.includes(word) && s.story.includes("____"+key+"____") && s.explanations[key]);
    }
  }
});
test("Word Match keeps formerly dictation-only vocabulary in the unified bank", () => {
  const html=read("index.html");
  const source=read("js/app.js");
  const town=read("js/forest-town.js");
  assert.ok(!html.includes('screen-vocab-mode'));
  assert.ok(!html.includes('vocab-dictation-banner'));
  assert.ok(!source.includes('vocabDictationMode'));
  assert.match(source, /for\(const entry of shuffle\(WORD_BANK\)\)/);
  assert.match(town, /target:'vocab-base',label:'Word Match'/);
  assert.ok(app.WORD_BANK.length >= 871);
  for(const word of app.WORD_BANK) assert.ok(!Object.hasOwn(word, 'dictation'));
  for(const chinese of ['鸡冠花', '草绳', '分秒必争', '珍惜']) {
    assert.ok(app.WORD_BANK.some(word => word.zh === chinese), chinese);
  }
});
test("three free stories and nine distinct private stories have evidence and one keyed answer each", () => {
  const demo=vm.runInNewContext(read("js/reading-samples.js")+";READING_SAMPLES");
  const pack=JSON.parse(read("commerce/passages.json"));
  const all=[...demo,...pack];
  assert.equal(new Set(all.map(p=>p.title)).size,12);
  for(const y of [1,2,3]){
    assert.equal(demo.filter(p=>p.year===y).length,1);
    assert.equal(pack.filter(p=>p.year===y).length,3);
  }
  for(const story of all){
    assert.ok(story.text.length>20);
    assert.equal(story.questions.length,2);
    for(const q of story.questions)assert.ok(q.prompt && q.evidence && new Set([q.answer,...q.others]).size===3);
  }
  assert.ok(!read("index.html").includes("commerce/passages.json"));
});
