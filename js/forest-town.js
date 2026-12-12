/* MiniSTEP Forest Town navigation. Does not change any game implementation. */
(function(){
'use strict';
const WORLD_WIDTH=2200, WORLD_HEIGHT=1600;
const PLAYER_SIZE=80, FOOT_X=34, FOOT_Y=65;
// Plot coordinates align with the clearings in foxwood-village-painted-terrain.webp.
// Future plots can be activated by giving them an asset and an existing game target.
const PLOTS=[
 {id:'future-left-north',kind:'future',label:'Coming Soon',x:260,y:75,width:370,height:244,doorX:445,doorY:327},
 {id:'sentence-builder',kind:'building',target:'language',label:'Sentence Builder',asset:'sentence-builder.png',x:260,y:330,width:370,height:244,doorX:445,doorY:582},
 {id:'word-match',kind:'building',target:'vocab-base',label:'Word Match',asset:'word-match.png',x:260,y:590,width:370,height:244,doorX:445,doorY:842},
 {id:'arithmetic-practice',kind:'building',target:'arithmetic-operation',label:'Arithmetic Practice',asset:'arithmetic-practice.png',x:260,y:855,width:370,height:244,doorX:445,doorY:1107},
 {id:'future-left-south',kind:'future',label:'Coming Soon',x:260,y:1120,width:370,height:244,doorX:445,doorY:1372},
 {id:'future-right-north',kind:'future',label:'Coming Soon',x:1570,y:75,width:370,height:244,doorX:1755,doorY:327},
 {id:'story-blanks',kind:'building',target:'story-language',label:'Story Blanks',asset:'story-blanks.png',x:1570,y:330,width:370,height:244,doorX:1755,doorY:582},
 {id:'word-detective',kind:'building',target:'detective-language',label:'Word Detective',asset:'word-detective.png',x:1570,y:590,width:370,height:244,doorX:1755,doorY:842},
 {id:'math-quiz',kind:'building',target:'mathquiz-year',label:'Math Quiz',asset:'math-quiz.png',x:1570,y:855,width:370,height:244,doorX:1755,doorY:1107},
 {id:'future-right-south',kind:'future',label:'Coming Soon',x:1570,y:1120,width:370,height:244,doorX:1755,doorY:1372}
];
// A fixed, staggered layout gives the 3D hamlet an organic shape without
// moving familiar buildings between visits. The painted fallback uses PLOTS.
const HOUSE_OFFSETS_3D={
 'sentence-builder':[94,-56,-.10], 'word-match':[-45,25,.11], 'arithmetic-practice':[75,46,-.08],
 'story-blanks':[-48,-22,.09], 'word-detective':[37,40,-.12], 'math-quiz':[-115,11,.10]
};
const PLOTS_3D=PLOTS.map(plot=>{
 const offset=HOUSE_OFFSETS_3D[plot.id];
 if(!offset)return plot;
 const [dx,dy,rotation]=offset;
 return {...plot,x:plot.x+dx,y:plot.y+dy,doorX:plot.doorX+dx,doorY:plot.doorY+dy,rotation};
});
// Grove positions are in the terrain's 1536×1024 coordinates. Keep the
// clearing centers, bridge and building doors open; only trunks collide.
const GROVE_3D=[
 [215,132,3.5],[254,161,3.1],[287,109,2.6],[460,130,2.8],[503,167,3.3],
 [176,376,3.4],[167,580,2.9],[451,529,2.6],[530,596,2.4],
 [191,831,3.2],[246,865,2.8],[473,876,3.4],[531,856,2.6],
 [1019,153,2.7],[1262,151,3.3],[1309,128,2.7],[1381,174,3.5],
 [1367,376,2.6],[1429,410,3.1],[1392,570,3.4],[1033,760,2.7],
 [1273,827,3.3],[1320,855,2.7],[1370,799,3.5]
];
const scriptURL=document.currentScript?.src;
const world=document.getElementById('town-world');
const viewport=document.getElementById('town-viewport');
const player=document.getElementById('town-player');
const status=document.getElementById('town-status');
const interactButton=document.querySelector('.town-interact');
let interactName='', proximityHint=false;
if(!world||!viewport||!player)return;
let visited=false,position={x:1066,y:1436},direction='down',frame=0,last=0,anim=0,hold=new Set(),active=false,nearby=null,request=0,notice=null,noticeUntil=0;
const joystick={x:0,y:0,pointerId:null};
const joystickBase=document.getElementById('town-joystick');
const joystickThumb=document.getElementById('town-joystick-thumb');
let village3D=null, village3DStarted=false, moveX=0, moveY=0, moveStrength=0;
const reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
function requestVillage3D(){
 if(village3DStarted||!scriptURL||new URLSearchParams(location.search).get('foxwood')==='2d')return;
 village3DStarted=true;
 let timedOut=false;
 const timeout=setTimeout(()=>{timedOut=true;},18000);
 import(new URL('./foxwood-3d.bundle.mjs?v=foxwood-3d-12',scriptURL).href)
  .then(({mountFoxwood})=>mountFoxwood({
   viewport,plots:PLOTS_3D,groves:GROVE_3D,outline:WATER_OUTLINE,bridgeDeck:BRIDGE_DECK,enter,
   onFallback:restorePaintedVillage
  }))
  .then(view=>{
   if(timedOut){view.dispose();return;}
   village3D=view;
   view.setPlacementGuard(canPlacePiece);
   view.onPick(piece=>{
    const id=piece&&piece.id;
    if(!id||!window.forestTownDecorate.edit(id))return;
    if(window.WAVillageUI)window.WAVillageUI.picked(id);
   });
   view.onPlacementChange(info=>{
    if(window.WAVillageUI&&window.WAVillageUI.placementChange)window.WAVillageUI.placementChange(info);
   });
   window.forestTownDecorate.sync();
   // On a fresh start, put the fox in the clearing near the quiz houses.
   if(position.x===1066&&position.y===1436)position={x:856,y:1020};
   keepFoxOnOpenGround();
   if(active){
    try{view.show(village3DState());}catch{view.dispose();restorePaintedVillage();}
   }
  })
  .catch(()=>{/* The complete painted village stays in operation. */})
  .finally(()=>clearTimeout(timeout));
}
function restorePaintedVillage(){
 village3D=null;
 keepFoxOnOpenGround();
 if(active)updateCamera();
}
function keepFoxOnOpenGround(){
 if(!collide(position.x,position.y))return;
 // A late renderer switch can move an obstacle under the fox. Relocate
 // to the nearest available point only in that case, not on every load.
 for(let r=16;r<=320;r+=16){
  for(let i=0;i<16;i++){
   const angle=i*Math.PI/8,x=position.x+Math.cos(angle)*r,y=position.y+Math.sin(angle)*r;
   if(!collide(x,y)){position={x,y};return;}
  }
 }
 position={x:1066,y:1436};
}
function village3DState(){
 return {x:position.x+FOOT_X,y:position.y+FOOT_Y,frame,
  row:frame===0&&!hold.size&&!joystick.x&&!joystick.y?0:ROW[direction],nearby:nearby?.id,
  moveX,moveY,moving:Math.abs(moveX)+Math.abs(moveY)>.01,strength:moveStrength,reduceMotion:reducedMotion?.matches};
}
const ROW={idle:0,down:1,up:2,left:3,right:4};
for(const item of PLOTS){
  const button=document.createElement('button');
  button.type='button';
  button.className='town-building'+(item.kind==='future'?' town-future':'');
  Object.assign(button.style,{left:item.x+'px',top:item.y+'px',width:item.width+'px',height:item.height+'px'});
  button.setAttribute('aria-label',item.kind==='future'?'Coming Soon plot':'Enter '+item.label);
  const picture=document.createElement('img');
  picture.className='town-building-art';
  picture.alt='';
  picture.draggable=false;
  picture.src=item.kind==='future'
    ? 'assets/forest-town/props/wooden-sign-flowered.svg?v=foxwood-3d-12'
    // Display complete independently generated and optimized illustrations.
    // Keep original PNG files untouched as rollback assets.
    : 'assets/forest-town/buildings/'+item.asset.replace(/\.png$/,'-complete.webp')+'?v=foxwood-3d-12';
  if(item.kind==='future'){
    // The sign has two separate wooden planks. Anchor one word to each plank,
    // instead of positioning a single label relative to the entire plot.
    const sign=document.createElement('span');
    sign.className='town-sign';
    sign.setAttribute('aria-hidden','true');
    sign.appendChild(picture);
    for(const [word,part] of [['Coming','top'],['Soon','bottom']]){
      const label=document.createElement('span');
      label.className='town-sign-word town-sign-word--'+part;
      label.textContent=word;
      sign.appendChild(label);
    }
    button.appendChild(sign);
  }else{
    button.appendChild(picture);
  }
  const hint=document.createElement('span');
  hint.className='town-door-hint';
  hint.textContent=item.kind==='future'?'More adventures are coming':'Enter '+item.label;
  hint.setAttribute('aria-hidden','true');
  button.appendChild(hint);
  button.addEventListener('focus',()=>updateCamera(item.doorX,item.doorY));
  button.addEventListener('click',()=>enter(item));
  world.appendChild(button);
}
world.appendChild(player);
const nativeGoTo=window.goTo;
if(typeof nativeGoTo!=='function')return;
window.goTo=function(name){
  if(name==='welcome' && visited)name='town';
  const goingTown=name==='town';
  if(active&&!goingTown)stop();
  nativeGoTo(name);
  if(goingTown)start();
};
function isTown(){return document.getElementById('screen-town').classList.contains('active');}
function render(){
 player.style.left=position.x+'px';player.style.top=position.y+'px';
 const x=frame*80,y=(frame===0&&!hold.size&&!joystick.x&&!joystick.y?0:ROW[direction])*80;
 player.style.backgroundPosition='-'+x+'px -'+y+'px';
 refreshNearby();
 const villageHint=village3D&&window.WAVillageUI&&window.WAVillageUI.townHint?window.WAVillageUI.townHint():'';
 const prompt=nearby
  ? (nearby.kind==='future'?'Coming Soon — new adventures will open here!':'Press Enter / Interact: '+nearby.label)
  : (villageHint||'Explore Foxwood Village! Follow the paths to a building.');
 const text=notice && Date.now()<noticeUntil?notice:prompt;
 if(status.textContent!==text)status.textContent=text;
}
function refreshNearby(){
 const x=position.x+FOOT_X,y=position.y+FOOT_Y;
 if(village3D){
  nearby=village3D.nearbyAt(x,y,nearby?.id);
 }else{
  let distance=86;
  nearby=null;
  for(const entry of PLOTS){
   const dy=y-entry.doorY, doorDistance=Math.hypot(x-entry.doorX,dy);
   if(dy>=-4&&doorDistance<distance){nearby=entry;distance=doorDistance;}
  }
 }
 const name=village3D&&nearby?.kind==='building'?nearby.label:'';
 if(name&&proximityHint){proximityHint=false;notice=null;noticeUntil=0;}
 if(interactButton&&name!==interactName){
  interactName=name;
  if(name){
   interactButton.dataset.available='';
   interactButton.setAttribute('aria-label','Enter '+name);
   const action=document.createElement('span'),label=document.createElement('strong');
   action.textContent='Enter';label.textContent=name;
   interactButton.replaceChildren(action,label);
  }else{
   delete interactButton.dataset.available;
   interactButton.removeAttribute('aria-label');
   interactButton.textContent='✨ Interact';
  }
 }
}
// Collision geometry is traced in the 1536 x 1024 painted terrain's pixel space.
// Convert world-space fox feet to image coordinates, independent of camera scale.
// The bridge runs east-west; only its deck overrides the water collision.
const WATER_OUTLINE=[[575,68],[640,60],[690,48],[730,44],[780,54],[810,55],[850,62],[895,63],[930,45],[952,14],[987,0],[1100,0],[1098,24],[1060,30],[1050,75],[1070,111],[1048,135],[1010,136],[984,121],[950,119],[915,129],[880,130],[846,137],[831,150],[818,176],[800,190],[784,211],[765,227],[737,240],[705,250],[675,252],[651,243],[640,229],[653,215],[676,204],[692,189],[704,168],[712,151],[696,132],[670,119],[645,111],[620,103],[595,91],[575,83]];
const BRIDGE_DECK=[[681,134],[701,126],[722,109],[746,101],[771,99],[795,103],[817,113],[839,130],[859,138],[859,157],[839,152],[817,137],[795,128],[771,125],[746,128],[722,139],[701,153],[681,155]];
function insidePolygon(x,y,points){
 let inside=false;
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const [ax,ay]=points[i], [bx,by]=points[j];
  if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)inside=!inside;
 }
 return inside;
}
function waterCollision(worldX,worldY){
 const x=worldX*1536/WORLD_WIDTH,y=worldY*1024/WORLD_HEIGHT;
 // A small footprint prevents the fox's paws from slipping into the shoreline.
 if(x<569||x>1106||y>258)return false;
 return [[0,0],[-5,0],[5,0],[0,-4],[0,4]].some(([dx,dy])=>
  insidePolygon(x+dx,y+dy,WATER_OUTLINE)&&!insidePolygon(x+dx,y+dy,BRIDGE_DECK));
}
// Solid scenery is traced at ground level, not across the full painted sprite.
// Ellipses describe lamp bases, tree roots, stones and the central raised planter.
const SCENERY_FOOTPRINTS=[
 // Four lamp bases.
 [613,319,19,13],[920,319,19,13],[626,770,19,13],[913,770,19,13],
 // Central raised flower planter.
 [768,462,95,46],
 // Major tree roots, stumps and large rocks around the map perimeter.
 [44,204,43,26],[341,73,32,13],[553,125,34,21],[1198,87,30,15],
 [1422,102,31,18],[1510,204,36,25],[17,400,28,23],[1510,522,34,22],
 [46,969,43,26],[510,984,30,17],[1032,984,32,18],[1454,1009,44,19],
 [1157,990,27,16],[81,367,29,20],[1409,215,30,23],
 [43,665,30,19],[1382,688,28,18],[16,829,27,17],[1470,778,27,18],
 [117,953,25,16],[1361,945,37,22],[1384,943,18,13],
 [641,634,18,10],[880,805,18,12]
];
// Narrow ground-plane strips for fences, angled benches and the fallen log.
const SCENERY_SEGMENTS=[
 // Left and right upper fences.
 [82,258,161,245,7],[1372,245,1490,294,7],
 // Left middle fence and right middle fence; follow their bends.
 [1,674,19,634,7],[19,634,65,608,7],[65,608,115,585,7],
 [1422,581,1483,612,7],[1483,612,1526,649,7],[1526,649,1535,675,7],
 // Bench feet and seats, not their tall backrests.
 [607,475,650,506,13],[885,505,930,474,13],
 // Fallen log.
 [34,459,99,426,17]
];
function distanceToSegment(x,y,ax,ay,bx,by){
 const dx=bx-ax,dy=by-ay;
 const t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));
 return Math.hypot(x-ax-t*dx,y-ay-t*dy);
}
function sceneryCollision(worldX,worldY){
 const x=worldX*1536/WORLD_WIDTH,y=worldY*1024/WORLD_HEIGHT;
 if(SCENERY_FOOTPRINTS.some(([cx,cy,rx,ry])=>((x-cx)/(rx+5))**2+((y-cy)/(ry+4))**2<=1))return true;
 return SCENERY_SEGMENTS.some(([ax,ay,bx,by,r])=>distanceToSegment(x,y,ax,ay,bx,by)<=r+5);
}
function collide(x,y){
 const cx=x+FOOT_X,foot=y+FOOT_Y;
 if(x<0||x>WORLD_WIDTH-PLAYER_SIZE||y<0||y>WORLD_HEIGHT-PLAYER_SIZE)return true;
 if(waterCollision(cx,foot))return true;
 if(sceneryCollision(cx,foot))return true;
 if(placedCollision(cx,foot))return true;
 if(village3D && GROVE_3D.some(([tx,tz,width])=>{
  const px=cx*1536/WORLD_WIDTH, pz=foot*1024/WORLD_HEIGHT;
  return ((px-tx)/(11+width*2.1))**2+((pz-tz)/(7+width*1.6))**2<=1;
 }))return true;
 return (village3D?PLOTS_3D:PLOTS).some(e=>e.kind==='building'&&cx>e.x+18&&cx<e.x+e.width-18&&foot>e.y+18&&foot<e.doorY-6);
}
// Prefer complete rows of houses over slicing a roof at the camera edge.
// This is relevant on wide but short monitors where cover-scaling reveals
// only ~3 of the 5 rows. The fox always remains within the safe camera area.
function chooseVerticalFraming(visibleHeight,focusY){
 const maxTop=Math.max(0,WORLD_HEIGHT-visibleHeight);
 if(!maxTop)return 0;
 const clamp=value=>Math.max(0,Math.min(maxTop,value));
 const centered=clamp(focusY-visibleHeight/2);
 const margin=Math.min(50,visibleHeight*.1);
 const rows=[...new Map(PLOTS.map(p=>[p.y,p])).values()];
 const candidates=new Set([0,maxTop,centered]);
 for(const row of rows){
  const end=row.y+row.height;
  for(const edge of [row.y-8,end+8]){
   candidates.add(clamp(edge));
   candidates.add(clamp(edge-visibleHeight));
  }
 }
 let best=centered,bestScore=Infinity;
 for(const top of candidates){
  const bottom=top+visibleHeight;
  if(focusY<top+margin||focusY>bottom-margin)continue;
  let partial=0;
  for(const row of rows){
   const end=row.y+row.height;
   const visible=Math.min(end,bottom)-Math.max(row.y,top);
   if(visible>0.01&&visible<row.height-0.01)partial++;
  }
  const score=partial*1000+Math.abs(top-centered);
  if(score<bestScore){bestScore=score;best=top;}
 }
 return best;
}
function updateCamera(x=position.x+FOOT_X,y=position.y+FOOT_Y){
 const width=viewport.clientWidth,height=viewport.clientHeight;
 if(!width||!height)return;
 // On desktop retain cover scaling and fill the screen. Portrait phones
 // reserve space above/below the image for the HUD and joystick.
 const cover=Math.max(width/WORLD_WIDTH,height/WORLD_HEIGHT);
 const scale=width<=650&&height>width
  ? Math.min(cover,Math.max(width/WORLD_WIDTH,(height-150)/WORLD_HEIGHT))
  : cover;
 const offsetX=(()=>{
  const scaled=WORLD_WIDTH*scale;
  return scaled<=width?(width-scaled)/2:Math.min(0,Math.max(width-scaled,width/2-x*scale));
 })();
 const heightInWorld=height/scale;
 const offsetY=WORLD_HEIGHT*scale<=height
  ? (height-WORLD_HEIGHT*scale)/2
  : -chooseVerticalFraming(heightInWorld,y)*scale;
 world.style.transform=`translate(${offsetX}px,${offsetY}px) scale(${scale})`;
}
new ResizeObserver(()=>{
 if(active)updateCamera();
}).observe(viewport);
function tick(now){
 if(!active)return;
 const elapsed=Math.min((now-last)||16,36);last=now;
 let dx=0,dy=0;
 if(hold.has('left'))dx--;
 if(hold.has('right'))dx++;
 if(hold.has('up'))dy--;
 if(hold.has('down'))dy++;
 // The touch joystick takes priority while actively dragged. Keep proportional
 // speed and full 360-degree movement without faster diagonal travel.
 if(joystick.pointerId!==null){dx=joystick.x;dy=joystick.y;}
 const length=Math.hypot(dx,dy);
 const moving=length>.001;
 moveX=0;moveY=0;moveStrength=Math.min(1,length);
 if(moving){
  const speed=3.0*elapsed/16.67/Math.max(1,length);
  dx*=speed;dy*=speed;
  direction=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down');
  if(village3D)[dx,dy]=village3D.movement(dx,dy);
  if(!collide(position.x+dx,position.y)){position.x+=dx;moveX=dx;}
  if(!collide(position.x,position.y+dy)){position.y+=dy;moveY=dy;}
  anim+=elapsed;if(anim>130){frame=(frame+1)%4;anim=0;}
 }else{frame=0;anim=0;}
 render();
 if(moving&&!village3D)updateCamera();
 if(village3D){
  try{village3D.draw(village3DState());}
  catch{village3D.dispose();restorePaintedVillage();}
 }
 request=requestAnimationFrame(tick);
}
function start(){
 visited=true;active=true;hold.clear();resetJoystick();last=0;
 viewport.focus({preventScroll:true});updateCamera();
 if(window.forestTownDecorate&&window.forestTownDecorate.sync)window.forestTownDecorate.sync();
 if(village3D){
  try{village3D.show(village3DState());}
  catch{village3D.dispose();restorePaintedVillage();}
 }else requestVillage3D();
 cancelAnimationFrame(request);request=requestAnimationFrame(tick);
}
function stop(){active=false;moveX=moveY=moveStrength=0;hold.clear();resetJoystick();cancelAnimationFrame(request);}
function enter(item){
 if(!isTown())return;
 if(item.kind==='future'){
   proximityHint=false;
   notice='Coming soon! More MiniSTEP adventures will open here.';
   noticeUntil=Date.now()+3500;
   status.textContent=notice;
   return;
 }
 stop();
 window.goTo(item.target);
}
/* ---------------- FOXWOOD COLLECTIBLES ----------------
   The pieces a child has earned are drawn in the 3D village. A new piece may
   only go down on open ground: inside the meadow, off the river, clear of the
   houses, the trees, the fox and the pieces already placed. Nothing here
   changes movement, building destinations or any quiz. */
