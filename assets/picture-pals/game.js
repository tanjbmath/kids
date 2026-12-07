(function(){
'use strict';
const bank=window.PICTURE_PALS_BANK;
const sceneNames=window.PICTURE_PALS_SCENES;
const prefix="./art/";
const refreshedArtwork = /^(?:ball|reading|books|[a-f][1-4])-[234]$/;
function pictureSource(language, scene){
 if(language==="ms" || language==="zh") return prefix+language+"/"+scene+".webp";
 return prefix+scene+".webp"+(refreshedArtwork.test(scene)?"?v=picture-scenes-2":"");
}
const roundSize=5;
const embedded = window.parent && window.parent !== window &&
  new URLSearchParams(window.location.search).get("embed") === "lumvee";
function sendToLumvee(payload){
 if(embedded) window.parent.postMessage({channel:"lumvee-learning-house",...payload},"*");
}
if(embedded) document.body.classList.add("picture-pal-embed");
const ui={
 en:{badge:"YEAR 1",subtitle:"Look, listen, then pick a word.",picture:"Picture",listen:"Listen",next:"Next picture",finish:"Finish",again:"Play again",correct:"You found it!",wrong:"Try again. ",pick:"Pick the word that fits.",done:"You did it!",doneCopy:"You explored five pictures!",home:"MiniSTEP home",back:"Back to Home",lumvee:"Back to Lumvee"},
 ms:{badge:"TAHUN 1",subtitle:"Lihat, dengar, kemudian pilih.",picture:"Gambar",listen:"Dengar",next:"Gambar seterusnya",finish:"Tamat",again:"Main semula",correct:"Betul!",wrong:"Cuba lagi. ",pick:"Pilih perkataan yang sesuai.",done:"Syabas!",doneCopy:"Kamu sudah meneroka lima gambar!",home:"Laman utama MiniSTEP",back:"Kembali ke laman utama",lumvee:"Kembali ke Lumvee"},
 zh:{badge:"一年级",subtitle:"看一看，听一听，选一选。",picture:"图片",listen:"听一听",next:"下一张图",finish:"完成",again:"再玩一次",correct:"答对了！",wrong:"再试一试。",pick:"选出合适的词。",done:"你完成了！",doneCopy:"你看完了五张图，真棒！",home:"回到 MiniSTEP 主页",back:"返回主页",lumvee:"返回 Lumvee"}
};
const get=id=>document.getElementById(id);
const games=Object.fromEntries(Object.keys(ui).map(k=>[k,{deck:[],round:[],step:0,wrong:-1,solved:false,ending:false,score:0}]));
let lang="en";
function shuffled(a){
 const b=a.slice();
 for(let i=b.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [b[i],b[j]]=[b[j],b[i]];
 }
 return b;
}
function draw(k){
 const game=games[k], opened=[], scenes=new Set();
 const avoid=new Set(game.round.map(r=>r.id));
 while(opened.length<roundSize){
  if(!game.deck.length){
   const fresh=shuffled(bank[k]);
   game.deck=fresh.filter(r=>!avoid.has(r.id)).concat(fresh.filter(r=>avoid.has(r.id)));
  }
  // Prefer different scene families without dropping deferred cards from the deck.
  const i=game.deck.findIndex(r=>!scenes.has(r.group));
  const [q]=game.deck.splice(i<0?0:i,1);
  opened.push({...q,choices:shuffled(q.choices)});
  scenes.add(q.group);avoid.add(q.id);
 }
 Object.assign(game,{round:opened,step:0,wrong:-1,solved:false,ending:false,score:0});
}
function render(){
 const t=ui[lang], g=games[lang];
 if(!g.round.length)draw(lang);
 const q=g.round[g.step];
 document.documentElement.lang=lang==="zh"?"zh-Hans":lang;
 for(const [id,label] of [["badge",t.badge],["subtitle",t.subtitle],["listen-label",t.listen],["done-title",t.done],["done-copy",t.doneCopy],["restart",t.again],["home-link",embedded?t.lumvee:t.home],["done-home-label",embedded?t.lumvee:t.back]])get(id).textContent=label;
 document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));
 get("turn").hidden=g.ending;get("done").hidden=!g.ending;get("home-note").hidden=g.ending;
 if(g.ending)return;
 get("progress").textContent=t.picture+" "+(g.step+1)+" / "+g.round.length;
 get("steps").replaceChildren(...g.round.map((_,i)=>{
  const x=document.createElement("i");
  x.className=i<g.step||i===g.step&&g.solved?"done":i===g.step?"current":"";
  return x;
 }));
 get("prompt").textContent=q.prompt;
 const img=get("picture");
 const nextSrc=pictureSource(lang,q.scene);
 if(img.getAttribute("src")!==nextSrc)img.src=nextSrc;
 img.alt=sceneNames[q.scene][lang];
 const choices=get("choices");
 choices.className="choices"+(q.choices.some(w=>Array.from(w).length>=(lang==="zh"?6:9))?" long":"");
 choices.replaceChildren(...q.choices.map((word,i)=>{
  const b=document.createElement("button");
  b.type="button";b.className="choice";
  if(g.solved && word===q.answer)b.classList.add("hit");
  if(g.wrong===i)b.classList.add("try");
  b.disabled=g.solved;b.textContent=word;
  b.addEventListener("click",()=>answer(i));return b;
 }));
 const fb=get("feedback");
 fb.className="feedback"+(g.solved?" hit":g.wrong>=0?" try":"");
 fb.textContent=g.solved?"✓ "+t.correct+" "+q.explanation:g.wrong>=0?t.wrong+q.hint:t.pick;
 get("next").hidden=!g.solved;
 get("next").textContent=g.step===g.round.length-1?t.finish:t.next;
 get("listen").hidden=!("speechSynthesis" in window);
}
function answer(i){
 const g=games[lang],q=g.round[g.step];
 if(g.solved||g.ending)return;
 if(q.choices[i]===q.answer){
  if(embedded) g.score+=g.wrong<0?20:10;
  g.solved=true;g.wrong=-1;
 }
 else g.wrong=i;
 render();
 if(g.solved)get("next").focus({preventScroll:true});
 else get("choices").children[i]?.focus({preventScroll:true});
}
get("next").onclick=()=>{
 const g=games[lang];
 if(!g.solved||g.ending)return;
 if(g.step===g.round.length-1){
  g.ending=true;render();get("done-title").focus();
  sendToLumvee({type:"entry-result",activity:"picture-pal",tier:"year-one",score:g.score,
    completed:true,answered:g.round.length,language:lang});
  return;
 }
 g.step++;g.solved=false;g.wrong=-1;render();get("prompt").focus({preventScroll:true});
};
get("restart").onclick=()=>{draw(lang);render();get("prompt").focus({preventScroll:true});};
get("listen").onclick=()=>{
 if(!("speechSynthesis" in window))return;
 const g=games[lang],q=g.round[g.step];
 const speech=new SpeechSynthesisUtterance(g.solved?q.explanation:q.prompt.replace(/_+/g,"…"));
 speech.lang={en:"en-MY",ms:"ms-MY",zh:"zh-CN"}[lang];
 const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith(lang));
 if(voice)speech.voice=voice;
 speech.rate=.88;
 speechSynthesis.cancel();speechSynthesis.speak(speech);
};
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{
 if(lang===b.dataset.lang)return;
 lang=b.dataset.lang;
 window.speechSynthesis?.cancel();render();
});
if(embedded){
 for(const id of ["home-link","done-home"]) get(id).onclick=event=>{
  event.preventDefault();window.speechSynthesis?.cancel();sendToLumvee({type:"close"});
 };
}
render();
sendToLumvee({type:"ready"});
})();

