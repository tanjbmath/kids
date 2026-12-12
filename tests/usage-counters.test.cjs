"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path");

const firebaseCode=fs.readFileSync(path.join(__dirname,"../js/firebase.js"),"utf8");
const rules=fs.readFileSync(path.join(__dirname,"../firestore.rules"),"utf8");
const slice=firebaseCode.slice(
  firebaseCode.indexOf("  // The houses a usage counter may record"),
  firebaseCode.indexOf("  const panelTitles")
);

function setup({throws=false}={}){
  const writes=[];
  const docRef=(p)=>({path:p,set(data,opts){ if(throws) return Promise.reject(new Error("denied")); writes.push({path:p,data,opts}); return Promise.resolve(); }});
  const childRef=(uid,number)=>{
    const base=`students/${uid}`;
    return {
      path:base,
      collection:(name)=>({doc:(id)=>docRef((number==="1"?base:base+"/children/"+number)+"/"+name+"/"+id)})
    };
  };
  const firebase={firestore:{FieldValue:{increment:n=>({__inc:n}),serverTimestamp:()=>({__ts:true})}}};
  const vm=require("node:vm");
  const ctx=vm.createContext({firebase,childRef});
  vm.runInContext(`${slice}\nthis.api={bumpUsage,usageRef,USAGE_MODES};`,ctx);
  return {api:ctx.api,writes};
}

test("A finished round adds one to that house and one to the day total",async()=>{
  const {api,writes}=setup();
  await api.bumpUsage("uidA","1","2026-12-12","sentence-builder");
  assert.equal(writes.length,1);
  const w=writes[0];
  assert.equal(w.path,"students/uidA/usage/2026-12-12");
  assert.equal(w.data.date,"2026-12-12");
  assert.deepEqual(Object.keys(w.data.houses),["sentence-builder"]);
  assert.deepEqual(w.data.houses["sentence-builder"],{__inc:1});
  assert.deepEqual(w.data.total,{__inc:1});
  assert.deepEqual(w.data.updatedAt,{__ts:true});
  assert.equal(w.opts.merge,true);
});

test("Sibling profiles count into their own child document",async()=>{
  const {api,writes}=setup();
  await api.bumpUsage("uidA","2","2026-12-12","word-detective");
  assert.equal(writes[0].path,"students/uidA/children/2/usage/2026-12-12");
  assert.deepEqual(Object.keys(writes[0].data.houses),["word-detective"]);
});

test("A counter that is refused never fails the round it belongs to",async()=>{
  const {api,writes}=setup({throws:true});
  await api.bumpUsage("uidA","1","2026-12-12","sentence-builder");
  assert.equal(writes.length,0);
});

test("Only the houses the rules allow are counted",async()=>{
  const {api,writes}=setup();
  await api.bumpUsage("uidA","1","2026-12-12","other");
  await api.bumpUsage("uidA","1","2026-12-12","");
  assert.equal(writes.length,0);
});

test("The rules keep counters private to the family and the administrator",()=>{
  const blocks=rules.match(/match \/usage\/\{dayKey\} \{[\s\S]*?\n\s*\}/g)||[];
  assert.equal(blocks.length,2,"one usage block for the first profile and one for siblings");
  for(const block of blocks){
    assert.match(block,/allow read: if isAdmin\(\) \|\| isOwner\(studentId\);/);
    assert.doesNotMatch(block,/allow read: if true/);
    assert.doesNotMatch(block,/allow read, write/);
  }
  assert.match(rules,/allow create, update: if activeOwner\(studentId\) && usageShape\(dayKey\);/);
  assert.match(rules,/allow create, update: if siblingSlot\(slot\) && activeOwner\(studentId\)\s*\n\s*&& usageShape\(dayKey\);/);
  assert.doesNotMatch(rules,/match \/leaderboard\/[\s\S]{0,200}usage/,"nothing counter-shaped goes on the public leaderboard");
});

test("The rule's allowed houses match the ones the app counts",()=>{
  const {api}=setup();
  const ruleList=(rules.match(/d\.houses\.keys\(\)\.hasOnly\(\[([^\]]+)\]\)/)||[])[1];
  assert.ok(ruleList,"usageShape lists the allowed houses");
  const inRules=ruleList.split(",").map(s=>s.trim().replace(/^'|'$/g,"")).sort();
  assert.deepEqual(inRules,[...api.USAGE_MODES].sort());
});
