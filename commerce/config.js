"use strict";
const {initializeApp} = require("firebase-admin/app");
const {getFirestore} = require("firebase-admin/firestore");
const {defineBoolean} = require("firebase-functions/params");

initializeApp();
const db = getFirestore();
const region = "asia-southeast1";
const sales = defineBoolean("READING_SALES_OPEN", {default:false});
const site = "https://ministep.web.app";
const options = {region, maxInstances:5, cors:[site, "https://ministep.firebaseapp.com"]};
const grantRef = uid => db.collection("readingEntitlements").doc(uid);
module.exports = {db, region, sales, site, options, grantRef};
