"use strict";
const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const root=path.resolve(__dirname,"..");
const read=(file)=>fs.readFileSync(path.join(root,file),"utf8");
const source=read("js/forest-town.js");
const match=source.match(/const PLOTS=(\[[\s\S]*?\]);/);
if(!match)throw new Error("Foxwood plot data missing");
const plots=vm.runInNewContext(match[1]);
const buildingTargets={
 "Sentence Builder":"language",
 "Word Match":"vocab-base",
 "Arithmetic Practice":"arithmetic-operation",
 "Story Blanks":"story-language",
 "Word Detective":"detective-language",
 "Math Quiz":"mathquiz-year"
};
test("Foxwood Village retains six existing entry points and exactly four future lots",()=>{
 assert.equal(plots.length,10);
 assert.equal(new Set(plots.map(p=>p.id)).size,10);
 const occupied=plots.filter(p=>p.kind==="building");
 const future=plots.filter(p=>p.kind==="future");
 assert.equal(occupied.length,6);
 assert.equal(future.length,4);
 for(const p of occupied){
   assert.equal(p.target,buildingTargets[p.label]);
   assert.ok(fs.existsSync(path.join(root,"assets/forest-town/buildings",p.asset)),p.asset);
 }
 for(const p of future)assert.equal(p.target,undefined,"future plots must never navigate");
 assert.equal(future.filter(p=>p.x<1100).length,2,"two empty plots on the left");
 assert.equal(future.filter(p=>p.x>1100).length,2,"two empty plots on the right");
});
test("six buildings display newly illustrated complete-edge WebP assets",()=>{
 const origin=read("js/forest-town.js");
 assert.match(origin,/item\.asset\.replace\(\/\\\.png\$\/,'-complete\.webp'\)/);
 const buildings=plots.filter(p=>p.kind==="building");
 assert.equal(buildings.length,6);
 for(const p of buildings){
   const base=path.join(root,"assets/forest-town/buildings");
   const filename=p.asset.replace(/\.png$/,"-complete.webp");
   const image=fs.readFileSync(path.join(base,filename));
   assert.equal(image.subarray(0,4).toString(),"RIFF",filename);
   assert.equal(image.subarray(8,12).toString(),"WEBP",filename);
   assert.ok(image.length>20000&&image.length<120000,"high-quality optimized art "+filename);
   assert.ok(fs.existsSync(path.join(base,p.asset)),"the original PNG is preserved for rollback");
 }
 assert.ok(!origin.includes("-grounded.svg"),"old masked artwork must never be displayed");
});

test("Arithmetic Practice replaces the shop with a transparent mobile sprite and working destination",()=>{
 const plot=plots.find(p=>p.id==='arithmetic-practice');
 assert.ok(plot);
 assert.equal(plot.target,'arithmetic-operation');
 assert.equal(plot.asset,'arithmetic-practice.png');
 assert.ok(!plots.some(p=>p.id==='ringgit-shop'));
 assert.match(read('index.html'),/id="screen-arithmetic-operation"/);
 assert.ok(!read('index.html').includes('screen-ringgit-'));
 const art=fs.readFileSync(path.join(root,'assets/forest-town/buildings/arithmetic-practice-complete.webp'));
 assert.equal(art.subarray(12,16).toString(),'VP8X');
 assert.ok(art[20]&0x10,'transparent alpha channel is required');
 assert.equal(art.readUIntLE(24,3)+1,512);
 assert.equal(art.readUIntLE(27,3)+1,336);
 assert.ok(art.length<80000,'sprite stays lightweight for phones');
 assert.ok(fs.existsSync(path.join(root,'assets/forest-town/buildings/ringgit-shop-complete.webp')),'shop artwork remains available for rollback');
});

test("the home directory opens the same six houses and lesson screens as the village",()=>{
 const html=read("index.html");
 const cards=[...html.matchAll(/<button[^>]+class="house-card"[^>]+data-house="([^"]+)"[^>]+onclick="goTo\('([^']+)'\)"[^>]*>([\s\S]*?)<\/button>/g)];
 assert.equal(cards.length,6);
 for(const plot of plots.filter(p=>p.kind==="building")){
   const card=cards.find(([,house])=>house===plot.id);
   assert.equal(card?.[2],plot.target);
   assert.ok(card[3].includes(plot.label) && card[3].includes(plot.id+"-complete.webp"));
   assert.ok(html.includes('id="screen-'+plot.target+'" data-house="'+plot.id+'"'));
 }
});

