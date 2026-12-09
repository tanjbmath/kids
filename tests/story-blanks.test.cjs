const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const lanes = ['en','ms','zh'];
const keys = n => Array.from({length:n}, (_,i)=>String(i+1));
const packs = Object.fromEntries(lanes.flatMap(lang=>[1,2].map(level=>{
  const key=lang+'-'+level;
  return [key, JSON.parse(fs.readFileSync(path.join(root,'assets/story-blanks',key+'.json'),'utf8'))];
})));
const locked = JSON.parse(fs.readFileSync(path.join(__dirname,'story-blanks-legacy.json'),'utf8'));

test('All 1,200 stories have valid levels, blank IDs, language packs and physical tiles',()=>{
  const ids=new Set();
  const {game}=makeGame();
  for(const [key,stories] of Object.entries(packs)){
    const level=Number(key.at(-1));
    const n=level===1 ? 5 : 8;
    assert.equal(stories.length,200,key);
    assert.equal(new Set(stories.map(q=>q.story)).size,200,key);
    for(const row of stories){
      assert.ok(!ids.has(row.id),row.id);
      ids.add(row.id);
      assert.equal(row.standard,level,row.id);
      assert.ok(row.difficulty>=1 && row.difficulty<=4,row.id);
      assert.deepEqual(Array.from(row.story.matchAll(/____(\d)____/g),m=>m[1]),keys(n),row.id);
      assert.deepEqual(Object.keys(row.answers),keys(n),row.id);
      assert.deepEqual(Object.keys(row.explanations),keys(n),row.id);
      assert.equal(row.word_bank.length,n+3,row.id);
      const free=[...row.word_bank];
      for(const k of keys(n)){
        const i=free.indexOf(row.answers[k]);
        assert.ok(i>=0,row.id+': missing physical tile for blank '+k);
        assert.ok(row.explanations[k].trim(),row.id);
        free.splice(i,1);
      }
      for(const word of new Set(free)){
        const copies=free.filter(w=>w===word).length;
        const primary=Object.values(row.answers).includes(word);
        const extraUses=Object.values(row.alternatives || {}).filter(values=>values.includes(word)).length;
        assert.ok(primary ? copies<=extraUses : copies===1,row.id+': unsupported spare tile '+word);
      }
      if(row.alternatives){
        const bank=row.word_bank.map((word,id)=>({word,id,used:false}));
        for(const [slot,words] of Object.entries(row.alternatives)){
          assert.ok(keys(n).includes(slot) && Array.isArray(words) && words.length,row.id);
          assert.equal(new Set(words).size,words.length,row.id);
          for(const word of words){
            assert.notEqual(row.answers[slot],word,row.id);
            const tile=bank.find(t=>t.word===word);
            assert.ok(tile,row.id+': alternative unavailable: '+word);
            assert.ok(game.planStoryAnswers(row,Array(n).fill(null),bank,Number(slot)-1,tile.id),
              row.id+': alternative cannot be used in any complete arrangement: '+slot+' / '+word);
          }
        }
      }
      assert.ok(row.hint.trim() && row.title.trim() && row.grammar_focus.trim() && row.learning_objective.trim(),row.id);
    }
  }
  assert.equal(ids.size,1200);
});

test('Migrated stories retain IDs, learning objectives, original keys and unaudited feedback',()=>{
  // Wording intentionally reviewed here to explain alternative readings
  // or reflect a clarified clue. All other existing feedback stays exact.
  const revisedFeedback={BM004:['1'],BM008:['1','2'],BM014:['4'],BM015:['1'],BM016:['1'],ZH008:['1','5'],ZH015:['2'],ZH019:['4']};
  for(const lang of lanes){
    for(const q of locked[lang]){
      const actual=packs[lang+'-2'].find(x=>x.id===q.id);
      assert.ok(actual,q.id);
      for(const k of ['title','difficulty','grammar_focus','learning_objective']) assert.equal(actual[k],q[k],q.id);
      for(const k of keys(5)){
        assert.equal(actual.answers[k],q.answers[k],q.id);
        if(!revisedFeedback[q.id]?.includes(k)) assert.equal(actual.explanations[k],q.explanations[k],q.id);
      }
    }
  }
});

