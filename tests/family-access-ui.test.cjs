"use strict";
const {test} = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");

function harness(){
  const elements = new Map(), listeners = [];
  class Element {
    children = []; value = ""; hidden = false; isConnected = true;
    replaceChildren(){ this.textContent = ""; this.children.forEach(el => { el.isConnected=false; }); this.children=[]; }
    append(...items){ this.children.push(...items); }
    add(item){ this.append(item); }
    setAttribute(){}
  }
  const byId = id => {
    if(!elements.has(id)) elements.set(id, new Element());
    return elements.get(id);
  };
  const user = {uid:"admin",email:"junbin89@gmail.com",emailVerified:true,providerData:[{providerId:"google.com"}],
    reauthenticateWithPopup:async()=>{},getIdToken:async()=>"test-token"};
  const auth = {currentUser:user, onAuthStateChanged:listener => listeners.push(listener)};
  const firebase = {apps:[{}],auth:Object.assign(()=>auth,{GoogleAuthProvider:class{setCustomParameters(){}}})};
  const ctx = vm.createContext({document:{getElementById:byId,createElement:()=>new Element()},
    firebase, URLSearchParams, location:{search:""}, Option:class{}, setTimeout:()=>1, clearTimeout:()=>{},
    shuffle:items=>items, goTo:()=>{}});
  ctx.window = ctx;
  const run = file => vm.runInContext(fs.readFileSync(path.join(__dirname,"..","js",file),"utf8"),ctx);
  const respond = handler => {
    ctx.fetch = async (url, options) => {
      assert.equal(options.headers.Authorization,"Bearer test-token");
      const result = await handler(url.split("/").pop(), JSON.parse(options.body).data);
      return {ok:!result.error,json:async()=>result};
    };
  };
  run("family-access.js");
  return {ctx, byId, user, auth, listeners, respond, run};
}
const tick = () => new Promise(resolve=>setImmediate(resolve));

test("leaving an admin session clears all parent emails and ignores pending directory responses",async()=>{
  const {ctx,byId,user,respond} = harness();
  const manager = ctx.MiniSTEPAccess;
  const target = {uid:"f",email:"parent@example.org",lastSignIn:"2026-11-21",mode:"auto",full:false,paid:false,revision:0};
  const saved = [];
  respond((name,data)=>{
    if(name === "familyAccessSet"){ saved.push(data); return {result:{mode:"full",full:true,paid:false,revision:1}}; }
    return {result:{parents:[target],next:null}};
  });
  assert.equal(manager.canManage({...user,email:"another@example.org"}),false);
  await manager.open(user);
  const rows = byId("wa-access-rows");
  const [email,detail,select,save] = rows.children[0].children;
  assert.equal(email.textContent,target.email);
  select.value = "full"; select.onchange(); await save.onclick();
  assert.match(detail.textContent,/^Full/);
  assert.deepEqual(saved,[{uid:"f",mode:"full",revision:0}]);
  let finish;
  respond(()=>new Promise(resolve=>{finish=resolve;}));
  byId("wa-access-all").onclick();
  await tick();
  manager.clear();
  finish({result:{parents:[target],next:null}});
  await tick();
  assert.equal(rows.children.length,0);
});

test("a stale shelf cannot reopen a revoked story or transfer it to another signed-in user",async()=>{
  const {ctx,byId,auth,listeners,respond,run} = harness();
  const text = "Private story text";
  let permit=true, hold;
  respond(async (name,data)=>{
    assert.equal(name,"readingLibrary");
    if(data.storyId === undefined) return {result:{owned:true,salesOpen:false,passages:[{year:1,storyId:0,title:"Extra story"}]}};
    if(hold) await hold;
    return permit ? {result:{story:{title:"Extra story",text,questions:[{prompt:"?",answer:"A",others:["B"]}]}}} :
      {error:{status:"PERMISSION_DENIED",message:"Trial access"}};
  });
  byId("reading-year").value="1";
  run("reading-samples.js"); run("reading.js");
  ctx.openReading(); await tick();
  const shelf = byId("reading-stories");
  assert.equal(shelf.children.length,2);
  await shelf.children[1].onclick();
  assert.equal(byId("reading-text").textContent,text);
  byId("reading-back").onclick();
  permit=false;
  await shelf.children[1].onclick();
  assert.equal(shelf.children.length,1);
  await shelf.children[0].onclick();
  assert.notEqual(byId("reading-text").textContent,text);
  permit=true;
  ctx.openReading(); await tick();
  let finish;
  hold=new Promise(resolve=>{finish=resolve;});
  const pending=shelf.children[1].onclick();
  auth.currentUser=null;
  listeners.forEach(fn=>fn(null));
  finish();await pending;
  assert.equal(byId("reading-exercise").hidden,true);
  assert.equal(shelf.children.length,1);
  assert.notEqual(byId("reading-text").textContent,text);
});

test("a paid family's trial confirmation cannot apply after the admin session changes", async () => {
  const {ctx, byId, user, respond} = harness();
  const manager = ctx.MiniSTEPAccess;
  const writes = [];
  respond(async (name, data) => {
    if (name === "familyAccessSet") writes.push(data);
    return {result:{parents:[{uid:"family", email:"parent@example.org", mode:"auto",
      paid:true, full:true, revision:3, lastSignIn:"2026-11-21"}], next:null}};
  });
  await manager.open(user);
  const [, , select, save] = byId("wa-access-rows").children[0].children;
  select.value = "trial";
  select.onchange();
  let finish;
  ctx.requestFamilyAction = () => new Promise(resolve => { finish = resolve; });
  const pending = save.onclick();
  manager.clear();
  finish("");
  await pending;
  assert.deepEqual(writes, []);
});
