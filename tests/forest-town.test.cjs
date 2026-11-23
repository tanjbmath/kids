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
 "Ringgit Shop":"ringgit-role",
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
 assert.match(source, /\[\['Coming','top'\],\['Soon','bottom'\]\]/);
 assert.match(css, /\.town-sign-word--top\{top:38%\}/);
 assert.match(css, /\.town-sign-word--bottom\{top:61%\}/);
 assert.ok(!source.includes("town-coming-label"));
 assert.ok(!css.includes("town-coming-label"));
 assert.match(css, /\.town-building\{[^}]*overflow:visible/);
 assert.match(css, /object-position:center bottom/);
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
