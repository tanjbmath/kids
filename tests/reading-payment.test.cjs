"use strict";
const {test} = require("node:test");
const assert = require("node:assert/strict");
const {PRODUCT, paymentChange, advance, applyPayment} = require("../commerce/ledger");
const session = {client_reference_id:"family", mode:"payment",payment_status:"paid",
  currency:"myr",amount_total:1000,metadata:{product:PRODUCT},payment_intent:"pi_demo"};
const event = (type, object, livemode=false) => ({type,livemode,data:{object}});
test("only a positive settled MYR one-time Checkout for this edition qualifies", () => {
  for(const patch of [{mode:"subscription"},{currency:"usd"},{amount_total:0},{payment_status:"unpaid"},
    {metadata:{product:"different"}},{client_reference_id:""}])
    assert.equal(paymentChange(event("checkout.session.completed",{...session,...patch}),false),null);
  assert.equal(paymentChange(event("checkout.session.completed",session),true),null);
  assert.equal(paymentChange(event("checkout.session.completed",session),false).uid,"family");
});
test("duplicate and out-of-order events, refund, open and closed disputes", () => {
  const paid={paid:true,uid:"family"};
  assert.equal(advance(advance({},paid),paid).active,true);
  assert.equal(advance(advance({},{refunded:true}),paid).active,false);
  let row=advance(advance({},paid),{dispute:"open"});
  assert.equal(row.active,false);
  row=advance(row,{dispute:"won"});
  assert.equal(advance(row,{dispute:"open"}).active,true);
  assert.equal(advance(row,{refunded:true}).active,false);
  assert.equal(advance(advance({},{dispute:"lost"}),paid).active,false);
  assert.throws(()=>advance(row,{paid:true,uid:"other"}));
});
test("a refund affects only that payment; identity and grant count survive replays",async()=>{
  const docs=new Map();
  const db={collection:name=>({doc:id=>name+"/"+id}),runTransaction:fn=>fn({
    get:async k=>({data:()=>docs.get(k),get:field=>docs.get(k)?.[field]}),set:(k,v)=>docs.set(k,v)})};
  const send=(id,change)=>applyPayment(db,{id,...change});
  await send("pi_1",{refunded:true});
  for(const id of ["pi_1","pi_2","pi_3","pi_3"])await send(id,{uid:"family",paid:true});
  assert.equal(docs.get("readingEntitlements/family").grants,2);
  for(let i=0;i<2;i++)await send("pi_2",{refunded:true});
  assert.equal(docs.get("readingEntitlements/family").grants,1);
});
