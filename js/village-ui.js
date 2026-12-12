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

/* ---------- how the village works ---------- */
function openGuide(){
  const sheet=$("village-guide");
  if(!sheet) return;
  renderGuide();
  sheet.hidden=false;
  requestAnimationFrame(()=>sheet.classList.add("open"));
  sheet.querySelector(".village-sheet-close")?.focus({preventScroll:true});
}
function closeGuide(){
  const sheet=$("village-guide");
  if(!sheet||sheet.hidden) return;
  sheet.classList.remove("open");
  sheet.hidden=true;
}
function renderGuide(){
  const body=$("village-guide-body");
  if(!body) return;
  const api=rules(), state=currentState(), who=owner();
  const chance=api?api.RARITY_CHANCE[2]:{common:50,uncommon:35,rare:15};
  const rows=api&&state&&who?api.progress(state):null;
  const nextLine=rows
    ? api.HOUSES.map(house=>{
        const row=rows.rows[house];
        if(row.complete) return '<li><strong>'+escapeHtml(api.BANKS[house].label)+'</strong> is complete, and its building stands in the village.</li>';
        return '<li><strong>'+escapeHtml(api.BANKS[house].label)+'</strong> '+row.owned+' of '+row.total+
          ' · '+row.roundsToNext+(row.roundsToNext===1?' more round':' more rounds')+' for the next piece</li>';
      }).join("")
    : "";
  body.innerHTML=
    '<section class="village-guide-part">'+
      '<h3>Earning pieces</h3>'+
      '<p>Every <strong>'+(api?api.ROUNDS_PER_AWARD:8)+' finished rounds</strong> in one quiz house earns one piece from that house. '+
      'Each house gives its own kind: flowers from Word Detective, woodland finds from Word Match, tools from Arithmetic, camp things from Story Blanks, towers from Sentence Builder and animals from Math Quiz.</p>'+
      "<p>When a house set is complete, that house's building rises in the village. Fox Cottage is always there: it is where the fox lives.</p>"+
      (nextLine?'<ul class="village-guide-list">'+nextLine+'</ul>':'<p class="village-muted">Sign in and pick a child to see the progress of each house here.</p>')+
    '</section>'+
    '<section class="village-guide-part">'+
      '<h3>Rarity</h3>'+
      '<p>Each piece is common, uncommon or rare. A harder round is more likely to give a rare one: about '+
      chance.rare+' in 100 at the hardest setting, against 5 in 100 at the easiest.</p>'+
      '<p>A piece never repeats until that house set is complete. After that, a duplicate turns into '+
      (api?api.DUPLICATE_XP:10)+' bonus XP instead.</p>'+
    '</section>'+
    '<section class="village-guide-part">'+
      '<h3>How many a day</h3>'+
      '<p>You can earn <strong>'+(api?api.DAILY_CAP:2)+' pieces a day</strong>. If a set finishes after that, the piece is not lost: it waits and arrives the next day.</p>'+
      (rows?'<p class="village-muted">Earned today: '+rows.earnedToday+' of '+rows.cap+'.</p>':'<p class="village-muted">Sign in and pick a child to see today\'s count here.</p>')+
    '</section>'+
    '<section class="village-guide-part">'+
      '<h3>Storage and placing</h3>'+
      '<p>The collection is storage. Tap a piece to take it out, drag it where you want it, and let go to place it. '+
      'Tap a placed piece to move it, or put it back in storage: it stays yours and can come out again any time.</p>'+
      '<p>Pieces go on the open grass. They cannot stand in the river, on a building, or on top of another piece.</p>'+
    '</section>'+
    '<section class="village-guide-part">'+
      '<h3>Moving around</h3>'+
      '<p>Drag the map with two fingers to look around, and pinch to zoom in and out.</p>'+
    '</section>';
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
    body.innerHTML='<p class="village-empty">A grown-up can sign in from the Account button. Everything you earn is kept with your profile.</p>';
    return;
  }
  const summary=api.progress(state);
  if(note){
    note.textContent=summary.owned+" of "+summary.total+" pieces · "+summary.inStorage+" in storage · "+
      (summary.earnedToday>=summary.cap
        ? "today's "+summary.cap+" pieces are earned, more tomorrow"
        : summary.earnedToday+" of "+summary.cap+" earned today");
  }
  const villageBlock='<section class="village-house village-village">'+
    '<header class="village-house-head"><span class="village-house-emoji" aria-hidden="true">🏡</span>'+
    '<span class="village-house-titles"><strong>The village</strong><small>One cottage to start, one building for every house you finish</small></span>'+
    '<span class="village-house-count">'+summary.raised+"/6</span></header>"+
    '<div class="village-buildings">'+
    '<span class="village-building village-building--standing"><span aria-hidden="true">🏡</span>'+escapeHtml(api.STARTER.name)+'</span>'+
    api.HOUSES.map(house=>{
      const row=summary.rows[house];
      return '<span class="village-building'+(row.raised?" village-building--standing":"")+'">'+
        '<span aria-hidden="true">'+(row.raised?"🏠":"🔒")+'</span>'+escapeHtml(api.BUILDINGS[house].name)+
        (row.raised?'<em>raised</em>':'<em>'+row.owned+"/"+row.total+' pieces</em>')+'</span>';
    }).join("")+
    '</div></section>';
  body.innerHTML=villageBlock+api.HOUSES.map(house=>{
    const bank=api.BANKS[house], row=summary.rows[house];
    const cards=bank.items.map(item=>{
      const owned=state.owned.includes(item.id);
      const placed=owned&&state.placed[item.id];
      const cls="village-card"+(owned?" village-card--owned":" village-card--locked")+(placed?" village-card--placed":"");
      const hint=owned?(placed?"On the map · tap to move or put back":"In storage · tap to take out"):RARITY_LABEL[item.rarity];
      return '<button type="button" class="'+cls+'" data-item="'+escapeHtml(item.id)+'"'+
        (owned?"":" disabled")+' aria-label="'+escapeHtml(item.name+(owned?(placed?", on the map, tap to move or put back":", in storage, tap to take out"):", not found yet"))+'">'+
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

  const putBack=$("village-place-remove");
  if(putBack){putBack.hidden=bar.dataset.kind!=="pick";putBack.textContent="Put back in storage";}
}
function hideBar(){
  const bar=$("village-place-bar");
  if(bar){bar.hidden=true;delete bar.dataset.kind;}
  placing=null;
  picked=null;
}
function commitSpot(spot){
  if(!spot) return;
  if(picked){
    const id=picked.id;
    const item=rules().itemById(id);
    saveVillage(state=>rules().moveItem(state,id,spot));
    hideBar();
    flash((item?item.name:"That piece")+" is on the map.");
    return;
  }
  if(!placing) return;
  const item=placing;
  saveVillage(state=>rules().placeItem(state,item.id,spot));
  hideBar();
  flash(item.name+" is out of storage and on the map.");
}
function confirmPlacement(){
  const decorate=window.forestTownDecorate;
  if(!decorate) return;
  const spot=decorate.confirm();
  if(!spot){flash("Move it a little away from the buildings, the river and other pieces.");return;}
  commitSpot(spot);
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
  flash((item?item.name:"That piece")+" is back in storage. It is still yours.");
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
    showBar("Move "+item.name+", or put it back in storage","pick");
  },
  placementEnded(){hideBar();},
  placementChange(info){
    if(!info) return;
    if(info.error==="load"){hideBar();flash("That piece could not be loaded just now.");return;}
    // Dragging and letting go is the placement, the way Lumvee does it.
    if(info.placed){commitSpot({x:info.x,z:info.z,r:info.r});return;}
    const hint=$("village-place-hint");
    if(!hint) return;
    if(picked) hint.textContent=info.ok?"Let go to keep it here":"That spot is taken, drag it somewhere open";
    else if(placing) hint.textContent=info.ok?"Drag it, then let go to place it":"Find an open spot on the grass";
  },
  townHint(){
    const api=rules(), state=currentState();
    if(!api||!state||!owner()) return "Sign in with the Account button to collect pieces for your village.";
    const summary=api.progress(state);
    const placeable=summary.owned-summary.placed;
    if(placeable>0&&!summary.placed) return "Tap Collection to take your first piece out of storage.";
    if(placeable>0) return "You have "+placeable+" piece"+(placeable===1?"":"s")+" in storage. Tap Collection.";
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
    showBar("Move "+item.name+", or put it back in storage","pick");
    return;
  }
  beginPlacement(id);
});

// The town screen's buttons call these by name.
window.openVillageCollection=openSheet;
window.openVillageGuide=openGuide;
window.closeVillageGuide=closeGuide;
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
$("village-guide")?.addEventListener("click",event=>{
  if(event.target===$("village-guide")) closeGuide();
});
document.addEventListener("keydown",event=>{
  if(event.key!=="Escape") return;
  if($("village-reward")&&!$("village-reward").hidden){closeReward();return;}
  if(placing||picked){cancelPlacement();return;}
  if($("village-guide")&&!$("village-guide").hidden){closeGuide();return;}
  if($("village-sheet")&&!$("village-sheet").hidden) closeSheet();
});
})();
