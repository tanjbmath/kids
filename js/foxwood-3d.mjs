/* MiniSTEP-only 3D view of Foxwood. Movement, collisions and activities stay in forest-town.js. */
import {
 AnimationMixer, Box3, BoxGeometry, BufferGeometry, CanvasTexture, CircleGeometry, Color, ConeGeometry, CylinderGeometry,
 DirectionalLight, Fog, Group, HemisphereLight, Line, LineBasicMaterial,
 Mesh, MeshStandardMaterial, OrthographicCamera, Plane, PlaneGeometry, Raycaster, RingGeometry,
 Scene, Shape, ShapeGeometry, Sprite, SpriteMaterial, SRGBColorSpace, Vector2, Vector3, WebGLRenderer
} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

export const HOUSES = {
 'sentence-builder':['schoolhouse','📖','#395871'],
 'word-match':['cottageRed','🍄','#944837'],
 'arithmetic-practice':['forge','➕','#916131'],
 'story-blanks':['hearthHall','✦','#874649'],
 'word-detective':['owlArchive','🔎','#674963'],
 'math-quiz':['mill','✚','#366852']
};
const scenery=['bridge','treeLarge','pine','bush','flowers','rock','bench','fence','lily','greenWell','flagYellow'];
const SCALE_X=38/2200, SCALE_Z=54/1600;
const wx=x=>(x-1100)*SCALE_X, wz=y=>(y-800)*SCALE_Z;
const px=x=>wx(x*2200/1536), pz=y=>wz(y*1600/1024);
// Match the starting orthographic angle in Lumvee: Epochs.
const FOLLOW_YAW=.18, FOLLOW_PITCH=.77, FOLLOW_RATE=8.5;
const camSin=Math.sin(FOLLOW_YAW),camCos=Math.cos(FOLLOW_YAW);
const camTilt=Math.cos(FOLLOW_PITCH);
const clamp=(x,a,b)=>Math.min(Math.max(x,a),b);
const textureURL=new URL('../assets/forest-town/characters/fox%20sprite.png',import.meta.url);
const assetURL=name=>new URL('../assets/forest-town/3d/'+name+'.glb',import.meta.url).href;
const stylesheet=new URL('../css/foxwood-3d.css?v=8',import.meta.url);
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
function makeGround(scene,plots,plazaZ){
 const groundGeo=new PlaneGeometry(158,155,72,72).rotateX(-Math.PI/2);
 const positions=groundGeo.attributes.position,color=[];
 const meadow=new Color('#80a343'), woodland=new Color('#426f43');
 const clearingTint=['#8eaa62','#9da65b','#91a969'].map(tint=>new Color(tint));
 const clearings=plots.filter(plot=>plot.kind==='building').map((plot,i)=>[
   wx(plot.doorX),wz(plot.y+plot.height*.65),clearingTint[i%clearingTint.length]
 ]);
 clearings.push([0,plazaZ,new Color('#8ba962')]);
 const rand=seeded(72014);
 for(let i=0;i<positions.count;i++){
  const x=positions.getX(i), z=positions.getZ(i), outside=Math.max(0,Math.abs(x)-23,Math.abs(z)-19);
  positions.setY(i,outside?(Math.cos(x*.19)+Math.sin(z*.17))*Math.min(2.4,outside*.11)-.14:-.04);
  // Alderbrook-style clearings are a soft tint in the same grass mesh,
  // not overlays or paths. The free-roaming fox uses unchanged collision.
  const rim=clamp(outside*.040,0,.81);
  const c=meadow.clone().lerp(woodland,rim);
  for(const [cx,cz,tint] of clearings){
   const t=clamp(1-Math.hypot((x-cx)/6.0,(z-cz)/5.1),0,1);
   if(t>0)c.lerp(tint,t*t*(3-2*t)*.68);
  }
  c.multiplyScalar(.94+rand()*.12+Math.sin(x*.23+z*.36)*.045);
  color.push(c.r,c.g,c.b);
 }
 groundGeo.setAttribute('color',new (positions.constructor)(new Float32Array(color),3));
 groundGeo.computeVertexNormals();
 scene.add(new Mesh(groundGeo,new MeshStandardMaterial({vertexColors:true,roughness:1})));
}
function makePlanter(scene,plazaZ){
 shapeMesh(scene,new RingGeometry(2.03,2.42,42).rotateX(-Math.PI/2),'#bda885',0,.31,plazaZ);
 shapeMesh(scene,new CylinderGeometry(2.38,2.47,.35,32),'#948568',0,.16,plazaZ);
 shapeMesh(scene,new CylinderGeometry(2.04,2.08,.11,32),'#677348',0,.29,plazaZ);
}
function makeWater(scene,outline){
 const points=outline.map(([x,z])=>[px(x),pz(z)]);
 const center=points.reduce(([ax,az],[x,z])=>[ax+x/points.length,az+z/points.length],[0,0]);
 const bank=points.map(([x,z])=>[center[0]+(x-center[0])*1.065,center[1]+(z-center[1])*1.065]);
 shapeMesh(scene,polygon(bank),'#c9bb85',0,.023,0);
 const geo=polygon(points), positions=geo.attributes.position, colors=[];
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
 const ripples=new LineBasicMaterial({color:'#dff5cb',transparent:true,opacity:.50});
 const locations=[[653,108],[703,77],[776,61],[824,115],[871,111],[950,75],[998,67],[797,161],[749,201],[710,229]];
 for(const [x,z] of locations){
  const points=Array.from({length:9},(_,i)=>new Vector3(px(x)+(i-4)*.124,.067,pz(z)+Math.sin(i*.6)*.058));
  scene.add(new Line(new BufferGeometry().setFromPoints(points),ripples));
 }
}
function prepareModel(template){
 const bounds=new Box3().setFromObject(template), dimensions=bounds.getSize(new Vector3()), center=bounds.getCenter(new Vector3());
 return {template,dimensions,center,ground:bounds.min.y};
}
function shadow(scene,x,z,width,depth){
 const mesh=shapeMesh(scene,new CircleGeometry(1,22).rotateX(-Math.PI/2),'#434c28',x,.017,z);
 mesh.material.transparent=true;mesh.material.opacity=.21; mesh.material.depthWrite=false;
 mesh.scale.set(width,1,depth);
 return mesh;
}
function lamp(scene,x,z){
 const dark='#604436', warm='#f7cc73';
 shapeMesh(scene,new CylinderGeometry(.26,.35,.22,7),dark,x,.11,z);
 shapeMesh(scene,new CylinderGeometry(.05,.084,1.22,7),dark,x,.76,z);
 const glass=shapeMesh(scene,new CylinderGeometry(.19,.14,.32,6),warm,x,1.53,z);
 glass.material.emissive.set('#d99240');glass.material.emissiveIntensity=.46;
 shapeMesh(scene,new ConeGeometry(.27,.21,6),dark,x,1.79,z);
}
function futureSign(scene,x,z){
 const plank='#aa7648', post='#75513b';
 shapeMesh(scene,new CylinderGeometry(.08,.14,1.52,5),post,x,.76,z);
 for(const [y,angle] of [[1.32,.10],[.99,-.08]]){
  const board=shapeMesh(scene,new BoxGeometry(1.56,.28,.10),plank,x,y,z);
  board.rotation.z=angle;
  for(const side of [-1,1])shapeMesh(scene,new BoxGeometry(.075,.075,.03),'#dfb777',x+side*.60,y,z+.061);
 }
}
function loadImage(){
 return new Promise((resolve,reject)=>{
  const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('Fox image is unavailable'));img.src=textureURL;
 });
}
function loadStyle(){
 const existing=document.querySelector('link[data-foxwood-3d]');
 if(existing?.sheet)return Promise.resolve();
 return new Promise((resolve,reject)=>{
  const link=existing||document.createElement('link');
  link.rel='stylesheet';link.href=stylesheet;link.dataset.foxwood3d='';
  link.setAttribute('data-foxwood-3d','');
  link.addEventListener('load',resolve,{once:true});
  link.addEventListener('error',()=>{link.remove();reject(new Error('Foxwood 3D styling is unavailable'));},{once:true});
  if(!existing)document.head.append(link);
 });
}