const VILLAGE_UNIT_X=38/2200, VILLAGE_UNIT_Z=54/1600;
const to3DX=value=>(value-1100)*VILLAGE_UNIT_X, to3DZ=value=>(value-800)*VILLAGE_UNIT_Z;
const from3DX=value=>value/VILLAGE_UNIT_X+1100, from3DZ=value=>value/VILLAGE_UNIT_Z+800;
let decorating=null;
function villageData(){
 const student=window.WAStudent;
 if(!student||typeof student.village!=='function')return null;
 return student.village();
}
function pieceHeight(id){
 const api=window.WAVillage, item=api&&api.itemById(id);
 return item?item.height:1;
}
function pieceRadius(id){return Math.max(.22,pieceHeight(id)*.52);}
function placedPieces(){
 const state=villageData();
 if(!state)return [];
 return Object.entries(state.placed||{}).map(([id,spot])=>({
  id, height:pieceHeight(id), x:Number(spot.x)||0, z:Number(spot.z)||0, r:Number(spot.r)||0
 }));
}
function canPlacePiece(x,z,radius){
 if(!Number.isFinite(x)||!Number.isFinite(z))return false;
 // Keep every piece on the meadow the fox can actually walk.
 if(x<-19.2||x>19.2||z<-16.4||z>20.2)return false;
 const worldX=from3DX(x), worldY=from3DZ(z);
 if(collide(worldX,worldY))return false;
 const reachX=Math.abs(radius/VILLAGE_UNIT_X)*.8, reachY=Math.abs(radius/VILLAGE_UNIT_Z)*.8;
 for(const [dx,dy] of [[0,0],[-reachX,0],[reachX,0],[0,-reachY],[0,reachY]]){
  if(waterCollision(worldX+dx,worldY+dy))return false;
 }
 const foxX=to3DX(position.x+FOOT_X), foxZ=to3DZ(position.y+FOOT_Y);
 if(Math.hypot(foxX-x,foxZ-z)<radius+.55)return false;
 for(const piece of placedPieces()){
  if(decorating&&piece.id===decorating)continue;
  if(Math.hypot(piece.x-x,piece.z-z)<(radius+pieceRadius(piece.id))*.72)return false;
 }
 return true;
}
function placedCollision(cx,foot){
 const state=villageData();
 if(!state)return false;
 const x=to3DX(cx), z=to3DZ(foot);
 for(const [id,spot] of Object.entries(state.placed||{})){
  if(id===decorating)continue;
  if(Math.hypot((Number(spot.x)||0)-x,(Number(spot.z)||0)-z)<pieceRadius(id)*.55)return true;
 }
 return false;
}
window.forestTownDecorate={
 available(){return Boolean(village3D&&village3D.beginPlacement);},
 begin(item){
  if(!village3D||!item||!item.id)return false;
  decorating=item.id;
  return village3D.beginPlacement({id:item.id,height:Number(item.height)||1});
 },
 edit(id){
  if(!village3D||!id)return false;
  const state=villageData(), spot=state&&state.placed?state.placed[id]:null;
  if(!spot)return false;
  decorating=id;
  return village3D.beginPlacement({id,height:pieceHeight(id),existing:true,r:Number(spot.r)||0});
 },
 confirm(){return village3D?village3D.confirmPlacement():null;},
 rotate(){if(village3D)village3D.rotatePlacement(Math.PI/8);},
 cancel(){if(village3D)village3D.cancelPlacement();decorating=null;},
 sync(){if(village3D)village3D.setPlaced(placedPieces());}
};

