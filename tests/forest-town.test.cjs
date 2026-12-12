"use strict";
/* Foxwood Village, after the design settled on 12 December 2026: a quiet
   diorama, no player-driven avatar, quizzes entered from the home screen, one
   starter cottage, and one building raised per completed house set.
   The walking-village tests that used to live here (plots, joystick, walking
   collision, walk-to-a-building navigation) are gone with the behaviour they
   described. */
const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.resolve(__dirname,"..");
const read=file=>fs.readFileSync(path.join(root,file),"utf8");
const source=read("js/forest-town.js");
const view=read("js/foxwood-3d.mjs");
const html=read("index.html");
const village=require(path.join(root,"js/village-collectibles.js"));

test("the village is watched, not driven: no joystick, no Interact button, no player sprite",()=>{
 for(const gone of ['id="town-joystick"','class="town-interact"','id="town-player"']){
  assert.ok(!html.includes(gone),"index.html must not carry "+gone);
 }
 assert.ok(!source.includes("joystick"),"no movement controller");
 assert.ok(!source.includes("forestTownInteract"),"no interact action");
 assert.ok(!/addEventListener\('keydown'/.test(source),"no keyboard movement");
 assert.ok(!source.includes("collide("),"the walking collision is gone with the avatar");
 assert.match(html,/id="town-viewport"/);
 assert.ok(!html.includes('id="town-status"'),"no persistent hint strip on the map");
 assert.match(html,/village-collection-btn/);
 assert.match(html,/id="village-info-btn"/,"an info button carries the guidance instead");
 assert.match(html,/id="village-guide"/);
});

test("quizzes are entered from the home screen, never by walking to a building",()=>{
 assert.ok(!source.includes("target:'language'"),"the village no longer routes to a quiz");
 assert.ok(!source.includes("PLOTS"),"no plot list");
 assert.match(read("js/learning-houses.js"),/house-card/,"the home directory keeps the six house cards");
 assert.match(html,/id="screen-language"/,"the Sentence Builder house screen still exists");
 assert.match(read("js/learning-houses.js"),/updateLearningHouse/);
 assert.ok(!/enter\(item\)/.test(source),"no building entry handler");
});

test("the village starts with one modest cottage that reads as the fox's home",()=>{
 const starter=village.STARTER;
 assert.ok(starter&&starter.id==="starter-home");
 assert.equal(starter.name,"Fox Cottage");
 const file=path.join(root,"assets/forest-town/collectibles",starter.model+".glb");
 assert.ok(fs.existsSync(file),"the starter model ships with the village");
 const bytes=fs.readFileSync(file);
 assert.equal(bytes.subarray(0,4).toString(),"glTF");
 assert.ok(bytes.length<160000,"a modest cottage, not a landmark");
 assert.match(view,/const STARTER=\{/);
 assert.match(view,/addBuilding\('starter-home'/);
});

test("every quiz house has a capstone building that is not part of its pieces",()=>{
 assert.equal(Object.keys(village.BUILDINGS).length,6);
 assert.deepEqual(Object.keys(village.BUILDINGS).sort(),village.HOUSES.slice().sort());
 for(const house of village.HOUSES){
  const building=village.BUILDINGS[house];
  assert.ok(building.name&&building.model,house+" names its building");
  assert.ok(!village.BANKS[house].items.some(item=>item.id===building.model||item.name===building.name),
   house+" keeps its building out of the collectible bank");
  assert.ok(fs.existsSync(path.join(root,"assets/forest-town/3d",building.model+".glb")),house+" model on disk");
  assert.match(view,new RegExp("'"+house+"':\\{model:'"+building.model+"'"),"the 3D view places "+house);
 }
});

test("a house building is raised only when that house's set is complete, after the set",()=>{
 const house="word-detective";
 const bank=village.BANKS[house].items;
 const partial=village.normalise({owned:bank.slice(0,bank.length-1).map(item=>item.id)});
 assert.equal(village.capstoneFor(partial,house),null,"one piece short raises nothing");
 assert.equal(village.capstones(partial).length,0);
 const full=village.normalise({owned:bank.map(item=>item.id)});
 const raised=village.capstoneFor(full,house);
 assert.ok(raised&&raised.house===house);
 assert.equal(raised.name,village.BUILDINGS[house].name);
 const summary=village.progress(full);
 assert.equal(summary.rows[house].raised,true);
 assert.equal(summary.raised,1);
 assert.equal(summary.rows["word-match"].raised,false);
 // The capstone is derived from ownership, so it cannot drift from the set.
 assert.deepEqual(village.capstones(full).map(entry=>entry.house),[house]);
 assert.equal(village.progress(village.emptyState()).raised,0);
});

test("the collection sheet is storage: taking a piece out and putting it back never loses it",()=>{
 const state=village.normalise({owned:["wd-flowers","wd-lily"]});
 assert.equal(village.progress(state).inStorage,2);
 const out=village.placeItem(state,"wd-flowers",{x:2,z:3,r:0});
 assert.equal(village.progress(out).inStorage,1,"taking one out leaves the rest in storage");
 assert.deepEqual(Object.keys(out.placed),["wd-flowers"]);
 const back=village.removeItem(out,"wd-flowers");
 assert.ok(back.owned.includes("wd-flowers"),"putting it back keeps ownership");
 assert.deepEqual(back.placed,{});
 assert.equal(village.canPlace(back,"wd-flowers"),true,"and it can go out again");
 assert.equal(village.progress(back).inStorage,2);
 const ui=read("js/village-ui.js");
 assert.match(ui,/put it back in storage/);
 assert.match(ui,/still yours/);
 assert.match(ui,/Put back in storage/);
});

test("placing follows the Lumvee feel: drag the ghost, let go to drop it",()=>{
 assert.match(view,/canvas\.addEventListener\('pointermove'/);
 assert.match(view,/canvas\.addEventListener\('pointerup'|confirmPlacement/);
 assert.match(view,/dragThreshold|let go|onPlacementChange/);
 const ui=read("js/village-ui.js");
 assert.match(ui,/if\(info\.placed\)\{commitSpot\(/,"letting go places the piece");
 assert.match(ui,/Drag it, then let go to place it/);
 assert.match(view,/rotatePlacement/);
});

test("the 3D view owns the legal-spot rules: meadow, river, buildings, other pieces, the fox",()=>{
 assert.match(view,/const MEADOW=\{/);
 assert.match(view,/if\(onWater\(x\+dx,z\+dz\)\)return false/,"the river stays clear");
 assert.match(view,/for\(const entry of buildings\)\{/);
 assert.match(view,/placedModels\)\{/);
 assert.match(view,/walker\.kind==='fox'/);
 assert.match(view,/placement\.ring\.material\.color\.set\(placement\.ok\?'#8ce08a':'#ff8f7a'\)/);
});

test("the fox and the animals move on their own",()=>{
 assert.match(view,/const ANIMALS=\[/);
 assert.match(view,/function updateWalkers\(dt\)/);
 assert.match(view,/newTarget\(walker\)/);
 assert.match(view,/walker\.group\.rotation\.y=Math\.atan2\(dx,dz\)/);
 assert.match(view,/kind:'fox'/);
 assert.ok(!view.includes("state.moving"),"nothing is driven by input any more");
 assert.ok(!view.includes("movement(dx,dy)"),"no movement API");
});

test("the river runs corner to corner and two bridges cross it",()=>{
 const river=view.match(/const RIVER=\{([^}]*)\};/);
 assert.ok(river,"the river is defined in one place");
 const from=river[1].match(/from:\[(-?[\d.]+),(-?[\d.]+)\]/);
 const to=river[1].match(/to:\[(-?[\d.]+),(-?[\d.]+)\]/);
 assert.ok(from&&to,"the river has two ends");
 const [ax,az]=[Number(from[1]),Number(from[2])],[bx,bz]=[Number(to[1]),Number(to[2])];
 assert.ok(ax>0&&bx<0&&az<0&&bz>0,"it runs from the upper right to the lower left");
 assert.ok(Math.hypot(bx-ax,bz-az)>30,"it crosses the whole village, corner to corner");
 assert.ok(bx<ax&&bz>az,"and it runs down and to the left");
 const bridges=river[1].match(/bridgeAt:\[([^\]]*)\]/);
 assert.equal(bridges[1].split(",").length,2,"two bridges");
 assert.match(view,/for\(const t of RIVER\.bridgeAt\)/,"both are built from that list");
 assert.match(view,/function buildRiver\(\)/);
 assert.match(view,/makeWater\(scene,river\)/);
 // The painted fallback keeps its own traced copy so the picture and the 3D
 // view agree about where the water is.
 assert.match(source,/const WATER_OUTLINE=/);
 assert.match(source,/const BRIDGE_DECK=/);
});

test("animals cross at the bridges and never walk on the water",()=>{
 assert.match(view,/function planRoute\(from,to\)/);
 assert.match(view,/const startOnPlus=here>0;/);
 assert.match(view,/return \[startOnPlus\?bridge\.plus:bridge\.minus,startOnPlus\?bridge\.minus:bridge\.plus,to\];/);
 assert.match(view,/const onWater=\(x,z\)=>inWater\(x,z\)&&!onBridge\(x,z\);/,"a deck is dry land for a walker");
 assert.match(view,/if\(onWater\(nextX,nextZ\)\)\{/,"a walker stops rather than swimming");
});

test("the river is one S shape, and its water, bridges and crossings all come from it",()=>{
 const river=view.match(/const RIVER=\{([^}]*)\};/);
 assert.ok(river,"the river is defined in one place");
 assert.match(river[1],/bend:/,"it bends instead of running straight");
 assert.match(view,/function buildRiver\(\)/);
 assert.match(view,/const wave=Math\.sin\(t\*Math\.PI\*2\)\*RIVER\.bend/,"one smooth S");
 assert.match(view,/function riverAt\(river,x,z\)/,"one function answers where the water is");
 assert.match(view,/const inWater=\(x,z\)=>\{/);
 assert.match(view,/const at=riverAt\(river,x,z\);\n  return Boolean\(at\)&&Math\.abs\(at\.signed\)<at\.half;/);
 assert.match(view,/const sample=riverSampleAt\(river,t\);/,"bridges are placed on the same curve");
 assert.match(view,/const span=sample\.half\*2\+2/);
 assert.match(view,/const rotation=longOnZ\?Math\.atan2\(sample\.nx,sample\.nz\)/);
 assert.match(view,/poly:left\.concat\(right\.reverse\(\)\)/,"the water surface is the same samples");
 assert.match(view,/if\(!onWater\(tx,tz\)&&Math\.sign\(sideOf\(tx,tz\)\)===other\)/);
});

test("nothing sits on the open water, and a bridge deck still takes a piece",()=>{
 assert.match(view,/const inWater=\(x,z\)=>\{/,"the water has one geometric test");
 assert.match(view,/const onWater=\(x,z\)=>inWater\(x,z\)&&!onBridge\(x,z\);/,"and one answer for what blocks building");
 assert.match(view,/if\(onWater\(x\+dx,z\+dz\)\)return false;/,"placement refuses water on every side of the piece");
 assert.match(view,/if\(onWater\(x,z\)\)return false;/,"an animal cannot be dropped on it either");
 const block=view.match(/const onWater=\(x,z\)=>inWater\(x,z\)&&!onBridge\(x,z\);/);
 assert.ok(block,"a bridge deck is explicitly not water");
});

test("fence panels snap into a continuous run",()=>{
 assert.match(view,/const isFenceId=id=>\/fence\/i\.test/);
 assert.match(view,/function snapFence\(target\)/);
 assert.match(view,/if\(isFenceId\(placement\.id\)\)snapFence\(placement\);/,"a dragged panel snaps as it moves");
 assert.match(view,/const FENCE_ALIGN=[\d.]+, FENCE_SNAP=[\d.]+;/);
 assert.match(view,/for\(const dir of reach>=0\?\[1,-1\]:\[-1,1\]\)/,"it reaches the way the child is dragging");
 assert.match(view,/for\(let step=1;step<=6;step\+\+\)/,"and takes the first free slot, so a run has no holes");
 assert.match(view,/target\.r=run\.rotation;/,"a joined panel lines up with the run");
 assert.match(view,/const longOnZ=template\.dimensions\.z>=template\.dimensions\.x;/,"a panel knows its own length");
 assert.match(view,/if\(!canPlaceAt\(x,z,target\.radius,target\.id\)\)continue;/,"and never snaps into a taken slot");
});

test("a piece dropped on a tree clears it, and the meadow regrows slowly",()=>{
 assert.match(view,/const meadowTrees=\[\];/);
 assert.match(view,/function clearTreesAt\(x,z,radius\)\{/);
 assert.match(view,/clearTreesAt\(spot\.x,spot\.z,Math\.max\(1\.5,done\.radius\)\);/,"placing a piece clears the trees under it");
 assert.match(view,/function regrowTrees\(dt\)\{/);
 const cadence=view.match(/REGROW_EVERY=(\d+)/);
 assert.ok(cadence,"regrowth has a stated cadence");
 assert.ok(Number(cadence[1])>=40&&Number(cadence[1])<=90,"one new tree about every minute, not a burst");
 assert.match(view,/if\(!clearOfWater\(x,z,1\.2\)\|\|nearBridge\(x,z,1\.3\)\)return false;/,"never in the river, and never crowding a bridge");
 assert.match(view,/for\(const entry of buildings\)if\(insideBox\(x,z,entry\.box,1\.3\)\)return false;/,"never in a building");
 assert.match(view,/if\(Math\.hypot\(entry\.anchor\.position\.x-x,entry\.anchor\.position\.z-z\)<entry\.radius\+1\.2\)return false;/,"never inside a placed piece");
 assert.match(view,/const spot of clearedSpots\)if\(clock-spot\.at<CLEAR_MEMORY/,"and a clearing stays clear for a while");
 assert.match(view,/const MAX_MEADOW_TREES=\d+/,"regrowth stops at a cap");
});

test("an animal can be picked up and set down, but not in the river or a building",()=>{
 assert.match(view,/function canPlaceAnimalAt\(x,z,radius,id\)\{/);
 assert.match(view,/if\(onWater\(x,z\)\)return false;/);
 assert.match(view,/for\(const entry of buildings\)if\(insideBox\(x,z,entry\.box,radius\)\)return false;/);
 assert.match(view,/if\(request&&typeof request\.animal==='string'\)\{/);
 assert.match(view,/onPick&&onPick\(\{animal:walker\.id\}\)/,"tapping an animal picks it up");
 assert.match(view,/walker\.home=\[spot\.x,spot\.z\];/,"it lives where it was put down");
 assert.match(source,/moveAnimal\(id\)\{/);
 assert.match(source,/if\(piece&&piece\.animal\)\{/);
 const ui=read("js/village-ui.js");
 assert.match(ui,/pickedAnimal\(id\)\{/);
 assert.match(ui,/moveAnimal\(state,spot\.animal,\{x:spot\.x,z:spot\.z\}\)/,"the new home is saved with the child's village");
});

test("Foxwood art updates invalidate cached files without disabling all site caching",()=>{
 const firebase=JSON.parse(read("firebase.json"));
 assert.match(html,/css\/forest-town\.css\?v=[\w.-]+/);
 assert.match(html,/css\/village\.css\?v=[\w.-]+/);
 const tag=(html.match(/js\/forest-town\.js\?v=([\w.-]+)/)||[])[1];
 assert.ok(tag,"forest-town.js carries a cache tag");
 assert.match(source,new RegExp("ASSET_TAG='"+tag.replace(/\./g,"\\.")+"'"),"the 3D bundle shares the town's cache tag");
 assert.ok(firebase.hosting.headers.some(header=>header.source==="**/*.html"&&
  header.headers.some(value=>value.key==="Cache-Control"&&value.value.includes("must-revalidate"))));
 assert.ok(!firebase.hosting.headers.some(header=>header.source==="**"));
});

test("the original MiniSTEP fox ships as a compact local avatar with idle and walk",()=>{
 const fox=fs.readFileSync(path.join(root,"assets/forest-town/characters/fox-ministep.glb"));
 assert.equal(fox.subarray(0,4).toString(),"glTF");
 assert.ok(fox.length<425000,"the fox fits the local character budget");
 const manifest=JSON.parse(fox.subarray(20,20+fox.readUInt32LE(12)).toString());
 assert.ok(manifest.buffers.every(buffer=>!buffer.uri),"no external buffer");
 assert.ok((manifest.images||[]).every(image=>!image.uri),"no external texture");
 assert.deepEqual(manifest.animations.map(clip=>clip.name).sort(),["Idle","Walk"]);
 assert.match(view,/characters\/fox-ministep\.glb/);
 assert.match(read("assets/forest-town/3d/ATTRIBUTION.md"),/original MiniSTEP fox/i);
});

test("the painted terrain stays as the fallback and has no baked-in buildings",()=>{
 const image=fs.readFileSync(path.join(root,"assets/forest-town/foxwood-village-painted-terrain.webp"));
 assert.equal(image.subarray(0,4).toString(),"RIFF");
 assert.equal(image.subarray(8,12).toString(),"WEBP");
 assert.ok(image.length>100000&&image.length<600000);
 assert.match(read("css/forest-town.css"),/foxwood-village-painted-terrain\.webp/);
 assert.match(source,/onFallback:restorePaintedVillage/);
 assert.match(html,/id="town-world"/);
});

test("the map is bigger than the screen and moves with two fingers",()=>{
 assert.match(view,/const MEADOW=\{minX:-24,maxX:24,minZ:-18,maxZ:26\}/,"the meadow grew");
 assert.match(view,/new PlaneGeometry\(196,188/);
 assert.match(view,/const pointers=new Map\(\)/);
 assert.match(view,/pointers\.size>=2&&pinch/);
 assert.match(view,/view\.zoom\*=distance\/pinch\.distance/,"pinch zooms");
 assert.match(view,/view\.panX-=/,"two fingers pan");
 assert.match(view,/view\.zoom=clamp\(view\.zoom,\.4,1\.85\)/,"zooming right out shows the whole map");
 assert.match(view,/view\.panX=clamp\(view\.panX,-15,15\)/);
 assert.match(view,/if\(placement\)return;\n   view\.panX/,"dragging places a piece instead of panning while decorating");
 assert.match(view,/const halfWidth=baseWidth\/view\.zoom/);
});

test("the guide explains earning, rarity, the daily cap and storage",()=>{
 const ui=read("js/village-ui.js");
 for(const part of ["Win pieces","Better pieces","Two a day","Put them out","Move around"]){
  assert.ok(ui.includes(part),"the guide covers "+part);
 }
 assert.match(ui,/api\.ROUNDS_PER_AWARD/);
 assert.match(ui,/api\.DAILY_CAP/);
 assert.match(ui,/roundsToNext/,"each house gets one plain line of progress");
 const guide=ui.slice(ui.indexOf("function renderGuide"),ui.indexOf("/* ---------- the collection sheet"));
 for(const line of ["rounds in one house","Each house gives different things",
   "Harder quizzes give better pieces","pieces a day","Anything extra comes tomorrow",
   "Tap a piece to pick it up","Drag it onto the grass","Tap it again to move it or put it away",
   "Drag to move. Pinch to zoom"]){
  assert.ok(guide.includes(line),"the guide says: "+line);
 }
 assert.ok(!/%/.test(guide),"no percentages");
 assert.ok(!/rarity|uncommon|duplicate/i.test(guide),"no jargon in the copy");
 assert.match(html,/onclick="openVillageGuide\(\)"/);
});
