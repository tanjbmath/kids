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
test("approved math artwork covers 319 mandatory and 51 optional question IDs",()=>{
  assert.equal(Object.keys(visuals).filter(id=>Number(id)<=721).length,370);
  assert.equal(Object.entries(visuals).filter(([id,v])=>Number(id)<=721&&v.mode==="required").length,319);
  assert.equal(Object.entries(visuals).filter(([id,v])=>Number(id)<=721&&v.mode==="optional").length,51);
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
test("previous expansion brought Years 1–3 to 200, 230 and 291",()=>{
  const newQuestions=bank.filter(q=>q.id>=216&&q.id<=721);
  assert.equal(newQuestions.length,506);
  assert.equal(newQuestions.filter(q=>q.year===1).length,152);
  assert.equal(newQuestions.filter(q=>q.year===2).length,162);
  assert.equal(newQuestions.filter(q=>q.year===3).length,192);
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

test("new Standard 1 money pictures show the exact denominations the questions count",()=>{
  const seen=new Set();
  for(let id=300;id<=304;id++){
    const q=bank.find(q=>q.id===id);
    const v=visuals[id];
    assert.equal(q.year,1);
    assert.equal(q.topic,"理财与RM货币");
    assert.equal(v.mode,"required");
    assert.equal(v.alt,q.scenario_zh);
    const counts=Array.from(asset(v.asset).matchAll(/data-value="(\d+)"/g),m=>Number(m[1]));
    assert.ok(counts.length>=2&&counts.length<=5);
    const correct=q.options[q.correct_index];
    const coin=correct.endsWith(" sen");
    for(const value of counts)assert.ok((coin?[5,10,20,50]:[1,5,10]).includes(value));
    const denom=(n)=>coin?n+" sen":"RM"+n;
    const total=counts.reduce((a,b)=>a+b,0);
    assert.ok(total<=(coin?100:10));
    assert.equal(correct,denom(total));
    assert.ok(q.scenario_zh.includes(counts.map(denom).join("、")));
    const key=(coin?"sen:":"RM:")+counts.slice().sort((a,b)=>a-b).join(",");
    assert.ok(!seen.has(key));
    seen.add(key);
  }
});

test("topic expansion leaves every one of the previous 304 prompts and answer keys intact",()=>{
 const crypto=require("node:crypto");
 const previous=bank.filter(q=>q.id<=304);
 assert.equal(previous.length,304);
 assert.equal(crypto.createHash("sha256").update(JSON.stringify(previous)).digest("hex"),"c207bcfd1d4b5ea1c41f706b434c6008e3acf9e48fde9edeed45762b5491d0a1");
 for(const [y,start,end] of [[1,305,380],[2,381,490],[3,491,662]]) {
  const pool=bank.filter(q=>q.id>=start && q.id<=end);
  assert.equal(pool.length,end-start+1);
  assert.ok(pool.every(q=>q.year===y));
 }
});

test("new basic operations have correct answers and stay in each standard’s number range",()=>{
  const number=s=>Number(s.replace(/\s/g,""));
  const added=bank.filter(q=>q.id>=663&&q.id<=721);
  assert.equal(added.length,59);
  const specs={1:{count:19,limit:30,topic:"整数与基本运算",ops:["+","−"]},2:{count:20,limit:1000,topic:"整数与基本运算",ops:["+","−","×","÷"]},3:{count:20,limit:10000,topic:"基本运算",ops:["+","−","×","÷"]}};
  for(const [yearText,spec] of Object.entries(specs)){
    const year=Number(yearText);
    const group=added.filter(q=>q.year===year);
    assert.equal(group.length,spec.count);
    assert.equal(bank.filter(q=>q.id<=721&&q.year===year&&q.topic===spec.topic).length,50);
    const used=new Set(),operators=new Set();
    for(const q of group){
      assert.equal(q.topic,spec.topic);
      assert.equal(visuals[q.id],undefined,"these questions do not need an illustration");
      const m=q.explanation_zh.match(/^([\d ]+) ([+−×÷]) ([\d ]+) = ([\d ]+)。$/);
      assert.ok(m,q.explanation_zh);
      const a=number(m[1]),op=m[2],b=number(m[3]),shown=number(m[4]);
      assert.ok(spec.ops.includes(op));
      operators.add(op);
      const value=op==="+"?a+b:op==="−"?a-b:op==="×"?a*b:a/b;
      assert.ok(Number.isInteger(value)&&value>=0&&Math.max(a,b,value)<=spec.limit);
      assert.equal(shown,value);
      assert.equal(number(q.options[q.correct_index]),value);
      assert.equal(new Set(q.options.map(number)).size,4);
      if(year===2&&(op==="×"||op==="÷"))assert.ok((op==="×"?a<=9:value<=9)&&b<=9);
      if(year===3&&(op==="×"||op==="÷"))assert.ok(b<=9||[10,100,1000].includes(b));
      const args=op==="+"||op==="×"?[a,b].sort((x,y)=>x-y):[a,b];
      const key=op+args.join(":");
      assert.ok(!used.has(key));used.add(key);
    }
    assert.equal(operators.size,spec.ops.length);
  }
});

test("all original Math Quiz questions and visual mappings are byte-equivalent as data",()=>{
 const crypto=require("node:crypto");
 const hash=value=>crypto.createHash("sha256").update(JSON.stringify(value)).digest("hex");
 assert.equal(hash(bank.filter(q=>q.id<=721)),"17b1329f802497976a4dfe203f1bc3755dabaf460d111c25bf90fe882698f82d");
 assert.equal(hash(Object.fromEntries(Object.entries(visuals).filter(([id])=>Number(id)<=721))),"081695bdaac048038adfd93512cfc5ec05062d33f7c103ab30aa506696a15367");
});
test("Standards 2 and 3 gain exactly 100 new questions with 80 meaningful picture mappings",()=>{
 assert.equal(bank.length,921);
 assert.equal(new Set(bank.map(q=>q.id)).size,921);
 assert.equal(Object.keys(visuals).length,530);
 const drawings=new Set();
 for(const [year,total,first] of [[2,330,822],[3,391,922]]){
  const rows=bank.filter(q=>q.year===year);
  assert.equal(rows.length,total);
  const fresh=rows.filter(q=>q.id>=first&&q.id<first+100);
  assert.equal(fresh.length,100);
  assert.equal(fresh.filter(q=>visuals[q.id]).length,80);
  for(const q of fresh){
   assert.ok(q.scenario_zh&&q.question_zh&&q.explanation_zh);
   assert.equal(new Set(q.options).size,4);
   assert.ok(q.options[q.correct_index]);
   const visual=visuals[q.id];
   if(!visual)continue;
   assert.equal(visual.mode,"required");
   assert.equal(visual.stem,q.question_zh);
   assert.ok(visual.alt);
   const svg=asset(visual.asset);
   assert.match(svg,/^<svg\b[^>]*viewBox="0 0 560 240"[\s\S]*<\/svg>$/);
   assert.ok(!drawings.has(svg),"distinct inline data drawing for "+q.id);
   drawings.add(svg);
   const prepared=prepare(q,[1,3,2,0]);
   render(prepared);
   const panel=document.getElementById("mathquiz-visual");
   const scenario=document.getElementById("mathquiz-scenario");
   assert.equal(panel.hidden,false);
   assert.equal(panel.children[0].src,"assets/math-quiz/"+visual.asset);
   panel.children[0].onerror();
   assert.equal(panel.hidden,true);
   assert.equal(scenario.hidden,false);
   assert.equal(scenario.textContent,visual.alt);
  }
 }
 assert.equal(drawings.size,160);
});

test("each new question has an explicit KPM learning-standard reference",()=>{
 const mapping=JSON.parse(read("docs/math-quiz-standards.json"));
 assert.equal(Object.keys(mapping).length,200);
 for(const q of bank.filter(q=>q.id>=722)){
  const standard=mapping[q.id];
  const codes=Array.isArray(standard)?standard:[standard];
  assert.ok(codes.length);
  for(const code of codes)assert.match(code,/^\d+\.\d+\.\d+$/);
 }
 assert.ok(bank.filter(q=>q.id>=922 && q.topic==="坐标" && visuals[q.id]).length>=5);
});

test("the Standard 1 expansion is intentionally absent from this release",()=>{
 assert.equal(bank.filter(q=>q.year===1).length,200);
 assert.ok(!bank.some(q=>q.id>=722 && q.id<=821));
 assert.ok(!Object.keys(visuals).some(id=>+id>=722 && +id<=821));
});
