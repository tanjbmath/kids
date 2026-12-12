/* Foxwood Village collectibles: the collection sheet, the reward card and the
   placement controls. All earning rules live in village-collectibles.js and all
   saving lives in firebase.js; this file only shows them and asks for changes. */
(function(){
"use strict";
const $=id=>document.getElementById(id);
const RARITY_LABEL={common:"Common",uncommon:"Uncommon",rare:"Rare"};
const THUMB_ROOT="assets/forest-town/collectibles/thumbs/";
const queue=[];
let showing=false, pendingOwner=null, placing=null, picked=null, cachedState=null;

function rules(){return window.WAVillage||null;}
function currentState(){
  const api=window.WAStudent;
  if(api&&typeof api.village==="function") return api.village();
  return null;
}
function owner(){
  const api=window.WAStudent;
  return api&&typeof api.villageOwner==="function"?api.villageOwner():null;
}
function escapeHtml(value){
  return String(value==null?"":value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function thumb(item){
  const src=THUMB_ROOT+item.id+".png";
  return '<img class="village-thumb" src="'+src+'" alt="" loading="lazy" decoding="async"'+
    ' onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="village-thumb-emoji" hidden aria-hidden="true">'+escapeHtml(item.emoji||"🎁")+'</span>';
}
function dayKey(date){
  const d=date||new Date(), pad=n=>String(n).padStart(2,"0");
  return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
}

/* ---------- the collection sheet ---------- */
function openSheet(){
  const sheet=$("village-sheet");
  if(!sheet) return;
  renderSheet();
  sheet.hidden=false;
  requestAnimationFrame(()=>sheet.classList.add("open"));
  $("village-sheet-close")?.focus({preventScroll:true});
}
function closeSheet(){
  const sheet=$("village-sheet");
  if(!sheet||sheet.hidden) return;
  sheet.classList.remove("open");
  sheet.hidden=true;
}
function renderSheet(){
  const body=$("village-sheet-body"), note=$("village-sheet-note");
  if(!body) return;
  const api=rules(), state=currentState(), who=owner();
  if(!api||!state||!who){
    if(note) note.textContent="Sign in and pick a child profile, and this is where your village pieces live.";
    body.innerHTML='<p class="village-empty">A grown-up can sign in from the 👤 Account button. Everything you earn is kept with your profile.</p>';
    return;
  }
  const summary=api.progress(state);
  if(note){
    note.textContent=summary.owned+" of "+summary.total+" pieces · "+
      (summary.earnedToday>=summary.cap
        ? "today's "+summary.cap+" pieces are earned, more tomorrow"
        : summary.earnedToday+" of "+summary.cap+" earned today");
  }
  body.innerHTML=api.HOUSES.map(house=>{
    const bank=api.BANKS[house], row=summary.rows[house];
    const cards=bank.items.map(item=>{
      const owned=state.owned.includes(item.id);
      const placed=owned&&state.placed[item.id];
      const cls="village-card"+(owned?" village-card--owned":" village-card--locked")+(placed?" village-card--placed":"");
      const action=!owned?null:(placed?{label:"Placed ✓",mode:"placed"}:{label:"Place",mode:"place"});
      const hint=owned?(placed?"In your village":"Tap to place"):RARITY_LABEL[item.rarity];
      return '<button type="button" class="'+cls+'" data-item="'+escapeHtml(item.id)+'"'+
        (action&&action.mode==="place"?"":" disabled")+' aria-label="'+escapeHtml(item.name+(owned?(placed?", in your village":", tap to place"):", not found yet"))+'">'+
        '<span class="village-card-art">'+(owned?thumb(item):'<span class="village-thumb-emoji village-thumb-emoji--locked" aria-hidden="true">?</span>')+'</span>'+
        '<span class="village-card-name">'+escapeHtml(owned?item.name:"???")+'</span>'+
        '<span class="village-card-meta"><span class="village-rarity village-rarity--'+item.rarity+'"></span>'+escapeHtml(hint)+'</span>'+
        '</button>';
    }).join("");
    const toNext=row.complete?"Set complete!":row.roundsToNext+" more "+(row.roundsToNext===1?"round":"rounds")+" for a piece";
    const pct=row.total?Math.round(row.owned/row.total*100):0;
    return '<section class="village-house">'+
      '<header class="village-house-head"><span class="village-house-emoji" aria-hidden="true">'+escapeHtml(bank.emoji)+'</span>'+
      '<span class="village-house-titles"><strong>'+escapeHtml(bank.label)+'</strong><small>'+escapeHtml(bank.theme)+'</small></span>'+
      '<span class="village-house-count">'+row.owned+"/"+row.total+'</span></header>'+
      '<div class="village-meter" role="img" aria-label="'+row.owned+' of '+row.total+' pieces"><span style="width:'+pct+'%"></span></div>'+
      '<p class="village-house-next">'+escapeHtml(toNext)+'</p>'+
      '<div class="village-grid">'+cards+'</div>'+
      '</section>';
  }).join("");
}

/* ---------- placement controls ---------- */
function beginPlacement(itemId){
  const api=rules(), state=currentState();
  const item=api&&api.itemById(itemId);
  if(!api||!item||!state) return false;
  if(!state.owned.includes(itemId)||state.placed[itemId]){
    flash(state.placed[itemId]?item.name+" is already in your village.":"That piece is not in your collection yet.");
    return false;
  }
  const decorate=window.forestTownDecorate;
  if(!decorate||!decorate.available()){
    flash("The village is still loading. Give it a moment and tap the piece again.");
    return false;
  }
  if(!decorate.begin(item)) return false;
  placing=item;
  picked=null;
  closeSheet();
  showBar(item.name);
  return true;
}
function showBar(title,kind){
  const bar=$("village-place-bar");
  if(!bar) return;
  bar.hidden=false;
  bar.dataset.kind=kind||"place";
  const hint=$("village-place-hint");
  if(hint) hint.textContent=title;
  const confirm=$("village-place-confirm");
  if(confirm) confirm.textContent=bar.dataset.kind==="pick"?"✓ Keep here":"✓ Place here";
  const remove=$("village-place-remove");
  if(remove) remove.hidden=bar.dataset.kind!=="pick";
}
function hideBar(){
  const bar=$("village-place-bar");
  if(bar){bar.hidden=true;delete bar.dataset.kind;}
  placing=null;
  picked=null;
}
function confirmPlacement(){
  const decorate=window.forestTownDecorate;
  if(!decorate) return;
  const spot=decorate.confirm();
  if(!spot){flash("Move it a little away from the houses, the river and other pieces.");return;}
  if(picked){
    const id=picked.id;
    saveVillage(state=>rules().moveItem(state,id,spot));
    hideBar();
    flash("Saved in your village.");
    return;
  }
  if(!placing) return;
  const item=placing;
  saveVillage(state=>rules().placeItem(state,item.id,spot));
  hideBar();
  flash(item.name+" is in your village!");
}
function cancelPlacement(){
  window.forestTownDecorate?.cancel();
  hideBar();
}
function rotatePlacement(){
  window.forestTownDecorate?.rotate();
}
function putAway(){
  if(!picked) return;
  const item=rules().itemById(picked.id);
  saveVillage(state=>rules().removeItem(state,picked.id));
  window.forestTownDecorate?.cancel();
  hideBar();
  flash((item?item.name:"That piece")+" is back in your collection.");
}
function saveVillage(mutator){
  const api=window.WAStudent;
  if(!api||typeof api.saveVillage!=="function") return Promise.resolve(null);
  return api.saveVillage(mutator).catch(error=>{
    flash("Could not save that just now: "+(error&&error.message?error.message:"try again"));
    return null;
  });
}

/* ---------- reward card ---------- */
function announce(award,who){
  if(!award||award.kind==="round") return;
  queue.push({award,who:who||null});
  flushQueue();
}
function busyScreen(){
  const active=document.querySelector(".screen.active");
  const id=active?active.id:"";
  return /-game$/.test(id)||id==="screen-game"||id==="screen-daily-embed";
}
function flushQueue(){
  if(showing||!queue.length) return;
  const card=$("village-reward");
  if(!card) return;
  const next=queue[0];
  const current=owner();
  if(next.who && (!current || current.uid!==next.who.uid || current.number!==next.who.number)){
    queue.shift();
    return flushQueue();
  }
  if(busyScreen()){
    // Never over a question: wait for the results screen or the next screen change.
    setTimeout(flushQueue,900);
    return;
  }
  showing=true;
  queue.shift();
  renderReward(card,next.award);
  card.hidden=false;
  requestAnimationFrame(()=>card.classList.add("open"));
  const first=card.querySelector(".village-reward-actions button");
  if(first) first.focus({preventScroll:true});
}
function renderReward(card,award){
  const art=card.querySelector(".village-reward-art");
  const title=card.querySelector(".village-reward-title");
  const text=card.querySelector(".village-reward-text");
  const house=rules().BANKS[award.item.house];
  const place=card.querySelector(".village-reward-place");
  card.dataset.kind=award.kind;
  if(art){
    art.innerHTML=thumb(award.item);
    art.dataset.rarity=award.item.rarity;
  }
  if(title) title.textContent=award.kind==="duplicate"?"Already in your village":(award.kind==="ready"?"Your next piece is ready":"New village piece!");
  if(text){
    text.textContent=award.kind==="duplicate"
      ? award.item.name+" was already yours, so you earned "+award.xp+" bonus XP instead."
      : award.kind==="ready"
        ? "You finished eight rounds, but today's two pieces are already earned. This one waits for tomorrow."
        : award.item.name+" from "+house.label+" · "+RARITY_LABEL[award.item.rarity];
  }
  if(place) place.hidden=award.kind!=="item";
  card.dataset.item=award.kind==="item"?award.item.id:"";
}
function closeReward(){
  const card=$("village-reward");
  if(!card) return;
  card.classList.remove("open");
  card.hidden=true;
  showing=false;
  setTimeout(flushQueue,120);
}
// The 3D village loads the first time the town opens, so give it a moment
// rather than dropping the child's tap on a fixed delay.
function whenVillageReady(callback,attempt){
  const tries=attempt||0;
  const decorate=window.forestTownDecorate;
  if(decorate&&decorate.available()){callback();return;}
  if(tries>40){flash("The village could not start on this device. Try again from Foxwood Village.");return;}
  setTimeout(()=>whenVillageReady(callback,tries+1),250);
}
function placeFromReward(){
  const card=$("village-reward");
  const itemId=card?card.dataset.item:"";
  closeReward();
  if(!itemId) return;
  window.goTo&&window.goTo("town");
  whenVillageReady(()=>beginPlacement(itemId));
}

/* ---------- small helpers ---------- */
let flashTimer=0;
function flash(message){
  const note=$("village-toast");
  if(!note) return;
  note.textContent=message;
  note.hidden=false;
  clearTimeout(flashTimer);
  flashTimer=setTimeout(()=>{note.hidden=true;},3600);
}
function refreshButton(){
  const button=$("village-collection-btn");
  if(!button) return;
  const api=rules(), state=currentState();
  const badge=button.querySelector(".village-badge");
  if(!api||!state||!owner()){
    if(badge) badge.hidden=true;
    button.setAttribute("aria-label","My village pieces");
    return;
  }
  const summary=api.progress(state);
  const placeable=summary.owned-summary.placed;
  if(badge){
    badge.hidden=!placeable;
    badge.textContent=placeable>99?"99+":String(placeable);
  }
  button.setAttribute("aria-label","My village pieces, "+summary.owned+" of "+summary.total+" found"+(placeable?", "+placeable+" waiting to be placed":""));
}

window.WAVillageUI={
  announce,
  stateChanged(state){
    if(state) cachedState=state;
    if(!$("village-sheet")?.hidden) renderSheet();
    refreshButton();
    window.forestTownDecorate?.sync?.();
  },
  open:openSheet,
  close:closeSheet,
  beginPlacement,
  confirmPlacement,
  cancelPlacement,
  rotatePlacement,
  putAway,
  closeReward,
  placeFromReward,
  flash,
  // Called by the 3D village when the child taps a piece that is already placed.
  picked(id){
    const api=rules();
    const item=api&&api.itemById(id);
    if(!item) return;
    picked={id};
    placing=null;
    showBar("Move "+item.name+" or put it away","pick");
  },
  placementEnded(){hideBar();},
  placementChange(info){
    const hint=$("village-place-hint");
    if(!hint||!info) return;
    if(info.error==="load"){hideBar();flash("That piece could not be loaded just now.");return;}
    if(picked) hint.textContent=info.ok?"Tap Keep here when it looks right":"That spot is taken, move it a little";
    else if(placing) hint.textContent=info.ok?"Tap Place here when it looks right":"Find an open spot on the grass";
  },
  townHint(){
    const api=rules(), state=currentState();
    if(!api||!state||!owner()) return "";
    const summary=api.progress(state);
    const placeable=summary.owned-summary.placed;
    if(placeable>0&&!summary.placed) return "Tap 🎒 Collection to place your first piece.";
    if(placeable>0) return "You have "+placeable+" piece"+(placeable===1?"":"s")+" to place. Tap 🎒 Collection.";
    const next=api.HOUSES.map(house=>summary.rows[house]).filter(row=>!row.complete).sort((a,b)=>a.roundsToNext-b.roundsToNext)[0];
    if(next) return next.roundsToNext+" more "+(next.roundsToNext===1?"round":"rounds")+" in "+next.label+" for a piece.";
    return "Every house set is complete. Well done!";
  }
};

// Rewards wait for the next screen change when the round is still on screen.
let lastScreen="";
new MutationObserver(()=>{
  const active=document.querySelector(".screen.active");
  const id=active?active.id:"";
  if(id===lastScreen) return;
  lastScreen=id;
  if(id==="town") refreshButton();
  setTimeout(flushQueue,500);
}).observe(document.body,{subtree:true,attributes:true,attributeFilter:["class"]});

document.addEventListener("DOMContentLoaded",()=>{refreshButton();});
if(document.readyState!=="loading") refreshButton();
else document.addEventListener("DOMContentLoaded",refreshButton,{once:true});
window.addEventListener("focus",refreshButton);
setInterval(()=>{ if(!showing&&queue.length) flushQueue(); },4000);

document.getElementById("village-sheet-body")?.addEventListener("click",event=>{
  const card=event.target.closest("[data-item]");
  if(!card) return;
  const id=card.dataset.item;
  const state=currentState();
  if(!id||!state||!state.owned.includes(id)) return;
  const item=rules().itemById(id);
  if(!item) return;
  if(state.placed[id]){
    if(!window.forestTownDecorate?.edit(id)){flash("The 3D village is not ready on this device.");return;}
    picked={id};
    placing=null;
    closeSheet();
    showBar("Move "+item.name+" or put it away","pick");
    return;
  }
  beginPlacement(id);
});

// The town screen's buttons call these by name.
window.openVillageCollection=openSheet;
window.closeVillageCollection=closeSheet;
window.villageConfirmPlacement=confirmPlacement;
window.villageCancelPlacement=cancelPlacement;
window.villageRotatePlacement=rotatePlacement;
window.villagePutAway=putAway;
window.villageCloseReward=closeReward;
window.villagePlaceFromReward=placeFromReward;

$("village-sheet")?.addEventListener("click",event=>{
  if(event.target===$("village-sheet")) closeSheet();
});
document.addEventListener("keydown",event=>{
  if(event.key!=="Escape") return;
  if($("village-reward")&&!$("village-reward").hidden){closeReward();return;}
  if(placing||picked){cancelPlacement();return;}
  if($("village-sheet")&&!$("village-sheet").hidden) closeSheet();
});
})();
