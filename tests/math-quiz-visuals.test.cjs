"use strict";
const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const path=require("node:path");
const root=path.join(__dirname,"..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const elements={};
function element(){
  return {children:[],hidden:false,attrs:{},textContent:"",
    replaceChildren(){this.children=[];},
    appendChild(n){this.children.push(n);n.isConnected=true;},
    hasAttribute(k){return k==="src"?Boolean(this.src):Object.hasOwn(this.attrs,k);},
    setAttribute(k,v){this.attrs[k]=v;}
  };
}
const document={getElementById(id){return elements[id]??=element();},createElement(){return element();}};
const api=vm.runInNewContext(read("js/app.js").replace(/makeClouds\(\);\s*$/, "")+
  ";({MATH_QUESTION_BANK,MATH_QUIZ_VISUALS,prepareMathQuizQuestion,renderMathQuizVisual})",{document});
const {MATH_QUESTION_BANK:bank,MATH_QUIZ_VISUALS:visuals,prepareMathQuizQuestion:prepare,renderMathQuizVisual:render}=api;
const asset=p=>read("assets/math-quiz/"+p).trim();
test("approved math artwork covers 108 mandatory and 51 optional question IDs",()=>{
  assert.equal(Object.keys(visuals).length,159);
  assert.equal(Object.values(visuals).filter(v=>v.mode==="required").length,108);
  assert.equal(Object.values(visuals).filter(v=>v.mode==="optional").length,51);
  for(const [id,v] of Object.entries(visuals)){
    assert.ok(bank.some(q=>q.id===Number(id)),id);
    assert.match(asset(v.asset),/^<svg\b[\s\S]*<\/svg>$/);
    if(v.choices){assert.equal(v.choices.length,4);for(const f of v.choices)assert.match(asset(f),/^<svg\b[\s\S]*<\/svg>$/);}
    if(v.mode==="required")assert.ok(v.stem);
  }
  assert.match(read("index.html"),/id="mathquiz-visual" hidden/);
});
test("every answer stays keyed across every permutation, including illustrated choices",()=>{
  const permutations=a=>a.length?a.flatMap((x,i)=>permutations(a.filter((_,j)=>i!==j)).map(t=>[x,...t])):[[]];
  for(const q of bank)for(const order of permutations([0,1,2,3])){
    const p=prepare(q,order);
    assert.equal(p.options[p.correct_index],q.options[q.correct_index]);
    assert.equal(p.correct_index,order.indexOf(q.correct_index));
    if(visuals[q.id]?.choices)for(let i=0;i<4;i++)assert.equal(p.optionImages[i],visuals[q.id].choices[order[i]]);
    else assert.equal(p.optionImages,null);
  }
});
test("required images are immediate, hints lazy-load, next question resets, and missing images fall back to text",()=>{
  const q=id=>prepare(bank.find(x=>x.id===id),[0,1,2,3]);
  const panel=document.getElementById("mathquiz-visual");
  const scenario=document.getElementById("mathquiz-scenario");
  render(q(53));assert.equal(scenario.hidden,true);assert.equal(panel.hidden,false);assert.equal(panel.children[0].src,"assets/math-quiz/q053.svg");
  panel.children[0].onerror();assert.equal(scenario.hidden,false);assert.equal(panel.hidden,true);
  render(q(1));assert.equal(scenario.hidden,false);const [toggle,img]=panel.children;
  assert.equal(img.src,undefined);assert.equal(img.hidden,true);toggle.onclick();
  assert.equal(img.src,"assets/math-quiz/q001.svg");assert.equal(toggle.attrs["aria-expanded"],"true");toggle.onclick();assert.equal(img.hidden,true);
  render(q(2));assert.equal(panel.hidden,true);assert.equal(panel.children.length,0);assert.equal(scenario.hidden,false);
  render(q(86));assert.equal(panel.hidden,true);assert.equal(scenario.hidden,true);
});

test("KP2027 Year 1 additions have verified answer keys and picture support",()=>{
  const expected=["第六个","7","63","22","17","2 张","三角形","星期五","8 cm","50 张"];
  for(let i=0;i<10;i++){
    const q=bank.find(q=>q.id===206+i);
    assert.equal(q.year,1);assert.equal(q.options[q.correct_index],expected[i]);
    assert.equal(visuals[q.id].mode,[209,210].includes(q.id)?"optional":"required");
    assert.ok(asset(visuals[q.id].asset).length>100);
  }
});

test("the 215 legacy math records remain intact, including all 99 Year 3 questions",()=>{
  const crypto=require("node:crypto");
  const all=bank.filter(q=>q.id<=215);
  assert.equal(all.length,215);
  assert.equal(crypto.createHash("sha256").update(JSON.stringify(all)).digest("hex"),"3782449c5d96326a5ceda030de1e875cdadd31e98252771c817c2f559b98a780");
});
test("both grades reach 100 with 84 original complete questions, and no Year 3 question is added",()=>{
  const newQuestions=bank.filter(q=>q.id>=216);
  assert.equal(newQuestions.length,84);
  assert.equal(newQuestions.filter(q=>q.year===1).length,52);
  assert.equal(newQuestions.filter(q=>q.year===2).length,32);
  for(const q of newQuestions){
    assert.ok(q.scenario_zh && q.question_zh && q.explanation_zh);
    assert.ok(q.correct_index>=0 && q.correct_index<4);
    assert.equal(new Set(q.options).size,4);
  }
  const count=(from,to,mode)=>Object.entries(visuals).filter(([id,v])=>id>=from && id<=to && v.mode===mode).length;
  assert.equal(count(216,267,"required"),32);
  assert.equal(count(216,267,"optional"),2);
  assert.equal(count(268,299,"required"),20);
  assert.equal(count(268,299,"optional"),2);
});
test("new required visuals expose equivalent text if unavailable; optional hints load only after a tap",()=>{
  const q=id=>prepare(bank.find(x=>x.id===id),[0,1,2,3]);
  const panel=document.getElementById("mathquiz-visual");
  const scenario=document.getElementById("mathquiz-scenario");
  for(const id of [153,170,201,203,263,286]){
    const item=q(id);scenario.textContent=item.scenario_zh;render(item);
    const img=panel.children[0];
    assert.equal(scenario.hidden,true);
    assert.equal(img.src,"assets/math-quiz/q"+id+".svg");
    assert.equal(img.alt,item.visual.alt||item.scenario_zh);
    img.onerror();
    assert.equal(scenario.hidden,false);
    assert.equal(scenario.textContent,item.visual.alt||item.scenario_zh);
  }
  render(q(192));const [toggle,img]=panel.children;
  assert.equal(scenario.hidden,false);assert.equal(img.src,undefined);
  toggle.onclick();assert.equal(img.src,"assets/math-quiz/q192.svg");
});
