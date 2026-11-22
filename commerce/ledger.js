"use strict";

const {isDeepStrictEqual} = require("node:util");
const PRODUCT = "ministep-sjkc-reading-v1";
const disputes = new Set(["charge.dispute.created", "charge.dispute.closed"]);

// Refunds and closed disputes can arrive before Checkout confirms payment.
function paymentChange(event, live){
  if(event.livemode !== live) return null;
  const obj = event.data.object;
  if(["checkout.session.completed", "checkout.session.async_payment_succeeded"].includes(event.type)){
    if(obj.metadata?.product !== PRODUCT || obj.mode !== "payment" || obj.payment_status !== "paid" ||
       obj.currency !== "myr" || !(obj.amount_total > 0) || !obj.client_reference_id) return null;
    return {id:obj.payment_intent, uid:obj.client_reference_id, paid:true};
  }
  if(event.type === "charge.refunded" && obj.refunded && obj.metadata?.product === PRODUCT){
    return {id:obj.payment_intent, refunded:true};
  }
  if(disputes.has(event.type)){
    const dispute = event.type === "charge.dispute.closed" ? (obj.status === "won" ? "won" : "lost") : "open";
    return {id:obj.payment_intent, dispute};
  }
  return null;
}

function advance(previous, change){
  const next = {...previous};
  if(change.paid){
    if(previous.uid && change.uid !== previous.uid) throw new Error("Order account mismatch");
    next.paid = true;
    next.uid = change.uid;
  }
  if(change.refunded) next.refunded = true;
  if(change.dispute && (!next.dispute || next.dispute === "open")) next.dispute = change.dispute;
  next.active = Boolean(next.paid && !next.refunded && (!next.dispute || next.dispute === "won"));
  return next;
}

async function applyPayment(db, change){
  if(!change || typeof change.id !== "string" || !/^pi_[a-zA-Z0-9]+$/.test(change.id)) return;
  const payment = db.collection("readingPayments").doc(change.id);
  await db.runTransaction(async tx => {
    const old = (await tx.get(payment)).data() || {};
    const next = advance(old, change);
    if(isDeepStrictEqual(old, next)) return;
    const delta = Number(next.active) - Number(Boolean(old.active));
    if(delta){
      const account = db.collection("readingEntitlements").doc(next.uid);
      const grants = (await tx.get(account)).get("grants") || 0;
      tx.set(account, {grants:Math.max(0, grants + delta)}, {merge:true});
    }
    tx.set(payment, next);
  });
}
module.exports = {PRODUCT, paymentChange, advance, applyPayment};