const mock = `
const elements = new Map();
const makeEl = () => {
  const classes = new Set();
  return {style:{},children:[],attrs:{},
    classList:{add(...v){v.forEach(x=>classes.add(x))},remove(...v){v.forEach(x=>classes.delete(x))},contains(x){return classes.has(x)}},
    appendChild(child){this.children.push(child)},replaceChildren(){this.children=[]},
    focus(){},scrollIntoView(){},removeAttribute(k){delete this.attrs[k]},setAttribute(k,v){this.attrs[k]=v}};
};
const getEl = id => {if(!elements.has(id)) elements.set(id,makeEl());return elements.get(id);};
const document = {getElementById:getEl,createElement:makeEl,createTextNode:textContent=>({textContent}),
  querySelector(){},querySelectorAll(){return []},addEventListener(){}};
let completions = [];
let current = "";
let selected = "";
function activate(name){
  if(current) getEl("screen-"+current).classList.remove("active");
  current=name; getEl("screen-"+name).classList.add("active");
}
`;
assert.ok(source.includes('function makeClouds('));
const create = new Function('fetch',mock+source.slice(0,source.indexOf('function makeClouds('))+`
goTo=activate; playCorrectSound=()=>{}; playWrongSound=()=>{};
showStoryResults=()=>{completions.push(state.storyScore);activate("results");};
return {startStoryGame, placeStoryTile, nextStoryQuestion, planStoryAnswers, getEl, state, activate, completions};
`);
const makeGame = (fetchOverride) => {
  const requests=[];
  const game=create(async url=>{
    requests.push(url);
    if(fetchOverride) return fetchOverride(url);
    const lanePath=url.match(/assets\/story-blanks\/([a-z]+-\d).json/)[1];
    return {ok:true,json:async()=>structuredClone(packs[lanePath])};
  });
  const start=async(lang='en',level=1)=>{
    game.state.storyLang=lang; game.state.storyLevel=level;
    game.activate('story-instructions'); await game.startStoryGame();
  };
  return {game,requests,start};
};
function fill(game, except = -1){
  const q=game.state.storyQuestions[game.state.storyIndex];
  for(let x=0;x<Object.keys(q.answers).length && game.state.storySelectedBlank!==except;x++){
    const i=game.state.storySelectedBlank;
    if(i<0)return;
    const tile=game.planStoryAnswers(q,game.state.storyPlaced,game.state.storyBank)?.[i];
    assert.ok(tile,q.id);
    game.placeStoryTile(tile.id);
  }
}

