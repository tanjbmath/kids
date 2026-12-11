/* The Check button becomes Next in the same place once a question is answered. */
"use strict";
const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const read = p => fs.readFileSync(path.join(root, p), "utf8");
const html = read("index.html");

function game(){
  const context = vm.createContext({console});
  vm.runInContext(read("js/app.js").replace(/makeClouds\(\);\s*$/, ""), context);
  return context;
}

/* A tiny ordered row so insertBefore and nextSibling behave like the browser. */
function makeRow(ids){
  const parent = {order: []};
  parent.insertBefore = (node, ref) => {
    parent.order = parent.order.filter(item => item !== node);
    const at = parent.order.indexOf(ref);
    parent.order.splice(at < 0 ? parent.order.length : at, 0, node);
  };
  const elements = {};
  for(const id of ids){
    const el = {
      id, hidden: false, disabled: false, style: {}, parentNode: parent,
      get nextSibling(){ const at = parent.order.indexOf(el); return parent.order[at + 1] || null; }
    };
    parent.order.push(el);
    elements[id] = el;
  }
  return {parent, elements};
}

test("every answer row points at buttons that exist in the page", () => {
  const context = game();
  const rows = vm.runInContext("ANSWER_ROWS", context);
  assert.deepEqual(Object.keys(rows).sort(), ["arithmetic", "detective", "fillblank", "math", "sentence"]);
  for(const [name, ids] of Object.entries(rows)){
    for(const id of Object.values(ids)){
      assert.ok(html.includes('id="' + id + '"'), name + " is missing " + id);
    }
  }
  // The Chinese Word Detective row the user saw: Check, Clear, Next.
  assert.ok(rows.detective.check === "btn-detective-check");
  assert.ok(rows.detective.clear === "btn-detective-clear");
  assert.ok(rows.detective.next === "btn-detective-next");
});

test("answering swaps Check for Next in Check's own place and steps Clear aside", () => {
  const context = game();
  for(const [name, ids] of Object.entries(vm.runInContext("ANSWER_ROWS", context))){
    const {parent, elements} = makeRow(Object.values(ids));
    context.document = {getElementById: id => elements[id] || null};

    context.resolveAnswerRow(name);
    assert.equal(elements[ids.check].style.display, "none", name + ": Check is out of the row");
    assert.equal(elements[ids.check].hidden, true, name + ": Check is hidden");
    assert.equal(elements[ids.check].disabled, true, name + ": Check is inert");
    assert.equal(elements[ids.next].style.display, "", name + ": Next is visible");
    const visible = parent.order.filter(el => el.style.display !== "none");
    assert.equal(visible.length, 1, name + ": exactly one button is left");
    assert.equal(visible[0], elements[ids.next], name + ": Next is the one left");
    /* Nothing visible sits before Next: it has taken the front of the row. */
    const before = parent.order.slice(0, parent.order.indexOf(elements[ids.next]));
    assert.ok(before.every(el => el.style.display === "none"), name + ": Next leads the row");
    if(ids.clear){
      assert.equal(elements[ids.clear].style.display, "none", name + ": Clear steps aside");
      assert.equal(elements[ids.clear].hidden, true, name + ": Clear is hidden");
    }

    context.resetAnswerRow(name);
    assert.equal(elements[ids.check].style.display, "", name + ": Check comes back");
    assert.equal(elements[ids.check].hidden, false, name + ": Check is visible again");
    assert.equal(elements[ids.check].disabled, false, name + ": Check works again");
    assert.equal(elements[ids.next].style.display, "none", name + ": Next is put away");
    if(ids.clear){
      assert.equal(elements[ids.clear].style.display, "", name + ": Clear comes back");
      assert.equal(elements[ids.clear].disabled, false, name + ": Clear works again");
    }
  }
});
