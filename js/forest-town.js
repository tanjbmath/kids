/* MiniSTEP Forest Town navigation. Does not change any game implementation. */
(function(){
'use strict';
const WORLD_WIDTH=1200, WORLD_HEIGHT=800;
const PLAYER_SIZE=80, FOOT_X=34, FOOT_Y=65;
const ENTRIES=[
 {target:'language',label:'Sentence Builder',x:141,y:55,width:265,height:246,doorX:282,doorY:301},
 {target:'vocab-mode',label:'Word Match',x:460,y:63,width:279,height:237,doorX:602,doorY:300},
 {target:'story-language',label:'Story Blanks',x:789,y:60,width:274,height:241,doorX:927,doorY:301},
 {target:'ringgit-role',label:'Ringgit Shop',x:145,y:359,width:256,height:231,doorX:266,doorY:590},
 {target:'detective-language',label:'Word Detective',x:451,y:363,width:296,height:225,doorX:599,doorY:588},
 {target:'mathquiz-year',label:'Math Quiz',x:784,y:359,width:289,height:232,doorX:926,doorY:591}
];
const world=document.getElementById('town-world');
const viewport=document.getElementById('town-viewport');
const player=document.getElementById('town-player');
const status=document.getElementById('town-status');
if(!world||!viewport||!player)return;
let visited=false,position={x:568,y:636},direction='down',frame=0,last=0,anim=0,hold=new Set(),active=false,nearby=null,request=0;
const ROW={idle:0,down:1,up:2,left:3,right:4};
for(const item of ENTRIES){
  const button=document.createElement('button');
  button.type='button';button.className='town-building';
  Object.assign(button.style,{left:item.x+'px',top:item.y+'px',width:item.width+'px',height:item.height+'px'});
  button.setAttribute('aria-label','Enter '+item.label);
  const hint=document.createElement('span');
  hint.className='town-door-hint';
  hint.textContent='Enter '+item.label;
  hint.setAttribute('aria-hidden','true');
  button.appendChild(hint);
  button.addEventListener('focus',()=>updateCamera(item.doorX,item.doorY));
  button.addEventListener('click',()=>enter(item));world.appendChild(button);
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
 const x=frame*80,y=(frame===0&&!hold.size?0:ROW[direction])*80;
 player.style.backgroundPosition='-'+x+'px -'+y+'px';
 let distance=86;
 nearby=null;
 for(const entry of ENTRIES){
  const dy=position.y+FOOT_Y-entry.doorY;
  const doorDistance=Math.hypot(position.x+FOOT_X-entry.doorX,dy);
  if(dy>=-4&&doorDistance<distance){nearby=entry;distance=doorDistance;}
 }
 status.textContent=nearby?'Press Enter / Interact: '+nearby.label:'Explore the village! Walk to a building entrance.';
}
function collide(x,y){
 const cx=x+FOOT_X,foot=y+FOOT_Y;
 if(x<0||x>WORLD_WIDTH-PLAYER_SIZE||y<0||y>WORLD_HEIGHT-PLAYER_SIZE)return true;
 return ENTRIES.some(e=>cx>e.x+20&&cx<e.x+e.width-20&&foot>e.y+22&&foot<e.doorY-4);
}
function updateCamera(x=position.x+FOOT_X,y=position.y+FOOT_Y){
 const width=viewport.clientWidth,height=viewport.clientHeight;
 if(!width||!height)return;
 const fit=Math.min(width/WORLD_WIDTH,height/WORLD_HEIGHT);
 const scale=width<height?Math.max(fit,Math.min(.8,height/WORLD_HEIGHT)):fit;
 const offset=(view,worldSize,focus)=>{
  const scaled=worldSize*scale;
  return scaled<=view?(view-scaled)/2:Math.min(0,Math.max(view-scaled,view/2-focus*scale));
 };
 world.style.transform=`translate(${offset(width,WORLD_WIDTH,x)}px,${offset(height,WORLD_HEIGHT,y)}px) scale(${scale})`;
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
 const moving=dx!==0||dy!==0;
 if(moving){
  const speed=3.0*elapsed/16.67/Math.hypot(dx,dy);dx*=speed;dy*=speed;
  direction=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down');
  if(!collide(position.x+dx,position.y))position.x+=dx;
  if(!collide(position.x,position.y+dy))position.y+=dy;
  anim+=elapsed;if(anim>130){frame=(frame+1)%4;anim=0;}
 }else{frame=0;anim=0;}
 render();
 if(moving)updateCamera();
 request=requestAnimationFrame(tick);
}
function start(){visited=true;active=true;hold.clear();last=0;viewport.focus({preventScroll:true});updateCamera();cancelAnimationFrame(request);request=requestAnimationFrame(tick);}
function stop(){active=false;hold.clear();cancelAnimationFrame(request);document.querySelectorAll('.town-pad button').forEach(b=>b.classList.remove('pressed'));}
function enter(item){if(!isTown())return;stop();window.goTo(item.target);}
window.forestTownInteract=function(){if(isTown()&&nearby)enter(nearby);else if(isTown())status.textContent='Walk closer to a building entrance.';};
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
document.querySelectorAll('.town-pad [data-move]').forEach(button=>{
 const dir=button.dataset.move;
 const release=e=>{hold.delete(dir);button.classList.remove('pressed');try{if(button.hasPointerCapture(e.pointerId))button.releasePointerCapture(e.pointerId);}catch(_){}};
 button.addEventListener('pointerdown',e=>{e.preventDefault();button.setPointerCapture(e.pointerId);hold.add(dir);button.classList.add('pressed');});
 button.addEventListener('pointerup',release);button.addEventListener('pointercancel',release);button.addEventListener('lostpointercapture',()=>{hold.delete(dir);button.classList.remove('pressed')});
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)hold.clear();});
window.addEventListener('blur',()=>hold.clear());
render();
})();