for(const lang of lanes) for(const level of [1,2]){
  test(lang+' Standard '+level+' draws 2 per round and reaches all 200',async()=>{
    const {game,start,requests}=makeGame();
    const seen=new Set();
    for(let n=0;n<100;n++){
      await start(lang,level);
      assert.equal(game.state.storyQuestions.length,2);
      for(const q of game.state.storyQuestions){
        assert.equal(game.state.storyPlaced.length,level===1 ? 5 : 8);
        assert.ok(!seen.has(q.id),q.id+' was repeated before the deck was exhausted');
        seen.add(q.id);
        fill(game);
        assert.ok(game.state.storySettled,q.id);
        game.nextStoryQuestion();
      }
      assert.equal(game.completions.at(-1),level === 1 ? 100 : 160);
    }
    assert.equal(seen.size,200);
    assert.equal(requests.length,1,'Fetch only the requested pack, once per session');
    const prior=game.state.storyQuestions.map(q=>q.id);
    await start(lang,level);
    assert.ok(game.state.storyQuestions.every(q=>!prior.includes(q.id)));
  });
}
test('A wrong tile is checked immediately, returned, and costs 2; correct tiles lock',async()=>{
  const {game,start}=makeGame();
  await start();
  const s=game.state;
  const q=s.storyQuestions[0];
  const wrong=s.storyBank.find(t=>!Object.values(q.answers).includes(t.word));
  const right=s.storyBank.find(t=>t.word===q.answers[1]);
  game.placeStoryTile(wrong.id);
  assert.equal(s.storyPoints,48);
  assert.deepEqual(s.storyBlankMarks,[8,10,10,10,10]);
  assert.equal(s.storyPlaced[0],null);
  assert.equal(wrong.used,false);
  assert.match(game.getEl('story-feedback-line').textContent,/−2/);
  assert.equal(game.getEl('story-score-pill').textContent,'🏅 48/50');
  game.placeStoryTile(right.id);
  assert.equal(s.storySelectedBlank,1);
  assert.equal(s.storyPlaced[0].word,right.word);
  assert.equal(right.used,true);
  game.placeStoryTile(right.id);
  assert.equal(s.storyPoints,48);
  fill(game);
  assert.equal(s.storyScore,48);
  assert.equal(game.getEl('story-next-row').hidden,false);
  game.placeStoryTile(wrong.id);
  assert.equal(s.storyScore,48);
  game.nextStoryQuestion();
  assert.equal(s.storyPoints,50);
  fill(game);
  game.nextStoryQuestion();
  assert.deepEqual(game.completions,[98]);
});
test('Only an exhausted blank is revealed; all other marks stay available',async()=>{
  const {game,start}=makeGame();
  await start('zh',2);
  const s=game.state, q=s.storyQuestions[0];
  const wrong=s.storyBank.find(t=>!Object.values(q.answers).includes(t.word));
  for(let i=0;i<5;i++)game.placeStoryTile(wrong.id);
  assert.deepEqual(s.storyBlankMarks,[0,10,10,10,10,10,10,10]);
  assert.equal(s.storyPoints,70);
  assert.deepEqual(s.storyPlaced[0],{word:q.answers[1],revealed:true});
  assert.equal(s.storyPlaced.filter(Boolean).length,1);
  assert.equal(s.storyBank.filter(t=>t.used).length,1);
  assert.equal(wrong.used,false);
  assert.match(game.getEl('story-feedback-line').textContent,/正确答案：/);
  assert.equal(s.storySelectedBlank,1);
  assert.equal(s.storySettled,false);
  fill(game);
  assert.equal(s.storyScore,70);
  assert.equal(s.storyCorrectCount,1);
  game.nextStoryQuestion();
  assert.equal(s.storyPoints,80);
  fill(game);
  game.nextStoryQuestion();
  assert.deepEqual(game.completions,[150]);
});

test('A revealed answer consumes only one copy of an intentionally repeated tile',async()=>{
  const repeated=packs['ms-2'].find(q=>q.id==='BM011');
  const other=packs['ms-2'].find(q=>q.id==='BM012');
  const {game,start}=makeGame(async()=>({ok:true,json:async()=>[repeated,other]}));
  await start('ms',2);
  if(game.state.storyQuestions[0].id!==repeated.id){fill(game);game.nextStoryQuestion();}
  const s=game.state;
  const word=repeated.answers['3'];
  game.getEl('story-text').children.filter(n=>n.attrs).at(2).onclick({detail:1});
  const wrong=s.storyBank.find(t=>!Object.values(repeated.answers).includes(t.word));
  for(let i=0;i<5;i++)game.placeStoryTile(wrong.id);
  assert.equal(s.storyPlaced[2].revealed,true);
  assert.equal(s.storyBank.filter(t=>!t.used && t.word===word).length,1);
  fill(game);
  assert.equal(s.storyPlaced[3].word,word);
  assert.equal(s.storyPlaced[3].revealed,false);
});