window.forestTownInteract=function(){
 if(!isTown())return;
 refreshNearby();
 if(nearby){enter(nearby);return;}
 proximityHint=true;
 notice=village3D?'Move near a building, or tap its sign.':'Walk closer to a building entrance.';
 noticeUntil=Date.now()+2600;status.textContent=notice;
};
window.forestTownStart=function(){window.goTo('town');};
window.forestTownHome=function(){stop();visited=false;nativeGoTo('welcome');};
function inputBlocked(){return document.querySelector('.wa-modal-backdrop.open,.modal-overlay.open')!==null||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName||'');}
document.addEventListener('keydown',e=>{
 if(!isTown()||inputBlocked())return;
 const keys={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right'};
 const dir=keys[e.key]||keys[e.key.toLowerCase?.()];
 if(dir){hold.add(dir);e.preventDefault();return;}
 if(e.key==='Enter'||e.key===' '){if(e.target.closest('button'))return;e.preventDefault();window.forestTownInteract();}
});
document.addEventListener('keyup',e=>{
 const keys={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right'};
 const dir=keys[e.key]||keys[e.key.toLowerCase?.()];if(dir)hold.delete(dir);
});
// Pointer-captured analogue movement, so the thumb continues tracking outside
// the circle and always springs back on release, cancellation or lost focus.
function resetJoystick(){
 joystick.x=0;joystick.y=0;joystick.pointerId=null;
 if(joystickBase)joystickBase.classList.remove('active');
 if(joystickThumb)joystickThumb.style.transform='translate3d(0,0,0)';
}
function moveJoystick(e){
 if(!joystickBase||!joystickThumb||e.pointerId!==joystick.pointerId)return;
 const bounds=joystickBase.getBoundingClientRect();
 const radius=Math.max(1,(Math.min(bounds.width,bounds.height)-joystickThumb.offsetWidth)/2-4);
 let x=(e.clientX-(bounds.left+bounds.width/2))/radius;
 let y=(e.clientY-(bounds.top+bounds.height/2))/radius;
 const length=Math.hypot(x,y);
 if(length>1){x/=length;y/=length;}
 // Small central dead zone stops subtle drifting after fingers settle.
 const strength=Math.hypot(x,y);
 if(strength<.12){x=0;y=0;}
 joystick.x=x;joystick.y=y;
 joystickThumb.style.transform=`translate3d(${x*radius}px,${y*radius}px,0)`;
}
if(joystickBase&&joystickThumb){
 joystickBase.addEventListener('pointerdown',e=>{
  if(!isTown()||joystick.pointerId!==null)return;
  e.preventDefault();
  joystick.pointerId=e.pointerId;
  joystickBase.setPointerCapture(e.pointerId);
  joystickBase.classList.add('active');
  moveJoystick(e);
 });
 joystickBase.addEventListener('pointermove',e=>{if(e.pointerId===joystick.pointerId){e.preventDefault();moveJoystick(e);}});
 const release=e=>{
  if(e.pointerId!==joystick.pointerId)return;
  resetJoystick();
  if(joystickBase.hasPointerCapture(e.pointerId))joystickBase.releasePointerCapture(e.pointerId);
 };
 joystickBase.addEventListener('pointerup',release);
 joystickBase.addEventListener('pointercancel',release);
 joystickBase.addEventListener('lostpointercapture',e=>{if(e.pointerId===joystick.pointerId)resetJoystick();});
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){hold.clear();resetJoystick();}});
window.addEventListener('blur',()=>{hold.clear();resetJoystick();});
render();
})();
