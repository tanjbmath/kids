"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm");
const fs=require("node:fs"),path=require("node:path");
const crypto=require("node:crypto");
const root=path.join(__dirname,"..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const dir="assets/picture-pals";
const langs=["en","ms","zh"];
function setup(){
 const ctx=vm.createContext({window:{}});
 vm.runInContext(read(dir+"/bank.js"),ctx);
 return ctx;
}
test("Picture Pals has 200 valid and illustrated questions in each language",()=>{
 const {PICTURE_PALS_BANK:b,PICTURE_PALS_SCENES:s}=setup().window;
 assert.deepEqual(Object.keys(b),langs);
 assert.equal(Object.keys(s).length,200);
 const images=Object.keys(s).map(scene=>fs.readFileSync(path.join(root,dir,"art",scene+".webp")));
 assert.equal(new Set(images.map(buf=>crypto.createHash("sha256").update(buf).digest("hex"))).size,200);
 for(const k of langs){
  const rows=b[k],ids=new Set(),sceneCounts=new Map(),groupCounts=new Map(),prompts=new Set();
  assert.equal(rows.length,200);
  for(const q of rows){
   assert.ok(!ids.has(q.id));ids.add(q.id);
   const p=q.scene+"|"+q.prompt.toLocaleLowerCase();
   assert.ok(!prompts.has(p));prompts.add(p);
   assert.equal(new Set(q.choices).size,3);
   assert.equal(q.choices.filter(c=>c===q.answer).length,1);
   assert.ok(q.prompt.trim()&&q.explanation.trim()&&q.hint.trim());
   assert.ok(s[q.scene][k].trim());
   const bytes=fs.readFileSync(path.join(root,dir,"art",q.scene+".webp"));
   assert.ok(bytes.length>1000&&bytes.subarray(8,12).toString()==="WEBP");
   sceneCounts.set(q.scene,(sceneCounts.get(q.scene)||0)+1);
   groupCounts.set(q.group,(groupCounts.get(q.group)||0)+1);
  }
  assert.equal(sceneCounts.size,200);
  assert.ok([...sceneCounts.values()].every(n=>n===1));
  assert.equal([...groupCounts.keys()].filter(k=>!k.startsWith("field-")).length,25);
  assert.ok([...groupCounts].filter(([k])=>!k.startsWith("field-")).every(([,n])=>n===4));
  assert.equal(rows.filter(q=>q.scene.startsWith("field-notes-")).length,100);
 }
 assert.equal(b.en.find(q=>q.prompt==="Where is the ball?").answer,"under");
 assert.equal(b.ms.find(q=>q.prompt==="Apakah yang Sara buat?").answer,"membaca");
 assert.equal(b.zh.find(q=>q.prompt==="两___书。").answer,"本");
});
test("Five-card rounds reach every question without duplicates in the first deck",()=>{
 const ctx=setup();
 class E{constructor(){this.children=[];this.attrs={};}
   addEventListener(){}
   setAttribute(k,v){this.attrs[k]=v;}
   getAttribute(k){return this.attrs[k];}
   replaceChildren(...b){this.children=b;}
   focus(){}
 }
 const els=new Map();
 ctx.document={getElementById:id=>{if(!els.has(id))els.set(id,new E());return els.get(id);},createElement:()=>new E(),querySelectorAll:()=>[],documentElement:{}};
 ctx.SpeechSynthesisUtterance=function(){};
 const g=read(dir+"/game.js"),tag='render();\nsendToLumvee({type:"ready"});\n})();';
 assert.ok(g.includes(tag));
 vm.runInContext(g.replace(tag,"window.test={games,draw,answer,render};render();\n})();"),ctx);
 const {games,draw}=ctx.window.test;
 for(const l of langs){
  games[l].deck=[];games[l].round=[];
  const seen=[],pictures=[];
  for(let i=0;i<41;i++){
   draw(l);
   const round=games[l].round;
   assert.equal(round.length,5);
   assert.equal(new Set(round.map(q=>q.id)).size,5);
   if(i<15) assert.equal(new Set(round.map(q=>q.group)).size,5);
   pictures.push(...round.map(q=>q.scene));
   seen.push(...round.map(q=>q.id));
  }
  assert.equal(new Set(seen.slice(0,200)).size,200);
  assert.equal(new Set(pictures.slice(0,200)).size,200);
 }
});
test("Picture Pal is a Words house card without replacing any existing destination",()=>{
 const home=read("index.html"),game=read(dir+"/index.html");
 assert.match(home,/<a class="house-card" data-house="picture-pal" data-subject="Words" href="assets\/picture-pals\/index\.html">/);
 assert.match(home,/<strong>Picture Pal<\/strong>/);
 assert.match(game,/<h1>Picture Pal<\/h1>/);
 assert.doesNotMatch(home,/picture-pals-entry/);
 const sprite=fs.readFileSync(path.join(root,"assets/forest-town/buildings/picture-pal-home.webp"));
 assert.ok(sprite.length>1000 && sprite.length<80000 && sprite.subarray(8,12).toString()==="WEBP");
 assert.equal((home.match(/class="house-card"/g)||[]).length,7);
 assert.match(game,/<a class="home-button" id="done-home" href="\.\.\/\.\.\/\?picture-pal=return"/);
 assert.match(game,/game\.js\?v=/);
 assert.doesNotMatch(game,/firebase|firestore|leaderboard/i);
});


test("Lumvee Picture Pal reports a scored five-picture round without sending account data",()=>{
 const ctx=setup(),sent=[],els=new Map();
 const fake=()=>({textContent:"",attrs:{},children:[],classList:{add(){}},replaceChildren(...next){this.children=next;},setAttribute(k,v){this.attrs[k]=v;},getAttribute(k){return this.attrs[k];},addEventListener(){},focus(){}});
 ctx.window.parent={postMessage(message){sent.push(JSON.parse(JSON.stringify(message)));}};
 ctx.window.location={search:"?embed=lumvee"};
 ctx.URLSearchParams=URLSearchParams;
 ctx.document={body:fake(),documentElement:{},getElementById:id=>{if(!els.has(id))els.set(id,fake());return els.get(id);},createElement:fake,querySelectorAll:()=>[]};
 const script=read(dir+"/game.js").replace('sendToLumvee({type:"ready"});','window.test={games,answer};sendToLumvee({type:"ready"});');
 vm.runInContext(script,ctx);
 assert.deepEqual(sent,[{channel:"lumvee-learning-house",type:"ready"}]);
 const {games,answer}=ctx.window.test;
 const next=els.get("next").onclick;
 for(const [n,q] of games.en.round.entries()){
  if(n===0){
   answer(q.choices.findIndex(s=>s!==q.answer));
   next();
   assert.equal(games.en.step,0);
   assert.equal(sent.length,1);
  }
  answer(q.choices.indexOf(q.answer));
  next();
 }
 next(); // Duplicate Finish cannot send another result.
 assert.deepEqual(sent[1],{channel:"lumvee-learning-house",type:"entry-result",activity:"picture-pal",tier:"year-one",score:90,completed:true,answered:5,language:"en"});
 assert.equal(sent.length,2);
 els.get("done-home").onclick({preventDefault(){}});
 assert.equal(sent[2].type,"close");
});

test("the Mixed card draws five pictures across all three languages and leaves the single-language cards alone",()=>{
 const ctx=setup();
 class E{constructor(){this.children=[];this.attrs={};}
   addEventListener(){}
   setAttribute(k,v){this.attrs[k]=v;}
   getAttribute(k){return this.attrs[k];}
   replaceChildren(...b){this.children=b;}
   focus(){}
 }
 const els=new Map();
 ctx.document={getElementById:id=>{if(!els.has(id))els.set(id,new E());return els.get(id);},createElement:()=>new E(),querySelectorAll:()=>[],documentElement:{}};
 ctx.SpeechSynthesisUtterance=function(){};
 const g=read(dir+"/game.js"),tag='render();\nsendToLumvee({type:"ready"});\n})();';
 assert.ok(g.includes(tag));
 vm.runInContext(g.replace(tag,"window.test={games,draw,cardLang,mixedPattern};render();\n})();"),ctx);
 const {games,draw,mixedPattern}=ctx.window.test;

 // The card exists on the page and in the game state.
 assert.match(read(dir+"/index.html"),/data-lang="mixed"[^>]*>Mixed</);
 assert.ok(games.mixed);

 for(let i=0;i<200;i++){
  const pattern=mixedPattern();
  assert.equal(pattern.length,5);
  assert.equal(new Set(pattern).size,3);
  for(let j=1;j<pattern.length;j++)assert.notEqual(pattern[j],pattern[j-1]);
 }

 for(let round=0;round<40;round++){
  draw("mixed");
  const mixed=games.mixed.round;
  assert.equal(mixed.length,5);
  assert.equal(new Set(mixed.map(q=>q.lang)).size,3,"every mixed round uses all three languages");
  assert.equal(new Set(mixed.map(q=>q.id)).size,5,"no repeated question in a round");
  assert.equal(new Set(mixed.map(q=>q.scene)).size,5,"no repeated picture in a round");
  for(let j=1;j<mixed.length;j++)assert.notEqual(mixed[j].lang,mixed[j-1].lang);
  for(const q of mixed){
   const own=ctx.window.PICTURE_PALS_BANK[q.lang].find(row=>row.id===q.id);
   assert.ok(own,"the question comes from its own language bank");
   assert.equal(q.prompt,own.prompt);
   assert.deepEqual([...q.choices].sort(),[...own.choices].sort());
  }
 }

 // A single-language card still draws only from its own bank.
 for(const code of langs){
  games[code].deck=[];games[code].round=[];
  draw(code);
  assert.equal(games[code].round.length,5);
  assert.ok(games[code].round.every(q=>!q.lang||q.lang===code));
  assert.ok(games[code].round.every(q=>ctx.window.PICTURE_PALS_BANK[code].some(row=>row.id===q.id)));
 }
});