test('Either reviewed route word can be accepted first; reveal uses the remaining valid tile',async()=>{
  const [first,second]=packs['en-1'];
  const q={...first,alternatives:{1:[first.answers[2]],2:[first.answers[1]]}};
  const {game,start}=makeGame(async()=>({ok:true,json:async()=>[q,second]}));
  await start();
  const st=game.state;
  if(st.storyQuestions[0].id!==q.id){fill(game);game.nextStoryQuestion();}
  const get=w=>st.storyBank.find(t=>!t.used && t.word===w);
  const alt=q.answers[2];
  game.placeStoryTile(get(alt).id);
  assert.deepEqual(st.storyPlaced[0],{word:alt,revealed:false});
  assert.equal(st.storyBlankMarks[0],10);
  assert.equal(st.storyWrongCount,0);
  assert.match(game.getEl('story-feedback-line').textContent,/That fits too!/);
  assert.equal(get(alt),undefined);
  const wrong=st.storyBank.find(t=>!Object.values(q.answers).includes(t.word));
  for(let n=0;n<5;n++)game.placeStoryTile(wrong.id);
  assert.deepEqual(st.storyPlaced[1],{word:q.answers[1],revealed:true});
  assert.match(game.getEl('story-feedback-line').textContent,new RegExp(q.answers[1],'i'));
  fill(game);
  assert.equal(st.storySettled,true);
});

test('A locally valid word that would block another blank is returned without penalty',async()=>{
  const [first,second]=packs['en-1'];
  const {1:a,2:b,3:c,4:d}=first.answers;
  assert.equal(new Set([a,b,c,d]).size,4);
  const q={...first,alternatives:{1:[b,c],2:[a],3:[d],4:[b]}};
  const {game,start}=makeGame(async()=>({ok:true,json:async()=>[q,second]}));
  await start();
  const st=game.state;
  if(st.storyQuestions[0].id!==q.id){fill(game);game.nextStoryQuestion();}
  game.getEl('story-text').children.filter(n=>n.attrs).at(3).onclick({detail:1});
  game.placeStoryTile(st.storyBank.find(t=>t.word===d).id);
  const cTile=st.storyBank.find(t=>t.word===c);
  game.placeStoryTile(cTile.id);
  assert.equal(cTile.used,false);
  assert.equal(st.storyPlaced[0],null);
  assert.equal(st.storyBlankMarks[0],10);
  assert.equal(st.storyWrongCount,0);
  assert.match(game.getEl('story-feedback-line').textContent,/No marks lost/);
  game.placeStoryTile(st.storyBank.find(t=>t.word===b).id);
  assert.equal(st.storyPlaced[0].word,b);
  fill(game);
  assert.equal(st.storySettled,true);
});

test('A failed pack fetch can be retried without substituting another grade',async()=>{
  let call=0;
  const {game,start,requests}=makeGame(()=>++call===1?{ok:false}:{ok:true,json:async()=>packs['ms-2']});
  await start('ms',2);
  assert.ok(game.getEl('story-load-message').textContent);
  assert.equal(game.getEl('btn-start-story').disabled,false);
  await start('ms',2);
  assert.equal(game.getEl('story-load-message').textContent,'');
  assert.equal(game.state.storyQuestions.length,2);
  assert.ok(requests.every(path=>path.includes('ms-2.json')));
});
test('No deprecated submit/clear buttons or old five-blank-only instructions',()=>{
  assert.doesNotMatch(html,/btn-story-(?:clear|check)/);
  assert.match(html,/id="story-feedback-line" role="status" aria-live="polite"/);
  assert.doesNotMatch(source,/checkStoryAnswer|storyFillAll|storyAttempts/);
});


test('active sentence tray follows an out-of-order blank and does not change its marks', async()=>{
  const {game,start}=makeGame();
  await start('ms',2);
  const context=game.getEl('story-tray-context');
  const title=game.getEl('story-tray-heading');
  assert.match(context.textContent,/\[1 …\]/);
  const blanks=game.getEl('story-text').children.filter(el=>typeof el.onclick==='function');
  blanks[7].onclick({detail:1});
  assert.match(context.textContent,/\[8 …\]/);
  assert.match(title.textContent,/8: 10\/10/);
  assert.equal(game.state.storySelectedBlank,7);
  const q=game.state.storyQuestions[0];
  const valid=[q.answers['8'],...(q.alternatives?.['8']??[])];
  game.placeStoryTile(game.state.storyBank.find(t=>!valid.includes(t.word)).id);
  assert.match(title.textContent,/8: 8\/10/);
  assert.equal(game.state.storyBlankMarks[0],10);
  assert.match(context.textContent,/\[8 …\]/);
});
