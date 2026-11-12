/* MiniSTEP Forest Town navigation. Does not change any game implementation. */
(function(){
'use strict';
const ENTRIES=[
 {id:'sentence-builder',target:'language',label:'Sentence Builder',x:65,y:50},
 {id:'word-match',target:'vocab-mode',label:'Word Match',x:440,y:50},
 {id:'story-blanks',target:'story-language',label:'Story Blanks',x:815,y:50},
 {id:'ringgit-shop',target:'ringgit-role',label:'Ringgit Shop',x:65,y:410},
 {id:'word-detective',target:'detective-language',label:'Word Detective',x:440,y:410},
 {id:'math-quiz',target:'mathquiz-year',label:'Math Quiz',x:815,y:410}
];
const world=document.getElementById('town-world');
const viewport=document.getElementById('town-viewport');
const player=document.getElementById('town-player');
const status=document.getElementById('town-status');
if(!world||!viewport||!player)return;
let visited=false,position={x:580,y:735},direction='down',frame=0,last=0,anim=0,hold=new Set(),active=false,nearby=null,request=0;
const ROW={idle:0,down:1,up:2,left:3,right:4};
const MAX_X=1092,MAX_Y=760;
for(const item of ENTRIES){
  const button=document.createElement('button');
  button.type='button';button.className='town-building';
  button.style.left=item.x+'px';button.style.top=item.y+'px';
  button.setAttribute('aria-label','Enter '+item.label);
  button.innerHTML='<img src="assets/forest-town/buildings/'+item.id+'.png" alt="'+item.label+' building" draggable="false"><span class="town-door-hint">Enter '+item.label+'</span>';
  button.addEventListener('click',()=>enter(item));world.appendChild(button);item.element=button;
}
// Environment props use the illustrated PNG asset pack, not emoji placeholders.
const props=[
 ['pine-tree',10,95,125,175],['pine-tree',1045,95,122,170],
 ['oak-tree',0,525,130,185],['pine-tree',1040,525,120,170],
 ['flower-bush',360,301,78,76],['flower-bush',740,301,78,76],
 ['flower-bush',340,625,85,83],['flower-bush',760,620,85,83],
 ['mushrooms',325,690,72,69],['mushrooms',820,690,72,69],
 ['pine-tree',8,707,115,155],['oak-tree',1030,700,135,187],
 ['wooden-sign',380,745,64,100],['bench',720,758,104,77],
 ['lamp-post',392,400,72,158],['lamp-post',753,400,72,158]
];
for(const [name,x,y,width,height] of props){
 const el=document.createElement('img');
 el.className='town-prop';el.alt='';el.setAttribute('aria-hidden','true');
 el.src='assets/forest-town/props/'+name+'.png';el.draggable=false;
 Object.assign(el.style,{left:x+'px',top:y+'px',width:width+'px',height:height+'px'});
 world.appendChild(el);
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
 const door=ENTRIES.map(e=>({e,dist:Math.hypot(position.x+34-(e.x+137),position.y+64-(e.y+238))})).sort((a,b)=>a.dist-b.dist)[0];
 nearby=door.dist<115?door.e:null;
 status.textContent=nearby?'Press Enter / Interact: '+nearby.label:'Explore the village! Walk to a building entrance.';
}
function collide(x,y){
 const cx=x+34,foot=y+65;
 if(x<0||x>MAX_X||y<0||y>MAX_Y)return true;
 return ENTRIES.some(e=>cx>e.x+23&&cx<e.x+252&&foot>e.y+35&&foot<e.y+208);
}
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
 const vx=position.x+34-viewport.clientWidth/2,vy=position.y+45-viewport.clientHeight/2;
 viewport.scrollLeft=Math.max(0,vx);viewport.scrollTop=Math.max(0,vy);
 request=requestAnimationFrame(tick);
}
function start(){visited=true;active=true;hold.clear();last=0;viewport.focus({preventScroll:true});cancelAnimationFrame(request);request=requestAnimationFrame(tick);}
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
