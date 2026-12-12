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

// ---- the "This week" read-out on the admin screen ----
const weekCode=firebaseCode.slice(
  firebaseCode.indexOf("  function localDayKey"),
  firebaseCode.indexOf("  async function refreshAdmin")
);
function week(){
  const vm=require("node:vm");
  const ctx=vm.createContext({
    prettyMode:k=>String(k||"").replace(/-/g," ").replace(/\b\w/g,c=>c.toUpperCase()),
    escapeHtml:s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))
  });
  vm.runInContext(`${weekCode}\nthis.api={localDayKey,lastDays,summariseUsageWeek,usageWeekHtml};`,ctx);
  return ctx.api;
}

test("A day key is the local calendar date, padded",()=>{
  const api=week();
  assert.equal(api.localDayKey(new Date(2026,0,5)),"2026-01-05");
  assert.equal(api.localDayKey(new Date(2026,11,12)),"2026-12-12");
  assert.equal(api.lastDays(7).length,7);
  assert.equal(api.lastDays(1)[0],api.localDayKey());
});

test("Empty days read as empty, not broken",()=>{
  const api=week(), days=["2026-12-12","2026-12-11"];
  const rows=api.summariseUsageWeek(days,[]).rows;
  assert.deepEqual(rows.map(r=>r.total),[0,0]);
  const html=api.usageWeekHtml(days,[]);
  assert.match(html,/No rounds recorded yet\./);
  assert.equal((html.match(/no rounds/g)||[]).length,2);
  assert.match(html,/Nothing recorded in the last 7 days/);
});

test("Rounds add up per house and per day, and players are counted once each",()=>{
  const api=week(), days=["2026-12-12","2026-12-11"];
  const jacelyn=new Map([["2026-12-12",{total:2,houses:{"sentence-builder":1,"word-match":1}}]]);
  const jaice=new Map([["2026-12-12",{total:1,houses:{"sentence-builder":1}}]]);
  const rows=api.summariseUsageWeek(days,[jacelyn,jaice]).rows;
  assert.equal(rows[0].total,3);
  assert.equal(rows[0].profiles,2);
  assert.deepEqual(Object.entries(rows[0].houses).sort(),[["sentence-builder",2],["word-match",1]]);
  assert.equal(rows[1].total,0);
  const html=api.usageWeekHtml(days,[jacelyn,jaice]);
  assert.match(html,/3 rounds · 2 children played/);
  assert.match(html,/Sentence Builder 2 · Word Match 1/);
});

test("A profile with nothing that day is not counted as a player",()=>{
  const api=week(), days=["2026-12-12"];
  const idle=new Map([["2026-12-12",{total:0,houses:{}}]]);
  const rows=api.summariseUsageWeek(days,[idle]).rows;
  assert.equal(rows[0].profiles,0);
  assert.equal(rows[0].total,0);
});

test("Today is labelled Today, and one round reads in the singular",()=>{
  const api=week(), today=api.localDayKey();
  const html=api.usageWeekHtml([today],[new Map([[today,{total:1,houses:{"math-quiz":1}}]])]);
  assert.match(html,/Today/);
  assert.match(html,/1 round · 1 child played/);
  assert.match(html,/Math Quiz 1/);
});


