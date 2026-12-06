const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');
const cloudStart = source.indexOf('function makeClouds(');
assert.ok(cloudStart > 0);

// Test the actual bank, render/placement and grading functions without browser
// audio, Firebase or animation timers. The production script is not modified.
const makeGame = new Function("const elements=new Map(), queued=[]; const makeElement=()=>({style:{},children:[],classList:{add(){},remove(){}},appendChild(x){this.children.push(x)},set innerHTML(x){this.children=[]},setAttribute(){},addEventListener(){}});const document={getElementById(id){if(!elements.has(id))elements.set(id,makeElement());return elements.get(id)},createElement:makeElement,createTextNode:text=>({textContent:text}),querySelectorAll:()=>[],addEventListener(){}};const setTimeout=(fn,delay)=>queued.push({fn,delay});" + source.slice(0, cloudStart) + `
goTo = () => {};
playTapSound = () => {};
playCorrectSound = () => {};
playWrongSound = () => {};
launchConfetti = () => {};
let done = 0;
showStoryResults = () => { done++; };
return {bank: STORY_BANK, state, startStoryGame, placeStoryTile,
  checkStoryAnswer, clearStoryAnswer, removeStoryTile, queued,
  completed: () => done, getEl: id => document.getElementById(id)};
`);

const legacy = {"en":[["ENG001",1,1],["ENG002",1,2],["ENG003",2,3],["ENG004",2,3],["ENG005",1,1],["ENG006",2,3],["ENG007",1,2],["ENG008",2,3],["ENG009",1,2],["ENG010",1,3],["ENG011",1,2],["ENG012",1,3],["ENG013",2,2],["ENG014",2,3],["ENG015",1,2],["ENG016",1,3],["ENG017",2,2],["ENG018",2,4],["ENG019",2,2],["ENG020",2,3]],"ms":[["BM001",1,1],["BM002",1,2],["BM003",2,3],["BM004",1,3],["BM005",1,1],["BM006",2,3],["BM007",1,2],["BM008",1,3],["BM009",2,2],["BM010",2,3],["BM011",2,2],["BM012",2,3],["BM013",1,2],["BM014",2,3],["BM015",2,2],["BM016",1,4],["BM017",1,2],["BM018",1,4],["BM019",2,2],["BM020",2,4]],"zh":[["ZH001",1,1],["ZH002",1,2],["ZH003",2,3],["ZH004",1,3],["ZH005",1,1],["ZH006",2,3],["ZH007",1,2],["ZH008",2,3],["ZH009",1,2],["ZH010",2,3],["ZH011",1,2],["ZH012",1,3],["ZH013",2,2],["ZH014",2,4],["ZH015",1,2],["ZH016",1,3],["ZH017",2,2],["ZH018",2,3],["ZH019",2,2],["ZH020",2,4]]};
const blanks = ['1', '2', '3', '4', '5'];

function fill(game, q, wrong = false) {
  const words = blanks.map(n => q.answers[n]);
  if (wrong) words[0] = q.word_bank.find(w => !words.includes(w));
  for (const word of words) {
    const tile = game.state.storyBank.find(t => t.word === word && !t.used);
    assert.ok(tile, q.id + ': missing tile ' + word);
    game.placeStoryTile(tile.id);
  }
}

