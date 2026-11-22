/* Run against an isolated demo Firestore emulator. No Stripe account is needed. */
"use strict";
const assert = require("node:assert/strict");
const {test} = require("node:test");
const {randomUUID} = require("node:crypto");
const Stripe = require("stripe");
if(!process.env.FIRESTORE_EMULATOR_HOST || process.env.GCLOUD_PROJECT !== "demo-ministep")
  throw new Error("Use the demo-ministep Firestore emulator for this integration test.");
process.env.READING_WEBHOOK_SECRET = "whsec_local_fixture";
process.env.READING_LIVE_MODE = "false";
process.env.READING_SALES_OPEN = "false";
const api = require("../index");
const {PRODUCT} = require("../ledger");
const {getFirestore} = require("firebase-admin/firestore");
const db = getFirestore();
const account = uid => ({auth:{uid,token:{email_verified:true,firebase:{sign_in_provider:"google.com"}}}});
const express = require("express"); // Firebase Functions exposes an Express-compatible endpoint.
let endpoint;
async function deliver(type,object){
  const rawBody=Buffer.from(JSON.stringify({id:"evt_mock",type,livemode:false,data:{object}}));
  const signature=Stripe.webhooks.generateTestHeaderString({payload:rawBody.toString(),secret:process.env.READING_WEBHOOK_SECRET});
  const res=await fetch(endpoint,{method:"POST",headers:{"stripe-signature":signature},body:rawBody});
  assert.equal(res.status,200);
}
test("signed fulfilment and replay with Firestore transaction contention, restore and refund",async t=>{
  const app=express();
  app.post("/",express.raw({type:()=>true}), (req,res)=>{req.rawBody=req.body;return api.readingStripeWebhook(req,res);});
  const server=await new Promise(resolve=>{const s=app.listen(0,"127.0.0.1",()=>resolve(s));});
  t.after(()=>new Promise(resolve=>server.close(resolve)));
  t.after(()=>db.terminate());
  endpoint="http://127.0.0.1:"+server.address().port+"/";
  const uid=randomUUID(), intent="pi_"+uid.replaceAll("-","");
  const session={mode:"payment",payment_status:"paid",client_reference_id:uid,currency:"myr",amount_total:2500,
    payment_intent:intent,metadata:{product:PRODUCT}};
  const before=await api.readingLibrary.run(account(uid));
  assert.deepEqual(before,{owned:false,salesOpen:false,passages:[]});
  await assert.rejects(()=>api.readingLibrary.run({}),{code:"unauthenticated"});
  await assert.rejects(()=>api.readingCheckout.run(account(uid)),{code:"failed-precondition"});
  const invalid=await fetch(endpoint,{method:"POST",body:"{}"});
  assert.equal(invalid.status,400);
  await Promise.all(Array.from({length:3},()=>deliver("checkout.session.completed",session)));
  const unlocked=await api.readingLibrary.run(account(uid));
  assert.equal(unlocked.passages.length,9);
  assert.equal((await db.collection("readingEntitlements").doc(uid).get()).get("grants"),1);
  assert.equal((await api.readingLibrary.run(account(randomUUID()))).owned,false);
  await deliver("charge.dispute.created",{payment_intent:intent});
  assert.equal((await api.readingLibrary.run(account(uid))).owned,false);
  await deliver("charge.dispute.closed",{payment_intent:intent,status:"won"});
  assert.equal((await api.readingLibrary.run(account(uid))).owned,true);
  await deliver("charge.refunded",{payment_intent:intent,refunded:true,metadata:{product:PRODUCT}});
  await deliver("checkout.session.completed",session);
  assert.equal((await api.readingLibrary.run(account(uid))).owned,false);
});