test("every plot stays inside the world and has a reachable entrance",()=>{
 for(const p of plots){
   assert.ok(p.x>=0&&p.y>=0&&p.x+p.width<=2200&&p.y+p.height<=1600,p.id);
   assert.ok(p.doorX>=p.x&&p.doorX<=p.x+p.width,p.id);
   assert.ok(p.doorY>p.y+p.height&&p.doorY<1600,p.id);
 }
 assert.match(source,/if\(item\.kind==='future'\)/);
 assert.match(source,/if\(name==='welcome' && visited\)name='town'/);
});
test("terrain has no baked-in buildings and the rendered village covers the viewport",()=>{
 const image=fs.readFileSync(path.join(root,"assets/forest-town/foxwood-village-painted-terrain.webp"));
 const css=read("css/forest-town.css");
 const html=read("index.html");
 assert.equal(image.subarray(0,4).toString(),"RIFF","terrain must be a WebP file");
 assert.equal(image.subarray(8,12).toString(),"WEBP");
 assert.ok(image.length>100000 && image.length<600000,"optimized terrain should be detailed but mobile-friendly");
 assert.match(css,/foxwood-village-painted-terrain\.webp/);
 assert.ok(!css.includes("foxwood-village-terrain.svg"),"do not load old tiled terrain");
 assert.match(css,/height:100dvh/);
 assert.match(css,/background-size:320px 400px/);
 assert.match(css,/town-building-art/);
 assert.match(html,/id="town-world"/);
});

test("future sign text is anchored to the two signboard planks",()=>{
 const css=read("css/forest-town.css");
 assert.match(source, /sign\.className='town-sign'/);
 assert.match(source,/wooden-sign-flowered\.svg/,"future signs use decorated art, not the unlettered tiny source");
 const sign=read("assets/forest-town/props/wooden-sign-flowered.svg");
 assert.match(sign, /clip-path="url\(#sign-only\)"/, "painted sign is isolated from neighbouring art");
 assert.match(source, /\[\['Coming','top'\],\['Soon','bottom'\]\]/);
 assert.match(css, /\.town-sign-word--top\{top:33%\}/);
 assert.match(css, /\.town-sign-word--bottom\{top:66%\}/);
 assert.ok(!source.includes("town-coming-label"));
 assert.ok(!css.includes("town-coming-label"));
 assert.match(css, /\.town-building\{[^}]*overflow:visible/);
 assert.match(css, /object-position:center bottom/);
 assert.match(css,/\.town-sign\{[^}]*width:85px;height:84px/,"sign remains readable without covering the next plot");
 assert.match(css,/\.town-sign-word\{[^}]*font:900 14px\/1/,"signboard text is legible on phones");
});
test("wide and short desktop camera prefers complete house rows",()=>{
 // Evaluate the actual camera helper in isolation, with the same plot metadata.
 const fn=source.match(/function chooseVerticalFraming\([\s\S]*?\n\}/);
 assert.ok(fn,"framing helper is available");
 const frame=vm.runInNewContext(
   "const WORLD_HEIGHT=1600; const PLOTS="+match[1]+"; "+fn[0]+"; chooseVerticalFraming"
 );
 const viewHeight=650/(1800/2200);
 const top=frame(viewHeight,750);
 assert.ok(top>=319&&top<=330,"upper boundary should fall between rows, not through roofs: "+top);
 assert.ok(top+viewHeight>1099&&top+viewHeight<1120,
   "lower boundary should fall between rows, not through buildings: "+(top+viewHeight));
 const upper=frame(viewHeight,370);
 assert.ok(upper<=75&&upper+viewHeight>=834,"top three rows should fit when the fox is north");
});
test("portrait camera reserves space for controls and still supports all plots",()=>{
 assert.match(source,/width<=650&&height>width/);
 assert.match(source,/\(height-150\)\/WORLD_HEIGHT/);
 assert.match(source,/Math\.max\(width\/WORLD_WIDTH,height\/WORLD_HEIGHT\)/);
 assert.match(source,/chooseVerticalFraming\(heightInWorld,y\)/);
 assert.match(read("css/forest-town.css"),/transition:transform 160ms ease-out/);
});