test('Story Blanks preserves original IDs, levels and language lanes', () => {
  const {bank} = makeGame();
  assert.deepEqual(Object.keys(bank).sort(), ['en', 'ms', 'zh']);
  const ids = new Set();
  for (const [lang, originals] of Object.entries(legacy)) {
    for (const [id, standard, difficulty] of originals) {
      const row = bank[lang].find(q => q.id === id);
      assert.ok(row, id + ' must remain playable');
      assert.equal(row.standard, standard, id);
      assert.equal(row.difficulty, difficulty, id);
    }
    for (const q of bank[lang]) {
      assert.ok(!ids.has(q.id), q.id + ' is duplicated');
      ids.add(q.id);
      assert.ok([1, 2].includes(q.standard), q.id);
      for (const key of ['id', 'title', 'theme', 'grammar_focus', 'learning_objective', 'hint']) {
        assert.ok(typeof q[key] === 'string' && q[key].trim(), q.id + ': ' + key);
      }
      assert.deepEqual(Array.from(q.story.matchAll(/____(\d)____/g), m => m[1]), blanks, q.id);
      assert.deepEqual(Object.keys(q.answers), blanks, q.id);
      assert.deepEqual(Object.keys(q.explanations), blanks, q.id);
      assert.equal(q.word_bank.length, 8, q.id);
      for (const word of q.word_bank) assert.ok(typeof word === 'string' && word.trim(), q.id);
      const remaining = q.word_bank.slice();
      for (const n of blanks) {
        const i = remaining.indexOf(q.answers[n]);
        assert.ok(i >= 0, q.id + ': tile unavailable for blank ' + n);
        remaining.splice(i, 1);
        assert.ok(q.explanations[n].trim(), q.id + ': missing explanation ' + n);
      }
      assert.ok(remaining.every(w => !Object.values(q.answers).includes(w)),
        q.id + ': a distractor duplicates a keyed answer');
    }
  }
});

test('Known ambiguous or invalid items keep the corrected clues and keys', () => {
  const {bank} = makeGame();
  const byId = id => Object.values(bank).flat().find(q => q.id === id);
  assert.match(byId('ENG018').story, /____2____ he learnt to ride last year, he has checked/);
  assert.match(byId('ENG018').story, /____4____ he rides through the school gate/);
  assert.ok(!byId('ENG019').word_bank.includes('Hurray'));
  assert.equal(byId('BM010').answers[2], 'Bagaimanakah');
  assert.ok(!byId('BM010').word_bank.includes('Kenapa'));
  assert.match(byId('ZH008').story, /老师将____5____本周五检查/);
  assert.match(byId('ZH012').story, /黑板擦得____3____/);
  assert.equal(byId('ZH013').answers[5], '如果');
});

for (const lang of ['en', 'ms', 'zh']) {
  for (const standard of [1, 2]) {
    test(`${lang} Standard ${standard}: all stories can score full marks with shuffled tiles`, () => {
      for (let repeat = 0; repeat < 12; repeat++) {
        const g = makeGame();
        const s = g.state;
        s.storyLang = lang;
        s.storyLevel = standard;
        g.startStoryGame();
        const expected = g.bank[lang].filter(row => row.standard === standard);
        assert.deepEqual(s.storyQuestions.map(q => q.id).sort(), expected.map(q => q.id).sort());
        for (const q of s.storyQuestions) {
          fill(g, q);
          g.checkStoryAnswer();
          assert.equal(g.getEl('btn-story-check').disabled, true, q.id);
          const advance = g.queued.shift();
          assert.equal(advance.delay, 1800, q.id);
          advance.fn();
        }
        assert.equal(g.completed(), 1);
        assert.equal(s.storyCorrectCount, expected.length);
        assert.ok(Math.abs(s.storyScore - s.storyMarksPerStory * expected.length) < 1e-8);
      }
    });
  }
}

test('One wrong try reduces marks; a second wrong try reveals the keyed answers', () => {
  for (const correctOnRetry of [true, false]) {
    const g = makeGame();
    g.state.storyLang = 'en';
    g.state.storyLevel = 1;
    g.startStoryGame();
    const q = g.state.storyQuestions[0];
    fill(g, q, true);
    g.checkStoryAnswer();
    assert.equal(g.state.storyAttempts, 1);
    assert.equal(g.state.storyScore, 0);
    assert.equal(g.getEl('btn-story-check').disabled, false);
    g.clearStoryAnswer();
    fill(g, q, !correctOnRetry);
    g.checkStoryAnswer();
    assert.equal(g.getEl('btn-story-check').disabled, true);
    if (correctOnRetry) {
      assert.equal(g.state.storyScore, g.state.storyMarksPerStory - 2);
    } else {
      assert.equal(g.state.storyWrongCount, 1);
      assert.equal(g.state.storyScore, 0);
      assert.ok(g.queued.some(t => t.delay === 6000));
    }
  }
});
