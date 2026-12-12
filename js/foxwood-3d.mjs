/* MiniSTEP's Foxwood Village: a quiet diorama a child decorates.
   There is no player-driven avatar and no walking to a quiz. The fox and the
   animals roam on their own, one modest cottage starts the village, and each
   quiz house's building is raised when that house's twelve-piece set is
   complete. Quizzes are entered from the home screen. */
import {
 AnimationMixer, Box3, CircleGeometry, Color, DirectionalLight, Fog, Group, HemisphereLight,
 Mesh, MeshStandardMaterial, OrthographicCamera, Plane, PlaneGeometry, RingGeometry, Raycaster,
 Scene, Shape, ShapeGeometry, SRGBColorSpace, Vector2, Vector3,
 WebGLRenderer, Line, LineBasicMaterial, BufferGeometry, CylinderGeometry, ConeGeometry
} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

const SCALE_X=38/2200, SCALE_Z=54/1600;
const wx=x=>(x-1100)*SCALE_X, wz=y=>(y-800)*SCALE_Z;
const px=x=>wx(x*2200/1536), pz=y=>wz(y*1600/1024);
const clamp=(x,a,b)=>Math.min(Math.max(x,a),b);
// The camera angle the village has always used: a gentle three-quarter view.
const FOLLOW_YAW=.18, FOLLOW_PITCH=.77;
const lerp=(a,b,t)=>a+(b-a)*t;
const villageURL=name=>new URL('../assets/forest-town/3d/'+name+'.glb',import.meta.url).href;
const collectibleURL=id=>new URL('../assets/forest-town/collectibles/'+id+'.glb',import.meta.url).href;
const stylesheet=new URL('../css/foxwood-3d.css?v=9',import.meta.url);

// Where the village may be decorated, in world units.
const MEADOW={minX:-24,maxX:24,minZ:-18,maxZ:26};
const PLAZA_Z=pz(462);
// The one building the village starts with: a modest cottage that reads as the
// fox's home and the seed of everything else.
// Clear of the river: the cottage and its garden stay on dry ground.
const STARTER={id:'starter-home',model:'starter-home',x:-.6,z:PLAZA_Z-3.4,r:.10,width:5.4,depth:4.9};
// Each quiz house raises its own building once its twelve pieces are found.
// Positions are fixed so the village grows the same way for every child.
// The river splits the map in two, so three houses stand on each bank.
const CAPSTONES={
 'sentence-builder':{model:'schoolhouse',x:-11.6,z:-9.0,r:.10,width:5.2,depth:4.6},
 'word-match':{model:'cottageRed',x:-13.6,z:-1.4,r:-.09,width:5.2,depth:4.6},
 'word-detective':{model:'owlArchive',x:5.6,z:-14.6,r:.09,width:4.4,depth:4.4},
 'story-blanks':{model:'hearthHall',x:8.0,z:2.0,r:-.08,width:5.2,depth:4.6},
 'arithmetic-practice':{model:'forge',x:3.0,z:9.0,r:.07,width:5.2,depth:4.6},
 'math-quiz':{model:'mill',x:13.0,z:9.0,r:-.09,width:5.2,depth:4.6}
};
// One river, corner to corner: upper right down to lower left. Two bridges cross it.
// The river runs from a mountain at the top right to a sea at the bottom left,
// and both ends are inside the default camera frame, so a child on a phone sees
// where the water comes from and where it goes.
const RIVER={from:[11,-19],to:[-13,26],width:4.4,bend:3.4,bend2:1.2,bridgeAt:[.34,.68]};
const RIVER_FRAME={z:46,min:18};
const SCENERY=['bridge','treeLarge','pine','bush','flowers','rock','bench','fence','lily','greenWell','flagYellow'];
// Animals that live in the village on their own.
// The roaming animals, with the same ids the child's saved village uses
// (window.WAVillage.ROAMING), so a moved animal comes back where it was left.
const ANIMALS=[
 {id:'mq-chicken',count:2,size:1.05,speed:.55,home:[-6.0,-4.0]},
 {id:'mq-sheep',count:1,size:1.15,speed:.42,home:[7.0,6.0]},
 {id:'mq-dog',count:1,size:1.05,speed:.85,home:[-9.0,2.0]}
];

