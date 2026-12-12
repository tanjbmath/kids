/* Foxwood Village. A quiet diorama a child decorates: no player avatar, no
   walking to a quiz, and the quizzes stay on the home screen. This file boots
   the 3D view, keeps it equal to the child's saved village, and passes the
   decorating calls through from the collection sheet. */
(function(){
'use strict';
const viewport=document.getElementById('town-viewport');
const status=document.getElementById('town-status');
const scriptURL=document.currentScript&&document.currentScript.src;
const ASSET_TAG='village-3';
if(!viewport)return;
let view=null, started=false, active=false, pendingVillage=null;

function villageState(){
 const student=window.WAStudent;
 if(!student||typeof student.village!=='function')return null;
 return student.village();
}
function villageForScene(){
 const api=window.WAVillage, state=villageState();
 if(!api||!state)return {placed:{},capstones:[]};
 return {
  placed:state.placed||{},
  capstones:api.HOUSES.filter(house=>api.capstoneFor(state,house))
 };
}
function sync(){
 if(!view)return;
 view.setVillage(villageForScene());
}
function showNotice(text,until){
 if(!status)return;
 status.textContent=text;
 if(until)setTimeout(()=>{if(status.textContent===text)status.textContent=hint();},until);
}
function hint(){
 const ui=window.WAVillageUI;
 return ui&&ui.townHint?ui.townHint():"A quiet village. Your pieces live in the collection.";
}

function requestVillage3D(){
 if(started||!scriptURL)return;
 started=true;
 import(new URL('./foxwood-3d.bundle.mjs?v='+ASSET_TAG,scriptURL).href)
  .then(({mountFoxwood})=>mountFoxwood({
   viewport,
   outline:WATER_OUTLINE,
   bridgeDeck:BRIDGE_DECK,
   onFallback:restorePaintedVillage
  }))
  .then(next=>{
   view=next;
   next.onPick(piece=>{
    const id=piece&&piece.id;
    if(!id||!window.forestTownDecorate.edit(id))return;
    if(window.WAVillageUI)window.WAVillageUI.picked(id);
   });
   next.onPlacementChange(info=>{
    if(window.WAVillageUI&&window.WAVillageUI.placementChange)window.WAVillageUI.placementChange(info);
   });
   sync();
   if(active)next.show();
  })
  .catch(error=>{
   // The painted village stays in operation; say why in the console for support.
   if(window.console)console.warn('Foxwood 3D did not start:',error&&error.message||error);
  });
}
function restorePaintedVillage(){
 view=null;
 viewport.classList.remove('has-foxwood-3d');
}

/* ---------------- decorating ---------------- */
window.forestTownDecorate={
 available(){return Boolean(view&&view.beginPlacement);},
 begin(item){
  if(!view||!item||!item.id)return false;
  return view.beginPlacement({id:item.id,height:Number(item.height)||1});
 },
 edit(id){
  if(!view||!id)return false;
  const state=villageState(), spot=state&&state.placed?state.placed[id]:null;
  if(!spot)return false;
  const item=itemById(id);
  return view.beginPlacement({id,height:item?item.height:1,existing:true,r:Number(spot.r)||0});
 },
 confirm(){return view?view.confirmPlacement():null;},
 rotate(){if(view)view.rotatePlacement(Math.PI/8);},
 cancel(){if(view)view.cancelPlacement();},
 sync
};
function itemById(id){
 const api=window.WAVillage;
 return api?api.itemById(id):null;
}

/* ---------------- screen wiring ---------------- */
const nativeGoTo=window.goTo;
if(typeof nativeGoTo==='function'){
 window.goTo=function(name){
  const goingTown=name==='town';
  if(goingTown)start();else stop();
  nativeGoTo(name);
 };
}
function isTown(){
 const screen=document.getElementById('screen-town');
 return Boolean(screen&&screen.classList.contains('active'));
}
function start(){
 active=true;
 if(view){sync();view.show();}
 else requestVillage3D();
 showNotice(hint());
}
function stop(){
 active=false;
 if(view)view.hide();
 if(window.forestTownDecorate.cancel)window.forestTownDecorate.cancel();
}
window.forestTownStart=function(){window.goTo('town');};
window.forestTownHome=function(){stop();started=false;nativeGoTo('welcome');};
window.forestTownRefresh=function(){showNotice(hint());};

// Collision geometry, traced in the 1536 x 1024 painted terrain's pixel space.
// The 3D view owns the river shape; this copy keeps the painted fallback honest.
const WATER_OUTLINE=[[575,68],[640,60],[690,48],[730,44],[780,54],[810,55],[850,62],[895,63],[930,45],[952,14],[987,0],[1100,0],[1098,24],[1060,30],[1050,75],[1070,111],[1048,135],[1010,136],[984,121],[950,119],[915,129],[880,130],[846,137],[831,150],[818,176],[800,190],[784,211],[765,227],[737,240],[705,250],[675,252],[651,243],[640,229],[653,215],[676,204],[692,189],[704,168],[712,151],[696,132],[670,119],[645,111],[620,103],[595,91],[575,83]];
const BRIDGE_DECK=[[681,134],[701,126],[722,109],[746,101],[771,99],[795,103],[817,113],[839,130],[859,138],[859,157],[839,152],[817,137],[795,128],[771,125],[746,128],[722,139],[701,153],[681,155]];
})();
