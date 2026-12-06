const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const source = read('js/app.js').match(/const WORD_BANK = (\[[\s\S]*?\n\]);/);
assert.ok(source, 'Could not locate the shared Word Match / Word Detective vocabulary');
const bank = vm.runInNewContext(source[1]);
const data = JSON.parse(read('data/vocab-grammar.json'));
const primary = new Set(['noun','verb','adjective','adverb','pronoun','numeral','preposition',
  'conjunction','determiner','particle','measure_word','interjection','expression']);
const malayTags = new Set(['kata_majmuk','kata_tanya','kata_penguat','kata_penegas','kata_ganda','kata_arah','kata_bantu']);
const anchor = entry => JSON.stringify(entry.slice(0,4));
const forCard = card => JSON.stringify([card.topic,card.en,card.ms,card.zh]);
const index = new Map(data.entries.map(entry=>[anchor(entry),entry]));

test('All shared vocabulary cards have valid, language-specific grammar tags',()=>{
  assert.equal(data.version,1);
  assert.deepEqual(data.columns,['topic','en','ms','zh','en_category','ms_category','zh_category','ms_tags']);
  assert.equal(index.size,data.entries.length,'The same bilingual card cannot carry conflicting grammar tags');
  const current = new Set(bank.map(forCard));
  assert.equal(index.size,current.size,'Classification must have one record for every distinct source anchor');
  for(const key of current) assert.ok(index.has(key),'Missing classification: '+key);
  for(const row of data.entries){
    assert.equal(row.length,8,anchor(row));
    for(const c of row.slice(4,7)) assert.ok(primary.has(c),anchor(row)+': '+c);
    assert.ok(Array.isArray(row[7]),anchor(row));
    assert.equal(new Set(row[7]).size,row[7].length,anchor(row));
    for(const tag of row[7]) assert.ok(malayTags.has(tag),anchor(row)+': '+tag);
  }
});

test('Tag by the meaning on the card, not by spelling or the English category',()=>{
  const matching = (lang,form) => data.entries.filter(row=>row[lang]===form);
  assert.ok(matching(1,'clean').some(row=>row[4]==='adjective'));
  assert.ok(matching(1,'clean').some(row=>row[4]==='verb'));
  assert.ok(matching(2,'matahari').some(row=>row[5]==='noun' && row[7].includes('kata_majmuk')));
  assert.ok(matching(3,'今天').some(row=>row[6]==='noun'));
  assert.ok(matching(3,'红色').some(row=>row[6]==='noun'));
});