function seeded(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
function polygon(points){
 const shape=new Shape();
 points.forEach(([x,z],i)=>i?shape.lineTo(x,-z):shape.moveTo(x,-z));
 shape.closePath();
 return new ShapeGeometry(shape).rotateX(-Math.PI/2);
}
function shapeMesh(scene,geo,color,x,y,z){
 const mesh=new Mesh(geo,new MeshStandardMaterial({color,roughness:1}));
 mesh.position.set(x,y,z);
 scene.add(mesh);
 return mesh;
}
function makeGround(scene){
 const geo=new PlaneGeometry(196,188,84,84).rotateX(-Math.PI/2);
 const positions=geo.attributes.position,colors=[];
 const meadow=new Color('#86ab48'), woodland=new Color('#416f42');
 const rand=seeded(72014);
 for(let i=0;i<positions.count;i++){
  const x=positions.getX(i),z=positions.getZ(i);
  const outside=Math.max(0,Math.abs(x)-23,Math.abs(z)-19);
  positions.setY(i,outside?(Math.cos(x*.19)+Math.sin(z*.17))*Math.min(2.4,outside*.11)-.14:-.04);
  const rim=clamp(outside*.040,0,.81);
  const c=meadow.clone().lerp(woodland,rim);
  // A soft clearing around the fox's home keeps the seed of the village readable.
  const clearing=clamp(1-Math.hypot((x-STARTER.x)/7.2,(z-STARTER.z)/6.0),0,1);
  if(clearing>0)c.lerp(new Color('#93b168'),clearing*clearing*(3-2*clearing)*.7);
  c.multiplyScalar(.94+rand()*.12+Math.sin(x*.23+z*.36)*.045);
  colors.push(c.r,c.g,c.b);
 }
 geo.setAttribute('color',new (positions.constructor)(new Float32Array(colors),3));
 geo.computeVertexNormals();
 scene.add(new Mesh(geo,new MeshStandardMaterial({vertexColors:true,roughness:1})));
}
function makeWater(scene,river){
 const points=river.poly;
 shapeMesh(scene,polygon(river.bankPoly),'#c9bb85',0,.023,0);
 const geo=polygon(points),positions=geo.attributes.position,colors=[];
 for(let i=0;i<positions.count;i++){
  const x=positions.getX(i),z=positions.getZ(i);
  const blend=clamp(Math.cos(x*.49+z*.84)*.22+.35,0,1);
  const color=new Color('#329b99').lerp(new Color('#88cda3'),blend);
  colors.push(color.r,color.g,color.b);
 }
 geo.setAttribute('color',new (positions.constructor)(new Float32Array(colors),3));
 const water=new Mesh(geo,new MeshStandardMaterial({vertexColors:true,roughness:.54}));
 water.position.y=.04;
 scene.add(water);
 const ripples=new LineBasicMaterial({color:'#dff5cb',transparent:true,opacity:.5});
 for(let i=0;i<9;i++){
  const s=riverSampleAt(river,.3+i*.05);
  const line=Array.from({length:9},(_,k)=>{
   const along=(k-4)*.26;
   return new Vector3(s.x+s.tx*along+Math.sin(k*.6)*.05,.067,s.z+s.tz*along+Math.cos(k*.6)*.05);
  });
  scene.add(new Line(new BufferGeometry().setFromPoints(line),ripples));
 }
}
function prepareModel(template){
 const bounds=new Box3().setFromObject(template),dimensions=bounds.getSize(new Vector3()),center=bounds.getCenter(new Vector3());
 return {template,dimensions,center,ground:bounds.min.y};
}
function shadow(scene,x,z,width,depth){
 const mesh=shapeMesh(scene,new CircleGeometry(1,22).rotateX(-Math.PI/2),'#434c28',x,.017,z);
 mesh.material.transparent=true;mesh.material.opacity=.21;mesh.material.depthWrite=false;
 mesh.scale.set(width,1,depth);
 return mesh;
}
function lamp(scene,x,z){
 const dark='#604436',warm='#f7cc73';
 shapeMesh(scene,new CylinderGeometry(.26,.35,.22,7),dark,x,.11,z);
 shapeMesh(scene,new CylinderGeometry(.05,.084,1.22,7),dark,x,.76,z);
 const glass=shapeMesh(scene,new CylinderGeometry(.19,.14,.32,6),warm,x,1.53,z);
 glass.material.emissive.set('#d99240');glass.material.emissiveIntensity=.46;
 shapeMesh(scene,new ConeGeometry(.27,.21,6),dark,x,1.79,z);
}
function loadStyle(){
 const existing=document.querySelector('link[data-foxwood-3d]');
 if(existing?.sheet)return Promise.resolve();
 return new Promise((resolve,reject)=>{
  const link=existing||document.createElement('link');
  link.rel='stylesheet';link.href=stylesheet;
  link.setAttribute('data-foxwood-3d','');
  link.addEventListener('load',resolve,{once:true});
  link.addEventListener('error',()=>{link.remove();reject(new Error('Foxwood styling is unavailable'));},{once:true});
  if(!existing)document.head.append(link);
 });
}
function insidePolygon(x,z,points){
 let inside=false;
 for(let i=0,j=points.length-1;i<points.length;j=i++){
  const [ax,az]=points[i],[bx,bz]=points[j];
  if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)inside=!inside;
 }
 return inside;
}
function buildRiver(){
 const [ax,az]=RIVER.from,[bx,bz]=RIVER.to;
 const dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz);
 const ux=dx/len,uz=dz/len,nx=-uz,nz=ux;
 const steps=120,samples=[];
 // One smooth S: the river leaves the top-right corner, bows out, bows back,
 // and leaves the bottom-left corner, so the map is still cut in two.
 for(let i=0;i<=steps;i++){
  const t=i/steps;
  // Two waves make a proper S rather than a single bow.
  const wave=Math.sin(t*Math.PI*2)*RIVER.bend+Math.sin(t*Math.PI*4+.6)*RIVER.bend2;
  samples.push({t,x:ax+dx*t+nx*wave,z:az+dz*t+nz*wave});
 }
 for(let i=0;i<=steps;i++){
  const a=samples[Math.max(0,i-1)],b=samples[Math.min(steps,i+1)],s=samples[i];
  const tx=b.x-a.x,tz=b.z-a.z,l=Math.hypot(tx,tz)||1;
  s.tx=tx/l;s.tz=tz/l;s.nx=-s.tz;s.nz=s.tx;
  // A thin spring at the mountain, widening all the way to a sea at the mouth.
  const spring=.42+.58*Math.min(1,s.t/.16);
  const sea=1+3.4*Math.pow(Math.max(0,(s.t-.58)/.42),1.6);
  s.half=(RIVER.width/2)*spring*sea;
  // The beach grows as the water opens out.
  s.beach=.42+.5*Math.min(1,s.t/.2)+2.6*Math.pow(Math.max(0,(s.t-.72)/.28),1.5);
 }
 const left=[],right=[],leftBank=[],rightBank=[];
 for(const s of samples){
  left.push([s.x+s.nx*s.half,s.z+s.nz*s.half]);
  right.push([s.x-s.nx*s.half,s.z-s.nz*s.half]);
  leftBank.push([s.x+s.nx*(s.half+s.beach),s.z+s.nz*(s.half+s.beach)]);
  rightBank.push([s.x-s.nx*(s.half+s.beach),s.z-s.nz*(s.half+s.beach)]);
 }
 return {samples,steps,poly:left.concat(right.reverse()),bankPoly:leftBank.concat(rightBank.reverse()),
  ax,az,dx,dz,len,ux,uz,nx,nz,half:RIVER.width/2};
}
// Where a point sits against the river: its distance along the local normal
// (the sign is the bank) and how wide the water is right there. The water
// surface, the placement rules, the bridges and the animals all read this.
function riverAt(river,x,z){
 let best=null,bestDistance=Infinity;
 for(const s of river.samples){
  const d=(x-s.x)*(x-s.x)+(z-s.z)*(z-s.z);
  if(d<bestDistance){bestDistance=d;best=s;}
 }
 if(!best)return null;
 const signed=(x-best.x)*best.nx+(z-best.z)*best.nz;
 const along=(x-best.x)*best.tx+(z-best.z)*best.tz;
 if(best.t<=0&&along<-0.4)return {signed:Infinity,half:best.half,sample:best};
 return {signed,half:best.half,sample:best};
}
function riverSampleAt(river,t){
 const index=Math.max(0,Math.min(river.steps,Math.round(t*river.steps)));
 return river.samples[index];
}
function clipFinder(animations){
 return name=>animations.find(item=>String(item.name||'').toLowerCase().split('|').pop()===name);
}

