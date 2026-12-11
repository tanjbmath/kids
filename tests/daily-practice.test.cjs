/* Daily Practice: five different houses, mixed languages, short rounds. */
"use strict";
const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const os = require("node:os");
const {execFileSync} = require("node:child_process");

const root = path.join(__dirname, "..");
const read = p => fs.readFileSync(path.join(root, p), "utf8");
const DIFFICULTIES = ["easy", "medium", "hard"];

function daily(){
  const window = {};
  vm.runInNewContext(read("js/daily.js"), {window, URLSearchParams, console});
  return window.MiniStepDaily;
}

test("a daily plan is five different houses across all three languages, never repeating a language next door", () => {
  const api = daily();
  for (const diff of DIFFICULTIES) {
    for (let draw = 0; draw < 150; draw++) {
      const plan = api.buildPlan(diff);
      assert.equal(plan.length, api.SLOTS, "five slots");
      assert.equal(new Set(plan.map(slot => slot.house)).size, api.SLOTS, "five different houses");
      assert.equal(new Set(plan.map(slot => slot.language)).size, 3, "all three languages appear");
      for (let i = 1; i < plan.length; i++) {
        assert.notEqual(plan[i].language, plan[i - 1].language, "no two neighbours share a language");
      }
      for (const slot of plan) {
        assert.ok(api.HOUSES[slot.house], "known house " + slot.house);
        assert.ok(api.HOUSES[slot.house].languages(diff).includes(slot.language),
          slot.house + " cannot play in " + slot.language);
        assert.ok(slot.label && slot.detail, "each slot carries its own labels");
      }
      // Picture Pal always plays Mixed, so the houses that carry a language
      // still have to cover all three.
      const spoken = new Set(plan.filter(slot => !slot.neutral).map(slot => slot.language));
      assert.equal(spoken.size, 3, "the language-carrying houses cover all three languages");
      assert.equal(plan.filter(slot => slot.neutral).length, plan.filter(slot => slot.house === "picture-pal").length);
    }
  }
});

test("houses that only exist in some languages stay in their lane", () => {
  const api = daily();
  for (const diff of DIFFICULTIES) {
    for (let draw = 0; draw < 150; draw++) {
      for (const slot of api.buildPlan(diff)) {
        if (slot.house === "math-quiz") assert.equal(slot.language, "zh", "Math Quiz is Chinese only");
        if (slot.house === "arithmetic-practice") assert.equal(slot.language, "en", "Arithmetic's screens are English only");
        if (slot.house === "word-detective" && diff !== "easy") {
          assert.notEqual(slot.language, "zh", "Chinese Word Detective has no difficulty screen");
        }
        if (slot.house === "picture-pal") {
          assert.equal(slot.neutral, true, "Picture Pal always plays its Mixed card");
          assert.match(slot.detail, /Mixed/);
        }
      }
    }
  }
});

test("every language pattern uses all three languages and never repeats one next door", () => {
  const api = daily();
  const patterns = api.allPatterns();
  assert.equal(patterns.length, 42);
  for (const pattern of patterns) {
    assert.equal(pattern.length, api.SLOTS);
    assert.equal(new Set(pattern).size, 3);
    for (let i = 1; i < pattern.length; i++) assert.notEqual(pattern[i], pattern[i - 1]);
  }
});

test("short rounds only apply while a daily run is active", () => {
  const context = vm.createContext({console});
  vm.runInContext(read("js/app.js").replace(/makeClouds\(\);\s*$/, ""), context);
  assert.equal(vm.runInContext("dailyRound(10,5)", context), 10, "no daily run keeps the full round");
  context.window = {DAILY_PRACTICE: {active: false}};
  assert.equal(vm.runInContext("dailyRound(10,5)", context), 10, "an idle daily module keeps the full round");
  context.window = {DAILY_PRACTICE: {active: true}};
  assert.equal(vm.runInContext("dailyRound(10,5)", context), 5, "a daily run shortens the round");
  assert.equal(vm.runInContext("dailyRound(VOCAB_ROUND_PAIRS,5)", context), 5);
  assert.equal(vm.runInContext("dailyRound(STORY_ROUND_LENGTH,1)", context), 1);
});