// Select from the visible model footprints, not a pin-point doorway.
// Weight the distance to the wall most, and prefer a real quiz over an empty lot.
function pickFoxwoodInteraction(x,z,lots,previous){
 let building=null,backup=null,old=null;
 for(const lot of lots){
  const dx=x-lot.x,dz=z-lot.z;
  if(lot.plot.kind==='future'){
   const distance=Math.hypot(dx,dz);
   if(distance<1.4&&(!backup||distance<backup.score))backup={plot:lot.plot,score:distance};
   continue;
  }
  const distance=Math.hypot(Math.max(lot.minX-x,0,x-lot.maxX),Math.max(lot.minZ-z,0,z-lot.maxZ));
  if(distance>2.65)continue;
  const candidate={plot:lot.plot,score:distance+.12*Math.hypot(dx,dz)};
  if(candidate.plot.id===previous)old=candidate;
  if(!building||candidate.score<building.score)building=candidate;
 }
 if(old&&building&&old.score<=building.score+.32)return old.plot;
 return building?.plot||backup?.plot||null;
}
export async function mountFoxwood({viewport,plots,groves,outline,bridgeDeck,enter,onFallback}) {
 const renderer=new WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});
 const scene=new Scene(), camera=new OrthographicCamera();
 const canvas=renderer.domElement;
 canvas.className='foxwood-3d-canvas';
 canvas.setAttribute('aria-hidden','true');
 const layer=document.createElement('div');
 layer.className='foxwood-3d-labels';
 let disposed=false,current,canvasWidth=0,canvasHeight=0;
 const labels=[],clickables=[],interactionLots=[],trees=[],fadedMaterials=new Set();
 const target=new Vector3(),desiredTarget=new Vector3();
 const cameraOffset=new Vector3(camSin*camTilt,Math.sin(FOLLOW_PITCH),camCos*camTilt).multiplyScalar(68);
 let initialized=false,renderedAt=0;
 function dispose(){
  if(disposed)return;
  disposed=true;
  canvas.remove();layer.remove();
  viewport.classList.remove('has-foxwood-3d');
  const geometries=new Set(),materials=new Set(fadedMaterials),textures=new Set();
  scene.traverse(node=>{
   if(node.geometry)geometries.add(node.geometry);
   for(const mat of node.material?(Array.isArray(node.material)?node.material:[node.material]):[])materials.add(mat);
  });
  for(const mat of materials){
   for(const value of Object.values(mat))if(value?.isTexture)textures.add(value);
   mat.dispose();
  }
  for(const tex of textures)tex.dispose();
  for(const geo of geometries)geo.dispose();
  renderer.dispose();
 }
 canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();dispose();onFallback();},{once:true});
 try {
  const names=[...new Set([...Object.values(HOUSES).map(c=>c[0]),...scenery])];
  const loader=new GLTFLoader();
  const [models,avatar]=await Promise.all([
   Promise.all(names.map(async name=>[name,prepareModel((await loader.loadAsync(assetURL(name))).scene)])),
   loader.loadAsync(new URL('../assets/forest-town/characters/fox-ministep.glb',import.meta.url).href)
    .then(model=>({...model,upright:true}))
    .catch(()=>loader.loadAsync(new URL('../assets/forest-town/characters/fox-mascot.glb',import.meta.url).href))
    .catch(async()=>({image:await loadImage()})),loadStyle()
  ]);
  if(disposed)throw new Error('Foxwood graphics context was lost');
  const resources=new Map(models);
  function add(name,x,z,width,depth=width,rotation=0,y=0){
   const {template,dimensions,center,ground}=resources.get(name);
   const model=template.clone(true), anchor=new Group(), fitted=new Group();
   const factor=Math.min(width/(Math.abs(Math.cos(rotation))*dimensions.x+Math.abs(Math.sin(rotation))*dimensions.z),depth/(Math.abs(Math.sin(rotation))*dimensions.x+Math.abs(Math.cos(rotation))*dimensions.z));
   model.position.set(-center.x,-ground,-center.z);
   fitted.add(model);fitted.rotation.y=rotation;fitted.scale.setScalar(factor);anchor.add(fitted);anchor.position.set(x,y,z);
   scene.add(anchor);
   if(name==='treeLarge'||name==='pine')trees.push({anchor,width,faded:false,parts:null});
   return anchor;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
  renderer.outputColorSpace=SRGBColorSpace;
  scene.background=new Color('#cfe4b0');
  scene.fog=new Fog('#cfe4b0',65,132);
  scene.add(new HemisphereLight('#fff2dc','#67794d',2.45));
  const sun=new DirectionalLight('#ffe0ad',2.05);
  sun.position.set(-14,25,18); scene.add(sun);
  const plazaZ=pz(462);
  makeGround(scene,plots,plazaZ);
  makePlanter(scene,plazaZ);
  makeWater(scene,outline);
  const allXs=bridgeDeck.map(p=>px(p[0])), allZs=bridgeDeck.map(p=>pz(p[1]));
  const bridgeX=(Math.min(...allXs)+Math.max(...allXs))/2;
  const bridgeZ=(Math.min(...allZs)+Math.max(...allZs))/2;
  const bridgeModel=resources.get('bridge').dimensions;
  const bridgeSpan=6.25,bridgeDepth=3.15;
  const longOnZ=bridgeModel.z>bridgeModel.x;
  const bridgeSize=Math.min(bridgeSpan/Math.max(bridgeModel.x,bridgeModel.z),bridgeDepth/Math.min(bridgeModel.x,bridgeModel.z));
  const bridge=add('bridge',bridgeX,bridgeZ,bridgeSpan,bridgeDepth,longOnZ?Math.PI/2:0);
  bridge.scale.y=.84;
  // The source tile includes an underground skirt a whole unit below its deck.
  bridge.position.y=.045-.95*bridgeSize*bridge.scale.y;
  for(const [x,z] of [[676,219],[759,169],[892,88],[944,114],[1019,51]])add('lily',px(x),pz(z),.71,.75,x,.06);
  for(const [x,z] of [[613,319],[920,319],[626,770],[913,770]])lamp(scene,px(x),pz(z));
  for(const [x,z,angle] of [[627,494,-.61],[906,494,.61]])add('bench',px(x),pz(z),1.89,1.39,angle);
  const rng=seeded(3319);
  for(let i=0;i<19;i++){
   const a=i*Math.PI*2/19,r=.75+rng()*.94;
   add('flowers',Math.cos(a)*r,plazaZ+Math.sin(a)*r,.43+rng()*.49,.9,a,.35);
  }
  add('greenWell',0,plazaZ,.85,.92,0,.34);
  const edges=[[44,204],[341,73],[553,125],[1198,87],[1422,102],[1510,204],[17,400],[1510,522],[46,969],[510,984],[1032,984],[1454,1009],[1157,990],[81,367],[1409,215],[43,665],[1382,688],[16,829],[1470,778]];
  for(const [i,[x,z]] of edges.entries()){
   const width=3.2+rng()*2.5;
   add(i%3?'treeLarge':'pine',px(x),pz(z),width,width,rng()*Math.PI);
   shadow(scene,px(x),pz(z),1.6,1.15);
  }
  for(let i=0;i<28;i++){
   const x=(i%2?1:-1)*(18.2+rng()*12),z=(rng()-.49)*64;
   const width=2.7+rng()*3.6;
   add(i%3?'pine':'treeLarge',x,z,width,width,rng()*Math.PI);
  }
  const groveRand=seeded(93087);
  for(const [i,[x,z,width]] of groves.entries()){
   const angle=groveRand()*Math.PI;
   add(i%4?'treeLarge':'pine',px(x),pz(z),width,width,angle);
   shadow(scene,px(x),pz(z),width*.35,width*.29);
  }
  // The banks continue above the playable river instead of exposing an empty backdrop.
  for(let i=0;i<24;i++){
   const x=(rng()-.5)*43,z=-26.7-rng()*11.2;
   const width=2.4+rng()*3.1;
   add(i%3?'pine':'treeLarge',x,z,width,width,rng()*Math.PI);
  }
  for(const [x,z] of [[117,953],[1361,945],[1384,943],[641,634],[880,805],[634,77],[969,126],[828,185],[635,225],[1095,76]])add('rock',px(x),pz(z),.68+rng()*.68,1.4,rng()*Math.PI);
  for(const [ax,az,bx,bz] of [[82,258,161,245],[1372,245,1490,294],[19,634,65,608],[1422,581,1483,612]]){
   const x=(px(ax)+px(bx))/2,z=(pz(az)+pz(bz))/2, length=Math.hypot(px(ax)-px(bx),pz(az)-pz(bz));
   add('fence',x,z,length,.91,-Math.atan2(pz(bz)-pz(az),px(bx)-px(ax)));
  }
  for(let i=0;i<32;i++){
   const side=i%2?1:-1;
   const z=12.8+rng()*9.1,x=side*(2.5+rng()*10.1);
   const model=i%4?'flowers':'bush';
   add(model,x,z,.35+rng()*.35,.76,rng()*Math.PI,0);
  }
  for(const plot of plots){
   const x=wx(plot.doorX), z=wz(plot.y+plot.height*.52), isHouse=plot.kind==='building';
   let model,accent,icon;
   if(isHouse){
    const [name,pictogram,tone]=HOUSES[plot.id];accent=tone;icon=pictogram;
    const width=plot.id==='word-detective'?4.95:6.13;
    model=add(name,x,z,width,5.30,plot.rotation||0,.035);
    model.userData.plot=plot;
    clickables.push(model);
    const bounds=new Box3().setFromObject(model);
    interactionLots.push({plot,x,z,minX:bounds.min.x,maxX:bounds.max.x,minZ:bounds.min.z,maxZ:bounds.max.z});
    shadow(scene,x,z,width*.59,2.10);
    add('flowers',x-2.70,z+1.41,.84,1.10,.4);
    add('bush',x+2.57,z+.52,.90,1.19,-.49);
    add('rock',x+(x<0?-3.46:3.46),z-1.52,1.35,1.3,.87);
   }else{
    futureSign(scene,x,z);
    interactionLots.push({plot,x,z});
    add('flowers',x+1.58,z+.63,.84,1.00,.27);
    add('flagYellow',x-1.36,z-.26,.50,.89,0);
   }
   const label=document.createElement('button');
   label.type='button';
   label.className='foxwood-3d-label'+(isHouse?'':' foxwood-3d-label--future');
   label.dataset.plotId=plot.id;
   if(accent)label.style.setProperty('--foxwood-sign-ink',accent);
   label.setAttribute('aria-label',isHouse?'Enter '+plot.label:'Coming Soon plot');
   if(icon){
    const badge=document.createElement('span');badge.className='foxwood-3d-label-icon';
    badge.textContent=icon;badge.setAttribute('aria-hidden','true');label.append(badge);
   }
   const title=document.createElement('span');title.textContent=plot.label;label.append(title);
   label.addEventListener('click',()=>enter(plot));
   layer.append(label);
   labels.push({label,plot,anchor:new Vector3(x,.58,z+(isHouse?2.30:.95)),body:new Vector3(x,isHouse?1.65:1.05,z)});
  }
  const fox=new Group();
  const foxShadow=shadow(scene,0,0,.69,.44);
  foxShadow.position.y=.119;
  let mixer,idle,walk,action,heading=avatar.upright ? .42 : Math.PI*.48,spriteTexture,spriteContext,lastPose='';
  if(avatar.scene){
   const mesh=prepareModel(avatar.scene);
   const scale=avatar.upright?3.35/mesh.dimensions.y:3.95/Math.max(mesh.dimensions.z,mesh.dimensions.x);
   const rig=new Group();
   mesh.template.position.x-=mesh.center.x;
   mesh.template.position.y-=mesh.ground;
   mesh.template.position.z-=mesh.center.z;
   rig.scale.setScalar(scale);rig.add(mesh.template);fox.add(rig);
   mixer=new AnimationMixer(mesh.template);
   const clip=name=>avatar.animations.find(item=>item.name.toLowerCase().split('|').pop()===name);
   if(clip('idle'))idle=mixer.clipAction(clip('idle'));
   if(clip('walk'))walk=mixer.clipAction(clip('walk'));
   action=idle||walk;action?.play();
  }else{
   const spriteCanvas=document.createElement('canvas');spriteCanvas.width=80;spriteCanvas.height=80;
   spriteContext=spriteCanvas.getContext('2d');
   spriteTexture=new CanvasTexture(spriteCanvas);spriteTexture.colorSpace=SRGBColorSpace;
   const sprite=new Sprite(new SpriteMaterial({map:spriteTexture,transparent:true,depthWrite:false,alphaTest:.08}));
   sprite.scale.set(3.7,3.7,1);sprite.center.set(.425,.27);fox.add(sprite);
  }
  scene.add(fox);
  const projected=new Vector3(),mouse=new Vector2(),raycaster=new Raycaster();
  const groundPlane=new Plane(new Vector3(0,1,0),0),tapPoint=new Vector3();
  function fadeNearbyTrees(x,z){
   for(const tree of trees){
    const dx=tree.anchor.position.x-x,dz=tree.anchor.position.z-z;
    const front=dx*camSin+dz*camCos;
    const fades=front>.13&&front<5.7&&Math.abs(dx*camCos-dz*camSin)<tree.width*.37;
    if(tree.faded===fades)continue;
    if(!tree.parts){
     tree.parts=[];
     const fade=material=>{
      const m=material.clone();
      m.transparent=true;m.opacity=.28;m.depthWrite=false;
      fadedMaterials.add(m);return m;
     };
     tree.anchor.traverse(node=>{
      if(!node.isMesh)return;
      const normal=node.material,soft=Array.isArray(normal)?normal.map(fade):fade(normal);
      tree.parts.push({node,normal,soft});
     });
    }
    for(const part of tree.parts)part.node.material=fades?part.soft:part.normal;
    tree.faded=fades;
   }
  }
  /* ---- collectibles: the pieces a child has earned and put down ---- */
  const collectibleURL=id=>new URL('../assets/forest-town/collectibles/'+id+'.glb',import.meta.url).href;
  const collectibleTemplates=new Map();
  const placedModels=new Map();
  let placement=null,onPick=null,onPlacementChange=null,placementReady=()=>true;
  const canPlace=(x,z,r)=>placementReady(x,z,r);
  function setPlacementGuard(fn){
   placementReady=typeof fn==='function'?fn:()=>true;
  }
  function collectibleTemplate(id){
   if(collectibleTemplates.has(id))return collectibleTemplates.get(id);
   const promise=loader.loadAsync(collectibleURL(id)).then(model=>prepareModel(model.scene));
   promise.catch(()=>collectibleTemplates.delete(id));
   collectibleTemplates.set(id,promise);
   return promise;
  }
  function fitCollectible(template,height){
   const model=template.template.clone(true),anchor=new Group(),fitted=new Group();
   const scale=height>0?height/Math.max(template.dimensions.y,.001):1;
   model.position.set(-template.center.x,-template.ground,-template.center.z);
   fitted.add(model);fitted.scale.setScalar(scale);anchor.add(fitted);
   const radius=Math.max(.2,Math.max(template.dimensions.x,template.dimensions.z)*scale/2);
   return {anchor,fitted,radius};
  }
  function addCollectible(piece){
   return collectibleTemplate(piece.id).then(template=>{
    if(disposed)return null;
    const fitted=fitCollectible(template,Number(piece.height)||1);
    fitted.anchor.position.set(Number(piece.x)||0,0,Number(piece.z)||0);
    fitted.anchor.rotation.y=Number(piece.r)||0;
    fitted.anchor.userData.collectible=piece.id;
    scene.add(fitted.anchor);
    const entry={...fitted,piece};
    placedModels.set(piece.id,entry);
    return entry;
   });
  }
  function removeCollectible(id){
   const entry=placedModels.get(id);
   if(!entry)return;
   scene.remove(entry.anchor);
   placedModels.delete(id);
  }
  // Keep the rendered pieces equal to the child's saved village. Idempotent:
  // a piece that is already on the ground only moves.
  const pendingModels=new Set();
  function setPlaced(list){
   const wanted=new Map();
   for(const piece of list||[]){
    if(piece&&typeof piece.id==='string'&&Number.isFinite(Number(piece.x))&&Number.isFinite(Number(piece.z)))wanted.set(piece.id,piece);
   }
   for(const id of [...placedModels.keys()])if(!wanted.has(id))removeCollectible(id);
   for(const [id,piece] of wanted){
    const entry=placedModels.get(id);
    if(entry){
     entry.anchor.position.set(Number(piece.x),0,Number(piece.z));
     entry.anchor.rotation.y=Number(piece.r)||0;
     entry.piece=piece;
     continue;
    }
    if(pendingModels.has(id))continue;
    pendingModels.add(id);
    addCollectible(piece).catch(()=>{/* one missing model must not empty the village */})
     .finally(()=>pendingModels.delete(id));
   }
  }
  function placementPoint(clientX,clientY){
   const b=canvas.getBoundingClientRect();
   if(!b.width||!b.height)return null;
   mouse.set(2*(clientX-b.left)/b.width-1,1-2*(clientY-b.top)/b.height);
   raycaster.setFromCamera(mouse,camera);
   if(!raycaster.ray.intersectPlane(groundPlane,tapPoint))return null;
   return {x:tapPoint.x,z:tapPoint.z};
  }
  function placementRing(color){
   const ring=new Mesh(new RingGeometry(1,1.16,44).rotateX(-Math.PI/2),
    new MeshStandardMaterial({color,transparent:true,opacity:.85,depthWrite:false,roughness:1}));
   ring.position.y=.05;
   ring.renderOrder=3;
   scene.add(ring);
   return ring;
  }
  function movePlacement(point){
   if(!placement||!point)return;
   placement.x=point.x;placement.z=point.z;
   placement.target.position.set(placement.x,0,placement.z);
   placement.target.rotation.y=placement.r;
   const ok=canPlace(placement.x,placement.z,placement.radius);
   placement.ok=ok;
   if(placement.ring){
    placement.ring.position.set(placement.x,.05,placement.z);
    placement.ring.scale.setScalar(Math.max(.6,placement.radius*1.05));
    placement.ring.material.color.set(ok?'#8ce08a':'#ff8f7a');
   }
   onPlacementChange&&onPlacementChange({ok,x:placement.x,z:placement.z,r:placement.r});
  }
  function clearPlacement(){
   if(!placement)return;
   if(placement.ring)scene.remove(placement.ring);
   if(placement.ghost&&placement.target)scene.remove(placement.target);
   if(placement.existing&&placement.target&&placement.original){
    placement.target.position.set(placement.original.x,0,placement.original.z);
    placement.target.rotation.y=placement.original.r;
   }
   placement=null;
  }
  function beginPlacement(request){
   if(!request||typeof request.id!=='string')return false;
   clearPlacement();
   const height=Number(request.height)||1;
   const existing=request.existing?placedModels.get(request.id):null;
   placement={id:request.id,r:Number(request.r)||0,ok:false,x:0,z:0,target:null,ghost:false,existing:Boolean(existing),
    original:null,radius:.5,ring:null,height};
   if(existing){
    placement.target=existing.anchor;
    placement.radius=existing.radius;
    placement.x=existing.anchor.position.x;
    placement.z=existing.anchor.position.z;
    placement.r=existing.anchor.rotation.y;
    placement.original={x:placement.x,z:placement.z,r:placement.r};
   }else{
    // Show the piece where the child is standing, then let them drag it.
    placement.x=fox.position.x;
    placement.z=fox.position.z+2.1;
    placement.ghost=true;
   }
   placement.ring=placementRing('#8ce08a');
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
    // Move the ring to the child's spot straight away.
    placement.ring.position.set(placement.x,.05,placement.z);
   }else{
    movePlacement({x:placement.x,z:placement.z});
   }
   return true;
  }
  function confirmPlacement(){
   if(!placement||!placement.ok)return null;
   const spot={x:Math.round(placement.x*100)/100,z:Math.round(placement.z*100)/100,r:Math.round(placement.r*100)/100};
   const done=placement;
   if(done.ring)scene.remove(done.ring);
   placement=null;
   if(done.ghost){
    if(done.target)scene.remove(done.target);
    addCollectible({id:done.id,x:spot.x,z:spot.z,r:spot.r,height:done.height}).catch(()=>{});
   }
   return spot;
  }
  function rotatePlacement(delta){
   if(!placement)return;
   placement.r+=Number(delta)||Math.PI/8;
   if(placement.target)placement.target.rotation.y=placement.r;
   if(placement.ring)placement.ring.position.set(placement.x,.05,placement.z);
   onPlacementChange&&onPlacementChange({ok:placement.ok,x:placement.x,z:placement.z,r:placement.r});
  }
  canvas.addEventListener('pointermove',event=>{
   if(!placement)return;
   const point=placementPoint(event.clientX,event.clientY);
   if(point)movePlacement(point);
  });
  canvas.addEventListener('pointerdown',event=>{
   if(!placement)return;
   const point=placementPoint(event.clientX,event.clientY);
   if(point)movePlacement(point);
  });
  canvas.addEventListener('click',event=>{
   const b=canvas.getBoundingClientRect();if(!b.width||!b.height)return;
   mouse.set(2*(event.clientX-b.left)/b.width-1,1-2*(event.clientY-b.top)/b.height);
   raycaster.setFromCamera(mouse,camera);
   if(placement){
    // A mouse click drops the piece; a finger drags and then uses the button.
    const point=placementPoint(event.clientX,event.clientY);
    if(point)movePlacement(point);
    if(event.pointerType!=='touch'&&placement.ok){
     const spot=confirmPlacement();
     if(spot)onPlacementChange&&onPlacementChange({ok:true,placed:true,x:spot.x,z:spot.z,r:spot.r});
    }
    return;
   }
   for(const entry of placedModels.values()){
    for(const hit of raycaster.intersectObject(entry.anchor,true)){
     onPick&&onPick(entry.piece||{id:[...placedModels.entries()].find(([,value])=>value===entry)?.[0]});
     return;
    }
   }
   for(const hit of raycaster.intersectObjects(clickables,true)){
    let node=hit.object;
    while(node&&!node.userData.plot)node=node.parent;
    if(node?.userData.plot){enter(node.userData.plot);return;}
   }
   // Allow a little touch tolerance around a building's footprint,
   // but never open a quiz from a tap in the middle of the clearing.
   if(!raycaster.ray.intersectPlane(groundPlane,tapPoint))return;
   const touched=interactionLots.find(lot=>lot.plot.kind==='building'&&
    tapPoint.x>=lot.minX-.30&&tapPoint.x<=lot.maxX+.30&&
    tapPoint.z>=lot.minZ-.30&&tapPoint.z<=lot.maxZ+.30);
   if(touched)enter(touched.plot);
  });
  function draw(state,force=false){
   if(disposed)return;
   current=state;
   const width=viewport.clientWidth,height=viewport.clientHeight;
   if(!width||!height)return;
   const now=performance.now();
   if(!force&&now-renderedAt<(state.moving?25:39))return;
   const dt=Math.min((now-renderedAt)/1000,.065);renderedAt=now;
   const resized=width!==canvasWidth||height!==canvasHeight;
   if(resized){renderer.setSize(width,height,false);canvasWidth=width;canvasHeight=height;}
   if(resized||force)for(const item of labels){
    item.width=item.label.offsetWidth;item.height=item.label.offsetHeight;
   }
   const aspect=width/height,portrait=width<=650&&aspect<.87;
   const halfHeight=portrait?Math.max(14.0,8.35/aspect):15.9;
   const halfWidth=halfHeight*aspect;
   camera.left=-halfWidth;camera.right=halfWidth;camera.top=halfHeight;camera.bottom=-halfHeight;camera.near=.1;camera.far=180;
   const x=wx(state.x),z=wz(state.y);
   // Follow continuously, with a small look-ahead so players see ahead of
   // their fox. Keep the camera attached across both sides of the village.
   desiredTarget.set(x-camSin*2.15,.73,z-camCos*2.15);
   if(!initialized||force||state.reduceMotion)target.copy(desiredTarget);
   else target.lerp(desiredTarget,1-Math.exp(-dt*FOLLOW_RATE));
   initialized=true;
   camera.position.copy(target).add(cameraOffset);camera.lookAt(target);
   camera.updateProjectionMatrix();camera.updateMatrixWorld();
   if(mixer){
    if(state.moving)heading=Math.atan2(state.moveX*SCALE_X,state.moveY*SCALE_Z);
    const delta=Math.atan2(Math.sin(heading-fox.rotation.y),Math.cos(heading-fox.rotation.y));
    fox.rotation.y+=force?delta:delta*(1-Math.exp(-dt*16));
    const desired=state.moving?(walk||idle):(idle||walk);
    if(desired&&desired!==action){
     desired.reset().play();
     if(action)desired.crossFadeFrom(action,.15,true);
     action=desired;
    }
    if(walk&&state.moving)walk.setEffectiveTimeScale(clamp(state.strength,.55,1)*1.3);
    if(!state.reduceMotion||state.moving)mixer.update(dt);
   }else{
    const pose=state.row+':'+state.frame;
    if(pose!==lastPose){
     spriteContext.clearRect(0,0,80,80);
     spriteContext.drawImage(avatar.image,state.frame*80,state.row*80,80,80,0,0,80,80);
     spriteTexture.needsUpdate=true;lastPose=pose;
    }
   }
   const planeX=state.x*1536/2200,planeZ=state.y*1024/1600;
   let onBridge=false;
   for(let i=0,j=bridgeDeck.length-1;i<bridgeDeck.length;j=i++){
    const [a,b]=bridgeDeck[i],[c,d]=bridgeDeck[j];
    if((b>planeZ)!==(d>planeZ)&&planeX<(c-a)*(planeZ-b)/(d-b)+a)onBridge=!onBridge;
   }
   const t=clamp((x-(bridgeX-bridgeSpan/2))/bridgeSpan,0,1);
   const elevation=onBridge?.38*Math.sin(t*Math.PI):0;
   fox.position.set(x,.055+elevation,z);
   foxShadow.position.set(x,.119+elevation,z);
   fadeNearbyTrees(x,z);
   renderer.render(scene,camera);
   const top=width<=650?93:76,bottom=height-(width<=650?155:105);
   projected.set(x,.85+elevation,z).project(camera);
   const playerX=(projected.x*.5+.5)*width,playerY=(.5-projected.y*.5)*height;
   const placed=[];
   // Signs stay attached to visible houses, with priority to the one close
   // to the fox. Never crowd the HUD or cover the mascot with a label.
   const candidates=labels.map(item=>{
    projected.copy(item.anchor).project(camera);
    const sx=(projected.x*.5+.5)*width,sy=(.5-projected.y*.5)*height;
    projected.copy(item.body).project(camera);
    return {...item,x:sx,y:sy,bodyX:(projected.x*.5+.5)*width,bodyY:(.5-projected.y*.5)*height,
     nearby:item.plot.id===state.nearby,distance:Math.hypot(wx(item.plot.doorX)-x,wz(item.plot.doorY)-z)};
   }).sort((a,b)=>Number(b.nearby)-Number(a.nearby)||a.distance-b.distance);
   for(const item of candidates){
    const {label,plot,nearby}=item,w=item.width,h=item.height;
    const x=item.x,y=item.y;
    // Cull by the building model as well as the sign. A tall house
    // hidden by the toolbar must not leave its name over the next house.
    const bodyVisible=item.bodyX>=-9&&item.bodyX<=width+9&&item.bodyY>=top-7&&item.bodyY<bottom+13;
    const eligible=(nearby||(plot.kind==='building'&&bodyVisible))&&y>=top-7&&y<bottom;
    const offsets=nearby?[[0,0],[0,-h-12],[-w/2-37,0],[w/2+37,0],[0,h+14]]:[[0,0],[0,16],[0,-16]];
    let slot=null;
    if(eligible)for(const [dx,dy] of offsets){
     const left=clamp(x-w/2+dx,8,width-w-8);
     const yTop=clamp(y+dy,top,bottom-h);
     const box={left,right:left+w,top:yTop,bottom:yTop+h};
     if(placed.some(b=>box.left<b.right+6&&box.right>b.left-6&&box.top<b.bottom+6&&box.bottom>b.top-6))continue;
     if(box.left<playerX+27&&box.right>playerX-27&&box.top<playerY+20&&box.bottom>playerY-32)continue;
     slot=box;break;
    }
    label.classList.toggle('foxwood-3d-label--away',!slot);
    label.classList.toggle('foxwood-3d-label--near',nearby);
    label.tabIndex=slot?0:-1;
    if(!slot)continue;
    placed.push(slot);
    label.style.left=(slot.left+w/2)+'px';
    label.style.top=slot.top+'px';
   }
  }
  viewport.append(canvas,layer);
  document.fonts?.ready.then(()=>{if(!disposed&&current&&viewport.clientWidth)draw(current,true);});
  return {
   show(state){viewport.classList.add('has-foxwood-3d');draw(state,true);},
   draw,
   nearbyAt(x,y,previous){return pickFoxwoodInteraction(wx(x),wz(y),interactionLots,previous);},
   setPlaced,
   setPlacementGuard,
   beginPlacement,
   confirmPlacement,
   rotatePlacement,
   cancelPlacement(){clearPlacement();},
   placementState(){return placement?{id:placement.id,ok:placement.ok,x:placement.x,z:placement.z,r:placement.r}:null;},
   onPick(fn){onPick=typeof fn==='function'?fn:null;},
   onPlacementChange(fn){onPlacementChange=typeof fn==='function'?fn:null;},
   movement(dx,dy){
    // Convert screen-relative joystick input to the rotated world axes.
    return [(.023/SCALE_X)*(dx*camCos+dy*camSin),(.023/SCALE_Z)*(-dx*camSin+dy*camCos)];
   },
   dispose
  };
 } catch (error) {
  dispose();
  throw error;
 }
}
