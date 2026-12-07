"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm");
const fs=require("node:fs"), path=require("node:path");
const code=fs.readFileSync(path.join(__dirname,"../js/firebase.js"),"utf8");
const selection=code.slice(code.indexOf("  const picturePalResumeKey"),code.indexOf("  document.querySelector('a[data-house="));
function setup({url="https://example.test/?picture-pal=return",type="navigate"}={}){
 const values=new Map(), history={replaceState(state,title,updated){ctx.location.href=updated.href;}};
 const ctx=vm.createContext({URL,location:{href:url},history,performance:{getEntriesByType:()=>[{type}]},sessionStorage:{getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)}});
 vm.runInContext(`const slots=["1","2","3","4"];let user={uid:"a"},slot="2",profile={creationId:"first"};\n${selection}\nthis.api={rememberPicturePalChild,takePicturePalReturn,picturePalChild};`,ctx);
 return {...ctx.api,ctx,values};
}
test("Picture Pal restores only a matching child in the authenticated family",()=>{
 const x=setup(), family=new Map([["1",{creationId:"other"}],["2",{creationId:"first"}]]);
 x.rememberPicturePalChild({button:0});
 const token=x.takePicturePalReturn();
 assert.equal(x.ctx.location.href,"https://example.test/");
 assert.equal(x.takePicturePalReturn(),null);
 assert.equal(x.picturePalChild(token,"a",family),"2");
 assert.equal(x.picturePalChild(token,"b",family),null);
 assert.equal(x.picturePalChild(token,"a",new Map()),null);
 family.set("2",{creationId:"replacement"});
 assert.equal(x.picturePalChild(token,"a",family),null);
});
test("An ordinary Home visit and modified clicks do not resume a Picture Pal session",()=>{
 const x=setup({url:"https://example.test/"});
 x.rememberPicturePalChild({button:0,ctrlKey:true});
 assert.equal(x.values.size,0);
 x.rememberPicturePalChild({button:0});
 assert.equal(x.takePicturePalReturn(),null);
 assert.equal(x.values.size,0);
});
test("Back/forward return can restore when the home page had to reload",()=>{
 const x=setup({url:"https://example.test/",type:"back_forward"});
 x.rememberPicturePalChild({button:0});
 assert.equal(x.takePicturePalReturn().slot,"2");
 assert.equal(x.takePicturePalReturn(),null);
});