export async function mountFoxwood({viewport,outline,bridgeDeck,onFallback}){
 const renderer=new WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});
 const scene=new Scene(),camera=new OrthographicCamera();
 const canvas=renderer.domElement;
 canvas.className='foxwood-3d-canvas';
 canvas.setAttribute('aria-hidden','true');
 const layer=document.createElement('div');
 layer.className='foxwood-3d-labels';
 let disposed=false,frame=0,lastTime=0,running=false;
 const loader=new GLTFLoader();
 const placedModels=new Map(),pendingModels=new Set();
 let placement=null,onPick=null,onPlacementChange=null;
 let river=null;
 let clock=0;             // seconds the village has been on screen
 const bridges=[];         // {x,z,nx,nz,span,deck,plus,minus}
 const meadowTrees=[];     // trees a child may clear by building on them
 const clearedSpots=[];    // where a tree was removed, so regrowth waits a while
 const buildings=[];       // {id,x,z,width,depth,group,box}
 const walkers=[];         // roaming animals and the fox
 const pointer={x:null,y:null};
 const nearBridge=(x,z,pad)=>{
  for(const bridge of bridges){
   const dx=x-bridge.x,dz=z-bridge.z;
   const along=dx*bridge.nx+dz*bridge.nz;
   const across=-dx*bridge.nz+dz*bridge.nx;
   if(Math.abs(along)<=bridge.span/2+pad&&Math.abs(across)<=bridge.deck/2+pad)return bridge;
  }
  return null;
 };
 const onBridge=(x,z)=>nearBridge(x,z,.5);
 // Where the river actually is, in one place. A bridge deck is not water: it
 // carries a piece and an animal exactly like grass does.
 const inWater=(x,z)=>{
  if(!river)return false;
  const at=riverAt(river,x,z);
  return Boolean(at)&&Math.abs(at.signed)<at.half;
 };
 const onWater=(x,z)=>inWater(x,z)&&!onBridge(x,z);
 const sideOf=(x,z)=>{
  if(!river)return 0;
  const at=riverAt(river,x,z);
  return at?at.signed:0;
 };
 const nearestBridge=(x,z)=>{
  let best=null,bestDistance=Infinity;
  for(const bridge of bridges){
   const distance=Math.hypot(bridge.x-x,bridge.z-z);
   if(distance<bestDistance){best=bridge;bestDistance=distance;}
  }
  return best;
 };
 const insideBox=(x,z,box,pad)=>x+pad>box.minX&&x-pad<box.maxX&&z+pad>box.minZ&&z-pad<box.maxZ;
 const mouse=new Vector2(),raycaster=new Raycaster();
 const groundPlane=new Plane(new Vector3(0,1,0),0),tapPoint=new Vector3();

 canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();dispose();onFallback();},{once:true});

 function dispose(){
  if(disposed)return;
  disposed=true;
  cancelAnimationFrame(frame);
  canvas.remove();layer.remove();
  viewport.classList.remove('has-foxwood-3d');
  const geometries=new Set(),materials=new Set(),textures=new Set();
  scene.traverse(node=>{
   if(node.geometry)geometries.add(node.geometry);
   for(const material of node.material?(Array.isArray(node.material)?node.material:[node.material]):[])materials.add(material);
  });
  for(const material of materials){
   for(const value of Object.values(material))if(value?.isTexture)textures.add(value);
   material.dispose();
  }
  for(const texture of textures)texture.dispose();
  for(const geometry of geometries)geometry.dispose();
  renderer.dispose();
 }

 const resources=new Map();
 function add(name,x,z,width,depth=width,rotation=0,y=0){
  const {template,dimensions,center,ground}=resources.get(name);
  const model=template.clone(true),anchor=new Group(),fitted=new Group();
  const factor=Math.min(width/(Math.abs(Math.cos(rotation))*dimensions.x+Math.abs(Math.sin(rotation))*dimensions.z),
   depth/(Math.abs(Math.sin(rotation))*dimensions.x+Math.abs(Math.cos(rotation))*dimensions.z));
  model.position.set(-center.x,-ground,-center.z);
  fitted.add(model);fitted.rotation.y=rotation;fitted.scale.setScalar(factor);anchor.add(fitted);
  anchor.position.set(x,y,z);
  scene.add(anchor);
  return anchor;
 }

 /* ---------- the village the child has built ---------- */
 function buildingBox(entry){
  return {minX:entry.x-entry.width*.52,maxX:entry.x+entry.width*.52,
   minZ:entry.z-entry.depth*.52,maxZ:entry.z+entry.depth*.52};
 }
 function addBuilding(id,model,x,z,rotation,width,depth){
  if(buildings.some(entry=>entry.id===id))return;
  const anchor=add(model,x,z,width,depth,rotation,.035);
  shadow(scene,x,z,width*.59,depth*.42);
  const entry={id,x,z,width,depth,group:anchor};
  entry.box=buildingBox(entry);
  buildings.push(entry);
 }
 function removeBuilding(id){
  const index=buildings.findIndex(entry=>entry.id===id);
  if(index<0)return;
  scene.remove(buildings[index].group);
  buildings.splice(index,1);
 }
 // Keep the rendered village equal to the child's saved state: the starter
 // cottage always stands, and each house building appears when its set is done.
 // Every building plot sits on dry ground, worked out once from the river.
 const lots=new Map();
 function lotFor(house){
  if(!lots.has(house)){
   const entry=CAPSTONES[house];
   const spot=findDrySpot(entry.x,entry.z,Math.max(entry.width,entry.depth)*.62);
   lots.set(house,spot);
  }
  return lots.get(house);
 }
 function setVillage(village){
  const state=village||{placed:{},capstones:[]};
  const capstones=new Set(state.capstones||[]);
  for(const [house,entry] of Object.entries(CAPSTONES)){
   const lot=lotFor(house);
   if(capstones.has(house))addBuilding('capstone:'+house,entry.model,lot.x,lot.z,entry.r,entry.width,entry.depth);
   else removeBuilding('capstone:'+house);
  }
  const wanted=new Map();
  for(const [id,spot] of Object.entries(state.placed||{})){
   if(!spot||!Number.isFinite(Number(spot.x))||!Number.isFinite(Number(spot.z)))continue;
   wanted.set(id,{id,x:Number(spot.x),z:Number(spot.z),r:Number(spot.r)||0});
  }
  for(const id of [...placedModels.keys()])if(!wanted.has(id))removeCollectible(id);
  // Animals: a home saved by the child wins over the default one.
  const homes=state.animals||{};
  for(const walker of walkers){
    const spot=homes[walker.id];
    if(!spot||!Number.isFinite(Number(spot.x))||!Number.isFinite(Number(spot.z)))continue;
    if(placement&&placement.animal===walker.id)continue;
    const dry=findDrySpot(Number(spot.x),Number(spot.z),1.1);
    const x=dry.x,z=dry.z;
    walker.home=[x,z];
    walker.path=null;walker.target=null;
    walker.group.position.set(x,walker.group.position.y,z);
  }
  for(const [id,piece] of wanted){
   const entry=placedModels.get(id);
   if(entry){
    entry.anchor.position.set(piece.x,0,piece.z);
    entry.anchor.rotation.y=piece.r;
    entry.piece=piece;
    continue;
   }
   if(pendingModels.has(id))continue;
   pendingModels.add(id);
   addCollectible(piece).catch(()=>{}).finally(()=>pendingModels.delete(id));
  }
 }
 function fitCollectible(template,height){
  const model=template.template.clone(true),anchor=new Group(),fitted=new Group();
  const scale=height>0?height/Math.max(template.dimensions.y,.001):1;
  model.position.set(-template.center.x,-template.ground,-template.center.z);
  fitted.add(model);fitted.scale.setScalar(scale);anchor.add(fitted);
  const radius=Math.max(.2,Math.max(template.dimensions.x,template.dimensions.z)*scale/2);
  // For fencing: how long one panel is, and which local axis it runs along.
  const longOnZ=template.dimensions.z>=template.dimensions.x;
  const length=Math.max(template.dimensions.x,template.dimensions.z)*scale;
  return {anchor,fitted,radius,length,longOnZ};
 }
 const collectibleTemplates=new Map();
 function collectibleTemplate(id){
  if(collectibleTemplates.has(id))return collectibleTemplates.get(id);
  const promise=loader.loadAsync(collectibleURL(id)).then(model=>prepareModel(model.scene));
  promise.catch(()=>collectibleTemplates.delete(id));
  collectibleTemplates.set(id,promise);
  return promise;
 }
 function addCollectible(piece){
  return collectibleTemplate(piece.id).then(template=>{
   if(disposed)return null;
   const fitted=fitCollectible(template,Number(piece.height)||1);
   fitted.anchor.position.set(piece.x,0,piece.z);
   fitted.anchor.rotation.y=piece.r;
   fitted.anchor.userData.collectible=piece.id;
   scene.add(fitted.anchor);
   placedModels.set(piece.id,{...fitted,piece});
   return fitted;
  });
 }
 function removeCollectible(id){
  const entry=placedModels.get(id);
  if(!entry)return;
  scene.remove(entry.anchor);
  placedModels.delete(id);
 }

 /* ---------- trees a child can clear and the meadow can regrow ---------- */
 const MAX_MEADOW_TREES=34, REGROW_EVERY=48, CLEAR_MEMORY=180;
 let regrowTimer=REGROW_EVERY*.45;
 function addMeadowTree(x,z,width,grow){
  const kind=Math.random()<.42?'pine':'treeLarge';
  const anchor=add(kind,x,z,width,width,Math.random()*Math.PI);
  const entry={anchor,x,z,width,grow:grow?0:undefined};
  if(grow)anchor.scale.setScalar(.02);
  meadowTrees.push(entry);
  return entry;
 }
 // Putting a piece down clears whatever trees it lands on.
 function clearTreesAt(x,z,radius){
  for(let i=meadowTrees.length-1;i>=0;i--){
   const tree=meadowTrees[i];
   if(Math.hypot(tree.x-x,tree.z-z)>radius+tree.width*.4)continue;
   scene.remove(tree.anchor);
   meadowTrees.splice(i,1);
   clearedSpots.push({x:tree.x,z:tree.z,at:clock});
  }
 }
 function meadowSpotFree(x,z){
  if(!clearOfWater(x,z,1.2)||nearBridge(x,z,1.3))return false;
  for(const entry of buildings)if(insideBox(x,z,entry.box,1.3))return false;
  for(const [,entry] of placedModels){
   if(Math.hypot(entry.anchor.position.x-x,entry.anchor.position.z-z)<entry.radius+1.2)return false;
  }
  for(const tree of meadowTrees)if(Math.hypot(tree.x-x,tree.z-z)<2.4)return false;
  for(const spot of clearedSpots)if(clock-spot.at<CLEAR_MEMORY&&Math.hypot(spot.x-x,spot.z-z)<3.4)return false;
  for(const walker of walkers)if(Math.hypot(walker.group.position.x-x,walker.group.position.z-z)<1.4)return false;
  return true;
 }
 function regrowTrees(dt){
  regrowTimer-=dt;
  if(regrowTimer>0)return;
  regrowTimer=REGROW_EVERY;
  if(meadowTrees.length>=MAX_MEADOW_TREES)return;
  for(let attempt=0;attempt<14;attempt++){
   const x=MEADOW.minX+1.6+Math.random()*(MEADOW.maxX-MEADOW.minX-3.2);
   const z=MEADOW.minZ+1.6+Math.random()*(MEADOW.maxZ-MEADOW.minZ-3.2);
   if(!meadowSpotFree(x,z))continue;
   addMeadowTree(x,z,1.7+Math.random()*1.2,true);
   return;
  }
 }
 function growTrees(dt){
  for(const tree of meadowTrees){
   if(tree.grow===undefined||tree.grow>=1)continue;
   tree.grow=Math.min(1,tree.grow+dt/1.8);
   const eased=1-Math.pow(1-tree.grow,3);
   tree.anchor.scale.setScalar(Math.max(.02,eased));
  }
 }

 /* ---------- decorating ---------- */
 function placementPoint(clientX,clientY){
  const bounds=canvas.getBoundingClientRect();
  if(!bounds.width||!bounds.height)return null;
  mouse.set(2*(clientX-bounds.left)/bounds.width-1,1-2*(clientY-bounds.top)/bounds.height);
  raycaster.setFromCamera(mouse,camera);
  if(!raycaster.ray.intersectPlane(groundPlane,tapPoint))return null;
  return {x:tapPoint.x,z:tapPoint.z};
 }
 // Nothing the village ships with is allowed to sit in the water, whatever
 // shape the river takes. Defaults are nudged to the nearest dry ground.
 function findDrySpot(x,z,radius){
  const clear=(px,pz)=>{
   if(px<MEADOW.minX||px>MEADOW.maxX||pz<MEADOW.minZ||pz>MEADOW.maxZ)return false;
   for(const [dx,dz] of [[0,0],[-radius,0],[radius,0],[0,-radius],[0,radius]]){
    if(onWater(px+dx,pz+dz))return false;
   }
   return true;
  };
  if(clear(x,z))return {x,z};
  for(let ring=1.5;ring<=18;ring+=1.5){
   for(let step=0;step<16;step++){
    const angle=step*Math.PI/8;
    const px=x+Math.cos(angle)*ring,pz=z+Math.sin(angle)*ring;
    if(clear(px,pz))return {x:px,z:pz};
   }
  }
  return {x,z};
 }
 // A default object is only placed where its whole footprint is dry.
 const clearOfWater=(x,z,radius)=>{
  for(const [dx,dz] of [[0,0],[-radius,0],[radius,0],[0,-radius],[0,radius]]){
   if(onWater(x+dx,z+dz))return false;
  }
  return true;
 };
 function canPlaceAt(x,z,radius,ignore){
  if(!Number.isFinite(x)||!Number.isFinite(z))return false;
  if(x<MEADOW.minX||x>MEADOW.maxX||z<MEADOW.minZ||z>MEADOW.maxZ)return false;
  // The river and its banks stay clear, on every side of the piece. Both banks
  // are fine to build on, and a bridge deck counts as land.
  for(const [dx,dz] of [[0,0],[-radius*.8,0],[radius*.8,0],[0,-radius*.8],[0,radius*.8]]){
   if(onWater(x+dx,z+dz))return false;
  }
  for(const entry of buildings){
   const box=entry.box;
   if(x+radius*.8>box.minX&&x-radius*.8<box.maxX&&z+radius*.8>box.minZ&&z-radius*.8<box.maxZ)return false;
  }
  for(const [id,entry] of placedModels){
   if(id===ignore)continue;
   if(Math.hypot(entry.anchor.position.x-x,entry.anchor.position.z-z)<(radius+entry.radius)*.72)return false;
  }
  for(const walker of walkers){
   if(walker.kind==='fox'&&Math.hypot(walker.group.position.x-x,walker.group.position.z-z)<radius+.5)return false;
  }
  return true;
 }
 // An animal can go anywhere open: not the river, not inside a building, not
 // inside a piece, and not on top of another animal.
 function canPlaceAnimalAt(x,z,radius,id){
  if(!Number.isFinite(x)||!Number.isFinite(z))return false;
  if(x<MEADOW.minX+.8||x>MEADOW.maxX-.8||z<MEADOW.minZ+.8||z>MEADOW.maxZ-.8)return false;
  if(onWater(x,z))return false;
  for(const entry of buildings)if(insideBox(x,z,entry.box,radius))return false;
  for(const [,entry] of placedModels){
   if(Math.hypot(entry.anchor.position.x-x,entry.anchor.position.z-z)<entry.radius*.7+radius*.3)return false;
  }
  for(const walker of walkers){
   if(walker.id===id)continue;
   if(Math.hypot(walker.group.position.x-x,walker.group.position.z-z)<radius+walker.size*.3)return false;
  }
  return true;
 }
 // Fencing runs: a panel set beside another snaps to the run and lines up with
 // it, so panels join instead of leaning against each other.
 const isFenceId=id=>/fence/i.test(String(id||""));
 const FENCE_ALIGN=5.2, FENCE_SNAP=2.6;
 function fenceRun(entry){
  const rotation=entry.anchor.rotation.y;
  const along=entry.longOnZ
   ?{x:Math.sin(rotation),z:Math.cos(rotation)}
   :{x:Math.cos(rotation),z:-Math.sin(rotation)};
  return {rotation,along,length:Math.max(.5,entry.length||1.4)};
 }
 function snapFence(target){
  let nearest=null,nearestDistance=Infinity;
  for(const [id,entry] of placedModels){
   if(!isFenceId(id)||id===target.id)continue;
   const run=fenceRun(entry);
   const distance=Math.hypot(entry.anchor.position.x-target.x,entry.anchor.position.z-target.z);
   if(distance>FENCE_ALIGN+run.length*3)continue;
   if(distance<nearestDistance){nearestDistance=distance;nearest={run,entry};}
  }
  if(!nearest){
   target.snapped=false;
   return;
  }
  const {run,entry}=nearest;
  const ax=entry.anchor.position.x,az=entry.anchor.position.z;
  // Which way along the run the child is reaching, then the first free slot
  // that way: a panel joins the end of the run instead of leaving a hole.
  const reach=(target.x-ax)*run.along.x+(target.z-az)*run.along.z;
  const reachLimit=FENCE_SNAP+run.length*2;
  for(const dir of reach>=0?[1,-1]:[-1,1]){
   for(let step=1;step<=6;step++){
    const x=ax+run.along.x*run.length*step*dir,z=az+run.along.z*run.length*step*dir;
    if(Math.hypot(x-target.x,z-target.z)>reachLimit)break;
    if(!canPlaceAt(x,z,target.radius,target.id))continue;
    target.x=Math.round(x*100)/100;
    target.z=Math.round(z*100)/100;
    target.r=run.rotation;
    target.snapped=true;
    return;
   }
  }
  target.snapped=false;
  // Close to a run but no free slot: at least line the panel up with it.
  if(nearestDistance<=FENCE_ALIGN)target.r=run.rotation;
 }
 function placementRing(){
  const ring=new Mesh(new RingGeometry(1,1.16,44).rotateX(-Math.PI/2),
   new MeshStandardMaterial({color:'#8ce08a',transparent:true,opacity:.85,depthWrite:false,roughness:1}));
  ring.position.y=.05;ring.renderOrder=3;scene.add(ring);
  return ring;
 }
 function movePlacement(point){
  if(!placement||!point)return;
  if(placement.animal){
   const walker=walkers.find(item=>item.id===placement.animal);
   placement.x=point.x;placement.z=point.z;
   placement.ok=canPlaceAnimalAt(placement.x,placement.z,placement.radius,placement.animal);
   if(walker){
    const dx=placement.x-walker.group.position.x,dz=placement.z-walker.group.position.z;
    if(Math.hypot(dx,dz)>.04)walker.group.rotation.y=Math.atan2(dx,dz);
    walker.group.position.x=placement.x;
    walker.group.position.z=placement.z;
   }
   if(placement.ring){
    placement.ring.position.set(placement.x,.05,placement.z);
    placement.ring.scale.setScalar(Math.max(.6,placement.radius*1.05));
    placement.ring.material.color.set(placement.ok?'#8ce08a':'#ff8f7a');
   }
   onPlacementChange&&onPlacementChange({ok:placement.ok,animal:placement.animal,x:placement.x,z:placement.z});
   return;
  }
  placement.x=point.x;placement.z=point.z;
  if(isFenceId(placement.id))snapFence(placement);
  // The ghost model loads a moment after the tap; keep tracking the finger
  // while it does, instead of failing on a target that is not there yet.
  if(placement.target){
   placement.target.position.set(placement.x,0,placement.z);
   placement.target.rotation.y=placement.r;
  }
  placement.ok=canPlaceAt(placement.x,placement.z,placement.radius,placement.id);
  if(placement.ring){
   placement.ring.position.set(placement.x,.05,placement.z);
   placement.ring.scale.setScalar(Math.max(.6,placement.radius*1.05));
   placement.ring.material.color.set(placement.ok?'#8ce08a':'#ff8f7a');
  }
  onPlacementChange&&onPlacementChange({ok:placement.ok,x:placement.x,z:placement.z,r:placement.r});
 }
 function clearPlacement(){
  if(!placement)return;
  if(placement.animal&&placement.original){
   const walker=walkers.find(item=>item.id===placement.animal);
   if(walker){
    walker.group.position.set(placement.original.x,walker.group.position.y,placement.original.z);
    walker.group.rotation.y=placement.original.r;
    walker.path=null;walker.target=null;walker.rest=.6;
   }
  }
  if(placement.ring)scene.remove(placement.ring);
  if(placement.ghost&&placement.target)scene.remove(placement.target);
  if(placement.existing&&placement.target&&placement.original){
   placement.target.position.set(placement.original.x,0,placement.original.z);
   placement.target.rotation.y=placement.original.r;
  }
  placement=null;
 }
 function beginPlacement(request){
  if(request&&typeof request.animal==='string'){
   const walker=walkers.find(item=>item.id===request.animal);
   if(!walker)return false;
   clearPlacement();
   placement={animal:walker.id,id:null,r:walker.group.rotation.y,ok:false,
    x:walker.group.position.x,z:walker.group.position.z,target:null,ghost:false,existing:false,
    original:{x:walker.group.position.x,z:walker.group.position.z,r:walker.group.rotation.y},
    radius:Math.max(.75,walker.size*.34),ring:placementRing(),height:0};
   walker.path=null;walker.target=null;walker.rest=0;
   placement.ring.position.set(placement.x,.05,placement.z);
   placement.ring.scale.setScalar(Math.max(.6,placement.radius*1.05));
   movePlacement({x:placement.x,z:placement.z});
   return true;
  }
  if(!request||typeof request.id!=='string')return false;
  clearPlacement();
  const height=Number(request.height)||1;
  const existing=request.existing?placedModels.get(request.id):null;
  placement={id:request.id,r:Number(request.r)||0,ok:false,x:0,z:0,target:null,ghost:false,
   existing:Boolean(existing),original:null,radius:.5,ring:null,height};
  if(existing){
   placement.target=existing.anchor;
   placement.radius=existing.radius;
   placement.x=existing.anchor.position.x;
   placement.z=existing.anchor.position.z;
   placement.r=existing.anchor.rotation.y;
   placement.original={x:placement.x,z:placement.z,r:placement.r};
  }else{
   // Start the ghost in the middle of the clearing, then let the child drag it.
   const point=pointer.x!==null?placementPoint(pointer.x,pointer.y):null;
   placement.x=point?point.x:STARTER.x+3.4;
   placement.z=point?point.z:STARTER.z+3.6;
   placement.ghost=true;
  }
  placement.ring=placementRing();
  if(placement.ghost){
   const start=placement;
   collectibleTemplate(request.id).then(template=>{
    if(disposed||placement!==start)return;
    const fitted=fitCollectible(template,height);
    fitted.anchor.traverse(node=>{
     if(!node.isMesh)return;
     const soften=material=>{
      const copy=material.clone();
      copy.transparent=true;copy.opacity=.72;copy.depthWrite=false;
      return copy;
     };
     node.material=Array.isArray(node.material)?node.material.map(soften):soften(node.material);
    });
    start.target=fitted.anchor;
    start.radius=fitted.radius;
    scene.add(fitted.anchor);
    movePlacement({x:start.x,z:start.z});
   }).catch(()=>{
    if(placement===start){clearPlacement();onPlacementChange&&onPlacementChange({ok:false,error:'load'});}
   });
   placement.ring.position.set(placement.x,.05,placement.z);
  }else{
   movePlacement({x:placement.x,z:placement.z});
  }
  return true;
 }
 function confirmPlacement(){
  if(!placement||!placement.ok)return null;
  if(placement.animal){
   const spot={animal:placement.animal,x:Math.round(placement.x*100)/100,z:Math.round(placement.z*100)/100};
   const walker=walkers.find(item=>item.id===placement.animal);
   if(placement.ring)scene.remove(placement.ring);
   placement=null;
   if(walker){
    walker.home=[spot.x,spot.z];
    walker.group.position.set(spot.x,walker.group.position.y,spot.z);
    walker.path=null;walker.target=null;walker.rest=1.1;
   }
   return spot;
  }
  const spot={x:Math.round(placement.x*100)/100,z:Math.round(placement.z*100)/100,r:Math.round(placement.r*100)/100};
  const done=placement;
  clearTreesAt(spot.x,spot.z,Math.max(1.5,done.radius));
  if(done.ring)scene.remove(done.ring);
  placement=null;
  if(done.ghost){
   if(done.target)scene.remove(done.target);
   addCollectible({id:done.id,x:spot.x,z:spot.z,r:spot.r,height:done.height}).catch(()=>{});
  }
  return spot;
 }
 function rotatePlacement(delta){
  if(!placement||placement.animal)return;
  placement.snapped=false;
  placement.r+=Number(delta)||Math.PI/8;
  if(placement.target)placement.target.rotation.y=placement.r;
  onPlacementChange&&onPlacementChange({ok:placement.ok,x:placement.x,z:placement.z,r:placement.r});
 }
 canvas.addEventListener('pointermove',event=>{
  pointer.x=event.clientX;pointer.y=event.clientY;
  if(!placement)return;
  const point=placementPoint(event.clientX,event.clientY);
  if(point)movePlacement(point);
 });
 // What the finger is on: a placed piece or one of the animals.
 function pickAt(clientX,clientY){
  const bounds=canvas.getBoundingClientRect();
  if(!bounds.width||!bounds.height)return null;
  mouse.set(2*(clientX-bounds.left)/bounds.width-1,1-2*(clientY-bounds.top)/bounds.height);
  raycaster.setFromCamera(mouse,camera);
  for(const walker of walkers){
   if(raycaster.intersectObject(walker.group,true).length)return {animal:walker.id};
  }
  for(const [id,entry] of placedModels){
   if(raycaster.intersectObject(entry.anchor,true).length)return {id};
  }
  return null;
 }
 canvas.addEventListener('pointerdown',event=>{
  pointer.x=event.clientX;pointer.y=event.clientY;
  if(placement){
   const point=placementPoint(event.clientX,event.clientY);
   if(point)movePlacement(point);
   return;
  }
  // Dragging starts on the press, so a piece or an animal can be picked up and
  // moved in one gesture, exactly like the animals.
  if(event.isPrimary===false)return;
  const hit=pickAt(event.clientX,event.clientY);
  if(!hit)return;
  if(hit.animal)onPick&&onPick({animal:hit.animal});
  else onPick&&onPick({id:hit.id});
 });
 canvas.addEventListener('click',event=>{
  if(placement){
   const point=placementPoint(event.clientX,event.clientY);
   if(point)movePlacement(point);
   if(event.pointerType!=='touch'&&placement.ok){
    const spot=confirmPlacement();
    if(spot)onPlacementChange&&onPlacementChange({ok:true,placed:true,animal:spot.animal,x:spot.x,z:spot.z,r:spot.r});
   }
   return;
  }
  const bounds=canvas.getBoundingClientRect();
  if(!bounds.width||!bounds.height)return;
  mouse.set(2*(event.clientX-bounds.left)/bounds.width-1,1-2*(event.clientY-bounds.top)/bounds.height);
  raycaster.setFromCamera(mouse,camera);
  for(const walker of walkers){
   if(raycaster.intersectObject(walker.group,true).length){
    onPick&&onPick({animal:walker.id});
    return;
   }
  }
  for(const [id,entry] of placedModels){
   if(raycaster.intersectObject(entry.anchor,true).length){
    onPick&&onPick({id});
    return;
   }
  }
 });

 /* ---------- the fox and the village animals ---------- */
 function addWalker({model,size,speed,home,kind,id}){
  const entry={id,kind,size,speed,home,target:null,path:null,rest:0,mixer:null,action:null,group:new Group()};
  entry.load=loader.loadAsync(model.startsWith('mq-')?collectibleURL(model):villageURL(model)).then(gltf=>{
   const mesh=prepareModel(gltf.scene);
   const rig=new Group();
   const scale=size/Math.max(mesh.dimensions.y,.001);
   mesh.template.position.set(-mesh.center.x,-mesh.ground,-mesh.center.z);
   rig.scale.setScalar(scale);rig.add(mesh.template);entry.group.add(rig);
   if(gltf.animations&&gltf.animations.length){
    entry.mixer=new AnimationMixer(mesh.template);
    const find=clipFinder(gltf.animations);
    const idle=find('idle'),walk=find('walk')||find('walking')||find('run');
    entry.idleClip=idle?entry.mixer.clipAction(idle):null;
    entry.walkClip=walk?entry.mixer.clipAction(walk):null;
    entry.action=entry.idleClip||entry.walkClip;
    entry.action&&entry.action.play();
   }
   scene.add(entry.group);
   walkers.push(entry);
   return entry;
  }).catch(()=>null);
  return entry;
 }
 const roamRand=seeded(51423);
 // A walker never swims: if its next stop is on the other bank it walks to a
 // bridge, over it, and only then on to where it was going.
 function planRoute(from,to){
  if(!river)return [to];
  const here=sideOf(from.x,from.z),there=sideOf(to.x,to.z);
  if(here*there>=0)return [to];
  const bridge=nearestBridge((from.x+to.x)/2,(from.z+to.z)/2);
  if(!bridge)return [to];
  const startOnPlus=here>0;
  return [startOnPlus?bridge.plus:bridge.minus,startOnPlus?bridge.minus:bridge.plus,to];
 }
 function newTarget(walker){
  const spread=walker.kind==='fox'?11:5.2;
  const [hx,hz]=walker.home;
  let x=clamp(hx+(roamRand()-.5)*spread*2,MEADOW.minX+1.4,MEADOW.maxX-1.4);
  let z=clamp(hz+(roamRand()-.5)*spread*2,MEADOW.minZ+1.4,MEADOW.maxZ-1.4);
  // A stop that lands in the river would leave the animal walking into the
  // bank for ever, so keep trying until the spot is dry ground.
  for(let attempt=0;attempt<14&&onWater(x,z);attempt++){
   x=clamp(hx+(roamRand()-.5)*spread*2,MEADOW.minX+1.4,MEADOW.maxX-1.4);
   z=clamp(hz+(roamRand()-.5)*spread*2,MEADOW.minZ+1.4,MEADOW.maxZ-1.4);
  }
  if(onWater(x,z)){
   // Nowhere dry nearby: head for the nearest bridge approach instead.
   const bridge=nearestBridge(walker.group.position.x,walker.group.position.z);
   if(bridge){
    const here=sideOf(walker.group.position.x,walker.group.position.z);
    const spot=here>0?bridge.plus:bridge.minus;
    x=spot.x;z=spot.z;
   }
  }
  if(river&&roamRand()<.4){
   // Every so often, go and see the far bank instead of milling about.
   const other=-Math.sign(sideOf(walker.group.position.x,walker.group.position.z))||1;
   for(let attempt=0;attempt<12;attempt++){
    const tx=clamp(hx+(roamRand()-.5)*spread*2.4,MEADOW.minX+1.4,MEADOW.maxX-1.4);
    const tz=clamp(hz+(roamRand()-.5)*spread*2.4,MEADOW.minZ+1.4,MEADOW.maxZ-1.4);
    if(!onWater(tx,tz)&&Math.sign(sideOf(tx,tz))===other){x=tx;z=tz;break;}
   }
  }
  walker.target={x,z};
  walker.path=planRoute(walker.group.position,walker.target);
 }
 function updateWalkers(dt){
  for(const walker of walkers){
   if((!walker.path||!walker.path.length)&&walker.rest<=0)newTarget(walker);
   if(walker.rest>0){walker.rest-=dt;if(walker.mixer)walker.mixer.update(dt);continue;}
   if(!walker.path||!walker.path.length){continue;}
   // If it has not actually got anywhere in a few seconds, look again.
   walker.stuckTimer=(walker.stuckTimer||0)+dt;
   if(walker.stuckTimer>3){
    const moved=Math.hypot(walker.group.position.x-(walker.lastX??walker.group.position.x),
     walker.group.position.z-(walker.lastZ??walker.group.position.z));
    walker.lastX=walker.group.position.x;walker.lastZ=walker.group.position.z;
    walker.stuckTimer=0;
    if(moved<.12){walker.path=null;walker.target=null;walker.rest=.2;}
   }
   if(!walker.path||!walker.path.length){continue;}
   const next=walker.path[0];
   const dx=next.x-walker.group.position.x,dz=next.z-walker.group.position.z;
   const distance=Math.hypot(dx,dz);
   if(distance<.25){
    walker.path.shift();
    if(walker.path.length){
     if(walker.mixer)walker.mixer.update(dt);
     continue;
    }
    walker.path=null;
    walker.target=null;
    walker.rest=.9+roamRand()*3.4;
    if(walker.walkClip&&walker.idleClip){walker.walkClip.crossFadeTo(walker.idleClip,.25,false);walker.idleClip.play();walker.action=walker.idleClip;}
    if(walker.mixer)walker.mixer.update(dt);
    continue;
   }
   const step=Math.min(distance,walker.speed*dt);
   const nextX=walker.group.position.x+dx/distance*step;
   const nextZ=walker.group.position.z+dz/distance*step;
   if(onWater(nextX,nextZ)){
    // Something is in the way (a bridge moved, a piece blocked the deck):
    // stop, look again, and take the long way round.
    walker.path=null;
    walker.rest=.35;
    if(walker.mixer)walker.mixer.update(dt);
    continue;
   }
   walker.group.position.x=nextX;
   walker.group.position.z=nextZ;
   walker.group.rotation.y=Math.atan2(dx,dz);
   if(walker.walkClip&&walker.action!==walker.walkClip){
    if(walker.idleClip)walker.idleClip.crossFadeTo(walker.walkClip,.25,false);
    walker.walkClip.play();
    walker.action=walker.walkClip;
   }
   if(walker.mixer)walker.mixer.update(dt);
  }
 }

 try {
  await loadStyle();
  const names=[...new Set([...Object.values(CAPSTONES).map(entry=>entry.model),...SCENERY,'starter-home','mountain'])];
  const [loaded,avatar]=await Promise.all([
   Promise.all(names.map(async name=>{
    const url=name==='starter-home'?collectibleURL('starter-home')
     :name==='mountain'?collectibleURL('wm-mountain'):villageURL(name);
    return [name,prepareModel((await loader.loadAsync(url)).scene)];
   })),
   loader.loadAsync(new URL('../assets/forest-town/characters/fox-ministep.glb',import.meta.url).href)
    .then(model=>({...model,upright:true}))
    .catch(()=>loader.loadAsync(new URL('../assets/forest-town/characters/fox-mascot.glb',import.meta.url).href))
    .catch(()=>null)
  ]);
  if(disposed)throw new Error('Foxwood graphics context was lost');
  for(const [name,prepared] of loaded)resources.set(name,prepared);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
  renderer.outputColorSpace=SRGBColorSpace;
  scene.background=new Color('#cfe4b0');
  scene.fog=new Fog('#cfe4b0',65,132);
  scene.add(new HemisphereLight('#fff2dc','#67794d',2.45));
  const sun=new DirectionalLight('#ffe0ad',2.05);
  sun.position.set(-14,25,18);scene.add(sun);

  makeGround(scene);
  river=buildRiver();
  makeWater(scene,river);
  // A bridge is sized in its own axes (long side across the river) and then
  // turned to face the flow, rather than squeezed into a world-aligned box.
  const bridgeTemplate=resources.get('bridge');
  const bridgeModel=bridgeTemplate.dimensions;
  const longOnZ=bridgeModel.z>bridgeModel.x;
  for(const t of RIVER.bridgeAt){
   const sample=riverSampleAt(river,t);
   const cx=sample.x, cz=sample.z;
   const span=sample.half*2+2, deckWidth=3.2;
   const longSide=Math.max(bridgeModel.x,bridgeModel.z), shortSide=Math.min(bridgeModel.x,bridgeModel.z);
   const factor=Math.min(deckWidth/shortSide,span/longSide);
   // A stone arch reads fine stretched a little along its length.
   const along=Math.max(1,span/(longSide*factor));
   const rotation=longOnZ?Math.atan2(sample.nx,sample.nz):Math.atan2(-sample.nz,sample.nx);
   const model=bridgeTemplate.template.clone(true);
   const fitted=new Group();
   model.position.set(-bridgeTemplate.center.x,-bridgeTemplate.ground,-bridgeTemplate.center.z);
   fitted.add(model);
   if(longOnZ)fitted.scale.set(factor,factor,factor*along);
   else fitted.scale.set(factor*along,factor,factor);
   fitted.rotation.y=rotation;
   const anchor=new Group();
   anchor.add(fitted);
   // Sink the legs so the deck sits just above the water, the way the old
   // single bridge did: a low arch, not a tower.
   anchor.position.set(cx,.62-factor*bridgeModel.y,cz);
   scene.add(anchor);
   const approach=span/2+.6;
   bridges.push({anchor,x:cx,z:cz,nx:sample.nx,nz:sample.nz,span,deck:deckWidth,factor,rotation,
    plus:{x:cx+sample.nx*approach,z:cz+sample.nz*approach},
    minus:{x:cx-sample.nx*approach,z:cz-sample.nz*approach}});
  }

  // The river comes out of a mountain at the top right and runs to the sea at
  // the bottom left, so it has somewhere to come from and go to.
  const source=river.samples[0],mouth=river.samples[river.samples.length-1];
  // The mountain stands at the head of the river, so the water comes out of its
  // foot: the spring is pushed up against the mountain's downhill side.
  const mountainX=source.x-source.tx*5.6, mountainZ=source.z-source.tz*5.6;
  add('mountain',mountainX,mountainZ,15,15,Math.atan2(source.tx,source.tz));
  // Nothing is built on the mountain.
  buildings.push({id:'mountain',x:mountainX,z:mountainZ,width:15,depth:15,
   box:{minX:mountainX-6.2,maxX:mountainX+6.2,minZ:mountainZ-6.2,maxZ:mountainZ+6.2}});
  add('rock',source.x+3.2,source.z+1.4,2.2,2.6,.8);
  add('rock',source.x-1.6,source.z+3.6,1.8,2.1,1.9);
  // Sandbars and rocks where the river opens out into the sea.
  add('rock',mouth.x-3,mouth.z-6,3.1,3.4,1.2);
  add('rock',mouth.x+5,mouth.z-3,2.4,2.7,2.4);
  for(const [x,z] of [[mouth.x-1,mouth.z-3],[mouth.x+3,mouth.z+2],[mouth.x-6,mouth.z+1]])add('lily',x,z,.9,.95,0,.06);

  const rand=seeded(3319);
  for(const [x,z] of [[-6.4,-9.6],[2.2,-6.0],[10.4,0.6],[-14.0,4.4],[16.2,7.4]])if(!inWater(x,z))add('lily',x,z,.71,.75,x,.06);
  for(const [x,z] of [[-8.4,-16.2],[10.6,-13.4],[-12.4,6.6],[11.4,10.2]])if(!inWater(x,z))lamp(scene,x,z);
  for(const [x,z,angle] of [[-6.6,-12.4],[6.2,-11.4]])if(!inWater(x,z))add('bench',x,z,1.89,1.39,angle);
  for(const [x,z] of [[117,953],[1361,945],[1384,943],[641,634],[880,805],[634,77],[969,126],[828,185],[635,225],[1095,76]])if(!inWater(px(x),pz(z)))add('rock',px(x),pz(z),.68+rand()*.68,1.4,rand()*Math.PI);
  for(const [ax,az,bx,bz] of [[82,258,161,245],[1372,245,1490,294],[19,634,65,608],[1422,581,1483,612]]){
   const x=(px(ax)+px(bx))/2,z=(pz(az)+pz(bz))/2,length=Math.hypot(px(ax)-px(bx),pz(az)-pz(bz));
   if(inWater(x,z))continue;
   add('fence',x,z,length,.91,-Math.atan2(pz(bz)-pz(az),px(bx)-px(ax)));
  }
  // Ring the whole meadow with woodland so the diorama has no empty backdrop.
  for(let i=0;i<40;i++){
   const x=(i%2?1:-1)*(23.4+rand()*13),z=(rand()-.49)*74;
   const width=2.7+rand()*3.6;
   if(!clearOfWater(x,z,width*.45)||nearBridge(x,z,2.6))continue;
   add(i%3?'pine':'treeLarge',x,z,width,width,rand()*Math.PI);
  }
  for(let i=0;i<24;i++){
   const x=(rand()-.5)*52,z=-27.5-rand()*11.2;
   const width=2.4+rand()*3.1;
   if(!clearOfWater(x,z,width*.45)||nearBridge(x,z,2.6))continue;
   add(i%3?'pine':'treeLarge',x,z,width,width,rand()*Math.PI);
  }
  // A southern belt so pulling the camera right back still frames woodland
  // rather than blank grass.
  for(let i=0;i<30;i++){
   const x=(rand()-.5)*70,z=28.5+rand()*14;
   const width=2.6+rand()*3.4;
   if(!clearOfWater(x,z,width*.45)||nearBridge(x,z,2.6))continue;
   add(i%3?'pine':'treeLarge',x,z,width,width,rand()*Math.PI);
  }
  // The outermost ring only shows when the camera is pulled right back.
  for(let i=0;i<64;i++){
   const ring=i%2?-1:1;
   const x=(rand()-.5)*96;
   const z=ring>0?40+rand()*22:-40-rand()*20;
   const width=3.2+rand()*4.2;
   if(!clearOfWater(x,z,width*.45)||nearBridge(x,z,2.6))continue;
   add(i%3?'pine':'treeLarge',x,z,width,width,rand()*Math.PI);
  }
  for(let i=0;i<18;i++){
   const x=(rand()-.5)*62,z=26+rand()*3.4;
   add(i%2?'bush':'flowers',x,z,.5+rand()*.4,.8,rand()*Math.PI,.02);
  }
  const edges=[[44,204],[341,73],[553,125],[1198,87],[1422,102],[1510,204],[17,400],[1510,522],[46,969],[510,984],[1032,984],[1454,1009],[1157,990],[81,367],[1409,215],[43,665],[1382,688],[16,829],[1470,778]];
  for(const [index,[x,z]] of edges.entries()){
   const width=3.2+rand()*2.5;
   if(!clearOfWater(px(x),pz(z),width*.45)||nearBridge(px(x),pz(z),2.6))continue;
   add(index%3?'treeLarge':'pine',px(x),pz(z),width,width,rand()*Math.PI);
   shadow(scene,px(x),pz(z),1.6,1.15);
  }
  for(let i=0;i<26;i++){
   const side=i%2?1:-1;
   const z=12.8+rand()*9.1,x=side*(2.5+rand()*10.1);
   const model=i%4?'flowers':'bush';
   add(model,x,z,.35+rand()*.35,.76,rand()*Math.PI,0);
  }
  // Sparse meadow dressing: enough to feel alive, thin enough to leave room
  // for the child's own pieces. None of it is solid.
  for(let i=0;i<34;i++){
   const x=(rand()-.5)*44,z=-11+rand()*34;
   add(i%5?'flowers':'bush',x,z,.3+rand()*.3,.7,rand()*Math.PI,.02);
  }
  for(const [x,z] of [[-9.4,13.6],[9.6,13.9],[-10.4,4.2],[10.6,3.4],[-2.6,15.6],[5.4,16.2],[-16.5,19.5],[15.8,20.4],[-18.2,8.4],[17.4,9.2],[0,22.6],[-14.6,-4.6],[-4.4,-4.6],[7.6,-9.4],[-2.6,-16.4],[12.4,-4.6]]){
   const width=1.9+rand()*1.1;
   if(!clearOfWater(x,z,width*.45)||nearBridge(x,z,3.6))continue;
   addMeadowTree(x,z,width);
   shadow(scene,x,z,width*.3,width*.24);
  }
  // The fox's own garden, around the cottage that starts the village.
  for(let i=0;i<16;i++){
   const angle=i*Math.PI*2/16,r=3.2+rand()*.9;
   add('flowers',STARTER.x+Math.cos(angle)*r,STARTER.z+Math.sin(angle)*r*.78,.42+rand()*.34,.9,rand(),.35);
  }
  add('greenWell',STARTER.x+4.9,STARTER.z+1.2,.85,.92,0,.34);
  add('flagYellow',STARTER.x-3.4,STARTER.z+2.2,.5,.89,0);
  addBuilding('starter-home',STARTER.model,STARTER.x,STARTER.z,STARTER.r,STARTER.width,STARTER.depth);

  // The fox, plus a few animals that live here.
  const foxGroup=new Group();
  if(avatar&&avatar.scene){
   const mesh=prepareModel(avatar.scene);
   const rig=new Group();
   const scale=avatar.upright?3.35/mesh.dimensions.y:3.95/Math.max(mesh.dimensions.z,mesh.dimensions.x);
   mesh.template.position.set(-mesh.center.x,-mesh.ground,-mesh.center.z);
   rig.scale.setScalar(scale);rig.add(mesh.template);foxGroup.add(rig);
   const find=clipFinder(avatar.animations||[]);
   const mixer=new AnimationMixer(mesh.template);
   const idle=find('idle'),walk=find('walk');
   const foxHome=findDrySpot(STARTER.x+2.4,STARTER.z+2.6,1.6);
   const foxWalker={id:'fox',kind:'fox',size:3.35,speed:1.15,home:[foxHome.x,foxHome.z],target:null,path:null,rest:0,
    group:foxGroup,mixer,idleClip:idle?mixer.clipAction(idle):null,walkClip:walk?mixer.clipAction(walk):null};
   foxWalker.action=foxWalker.idleClip||foxWalker.walkClip;
   foxWalker.action&&foxWalker.action.play();
   foxGroup.position.set(foxHome.x,0,foxHome.z);
   shadow(scene,foxGroup.position.x,foxGroup.position.z,.69,.44).position.y=.119;
   scene.add(foxGroup);
   walkers.push(foxWalker);
  }
  for(const animal of ANIMALS){
   for(let i=0;i<animal.count;i++){
    const offset=(i-(animal.count-1)/2)*1.7;
    const home=findDrySpot(animal.home[0]+offset,animal.home[1]+1.2,1.2);
    const walker=addWalker({model:animal.id,size:animal.size,speed:animal.speed,id:animal.id+'-'+(i+1),
     home:[home.x,home.z],kind:'animal'});
    walker.group.position.set(home.x,0,home.z);
   }
  }

  // A slow, gentle camera: the village is something to watch, not to drive.
  // The map is bigger than the screen, so two fingers pan it and pinch to zoom.
  const view={zoom:1,panX:0,panZ:0};
  const pointers=new Map();
  let pinch=null;
  function clampView(){
   // Far enough out to see the whole village in one frame on a phone.
   view.zoom=clamp(view.zoom,.4,1.85);
   view.panX=clamp(view.panX,-15,15);
   view.panZ=clamp(view.panZ,-9,15);
  }
  canvas.addEventListener('pointerdown',event=>{
   pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
   if(pointers.size===2){
    const [a,b]=[...pointers.values()];
    pinch={x:(a.x+b.x)/2,y:(a.y+b.y)/2,distance:Math.max(12,Math.hypot(b.x-a.x,b.y-a.y))};
   }
  });
  const endPointer=event=>{
   pointers.delete(event.pointerId);
   if(pointers.size<2)pinch=null;
  };
  canvas.addEventListener('pointerup',endPointer);
  canvas.addEventListener('pointercancel',endPointer);
  canvas.addEventListener('lostpointercapture',endPointer);
  canvas.addEventListener('pointermove',event=>{
   if(!pointers.has(event.pointerId))return;
   const previous=pointers.get(event.pointerId);
   pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
   const perPixel=(camera.right-camera.left)/Math.max(1,canvas.clientWidth);
   if(pointers.size>=2&&pinch){
    const [a,b]=[...pointers.values()];
    const middle={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
    const distance=Math.max(12,Math.hypot(b.x-a.x,b.y-a.y));
    view.panX-=(middle.x-pinch.x)*perPixel;
    view.panZ-=(middle.y-pinch.y)*perPixel*.62;
    view.zoom*=distance/pinch.distance;
    pinch={x:middle.x,y:middle.y,distance};
    clampView();
    return;
   }
   // One finger or the mouse drags the map, unless a piece is being placed.
   if(placement)return;
   view.panX-=(event.clientX-previous.x)*perPixel;
   view.panZ-=(event.clientY-previous.y)*perPixel*.62;
   clampView();
  });
  // Centred on the river's middle, so both ends sit near opposite corners.
  const frameX=(RIVER.from[0]+RIVER.to[0])/2,frameZ=(RIVER.from[1]+RIVER.to[1])/2+5;
  const target=new Vector3(frameX,.73,frameZ);
  const cameraOffset=new Vector3(
   Math.sin(FOLLOW_YAW)*Math.cos(FOLLOW_PITCH),
   Math.sin(FOLLOW_PITCH),
   Math.cos(FOLLOW_YAW)*Math.cos(FOLLOW_PITCH)).multiplyScalar(68);
  function resize(){
   const width=viewport.clientWidth,height=viewport.clientHeight;
   if(!width||!height)return false;
   if(canvas.width!==Math.floor(width*renderer.getPixelRatio())||canvas.height!==Math.floor(height*renderer.getPixelRatio())){
    renderer.setSize(width,height,false);
   }
   const aspect=width/height,portrait=width<=650&&aspect<.87;
   // Show the whole village: the cottage, its six building plots and the river.
   // Fit the river's whole length in frame at the default zoom, on any screen:
   // the mountain at the top right and the sea at the bottom left both show.
   // The camera looks down at an angle, so a length of ground along the river
   // takes less screen height than it measures. Fit the river's whole run at the
   // default zoom: the mountain sits on the top-right edge, the sea on the
   // bottom-left edge, and both are in frame on a phone without zooming out.
   const baseWidth=Math.max(RIVER_FRAME.min,RIVER_FRAME.z*Math.sin(FOLLOW_PITCH)*aspect);
   const halfWidth=baseWidth/view.zoom;
   const halfHeight=halfWidth/aspect;
   camera.left=-halfWidth;camera.right=halfWidth;camera.top=halfHeight;camera.bottom=-halfHeight;
   camera.near=.1;camera.far=180;
   camera.updateProjectionMatrix();
   return true;
  }
  function render(now){
   if(disposed)return;
   frame=requestAnimationFrame(render);
   const dt=Math.min((now-lastTime)/1000||.016,.06);
   lastTime=now;
   if(!resize())return;
   clock+=dt;
   // A slow breathing drift keeps the scene alive without moving the ground.
   const driftX=Math.sin(clock*.12)*.85,driftZ=Math.cos(clock*.09)*.55;
   target.set(frameX+view.panX+driftX,.73,frameZ+view.panZ+driftZ);
   camera.position.copy(target).add(cameraOffset);
   camera.lookAt(target);
   updateWalkers(dt);
   regrowTrees(dt);
   growTrees(dt);
   renderer.render(scene,camera);
  }
  viewport.append(canvas,layer);
  running=true;
  frame=requestAnimationFrame(render);

  return {
   show(){viewport.classList.add('has-foxwood-3d');lastTime=performance.now();},
   hide(){viewport.classList.remove('has-foxwood-3d');},
   setVillage,
   beginPlacement,
   confirmPlacement,
   rotatePlacement,
   cancelPlacement(){clearPlacement();},
   placementState(){return placement?{id:placement.id,animal:placement.animal,ok:placement.ok,x:placement.x,z:placement.z,r:placement.r}:null;},
   onPick(fn){onPick=typeof fn==='function'?fn:null;},
   onPlacementChange(fn){onPlacementChange=typeof fn==='function'?fn:null;},
   running(){return running;},
   dispose
  };
 } catch (error) {
  dispose();
  throw error;
 }
}