test("Both the owner and the testing account hold the admin powers",()=>{
  const firebaseText=fs.readFileSync(path.join(__dirname,"../js/firebase.js"),"utf8");
  assert.match(firebaseText,/const ADMIN_EMAILS = \["jansencastella2@gmail\.com", "junbin89@gmail\.com"\];/);
  assert.match(firebaseText,/const isAdmin=\(\)=>user&&ADMIN_EMAILS\.includes\(String\(user\.email\|\|""\)\.toLowerCase\(\)\);/);
  assert.doesNotMatch(firebaseText,/USAGE_EMAILS|canReadUsage/,"one gate, not two");
  assert.match(rules,/request\.auth\.token\.email in \['jansencastella2@gmail\.com', 'junbin89@gmail\.com'\]/);
  assert.doesNotMatch(rules,/isUsageReader/,"the separate usage gate is gone");
  const usageReads=rules.match(/match \/usage\/\{dayKey\} \{[\s\S]*?\n\s*\}/g)||[];
  assert.equal(usageReads.length,2);
  usageReads.forEach(block=>assert.match(block,/allow read: if isAdmin\(\) \|\| isOwner\(studentId\);/));
  assert.match(rules,/match \/blockedStudents\/\{studentId\} \{\s*\n\s*allow read, write: if isAdmin\(\);/,"blocked students stay admin-only, now both admins");
});

test("A leaderboard id maps to the profile whose usage it counts",()=>{
  const api=week();
  const code=firebaseCode.slice(firebaseCode.indexOf("  function usageProfileTarget"), firebaseCode.indexOf("  function usageDocRef"));
  const vm=require("node:vm"), ctx=vm.createContext({});
  vm.runInContext(code+"\nthis.f=usageProfileTarget;",ctx);
  const f=ctx.f;
  const first=f("TIxR5sWmywNUgG5Q6xXtSwK79VI3");
  assert.equal(first.uid,"TIxR5sWmywNUgG5Q6xXtSwK79VI3");
  assert.equal(first.slot,"1");
  const sibling=f("TIxR5sWmywNUgG5Q6xXtSwK79VI3~2");
  assert.equal(sibling.uid,"TIxR5sWmywNUgG5Q6xXtSwK79VI3");
  assert.equal(sibling.slot,"2");
  assert.equal(f(""),null);
});


test("Children are counted once each across the week, not by the busiest day",()=>{
  const api=week(), days=["2026-12-12","2026-12-11"];
  // one child on each day: no day has two, but two children played this week
  const a=new Map([["2026-12-12",{total:1,houses:{"word-match":1}}]]);
  const b=new Map([["2026-12-11",{total:1,houses:{"math-quiz":1}}]]);
  const week1=api.summariseUsageWeek(days,[a,b]);
  assert.equal(week1.children,2);
  assert.equal(week1.returned,0);
  const html1=api.usageWeekHtml(days,[a,b]);
  assert.match(html1,/2 rounds · 2 children played/);
  assert.match(html1,/no child has come back on a second day yet/);
  // one of them returns on a second day
  a.set("2026-12-11",{total:1,houses:{"word-match":1}});
  const week2=api.summariseUsageWeek(days,[a,b]);
  assert.equal(week2.children,2);
  assert.equal(week2.returned,1);
  assert.match(api.usageWeekHtml(days,[a,b]),/1 child came back on two or more days/);
});

test("A failed read is counted, never quietly turned into zero",()=>{
  const vm=require("node:vm");
  const code=firebaseCode.slice(firebaseCode.indexOf("  // Reads one profile's daily counters"), firebaseCode.indexOf("  async function renderUsageWeek"));
  const stub=(failDays)=>{
    const node=path=>({
      get:()=>failDays.includes(path.split("/").pop())
        ? Promise.reject(new Error("denied"))
        : Promise.resolve({exists:path.endsWith("2026-12-11"), data:()=>({total:2,houses:{"word-match":2}})}),
      collection:name=>({doc:id=>node(path+"/"+name+"/"+id)})
    });
    return {collection:name=>({doc:id=>node(name+"/"+id)})};
  };
  const load=(failDays)=>{
    const ctx=vm.createContext({db:stub(failDays)});
    vm.runInContext(code+"\nthis.api={readUsageDays,usageProfileTarget};",ctx);
    return ctx.api;
  };
  const days=["2026-12-12","2026-12-11"];
  const ok=load([]);
  return ok.readUsageDays(ok.usageProfileTarget("uidA"),days).then(res=>{
    assert.equal(res.failed,0);
    assert.equal(res.map.size,1);
    const bad=load(["2026-12-12"]);
    return bad.readUsageDays(bad.usageProfileTarget("uidA"),days);
  }).then(res=>{
    assert.equal(res.failed,1,"the refused day is reported, not swallowed");
  });
});

test("A failed read says so instead of reading as no activity",()=>{
  const api=week(), days=["2026-12-12"];
  const html=api.usageWeekHtml(days,[],2);
  assert.match(html,/Could not read 2 daily counters/);
  assert.match(html,/incomplete/);
  assert.doesNotMatch(html,/Nothing recorded in the last 7 days/);
  assert.doesNotMatch(html,/No rounds recorded yet\./);
  const clean=api.usageWeekHtml(days,[],0);
  assert.match(clean,/No rounds recorded yet\./);
  assert.doesNotMatch(clean,/Could not read/);
});