test("Firestore rules accept the normal leaderboard update and restrict private account records",async()=>{
  const project="demo-ministep", uid="demo-family";
  const dbPath="projects/"+project+"/databases/(default)";
  const base="http://"+process.env.FIRESTORE_EMULATOR_HOST+"/v1/"+dbPath+"/documents";
  const now=Math.floor(Date.now()/1000);
  const encode=v=>Buffer.from(JSON.stringify(v)).toString("base64url");
  const token=encode({alg:"none",typ:"JWT"})+"."+encode({iss:"https://securetoken.google.com/"+project,
    aud:project,sub:uid,user_id:uid,iat:now,exp:now+3600,email_verified:true,firebase:{sign_in_provider:"google.com"}})+".";
  const headers={Authorization:"Bearer "+token,"Content-Type":"application/json"};
  const fields={displayName:{stringValue:"Forest Fox"},totalXp:{integerValue:"25"},totalAttempts:{integerValue:"1"}};
  const write=async(path,values)=>fetch(base+":commit",{method:"POST",headers,body:JSON.stringify({writes:[{
    update:{name:dbPath+"/documents/"+path,fields:values},updateTransforms:[{fieldPath:"updatedAt",setToServerValue:"REQUEST_TIME"}]
  }]})});
  assert.equal((await write("leaderboard/"+uid,fields)).status,200);
  assert.equal((await write("leaderboard/"+uid,{...fields,email:{stringValue:"private@example.test"}})).status,403);
  assert.equal((await write("readingEntitlements/"+uid,{grants:{integerValue:"1"}})).status,403);
  assert.equal((await fetch(base+"/readingPayments/example",{headers})).status,403);
});

test("family profile rules allow four slot documents, keep progress private and bind sibling leaderboard writes", async()=>{
  const uid="family-"+randomUUID(), other="family-"+randomUUID();
  const project="demo-ministep";
  const path="projects/"+project+"/databases/(default)/documents";
  const api="http://"+process.env.FIRESTORE_EMULATOR_HOST+"/v1/"+path;
  function headers(parent){
    const now=Math.floor(Date.now()/1000);
    const encode=v=>Buffer.from(JSON.stringify(v)).toString("base64url");
    const jwt=encode({alg:"none",typ:"JWT"})+"."+encode({iss:"https://securetoken.google.com/"+project,
      aud:project,sub:parent,user_id:parent,iat:now,exp:now+3600,email_verified:true,firebase:{sign_in_provider:"google.com"}})+".";
    return {Authorization:"Bearer "+jwt,"Content-Type":"application/json"};
  }
  const score={displayName:{stringValue:"Fox"},totalXp:{integerValue:"0"},totalAttempts:{integerValue:"0"}};
  const write=(parent,docs)=>fetch(api+":commit",{method:"POST",headers:headers(parent),
    body:JSON.stringify({writes:docs.map(([key,fields])=>({update:{name:path+"/"+key,fields},
      updateTransforms:[{fieldPath:"updatedAt",setToServerValue:"REQUEST_TIME"}]}))})});
  const root="students/"+uid, sibling=root+"/children/";
  assert.equal((await write(uid,[[root,score],["leaderboard/"+uid,score]])).status,200);
  for(const slot of ["2","3","4"]){
    assert.equal((await write(uid,[[sibling+slot,score],["leaderboard/"+uid+"~"+slot,score]])).status,200);
    assert.equal((await write(uid,[[sibling+slot+"/attempts/first",{score:{integerValue:"20"}}]])).status,200);
  }
  for(const slot of ["1","5","other"]){
    assert.equal((await write(uid,[[sibling+slot,score]])).status,403);
    assert.equal((await write(uid,[["leaderboard/"+uid+"~"+slot,score]])).status,403);
  }
  assert.equal((await fetch(api+"/"+sibling+"2/attempts/first",{headers:headers(other)})).status,403);
  assert.equal((await write(other,[[sibling+"2",score]])).status,403);
  assert.equal((await write(other,[["leaderboard/"+uid+"~2",score]])).status,403);
});
