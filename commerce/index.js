"use strict";
const {randomUUID} = require("node:crypto");
const Stripe = require("stripe");
const {initializeApp} = require("firebase-admin/app");
const {getAuth} = require("firebase-admin/auth");
const {owner, accessState, listParents, setAccess} = require("./access");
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
const priceId = defineString("READING_PRICE_ID", {default:""});
const live = defineBoolean("READING_LIVE_MODE", {default:false});
const sales = defineBoolean("READING_SALES_OPEN", {default:false});
const site = "https://ministep.web.app";
const options = {region, maxInstances:5, cors:[site, "https://ministep.firebaseapp.com"]};

const grantRef = uid => db.collection("readingEntitlements").doc(uid);
exports.familyAccessList = onCall(options, req => listParents(req, getAuth(), db));
exports.familyAccessSet = onCall(options, req => setAccess(req, getAuth(), db));

exports.readingLibrary = onCall(options, async request => {
  const uid = owner(request);
  const access = accessState((await grantRef(uid).get()).data());
  const id = request.data?.storyId;
  if(id !== undefined){
    if(!access.full) throw new HttpsError("permission-denied", "This family has trial access.");
    if(!Number.isInteger(id) || id < 0 || id >= passages.length)
      throw new HttpsError("invalid-argument", "Choose a story from the reading shelf.");
    return {story:passages[id]};
  }
  return {owned:access.full, salesOpen:sales.value() && access.mode !== "trial",
    passages:access.full ? passages.map(({title, year}, storyId) => ({title, year, storyId})) : []};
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
    const access = accessState(grant.data());
    if(access.mode === "trial") throw new HttpsError("permission-denied", "Checkout is unavailable for this family.");
    if(access.full) throw new HttpsError("already-exists", "Your pack is already unlocked.");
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
