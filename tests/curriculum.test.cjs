"use strict";
const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.join(__dirname,"..");
const read = p => fs.readFileSync(path.join(root,p),"utf8");
const app = vm.runInNewContext(read("js/app.js").replace(/makeClouds\(\);\s*$/, "") +
  ";({MATH_QUESTION_BANK,MATH_ZH_Y2_Y3_BANK,WORD_BANK,BANK,mathQuizPool})");
test("quiz choices, rounding and year filters", () => {
  const bank = app.MATH_QUESTION_BANK;
  assert.equal(new Set(bank.map(x=>x.id)).size,bank.length);
  for(const q of bank){
    assert.equal(new Set(q.options).size,4);
    assert.ok(q.options[q.correct_index] && q.scenario_zh && q.explanation_zh);
    assert.ok([1,2,3].includes(q.year));
  }
  assert.equal(app.mathQuizPool("1","数据处理").filter(q=>q.id<=721).length,30);
  assert.equal(app.mathQuizPool("1","理财与RM货币").filter(q=>q.id<=721).length,30);
  assert.equal(app.mathQuizPool("all").length,1021);
  assert.deepEqual([1,2,3].map(year=>app.mathQuizPool(year).length),[300,330,391]);
  const rounded = bank.find(q=>q.id===129);
  assert.equal(rounded.options[rounded.correct_index],"70");
  for(const id of [66,67,68,69,70,71,72,73,74,115])assert.equal(bank.find(q=>q.id===id).year,3);

});
test("the retired word-problem quiz is gone from the app and its questions are kept", () => {
  // The quiz was removed on the owner's instruction. Its curated questions stay
  // in the bank, untouched, until he authorises deleting the content itself.
  assert.equal(app.MATH_ZH_Y2_Y3_BANK.length,10);
  for(const q of app.MATH_ZH_Y2_Y3_BANK){
    assert.ok(q.scenario && q.question && q.explanation && Number.isFinite(q.answer));
  }
  const html=read("index.html"), code=read("js/app.js");
  for(const gone of ["screen-math-language","screen-math-year","screen-math-instructions","screen-math-game","math-language","startMathGame","math-word-problems"]){
    assert.ok(!html.includes(gone),"index.html still mentions "+gone);
    assert.ok(!code.includes(gone),"app.js still mentions "+gone);
  }
});
test("sentence, vocabulary and cloze bank integrity in all three languages", () => {
  for(const lang of ["en","ms","zh"]){
    for(const word of app.WORD_BANK)assert.ok(word[lang].trim());
    for(const year of [1,2])for(const q of app.BANK[lang][year])assert.ok(q.tokens.length && q.tokens.every(t=>t.trim()));
    const stories = [1,2].flatMap(level=>JSON.parse(read("assets/story-blanks/"+lang+"-"+level+".json")));
    for(const s of stories)for(const [key,word] of Object.entries(s.answers)){
      assert.ok(s.word_bank.includes(word) && s.story.includes("____"+key+"____") && s.explanations[key]);
    }
  }
});
test("Word Match keeps formerly dictation-only vocabulary in the unified bank", () => {
  const html=read("index.html");
  const source=read("js/app.js");
  const directory=read("js/learning-houses.js");
  assert.ok(!html.includes('screen-vocab-mode'));
  assert.ok(!html.includes('vocab-dictation-banner'));
  assert.ok(!source.includes('vocabDictationMode'));
  assert.match(source, /category === "mixed" && difficulty === "mixed"\s*\? shuffle\(typeof wordMatchCards === "function" \? wordMatchCards/);
  assert.match(html, /data-target="vocab-base"|data-house="word-match"/,"the home directory still opens Word Match");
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

test("legacy pools retain their entries, with approved Year 3 topic corrections",()=>{
 const expected=[{"整数与基本运算":50,"理财与RM货币":30,"时间与时刻":30,"形状与空间":30,"度量衡":30,"数据处理":30},{"整数与基本运算":50,"分数、小数与百分比":30,"理财与RM货币":30,"时间与时刻":30,"度量衡":30,"形状与空间":30,"数据处理":30},{"整数与基本运算":30,"分数、小数与百分比":31,"理财与RM货币":30,"时间与时刻":30,"度量衡":30,"形状与空间":30,"数据处理":30,"10,000以内的整数":30,"基本运算":50}];
 for(const [i,topics] of expected.entries()){
  const pool=app.mathQuizPool(i+1);
  assert.equal(new Set(pool.filter(q=>q.id<=721).map(q=>q.topic)).size,Object.keys(topics).length);
  for(const [topic,n] of Object.entries(topics)) {
   const correctedLegacyCounts = {"分数、小数与百分比":30,"理财与RM货币":31,"形状与空间":24};
   assert.equal(app.mathQuizPool(i+1,topic).filter(q=>q.id<=721).length,i===2?(correctedLegacyCounts[topic]??n):n,topic);
   assert.ok(n>=30);
  }
  assert.equal(app.mathQuizPool(i+1,"坐标").filter(q=>q.id<=721).length, i===2?6:0);
  assert.equal(pool.filter(q=>q.id<=721).length,[200,230,291][i]);
 }
});
