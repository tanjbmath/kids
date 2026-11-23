"use strict";
const {test} = require("node:test");
const assert = require("node:assert/strict");
const api = require("../index");
const {getFirestore} = require("firebase-admin/firestore");
const {getAuth} = require("firebase-admin/auth");
const {applyPayment} = require("../ledger");
const account = (uid, email) => ({uid, token:{email, email_verified:true,
  auth_time:Math.floor(Date.now()/1000), firebase:{sign_in_provider:"google.com"}}});
const admin = account("owner", "junbin89@gmail.com");
const family = account("family", "parent@example.org");
const googleUser = {uid:"family", email:"parent@example.org", metadata:{lastSignInTime:"Sat, 21 Nov 2026 15:00:00 GMT"},
  providerData:[{providerId:"google.com"}], customClaims:{private:"never return this"}};

// Exercise the exported callable handlers with isolated Auth and Firestore fixtures.
function setup(t){
  const docs = new Map();
  let auditId = 0;
  const snap = key => ({data:() => docs.get(key), get:field => docs.get(key)?.[field]});
  const collection = prefix => ({doc:(id = String(++auditId)) => {
    const path = prefix + "/" + id;
    return {path, get:async () => snap(path), collection:sub => collection(path+"/"+sub)};
  }});
  const db = getFirestore(), auth = getAuth();
  t.mock.method(db, "collection", collection);
  t.mock.method(db, "getAll", async (...refs) => refs.map(ref => snap(ref.path)));
  t.mock.method(db, "runTransaction", async fn => fn({
    get:async ref => snap(ref.path),
    set:(ref, value, options) => docs.set(ref.path, {...(options?.merge ? docs.get(ref.path) : {}), ...value}),
    create:(ref, value) => { assert.ok(!docs.has(ref.path)); docs.set(ref.path, value); }
  }));
  const guest = {uid:"guest", metadata:{}, providerData:[]};
  const lookup = async key => {
    if(key === googleUser.uid || key === googleUser.email) return googleUser;
    throw Object.assign(new Error("Missing"), {code:"auth/user-not-found"});
  };
  t.mock.method(auth, "listUsers", async (size, token) => {
    assert.equal(size,25);
    return token ? {users:[guest]} : {users:[guest, googleUser], pageToken:"next-page"};
  });
  t.mock.method(auth, "getUser", lookup);
  t.mock.method(auth, "getUserByEmail", lookup);
  return {docs, db};
}

test("the directory and mutation both require the designated, recently verified Google login", async t => {
  setup(t);
  for(const auth of [undefined, family, account("old-admin","jansencastella2@gmail.com"),
    {...admin, token:{...admin.token,email_verified:false}},
    {...admin, token:{...admin.token,firebase:{sign_in_provider:"password"}}},
    {...admin, token:{...admin.token,auth_time:1}}]){
    for(const fn of [api.familyAccessList, api.familyAccessSet])
      await assert.rejects(fn.run({auth, data:{}}), err =>
        ["unauthenticated","permission-denied","failed-precondition"].includes(err.code));
  }
  const list = data => api.familyAccessList.run({auth:admin, data});
  const first = await list({});
  assert.deepEqual(first.parents,[{uid:googleUser.uid, email:googleUser.email, lastSignIn:googleUser.metadata.lastSignInTime,
    paid:false,mode:"auto",full:false,revision:0}]);
  assert.deepEqual(await list({pageToken:first.next}), {parents:[],next:null});
  assert.equal((await list({email:googleUser.email})).parents.length,1);
  assert.equal((await list({email:"gone@example.org"})).parents.length,0);
  await assert.rejects(list({pageToken:50}), {code:"invalid-argument"});
});

test("manual settings protect each story and survive payments, replay and refund", async t => {
  const {docs, db} = setup(t);
  const write = (mode, revision, uid = family.uid) => api.familyAccessSet.run({auth:admin, data:{uid, mode, revision}});
  const library = (data = {}, auth = family) => api.readingLibrary.run({auth, data});
  assert.equal((await library()).owned,false);
  await assert.rejects(library({storyId:0}), {code:"permission-denied"});
  await assert.rejects(write("full",0,"missing"), {code:"not-found"});
  await assert.rejects(write("full",0,"malformed/id"), {code:"invalid-argument"});
  assert.equal((await write("full",0)).full,true);
  const catalog = await library();
  assert.equal(catalog.passages.length,9);
  assert.equal(catalog.passages[0].text,undefined);
  assert.ok((await library({storyId:0})).story.questions.length);
  await assert.rejects(library({storyId:9}), {code:"invalid-argument"});
  await assert.rejects(library({storyId:0}, account("other","other@example.org")), {code:"permission-denied"});
  await assert.rejects(write("trial",0), {code:"aborted"});
  await write("trial",1);
  const change = {id:"pi_test", paid:true, uid:family.uid};
  await applyPayment(db, change);
  await applyPayment(db, change);
  assert.deepEqual(await write("trial",1),{paid:true,full:false,mode:"trial",revision:2});
  await assert.rejects(library({storyId:1}), {code:"permission-denied"});
  assert.equal((await write("auto",2)).full,true);
  await write("full",3);
  await applyPayment(db,{id:"pi_test",refunded:true});
  assert.equal((await library()).owned,true);
  assert.equal((await write("auto",4)).full,false);
  const changes = [...docs.entries()].filter(([path]) => path.includes("/changes/"));
  assert.equal(changes.length,5);
  assert.ok(changes.every(([,entry]) => entry.actor === admin.uid));
});

test("the verified admin sees which dependency needs attention", async t => {
  setup(t);
  const request = {auth:admin, data:{}};
  const fail = code => async () => { throw Object.assign(new Error("private detail"), {code}); };
  t.mock.method(console,"error",()=>{});
  t.mock.method(getFirestore(),"getAll",fail(7));
  await assert.rejects(api.familyAccessList.run(request), {
    code:"failed-precondition", message:/permission to access Firestore family access records/
  });
  t.mock.method(getAuth(),"listUsers",fail("auth/insufficient-permission"));
  await assert.rejects(api.familyAccessList.run(request), {
    code:"failed-precondition", message:/permission to access Firebase Authentication/
  });
  await assert.rejects(api.familyAccessList.run({...request, auth:family}), {code:"permission-denied"});
});