test("Foxwood art updates invalidate cached files without disabling all site caching",()=>{
 const html=read("index.html");
 const firebase=JSON.parse(read("firebase.json"));
 assert.match(html,/css\/forest-town\.css\?v=[\w.-]+/);
 const tag=(html.match(/js\/forest-town\.js\?v=([\w.-]+)/)||[])[1];
 assert.ok(tag,"forest-town.js carries a cache tag");
 assert.ok(source.includes("'-complete.webp')+'?v="+tag+"'"),"building art shares the town's cache tag");
 assert.ok(source.includes("foxwood-3d.bundle.mjs?v="+tag),"the 3D bundle shares the same tag");
 assert.ok(firebase.hosting.headers.some(h=>h.source==="**/*.html"&&h.headers.some(v=>v.key==="Cache-Control"&&v.value.includes("must-revalidate"))));
 assert.ok(!firebase.hosting.headers.some(h=>h.source==="**"));
});
test("touch movement uses a captured analogue joystick rather than four directional buttons",()=>{
 const html=read("index.html");
 const css=read("css/forest-town.css");
 assert.match(html,/id="town-joystick"/);
 assert.match(html,/id="town-joystick-thumb"/);
 assert.ok(!html.includes('class="town-pad"'));
 assert.ok(!source.includes("data-move"));
 assert.match(source,/joystickBase\.setPointerCapture\(e\.pointerId\)/);
 assert.match(source,/joystickBase\.addEventListener\('pointermove'/);
 assert.match(source,/joystickBase\.addEventListener\('pointercancel'/);
 assert.match(source,/joystickBase\.addEventListener\('lostpointercapture'/);
 assert.match(source,/if\(joystick\.pointerId!==null\)\{dx=joystick\.x;dy=joystick\.y;\}/);
 assert.match(source,/Math\.max\(1,length\)/,"diagonal movement cannot exceed top speed");
 assert.match(source,/resetJoystick\(\)/,"joystick recenters when stopped");
 assert.match(css,/touch-action:none/);
 assert.match(css,/\.town-joystick-thumb/);
});

test("fox cannot enter water but can walk across the painted bridge",()=>{
 const geometry=source.slice(source.indexOf("const WATER_OUTLINE="),source.indexOf("function collide("));
 const collision=vm.runInNewContext("const WORLD_WIDTH=2200,WORLD_HEIGHT=1600;"+geometry+";waterCollision");
 const blocked=(x,y)=>collision(x*2200/1536,y*1600/1024);
 for(const [x,y] of [[650,86],[780,75],[980,86],[1000,25],[770,157],[747,196],[680,236],[711,185]])assert.equal(blocked(x,y),true,`water ${x},${y}`);
 for(const [x,y] of [[670,150],[875,150],[771,285],[570,190],[920,180]])assert.equal(blocked(x,y),false,`dry land ${x},${y}`);
 const route=[[670,145],[695,140],[722,125],[746,115],[771,112],[795,115],[817,125],[840,140],[870,150]];
 for(let i=1;i<route.length;i++){
  const [ax,ay]=route[i-1],[bx,by]=route[i];
  for(let t=0;t<=1;t+=.025)assert.equal(blocked(ax+(bx-ax)*t,ay+(by-ay)*t),false,"bridge crossing must be continuous");
 }
 assert.match(source,/if\(waterCollision\(cx,foot\)\)return true/);
 assert.match(source,/if\(!collide\(position.x\+dx,position.y\)\)/);
 assert.match(source,/if\(!collide\(position.x,position.y\+dy\)\)/);
});

test("solid scenery blocks fox feet without closing surrounding paths",()=>{
 const geometry=source.slice(source.indexOf("const WATER_OUTLINE="),source.indexOf("function collide("));
 const blocked=vm.runInNewContext("const WORLD_WIDTH=2200,WORLD_HEIGHT=1600;"+geometry+"; (x,y)=>waterCollision(x*2200/1536,y*1600/1024)||sceneryCollision(x*2200/1536,y*1600/1024)");
 for(const [x,y] of [[613,319],[920,319],[626,770],[913,770],[630,490],[910,487],[120,251],[1430,269],[57,613],[1482,611],[768,462],[510,984],[1157,990],[65,443],[81,367]])assert.equal(blocked(x,y),true,`solid obstacle ${x},${y}`);
 for(const [x,y] of [[613,280],[920,280],[570,319],[967,319],[768,560],[768,700],[768,840],[570,470],[970,470],[771,285]])assert.equal(blocked(x,y),false,`open path ${x},${y}`);
 const route=[[670,145],[695,140],[722,125],[746,115],[771,112],[795,115],[817,125],[840,140],[870,150]];
 for(let i=1;i<route.length;i++){
  const [ax,ay]=route[i-1],[bx,by]=route[i];
  for(let t=0;t<=1;t+=.025)assert.equal(blocked(ax+(bx-ax)*t,ay+(by-ay)*t),false,"scenery must not block bridge crossing");
 }
 for(const p of plots)assert.equal(blocked(p.doorX*1536/2200,p.doorY*1024/1600),false,p.id+" entrance stays accessible");
 assert.match(source,/if\(sceneryCollision\(cx,foot\)\)return true/);
});

test("3D Foxwood has a locally hosted and individually themed model for each existing destination",()=>{
 const view=read("js/foxwood-3d.mjs");
 const houses=vm.runInNewContext("("+view.match(/export const HOUSES = (\{[\s\S]*?\});/)[1]+")");
 const ids=Array.from(plots).filter(p=>p.kind==="building").map(p=>p.id).sort();
 assert.deepEqual(Object.keys(houses).sort(),ids);
 assert.equal(new Set(ids.map(id=>houses[id][0])).size,6);
 for(const [model] of Object.values(houses)){
  const contents=fs.readFileSync(path.join(root,"assets/forest-town/3d",model+".glb"));
  assert.equal(contents.subarray(0,4).toString(),"glTF");
 }
 const files=fs.readdirSync(path.join(root,"assets/forest-town/3d")).filter(f=>f.endsWith(".glb"));
 const bytes=files.reduce((sum,f)=>sum+fs.statSync(path.join(root,"assets/forest-town/3d",f)).size,0);
 assert.ok(bytes<1400000,"3D models stay under 1.4 MB");
 assert.match(view,/label\.textContent|title\.textContent=plot\.label/);
 assert.match(view,/label\.addEventListener\('click',\(\)=>enter\(plot\)\)/);
 assert.match(source,/function requestVillage3D/);
 assert.match(source,/new URLSearchParams\(location\.search\)\.get\('foxwood'\)==='2d'/);
 assert.match(view,/webglcontextlost/);
 assert.match(read("css/foxwood-3d.css"),/font:700 clamp\(18px,2\.1vw,23px\)/);
});

test("3D Foxwood staggers all six buildings and keeps ambient instructions out of the view",()=>{
 const source=read("js/forest-town.js"), view=read("js/foxwood-3d.mjs");
 const layout=source.slice(source.indexOf("const PLOTS=["),source.indexOf("const scriptURL"));
 const state=require("node:vm").runInNewContext(layout+";({PLOTS,PLOTS_3D,GROVE_3D})");
 const original=state.PLOTS.filter(p=>p.kind==="building");
 for(const old of original){
  const plot=state.PLOTS_3D.find(p=>p.id===old.id);
  assert.notEqual(plot.x,old.x);
  assert.notEqual(plot.y,old.y);
  assert.equal(plot.doorX-plot.x,old.doorX-old.x);
  assert.equal(plot.doorY-plot.y,old.doorY-old.y);
  assert.equal(plot.target,old.target);
  for(const [x,z,width] of state.GROVE_3D){
   const dx=x-plot.doorX*1536/2200,dz=z-plot.doorY*1024/1600;
   assert.ok(Math.hypot(dx,dz)>24+width,"tree must clear "+plot.label+" door");
  }
 }
 assert.equal(state.PLOTS_3D.filter(p=>p.kind==="future").length,4);
 assert.ok(state.GROVE_3D.length>=20);
 assert.match(view,/of groves\.entries\(\)/);
 assert.doesNotMatch(source,/Tap a building sign to play/);
 assert.match(read("css/foxwood-3d.css"),/\.town-status:empty\s*\{\s*display:none/);
});

test("3D Foxwood follows the fox continuously and ships a local animated mascot",()=>{
 const view=read("js/foxwood-3d.mjs");
 const fox=fs.readFileSync(path.join(root,"assets/forest-town/characters/fox-mascot.glb"));
 assert.equal(fox.subarray(0,4).toString(),"glTF");
 assert.ok(fox.length<400000,"the animated fox stays below the character asset budget");
 const json=JSON.parse(fox.subarray(20,20+fox.readUInt32LE(12)).toString());
 const clips=json.animations.map(clip=>clip.name.toLowerCase().split("|").pop());
 assert.ok(clips.includes("idle")&&clips.includes("walk"));
 assert.match(view,/FOLLOW_YAW=\.18, FOLLOW_PITCH=\.77/);
 assert.match(view,/desiredTarget\.set\(x-camSin\*2\.15,\.73,z-camCos\*2\.15\)/);
 assert.match(view,/target\.lerp\(desiredTarget,1-Math\.exp\(-dt\*FOLLOW_RATE\)\)/);
 assert.doesNotMatch(view,/phoneWing|switchWing/);
 assert.match(source,/village3D\.movement\(dx,dy\)/);
});

test("3D interaction accepts side and rear approaches, stabilizes close choices, and ignores open ground",()=>{
 const view=read("js/foxwood-3d.mjs");
 const body=view.slice(view.indexOf("function pickFoxwoodInteraction"),view.indexOf("export async function mountFoxwood"));
 const pick=vm.runInNewContext(body+";pickFoxwoodInteraction");
 const first={plot:{kind:"building",id:"first"},x:0,z:0,minX:-2,maxX:2,minZ:-2,maxZ:2};
 const second={plot:{kind:"building",id:"second"},x:0,z:8,minX:-2,maxX:2,minZ:6,maxZ:10};
 const empty={plot:{kind:"future",id:"future"},x:3.9,z:0};
 assert.equal(pick(3.8,0,[first,second,empty]).id,"first");
 assert.equal(pick(0,-4,[first,second,empty]).id,"first");
 assert.equal(pick(0,4.1,[first,second]).id,"second");
 assert.equal(pick(0,4.1,[first,second],"first").id,"first");
 assert.equal(pick(13,13,[first,second,empty]),null);
 assert.equal(pick(4,0,[empty]).id,"future");
 assert.match(source,/village3D\.nearbyAt\(x,y,nearby\?\.id\)/);
});

test("the original MiniSTEP fox ships as a compact local avatar with idle and two-legged walk",()=>{
 const fox=fs.readFileSync(path.join(root,"assets/forest-town/characters/fox-ministep.glb"));
 assert.equal(fox.subarray(0,4).toString(),"glTF");
 assert.ok(fox.length<425000,"the new fox fits the local character budget");
 const manifest=JSON.parse(fox.subarray(20,20+fox.readUInt32LE(12)).toString());
 assert.ok(manifest.buffers.every(buffer=>!buffer.uri),"no external buffer");
 assert.ok((manifest.images||[]).every(image=>!image.uri),"no external texture");
 assert.deepEqual(manifest.animations.map(clip=>clip.name).sort(),["Idle","Walk"]);
 const walk=manifest.animations.find(clip=>clip.name==="Walk");
 const names=new Set(walk.channels.map(channel=>manifest.nodes[channel.target.node].name));
 for(const joint of ["Hip L","Hip R","Knee L","Knee R","Arm L","Arm R","Tail"])assert.ok(names.has(joint));
 const view=read("js/foxwood-3d.mjs");
 assert.match(view,/characters\/fox-ministep\.glb/);
 assert.doesNotMatch(view,/characters\/fox-adventurer\.glb/);
 assert.match(read("assets/forest-town/3d/ATTRIBUTION.md"),/original MiniSTEP fox/i);
});
