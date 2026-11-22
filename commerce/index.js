"use strict";
const {randomUUID} = require("node:crypto");
const Stripe = require("stripe");
const {initializeApp} = require("firebase-admin/app");
const {getFirestore} = require("firebase-admin/firestore");
const {onCall, onRequest, HttpsError} = require("firebase-functions/v2/https");
const {defineSecret, defineString, defineBoolean} = require("firebase-functions/params");
const {PRODUCT, paymentChange, applyPayment} = require("./ledger");
const passages = require("./passages.json");

initializeApp();
const db = getFirestore();
const region = "asia-southeast1";
const apiKey = defineSecret("READING_STRIPE_KEY");
const signingKey = defineSecret("READING_WEBHOOK_SECRET");
const priceId = defineString("READING_PRICE_ID");
const live = defineBoolean("READING_LIVE_MODE", {default:false});
const sales = defineBoolean("READING_SALES_OPEN", {default:false});
const site = "https://ministep.web.app";
const options = {region, maxInstances:5, cors:[site, "https://ministep.firebaseapp.com"]};

function owner(request){
  if(request.auth?.token.firebase?.sign_in_provider !== "google.com" || !request.auth.token.email_verified)
    throw new HttpsError("unauthenticated", "Sign in with your Google account.");
  return request.auth.uid;
}
const grantRef = uid => db.collection("readingEntitlements").doc(uid);
exports.readingLibrary = onCall(options, async request => {
  const uid = owner(request);
  const owned = ((await grantRef(uid).get()).get("grants") || 0) > 0;
  return {owned, salesOpen:sales.value(), passages:owned ? passages : []};
});

exports.readingCheckout = onCall({...options, secrets:[apiKey]}, async request => {
  const uid = owner(request);
  if(!sales.value()) throw new HttpsError("failed-precondition", "Sales have not opened.");
  const stripe = new Stripe(apiKey.value());
  const price = await stripe.prices.retrieve(priceId.value());
  if(price.livemode !== live.value() || price.currency !== "myr" || price.type !== "one_time" ||
     !price.active || !(price.unit_amount > 0)) throw new HttpsError("failed-precondition", "Checkout is unavailable.");
  const ref = db.collection("readingCheckouts").doc(uid);
  const reservation = await db.runTransaction(async tx => {
    const [grant, pending] = await tx.getAll(grantRef(uid), ref);
    if(grant.get("grants") > 0) throw new HttpsError("already-exists", "Your pack is already unlocked.");
    const old = pending.data(), now = Date.now();
    // Stripe sessions default to 24h. Share one immutable request across devices and retries.
    if(old && old.until > now) return old;
    const next = {key:randomUUID(), price:price.id, until:now+24*3600000};
    tx.set(ref, next);
    return next;
  });
  const session = await stripe.checkout.sessions.create({
    mode:"payment", payment_method_types:["card"], client_reference_id:uid,
    line_items:[{price:reservation.price, quantity:1}], metadata:{product:PRODUCT},
    payment_intent_data:{metadata:{product:PRODUCT}}, success_url:site+"/?reading=return",
    cancel_url:site+"/?reading=cancel"
  }, {idempotencyKey:reservation.key});
  // A replayed creation returns the original response even after a payment completes.
  const current = await stripe.checkout.sessions.retrieve(session.id);
  if(current.status !== "open") throw new HttpsError("failed-precondition", "Checkout has finished. Restore your purchase.");
  return {url:current.url};
});

exports.readingStripeWebhook = onRequest({region, maxInstances:5, secrets:[signingKey]}, async (req,res) => {
  if(req.method !== "POST") return res.sendStatus(405);
  let event;
  try{
    event = Stripe.webhooks.constructEvent(req.rawBody, req.get("stripe-signature"), signingKey.value());
  } catch {
    return res.sendStatus(400);
  }
  await applyPayment(db, paymentChange(event, live.value()));
  return res.sendStatus(200);
});