test("each house is wired to its short round and the Lumvee eight-pair contract is untouched", () => {
  const app = read("js/app.js");
  assert.match(app, /const chosen = shuffle\(pool\)\.slice\(0, Math\.min\(dailyRound\(10, 5\), pool\.length\)\);/);
  assert.match(app, /const chosen = order\.slice\(0, Math\.min\(dailyRound\(10, 5\), pool\.length\)\);/);
  assert.match(app, /const chosen = shuffle\(pool\)\.slice\(0, dailyRound\(10, 5\)\);/);
  assert.match(app, /const pairCount = dailyRound\(VOCAB_ROUND_PAIRS, 5\);/);
  assert.match(app, /while\(chosen\.length < dailyRound\(STORY_ROUND_LENGTH, 1\)\)\{/);
  assert.match(app, /\bconst VOCAB_ROUND_PAIRS\s*=\s*8\b/);
  assert.match(app, /\bconst STORY_ROUND_LENGTH\s*=\s*2\b/);
  assert.match(read("js/vocab-classes.js"), /\bconst ROUND_WORD_COUNT\s*=\s*10\b/);
});

test("Daily Practice is the header tab and the seven house cards are unchanged", () => {
  const html = read("index.html");
  assert.equal((html.match(/class="house-card"/g) || []).length, 7);
  const header = html.slice(html.indexOf('<header class="learning-header"'), html.indexOf("</header>"));
  assert.match(header, /<button[^>]+id="header-daily"[^>]+onclick="goTo\('daily'\)"[^>]*>Daily Practice</);
  assert.match(header, /openLeaderboardPanel\(\)/);
  assert.doesNotMatch(header, /openReading\(\)/, "the Reading nook tab is replaced");
  assert.doesNotMatch(html, /onclick="openReading\(\)"/, "no visible Reading nook link is left");
  for (const id of ["screen-daily", "screen-daily-next", "screen-daily-results", "screen-daily-embed"]) {
    assert.ok(html.includes('id="' + id + '"'), "missing " + id);
  }
  assert.match(html, /<script src="js\/daily\.js\?v=\d+"><\/script>/);
});

test("the Reading nook screen and its code stay in place, unlinked, so it can come back", () => {
  const html = read("index.html");
  assert.ok(html.includes('id="screen-reading"'), "the reading screen is kept");
  assert.ok(html.includes('<script src="js/reading.js"></script>'), "reading.js still loads");
  assert.match(read("js/reading.js"), /window\.openReading\s*=/, "openReading is still defined");
});

test("celebration confetti cannot cover a daily screen's words", () => {
  const html = read("index.html");
  const confetti = read("style.css").match(/\.confetti\{[^}]*z-index:\s*(\d+)/);
  assert.ok(confetti, "the confetti z-index is pinned");
  const rule = html.match(/#screen-daily[^{]*\{[^}]*z-index:\s*(\d+)/);
  assert.ok(rule, "the daily cards sit above the confetti");
  assert.ok(Number(rule[1]) > Number(confetti[1]), "daily cards must outrank the confetti");
});

test("the difficulty cards describe every house, not one house's vocabulary", () => {
  const daily = read("js/daily.js");
  assert.doesNotMatch(daily, /More everyday words/);
  assert.match(daily, /Each house at its easiest/);
  assert.match(daily, /One step up in each house/);
  assert.match(daily, /Each house at its hardest/);
});

test("the Lumvee embed never carries Daily Practice", () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "ministep-daily-"));
  execFileSync(process.execPath, [path.join(root, "scripts/build-lumvee-quiz.cjs"), out], {cwd: root});
  const embed = fs.readFileSync(path.join(out, "lumvee-quiz.html"), "utf8");
  assert.doesNotMatch(embed, /js\/daily\.js/);
  assert.doesNotMatch(embed, /foxwood-daily/);
  assert.doesNotMatch(embed, /id="screen-daily/);
});

test("Picture Pal runs its Mixed card inside a daily run and reports on the daily channel", () => {
  const bank = read("assets/picture-pals/bank.js");
  const sent = [];
  const elements = new Map();
  const fake = () => ({textContent: "", attrs: {}, children: [], hidden: false,
    classList: {add() {}, remove() {}}, replaceChildren(...next) { this.children = next; },
    setAttribute(k, v) { this.attrs[k] = v; }, getAttribute(k) { return this.attrs[k]; },
    addEventListener() {}, focus() {}, remove() {}});
  const window = {parent: {postMessage(message) { sent.push(JSON.parse(JSON.stringify(message))); }},
    location: {search: "?embed=daily&lang=mixed"}};
  window.window = window;
  const document = {
    body: fake(), documentElement: {},
    getElementById(id) { if (!elements.has(id)) elements.set(id, fake()); return elements.get(id); },
    createElement: fake,
    querySelectorAll: () => [],
    querySelector: selector => (selector === ".languages" ? fake() : null)
  };
  const context = vm.createContext({window, document, URLSearchParams, console});
  vm.runInContext(bank, context);
  const source = read("assets/picture-pals/game.js");
  const tag = 'sendToLumvee({type:"ready"});';
  assert.ok(source.includes(tag));
  vm.runInContext(source.replace(tag, "window.test={games};" + tag), context);
  assert.equal(sent[0].channel, "ministep-daily");
  assert.equal(sent[0].type, "ready");
  const round = context.window.test.games.mixed.round;
  assert.ok(round, "a mixed round is drawn");
  assert.equal(round.length, 5);
  assert.equal(new Set(round.map(item => item.lang)).size, 3);
});
