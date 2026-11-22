"use strict";
const {getAuth} = require("firebase-admin/auth");
const {onCall, HttpsError} = require("firebase-functions/v2/https");
const {owner, accessState, listParents, setAccess} = require("./access");
const {db, options, sales, grantRef} = require("./config");
const passages = require("./passages.json");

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
