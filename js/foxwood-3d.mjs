/* MiniSTEP-only 3D view of Foxwood. Movement, collisions and activities stay in forest-town.js. */
import {
 Box3, BoxGeometry, BufferGeometry, CanvasTexture, CircleGeometry, Color, ConeGeometry, CylinderGeometry,
 DirectionalLight, Fog, Group, HemisphereLight, InstancedMesh, Line, LineBasicMaterial,
 Mesh, MeshStandardMaterial, Object3D, OrthographicCamera, PlaneGeometry, Raycaster, RingGeometry,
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
const clamp=(x,a,b)=>Math.min(Math.max(x,a),b);
const textureURL=new URL('../assets/forest-town/characters/fox%20sprite.png',import.meta.url);
const assetURL=name=>new URL('../assets/forest-town/3d/'+name+'.glb',import.meta.url).href;
const stylesheet=new URL('../css/foxwood-3d.css?v=4',import.meta.url);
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
 const groundGeo=new PlaneGeometry(158,155,72,72).rotateX(-Math.PI/2);
 const positions=groundGeo.attributes.position,color=[];
 const grass=[new Color('#84ad54'),new Color('#a5bc60'),new Color('#638d49'),new Color('#66874b')];
 const rand=seeded(72014);
 for(let i=0;i<positions.count;i++){
  const x=positions.getX(i), z=positions.getZ(i), outside=Math.max(0,Math.abs(x)-23,Math.abs(z)-19);
  positions.setY(i,outside?(Math.cos(x*.19)+Math.sin(z*.17))*Math.min(2.4,outside*.11)-.14:-.04);
  const mix=clamp(Math.sin(x*.22)*Math.cos(z*.24)*.25+rand()*.27+.35,0,1);
  const c=grass[0].clone().lerp(grass[z>4?1:2],mix).lerp(grass[3],clamp(outside*.037,0,.74));
  color.push(c.r,c.g,c.b);
 }
 groundGeo.setAttribute('color',new (positions.constructor)(new Float32Array(color),3));
 groundGeo.computeVertexNormals();
 scene.add(new Mesh(groundGeo,new MeshStandardMaterial({vertexColors:true,roughness:1})));
}
function makePaths(scene,plots){
 const plazaZ=pz(462);
 const stoneMaterial=new MeshStandardMaterial({color:'#ffffff',roughness:1});
 const colors=['#e4c78e','#dabe86','#f3d9a5','#d0b082','#e3bd84','#f1d3a2'].map(c=>new Color(c));
 const plaza=new CircleGeometry(6.1,64).rotateX(-Math.PI/2);
 shapeMesh(scene,plaza,'#c7a174',0,.01,plazaZ);
 const rand=seeded(88321), stones=[];
 for(let ring=0;ring<6;ring++){
  const radius=2.13+ring*.69,count=Math.round(radius*7.75);
  for(let i=0;i<count;i++){
   const angle=(i+.5*(ring%2))*Math.PI*2/count;
   stones.push([Math.cos(angle)*radius,plazaZ+Math.sin(angle)*radius,-angle,.94+rand()*.1,.82+rand()*.24]);
  }
 }
 const connections=plots.map(p=>[[wx(p.doorX),wz(p.doorY)],[wx(p.doorX)*.60,wz(p.doorY)+.28],[wx(p.doorX)*.39,plazaZ+(wz(p.doorY)-plazaZ)*.50],[wx(p.doorX)*.31,plazaZ+(wz(p.doorY)-plazaZ)*.20]]);
 connections.push([[0,37],[.5,17],[-.3,9],[0,plazaZ+5]],[[0,plazaZ-5],[-1.25,pz(295)],[-4.9,pz(179)],[-2.8,pz(128)]]);
 for(const line of connections){
  const width=1.36;
  const edges=[[],[]];
  for(let s=0;s<line.length-1;s++){
   const [ax,az]=line[s],[bx,bz]=line[s+1], length=Math.hypot(bx-ax,bz-az);
   const tangent=Math.atan2(bz-az,bx-ax),nx=-(bz-az)/length,nz=(bx-ax)/length;
   for(let i=0;i<=Math.floor(length/.65);i++){
    const t=i*.65/length,x=ax+(bx-ax)*t,z=az+(bz-az)*t;
    if(Math.hypot(x,z-plazaZ)>5.8)for(let j=-1;j<=1;j++)stones.push([x+nx*j*.72,z+nz*j*.72,-tangent+Math.PI/2,.9+rand()*.14,.85+rand()*.22]);
   }
   edges[0].push([ax+nx*width,az+nz*width],[bx+nx*width,bz+nz*width]);
   edges[1].push([ax-nx*width,az-nz*width],[bx-nx*width,bz-nz*width]);
  }
  const ribbon=polygon(edges[0].concat(edges[1].reverse()));
  shapeMesh(scene,ribbon,'#c9a878',0,.013,0);
 }
 const cobble=new InstancedMesh(new CylinderGeometry(.45,.49,.10,7),stoneMaterial,stones.length);
 const dummy=new Object3D();
 stones.forEach(([x,z,angle,sx,sz],i)=>{
   dummy.position.set(x,.056,z);dummy.rotation.y=angle;dummy.scale.set(sx,1,sz);
   dummy.updateMatrix();cobble.setMatrixAt(i,dummy.matrix);cobble.setColorAt(i,colors[Math.floor(rand()*colors.length)]);
 });
 scene.add(cobble);
 shapeMesh(scene,new RingGeometry(2.03,2.42,42).rotateX(-Math.PI/2),'#dfc392',0,.31,plazaZ);
 shapeMesh(scene,new CylinderGeometry(2.38,2.47,.35,32),'#b2926d',0,.16,plazaZ);
 shapeMesh(scene,new CylinderGeometry(2.04,2.08,.11,32),'#677348',0,.29,plazaZ);
 return plazaZ;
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

export async function mountFoxwood({viewport,plots,outline,bridgeDeck,enter,onFallback}) {
 const renderer=new WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});
 const scene=new Scene(), camera=new OrthographicCamera();
 const canvas=renderer.domElement;
 canvas.className='foxwood-3d-canvas';
 canvas.setAttribute('aria-hidden','true');
 const layer=document.createElement('div');
 layer.className='foxwood-3d-labels';
 let disposed=false,lastDraw='',current,focused=null,canvasWidth=0,canvasHeight=0;
 let phoneWing=-1,lastPlayerX=null,redraw=null;
 const labels=[], clickables=[];
 const switchWing=document.createElement('button');
 switchWing.type='button';switchWing.className='foxwood-3d-switch';switchWing.hidden=true;
 switchWing.addEventListener('click',()=>{
  const previous=phoneWing;
  phoneWing=-previous;
  if(current)redraw?.(current,true);
 });
 layer.append(switchWing);
 function dispose(){
  if(disposed)return;
  disposed=true;
  canvas.remove();layer.remove();
  viewport.classList.remove('has-foxwood-3d');
  const geometries=new Set(),materials=new Set(),textures=new Set();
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
  const [models,foxImage]=await Promise.all([
   Promise.all(names.map(async name=>[name,prepareModel((await loader.loadAsync(assetURL(name))).scene)])),
   loadImage(),loadStyle()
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
   return anchor;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
  renderer.outputColorSpace=SRGBColorSpace;
  scene.background=new Color('#cfe4b0');
  scene.fog=new Fog('#cfe4b0',65,132);
  scene.add(new HemisphereLight('#fff2dc','#67794d',2.45));
  const sun=new DirectionalLight('#ffe0ad',2.05);
  sun.position.set(-14,25,18); scene.add(sun);
  makeGround(scene);
  const plazaZ=makePaths(scene,plots);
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
    model=add(name,x,z,width,5.30,0,.035);
    model.userData.plot=plot;
    clickables.push(model);
    shadow(scene,x,z,width*.59,2.10);
    add('flowers',x-2.70,z+1.41,.84,1.10,.4);
    add('bush',x+2.57,z+.52,.90,1.19,-.49);
    add('rock',x+(x<0?-3.46:3.46),z-1.52,1.35,1.3,.87);
   }else{
    futureSign(scene,x,z);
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
   // A label that is already on screen must not move under the pointer when
   // focus is assigned on pointer-down. Reframe only for offscreen keyboard focus.
   label.addEventListener('focus',()=>{
    if(!label.classList.contains('foxwood-3d-label--away'))return;
    focused=plot;if(current)draw(current,true);
   });
   label.addEventListener('blur',()=>{
    if(focused!==plot)return;
    focused=null;if(current)draw(current,true);
   });
   layer.append(label);
   labels.push({label,plot,anchor:new Vector3(x,.24,wz(plot.doorY)+.84),phoneAnchor:new Vector3(x,1.12,z+.44)});
  }
  const foxCanvas=document.createElement('canvas');foxCanvas.width=80;foxCanvas.height=80;
  const foxContext=foxCanvas.getContext('2d');
  const foxTexture=new CanvasTexture(foxCanvas);
  foxTexture.colorSpace=SRGBColorSpace;
  const fox=new Sprite(new SpriteMaterial({map:foxTexture,transparent:true,depthWrite:false,alphaTest:.08}));
  fox.scale.set(2.02,2.02,1);fox.center.set(.425,.27);fox.renderOrder=2;scene.add(fox);
  const foxShadow=shadow(scene,0,0,.49,.32);
  foxShadow.position.y=.119;
  let lastPose='';
  const projected=new Vector3(),mouse=new Vector2(),raycaster=new Raycaster();
  canvas.addEventListener('click',event=>{
   const b=canvas.getBoundingClientRect();if(!b.width||!b.height)return;
   mouse.set(2*(event.clientX-b.left)/b.width-1,1-2*(event.clientY-b.top)/b.height);
   raycaster.setFromCamera(mouse,camera);
   for(const hit of raycaster.intersectObjects(clickables,true)){
    let node=hit.object;
    while(node&&!node.userData.plot)node=node.parent;
    if(node?.userData.plot){enter(node.userData.plot);return;}
   }
  });
  function draw(state,force=false){
   if(disposed)return;
   current=state;
   const width=viewport.clientWidth,height=viewport.clientHeight;
   if(!width||!height)return;
   const key=[width,height,state.x,state.y,state.frame,state.row,state.nearby].join(':');
   if(key===lastDraw&&!force)return;
   lastDraw=key;
   const resized=width!==canvasWidth||height!==canvasHeight;
   if(resized){renderer.setSize(width,height,false);canvasWidth=width;canvasHeight=height;}
   if(resized||force)for(const item of labels){
    item.width=item.label.offsetWidth;item.height=item.label.offsetHeight;
   }
   const aspect=width/height;
   const portrait=width<=600&&aspect<.87;
   // On phones reveal a wing at a time, like the original painted map. This
   // leaves real room for the roof silhouettes and full-size name plaques.
   switchWing.hidden=!portrait;
   const playerX=wx(state.x);
   if(portrait&&state.x!==lastPlayerX&&lastPlayerX!==null&&Math.abs(playerX)>1.9)phoneWing=Math.sign(playerX);
   lastPlayerX=state.x;
   const viewedWing=focused?(focused.x<1100?-1:1):phoneWing;
   const otherWing=phoneWing<0?'Right side →':'← Left side';
   if(switchWing.textContent!==otherWing)switchWing.textContent=otherWing;
   const halfWidth=portrait?10.65:clamp(24.0*aspect,20,30);
   const halfHeight=halfWidth/aspect;
   camera.left=-halfWidth;camera.right=halfWidth;camera.top=halfHeight;camera.bottom=-halfHeight;camera.near=.1;camera.far=180;
   const tx=portrait?viewedWing*4.98:focused?clamp(wx(focused.doorX)*.42,-6.4,6.4):clamp(playerX*.38,-5.3,5.3);
   const phoneTop=clamp(18.9-width*.042,2.2,5.5);
   const tz=focused?clamp(wz(focused.doorY)-1.5,-12,8):
    portrait?clamp(wz(state.y)*.42-4,-14,phoneTop):clamp(wz(state.y)*.30-10,-14,-2);
   camera.position.set(tx,36,tz+27);camera.lookAt(tx,0,tz);
   camera.updateProjectionMatrix();camera.updateMatrixWorld();
   const pose=state.row+':'+state.frame;
   if(pose!==lastPose){
    foxContext.clearRect(0,0,80,80);
    foxContext.drawImage(foxImage,state.frame*80,state.row*80,80,80,0,0,80,80);
    foxTexture.needsUpdate=true;lastPose=pose;
   }
   fox.position.set(wx(state.x),.23,wz(state.y));
   const planeX=state.x*1536/2200,planeZ=state.y*1024/1600;
   let onBridge=false;
   for(let i=0,j=bridgeDeck.length-1;i<bridgeDeck.length;j=i++){
    const [a,b]=bridgeDeck[i],[c,d]=bridgeDeck[j];
    if((b>planeZ)!==(d>planeZ)&&planeX<(c-a)*(planeZ-b)/(d-b)+a)onBridge=!onBridge;
   }
   const t=clamp((fox.position.x-(bridgeX-bridgeSpan/2))/bridgeSpan,0,1);
   const elevation=onBridge?.38*Math.sin(t*Math.PI):0;
   fox.position.y+=elevation;
   foxShadow.position.set(fox.position.x,.119+elevation,fox.position.z);
   renderer.render(scene,camera);
   const top=width<=650?102:76;
   const bottom=height-(width<=650?145:108);
   const columns=[[],[]];
   for(const {label,plot,anchor,phoneAnchor,width:labelWidth,height:labelHeight} of labels){
    projected.copy(portrait?phoneAnchor:anchor).project(camera);
    const x=(projected.x*.5+.5)*width,y=(.5-projected.y*.5)*height;
    const nearby=plot.id===state.nearby,leftColumn=plot.x<1100;
    const onThisWing=!portrait||(leftColumn?-1:1)===viewedWing;
    const shown=focused===plot||(onThisWing&&(plot.kind==='building'||nearby)&&x>=-4&&x<=width+4&&y>=top-22&&y<bottom+20);
    label.classList.toggle('foxwood-3d-label--away',!shown);
    label.classList.toggle('foxwood-3d-label--near',nearby);
    if(!shown)continue;
    const half=labelWidth/2,limit=width/2;
    if(portrait){
     const plaqueX=viewedWing<0?x+width*.171+half:x-width*.171-half;
     label.style.left=clamp(plaqueX,half+8,width-half-8)+'px';
    }else{
     label.style.left=(leftColumn?clamp(x,half+6,limit-half-4):clamp(x,limit+half+4,width-half-6))+'px';
    }
    columns[leftColumn?0:1].push({label,y:portrait?y-labelHeight*.50:y,height:labelHeight});
   }
   for(const column of columns){
    column.sort((a,b)=>a.y-b.y);
    let cursor=top;
    for(const item of column){item.top=Math.max(item.y,cursor);cursor=item.top+item.height+7;}
    cursor=bottom;
    for(let i=column.length-1;i>=0;i--){
     const item=column[i];
     item.top=Math.min(item.top,cursor-item.height);
     item.label.style.top=Math.max(item.top,top)+'px';
     cursor=item.top-7;
    }
   }
  }
  redraw=draw;
  viewport.append(canvas,layer);
  document.fonts?.ready.then(()=>{if(!disposed&&current&&viewport.clientWidth)draw(current,true);});
  return {
   show(state){viewport.classList.add('has-foxwood-3d');draw(state,true);},
   draw,
   dispose
  };
 } catch (error) {
  dispose();
  throw error;
 }
}
