"use strict";
const {HttpsError} = require("firebase-functions/v2/https");
const {FieldValue} = require("firebase-admin/firestore");

const adminEmail = "junbin89@gmail.com";
const modes = ["auto", "full", "trial"];
const pageSize = 25;

function owner(request){
  if(!request.auth?.uid || request.auth.token?.firebase?.sign_in_provider !== "google.com" ||
     request.auth.token.email_verified !== true)
    throw new HttpsError("unauthenticated", "Sign in with your verified Google account.");
  return request.auth.uid;
}

function requireAccessAdmin(request){
  const uid = owner(request);
  if(request.auth.token.email?.toLowerCase() !== adminEmail)
    throw new HttpsError("permission-denied", "Only the family access administrator can do this.");
  const signedIn = request.auth.token.auth_time;
  if(!Number.isFinite(signedIn) || Date.now()/1000 - signedIn > 900)
    throw new HttpsError("failed-precondition", "Open Manage family access again to verify your Google account.");
  return uid;
}

function accessState(data = {}){
  const paid = data.grants > 0;
  const mode = data.override || "auto";
  return {paid, mode, full:mode === "full" || (mode === "auto" && paid), revision:data.revision || 0};
}

function parentRecord(record){
  return record.email && record.metadata.lastSignInTime &&
    record.providerData.some(provider => provider.providerId === "google.com");
}

async function listParents(request, auth, db){
  requireAccessAdmin(request);
  const {email, pageToken} = request.data || {};
  if((email !== undefined && (typeof email !== "string" || email.length > 320 || !email.includes("@"))) ||
     (pageToken !== undefined && (typeof pageToken !== "string" || pageToken.length > 4096)) || (email && pageToken))
    throw new HttpsError("invalid-argument", "Use a valid email address or page.");
  let users, next = null;
  if(email){
    try { users = [await auth.getUserByEmail(email.trim())]; }
    catch(error){
      if(error.code !== "auth/user-not-found") throw error;
      users = [];
    }
  } else {
    const page = await auth.listUsers(pageSize, pageToken);
    users = page.users;
    next = page.pageToken || null;
  }
  const parents = users.filter(parentRecord);
  const collection = db.collection("readingEntitlements");
  const grants = parents.length ? await db.getAll(...parents.map(user => collection.doc(user.uid))) : [];
  return {parents:parents.map((user, index) => ({
    uid:user.uid, email:user.email, lastSignIn:user.metadata.lastSignInTime,
    ...accessState(grants[index].data())
  })), next};
}

async function setAccess(request, auth, db){
  const actor = requireAccessAdmin(request);
  const {uid, mode, revision} = request.data || {};
  if(typeof uid !== "string" || !uid || uid.length > 128 || uid.includes("/") ||
     !modes.includes(mode) || !Number.isSafeInteger(revision) || revision < 0)
    throw new HttpsError("invalid-argument", "Choose a listed family and access setting.");
  let user;
  try { user = await auth.getUser(uid); }
  catch(error){
    if(error.code !== "auth/user-not-found") throw error;
  }
  if(!user || !parentRecord(user))
    throw new HttpsError("not-found", "This parent account is no longer available.");
  const ref = db.collection("readingEntitlements").doc(uid);
  const audit = ref.collection("changes").doc();
  return db.runTransaction(async tx => {
    const previous = (await tx.get(ref)).data() || {};
    const current = accessState(previous);
    if(current.mode === mode) return current;
    if(current.revision !== revision)
      throw new HttpsError("aborted", "Another change was saved. Refresh the directory and try again.");
    const update = {override:mode, revision:revision + 1};
    tx.set(ref, update, {merge:true});
    tx.create(audit, {actor, from:current.mode, to:mode, revision:update.revision, at:FieldValue.serverTimestamp()});
    return accessState({...previous, ...update});
  });
}

module.exports = {owner, accessState, listParents, setAccess};
