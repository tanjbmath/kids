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
  ";({MATH_QUESTION_BANK,MATH_QUIZ_VISUALS,MATH_QUIZ_YEAR_TWO_DISPLAY,MATH_QUIZ_YEAR_THREE_DISPLAY,mathQuizPool,prepareMathQuizQuestion,renderMathQuizVisual})",{document});
const {MATH_QUESTION_BANK:bank,MATH_QUIZ_VISUALS:visuals,prepareMathQuizQuestion:prepare,renderMathQuizVisual:render}=api;
const asset=p=>read("assets/math-quiz/"+p).trim();
const beforeY1=new Set([2,3,4,20,36,37,59,65,89,90,121,122,141,148,154,155,166,202,204,249,321,366,367,375,376]);
const untouched=id=>!beforeY1.has(Number(id));
test("original visual mappings outside explicitly revised Year 1 IDs stay intact",()=>{
  assert.equal(Object.keys(visuals).filter(id=>Number(id)<=721&&untouched(id)).length,357);
  assert.equal(Object.entries(visuals).filter(([id,v])=>Number(id)<=721&&untouched(id)&&v.mode==="required").length,307);
  assert.equal(Object.entries(visuals).filter(([id,v])=>Number(id)<=721&&untouched(id)&&v.mode==="optional").length,50);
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
    const guideLabels={255:["A","B","C","D"],343:["A","B","C","D"]};
    const y3=api.MATH_QUIZ_YEAR_THREE_DISPLAY[q.id];
    assert.deepEqual(Array.from(p.options),order.map(i=>(y3?.options||guideLabels[q.id]||visuals[q.id]?.labels||q.options)[i]));
    assert.equal(p.correct_index,order.indexOf(y3?.correct ?? q.correct_index));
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
  render(q(6));assert.equal(panel.hidden,true);assert.equal(panel.children.length,0);assert.equal(scenario.hidden,false);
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

test("early legacy math records outside authorized Year 1 revisions remain intact",()=>{
  const crypto=require("node:crypto");
  const all=bank.filter(q=>q.id<=215&&untouched(q.id));
  assert.equal(all.length,196);
  assert.equal(crypto.createHash("sha256").update(JSON.stringify(all)).digest("hex"),"170f544446b13d499d2bb2ced3032fc0840d608d21eb94d4cfa9398d7605fbc8");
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
    assert.equal(img.src,"assets/math-quiz/"+(api.MATH_QUIZ_YEAR_THREE_DISPLAY[id]?.visual?.asset||"q"+id+".svg"));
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

test("previous 304 entries are protected outside authorized Year 1 revisions",()=>{
 const crypto=require("node:crypto");
 const previous=bank.filter(q=>q.id<=304&&untouched(q.id));
 assert.equal(previous.length,284);
 assert.equal(crypto.createHash("sha256").update(JSON.stringify(previous)).digest("hex"),"396ec120bad34360eaf7de74f57c04476b29828e4ad35a07b1ea11bd0d6d4c65");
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

test("every unrevised question and visual from the preceding release remains identical",()=>{
 const crypto=require("node:crypto");
 const hash=value=>crypto.createHash("sha256").update(JSON.stringify(value)).digest("hex");
 assert.equal(hash(bank.filter(q=>untouched(q.id)&&!(q.id>=722&&q.id<=821))),"8c7576c0b327b8a316054e6469cdf5befe9ef63ed32d9d694d944f244af2c22e");
 assert.equal(hash(Object.fromEntries(Object.entries(visuals).filter(([id])=>untouched(id)&&!(id>=722&&id<=821)))),"870cb1f057760e71ca6bb329a1d95b49340c45a4b18d8bbb627b16ad367d0520");
});
test("all three Standards gain exactly 100 new questions with 80 meaningful picture mappings",()=>{
 assert.equal(bank.length,1021);
 assert.equal(new Set(bank.map(q=>q.id)).size,1021);
 assert.equal(Object.keys(visuals).length,612);
 const drawings=new Set();
 for(const [year,total,first] of [[1,300,722],[2,330,822],[3,391,922]]){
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
   assert.equal(panel.children[0].src,"assets/math-quiz/"+prepared.visual.asset);
   panel.children[0].onerror();
   assert.equal(panel.hidden,true);
   assert.equal(scenario.hidden,false);
   assert.equal(scenario.textContent,prepared.visual.alt);
  }
 }
 assert.equal(drawings.size,240);
});

test("each new question has an explicit KPM learning-standard reference",()=>{
 const mapping=JSON.parse(read("docs/math-quiz-standards.json"));
 assert.equal(Object.keys(mapping).length,300);
 for(const q of bank.filter(q=>q.id>=722)){
  const standard=mapping[q.id];
  const codes=Array.isArray(standard)?standard:[standard];
  assert.ok(codes.length);
  for(const code of codes)assert.match(code,/^\d+\.\d+\.\d+$/);
 }
 assert.ok(bank.filter(q=>q.id>=922 && q.topic==="坐标" && visuals[q.id]).length>=5);
});

test("exactly the documented Standard 1 legacy IDs were revised; legacy count stays at 200",()=>{
 const mapping=JSON.parse(read("docs/math-quiz-year1-legacy-map.json"));
 const log=JSON.parse(read("docs/math-quiz-year1-replacements.json"));
 assert.equal(Object.keys(mapping).length,200);
 assert.deepEqual(Object.keys(log).map(Number),[...beforeY1]);
 assert.equal(bank.filter(q=>q.year===1&&q.id<=721).length,200);
 for(const q of bank.filter(q=>q.year===1&&q.id<=721)){
  assert.match(mapping[q.id],/^\d+\.\d+\.\d+$/);
  if(log[q.id])assert.equal(mapping[q.id],log[q.id].code);
 }
 for(const id of [249,321])assert.match(visuals[id].stem,/上午/);
});

test("Year 1 reading refresh preserves the entire canonical math bank",()=>{
  const crypto=require("node:crypto");
  const hash=value=>crypto.createHash("sha256").update(value).digest("hex");
  assert.equal(hash(JSON.stringify(bank)), "7f42a70a8395f34d4762ad76d18d08ade7153cd306309d53bcbfa8d4cbeb3223");
  const question=id=>bank.find(x=>x.id===id);
  const scenario=document.getElementById("mathquiz-scenario");
  const panel=document.getElementById("mathquiz-visual");
  for(const id of [65,154,255,343,819,820]){
    const item=prepare(question(id),[2,0,3,1]);
    assert.equal(item.visual.mode,"required");
    assert.match(asset(item.visual.asset),/^<svg\b[\s\S]*<\/svg>$/);
    render(item);
    assert.equal(scenario.hidden,true);
    assert.equal(panel.children[0].src,"assets/math-quiz/y1-guide-q"+id+".svg");
    panel.children[0].onerror();
    assert.equal(scenario.hidden,false);
    assert.equal(scenario.textContent,item.visual.alt);
  }
  const number=prepare(question(218),[0,1,2,3]);
  assert.equal(number.visual,null);
  assert.equal(number.scenario_zh,"");
  assert.equal(number.question_zh,"“十八”用数字怎么写？");
  render(number);
  assert.equal(scenario.hidden,true);
  assert.equal(panel.hidden,true);
  render(prepare(question(1),[0,1,2,3]));
  assert.equal(scenario.hidden,false,"next question restores its visible scenario");
  assert.equal(panel.children[1].src,undefined,"existing hint stays lazy");
});

test("Year 2 reading audit shortens all 40 longer items and keeps the original keys",()=>{
  const chars=s=>[...(s||"").replace(/[^\p{L}\p{N}]/gu,"")].length;
  const yearTwo=bank.filter(q=>q.year===2);
  const originalLength=q=>chars(visuals[q.id]?.stem||q.question_zh)+(visuals[q.id]?.mode==="required"?0:chars(q.scenario_zh));
  const longer=yearTwo.filter(q=>originalLength(q)>=30);
  assert.equal(longer.length,40);
  assert.equal(Object.values(api.MATH_QUIZ_YEAR_TWO_DISPLAY).filter(q=>q.stem).length,73);
  for(const raw of longer){
    const q=prepare(raw,[2,0,3,1]);
    const length=chars(q.question_zh)+(q.visual?.mode==="required"?0:chars(q.scenario_zh));
    assert.ok(length<originalLength(raw),raw.id+" did not shorten");
    assert.equal(q.options[q.correct_index],raw.options[raw.correct_index]);
  }
});
test("Year 2 guides load and fall back on errors, keeping the fraction guide optional",()=>{
  const q=id=>prepare(bank.find(q=>q.id===id),[0,1,2,3]);
  const panel=document.getElementById("mathquiz-visual");
  const scenario=document.getElementById("mathquiz-scenario");
  const idToAnswer={93:"红色",94:"羽毛球",97:"19",98:"15",119:"蓝色",120:"15",168:"苹果",454:"大于 1 m",457:"少于 2 L",268:"326"};
  for(const [id,expected] of Object.entries(idToAnswer)){
    const v=q(Number(id));
    assert.equal(v.options[v.correct_index],expected);
    assert.equal(v.visual.mode,"required");
    assert.equal(v.visual.asset,id==="268"?"q268.svg":"y2-guide-q"+id+".svg");
    assert.match(asset(v.visual.asset),/^<svg\b[\s\S]*<\/svg>$/);
    render(v);
    assert.equal(scenario.hidden,true);
    assert.ok(panel.children[0].src.endsWith(v.visual.asset));
    panel.children[0].onerror();
    assert.equal(panel.hidden,true);
    assert.equal(scenario.hidden,false);
    assert.equal(scenario.textContent,v.visual.alt);
  }
  const v=q(907);
  assert.equal(v.visual.mode,"optional");
  assert.equal(v.options[v.correct_index],"弟弟");
  render(v);
  assert.equal(scenario.hidden,false);
  const [toggle,img]=panel.children;
  assert.equal(img.src,undefined);
  toggle.onclick();
  assert.match(img.src,/y2-guide-q907\.svg$/);
  img.onerror();
  assert.equal(scenario.textContent,v.visual.alt);
  assert.equal(scenario.hidden,false);
});
test("tallies describe five marks per complete 正 and keep their marked answer",()=>{
  for(const [id,n] of [[95,19],[96,11]]){
    const raw=bank.find(q=>q.id===id);
    const q=prepare(raw,[0,1,2,3]);
    assert.equal(q.options[q.correct_index],String(n));
    assert.match(q.explanation_zh,/一个完整的“正”字代表 5 个/);
    assert.ok(q.explanation_zh.includes("一共是 "+n+" 个"));
    assert.equal((asset(q.visual.asset).match(/<line /g)||[]).length,n);
  }
});

test("Year 3 revisions retain IDs, scope corrections and independently checked keys",()=>{
  const grades=bank.reduce((m,q)=>(m[q.year]=(m[q.year]||0)+1,m),{});
  assert.deepEqual(grades,{1:300,2:330,3:391});
  assert.equal(new Set(bank.map(q=>q.id)).size,1021);
  const answers={18:"258",19:"410",30:"0.60 kg",31:"0.66",34:"1/4",35:"3/6",104:"24",106:"0.47 L",107:"2/3",128:"18",138:"3/10",164:"9 条",190:"35",194:"1/4",200:"25%"};
  for(const [id,key] of Object.entries(answers)){
    const p=prepare(bank.find(q=>q.id===+id),[3,2,1,0]);
    assert.equal(p.options[p.correct_index],key,id);
  }
  assert.ok(api.mathQuizPool("3","理财与RM货币").some(q=>q.id===196));
  const coordinates=api.mathQuizPool("3","坐标").map(q=>q.id);
  for(let i=591;i<=596;i++)assert.ok(coordinates.includes(i),i);
  for(const [id,x] of Object.entries(api.MATH_QUIZ_YEAR_THREE_DISPLAY)){
    assert.ok(bank.some(q=>q.id===Number(id)&&q.year===3),id);
    if(x.visual){assert.match(asset(x.visual.asset),/^<svg\b[\s\S]*<\/svg>$/);assert.ok(x.visual.alt,id);}
  }
  const oct=prepare(bank.find(q=>q.id===1018),[0,1,2,3]);
  assert.equal(oct.visual.mode,"required");
  assert.equal(oct.options[oct.correct_index],"8 条");
  assert.match(asset(oct.visual.asset),/<polygon/);
  assert.doesNotMatch(asset(oct.visual.asset),/<line\b|<path\b/);
});

test("Year 3 zoom is offered for loaded diagrams, without loading a hidden hint",()=>{
  const q=id=>prepare(bank.find(x=>x.id===id),[0,1,2,3]);
  const panel=document.getElementById("mathquiz-visual");
  render(q(194));const [hint,img,zoom]=panel.children;
  assert.equal(img.src,undefined);assert.equal(zoom.hidden,true);
  hint.onclick();assert.match(img.src,/q194\.svg$/);img.naturalWidth=420;img.onload();
  assert.equal(zoom.hidden,false);
  hint.onclick();assert.equal(zoom.hidden,true);
  render(q(1018));const [required,requiredZoom]=panel.children;
  assert.match(required.src,/y3-guide-q1018\.svg$/);required.onload();
  assert.equal(requiredZoom.hidden,false);
});
