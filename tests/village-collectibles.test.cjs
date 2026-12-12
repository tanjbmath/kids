"use strict";
const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const root=path.resolve(__dirname,"..");
const read=file=>fs.readFileSync(path.join(root,file),"utf8");
const village=require(path.join(root,"js/village-collectibles.js"));

const DAY="2026-12-12";
// A deterministic stand-in for Math.random so an award can be predicted.
const fixed=value=>()=>value;

function rounds(count,state,house,options){
  let current=state||village.emptyState();
  let last={state:current,award:{kind:"round"}};
  for(let i=0;i<count;i++){
    last=village.applyRound(current,house,options);
    current=last.state;
  }
  return last;
}

test("eight finished rounds of one house earn one piece from that house",()=>{
  const house="word-detective";
  const seven=rounds(7,village.emptyState(),house,{tier:2,day:DAY,random:fixed(0.5)});
  assert.equal(seven.award.kind,"round","seven rounds is not enough");
  assert.equal(seven.state.owned.length,0);
  assert.equal(seven.state.rounds[house],7);
  const eight=rounds(1,seven.state,house,{tier:2,day:DAY,random:fixed(0.5)});
  assert.equal(eight.award.kind,"item");
  assert.equal(eight.state.owned.length,1);
  assert.equal(eight.state.rounds[house],0,"the counter starts again after a piece");
  assert.equal(eight.award.item.house,house);
  assert.ok(village.BANKS[house].items.some(item=>item.id===eight.award.item.id),"the piece comes from this house's bank");
});

test("a house only hands out its own pieces",()=>{
  for(const house of village.HOUSES){
    const result=rounds(8,village.emptyState(),house,{tier:3,day:DAY,random:fixed(0.2)});
    assert.equal(result.award.kind,"item",house);
    assert.ok(village.BANKS[house].items.some(item=>item.id===result.award.item.id),"piece belongs to "+house);
  }
});

test("nothing repeats until that house's set is complete",()=>{
  const house="word-match";
  const bank=village.BANKS[house].items;
  let state=village.emptyState();
  const seen=[];
  // Two pieces a day, so a fresh day after every pair of awards.
  for(let award=0;award<bank.length;award++){
    const day="2026-12-"+String(1+Math.floor(award/2)).padStart(2,"0");
    const result=rounds(village.ROUNDS_PER_AWARD,state,house,{tier:2,day,random:fixed(0.5)});
    state=result.state;
    assert.equal(result.award.kind,"item","award "+(award+1));
    seen.push(result.award.item.id);
  }
  assert.equal(new Set(seen).size,seen.length,"no piece was handed out twice");
  assert.equal(seen.length,bank.length,"every piece in the bank was reachable");
  const complete=rounds(village.ROUNDS_PER_AWARD,state,house,{tier:2,day:"2026-12-09",random:fixed(0.5)});
  assert.equal(complete.award.kind,"duplicate","a full set gives a duplicate instead");
  assert.equal(complete.award.xp,village.DUPLICATE_XP);
  assert.ok(complete.award.xp>0,"a duplicate is a small bonus, not nothing");
});

test("the daily cap holds the finished milestone instead of spending it",()=>{
  const options={tier:2,day:DAY,random:fixed(0.5)};
  // Twenty-four rounds on one day would be three pieces without a cap.
  let state=village.emptyState();
  const kinds=[];
  for(let round=0;round<24;round++){
    const result=village.applyRound(state,"math-quiz",options);
    state=result.state;
    if(result.award.kind!=="round") kinds.push(result.award.kind);
  }
  assert.deepEqual(kinds,["item","item","ready"],"only two pieces, then the milestone waits");
  assert.equal(state.daily.earned,2);
  // The ninth-round milestone waits for tomorrow instead of being lost.
  const held=rounds(1,state,"math-quiz",{...options,day:DAY});
  assert.equal(held.award.kind,"ready");
  assert.equal(held.state.rounds["math-quiz"],village.ROUNDS_PER_AWARD,"the milestone stays ready");
  const tomorrow=village.applyRound(held.state,"math-quiz",{...options,day:"2026-12-13"});
  assert.equal(tomorrow.award.kind,"item","the waiting milestone pays out the next day");
});

test("harder rounds are more likely to hand out a rare piece",()=>{
  const tier1=village.RARITY_CHANCE[1], tier3=village.RARITY_CHANCE[3];
  assert.ok(tier3.rare>tier1.rare,"hard rounds raise the rare chance");
  assert.equal(Object.values(tier1).reduce((a,b)=>a+b,0),100);
  assert.equal(Object.values(tier3).reduce((a,b)=>a+b,0),100);
  assert.equal(village.rollRarity(1,fixed(0.01)),"rare");
  assert.equal(village.rollRarity(1,fixed(0.10)),"uncommon");
  assert.equal(village.rollRarity(1,fixed(0.90)),"common");
  assert.equal(village.rollRarity(3,fixed(0.10)),"rare","a hard round can roll rare far more often");
  assert.equal(village.rollRarity(3,fixed(0.90)),"common");
  // Counted over many rolls, hard really does deliver more rares.
  const count=tier=>{
    let seed=7, rare=0;
    const random=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;};
    for(let i=0;i<4000;i++) if(village.rollRarity(tier,random)==="rare") rare++;
    return rare;
  };
  assert.ok(count(3)>count(1)*2,"hard rounds produce clearly more rares");
});

test("an exhausted rarity falls back instead of stalling the set",()=>{
  const house="story-blanks";
  const rares=village.BANKS[house].items.filter(item=>item.rarity==="rare").map(item=>item.id);
  const commons=village.BANKS[house].items.filter(item=>item.rarity==="common").map(item=>item.id);
  const owned=[...rares];
  const picked=village.pickItem(house,owned,1,fixed(0.01)); // asks for rare, but rares are complete
  assert.ok(picked,"a piece is still offered");
  assert.equal(picked.rarity,"uncommon","it steps down to the next rarity instead of stalling");
  assert.ok(!rares.includes(picked.id),"never one the child already owns");
  const everything=owned.concat(village.BANKS[house].items.filter(item=>item.rarity==="uncommon").map(item=>item.id));
  assert.equal(village.pickItem(house,everything,1,fixed(0.01)).rarity,"common","and again when that tier empties");
  assert.ok(commons.length>0);
});

test("a saved village is cleaned before the rules trust it",()=>{
  const state=village.normalise({
    rounds:{"word-match":99,"not-a-house":4},
    owned:["wm-crate","wm-crate","made-up-id",42],
    placed:{"wm-crate":{x:1.239,z:-4.005,r:0.5},"sn-banner":{x:1,z:1},"wm-barrel":{x:"x"}},
    daily:{date:"2026-12-12",earned:9}
  });
  assert.equal(state.rounds["word-match"],village.ROUNDS_PER_AWARD,"rounds are clamped");
  assert.equal(state.rounds["not-a-house"],undefined);
  assert.deepEqual(state.owned,["wm-crate"],"unknown and repeated ids are dropped");
  assert.deepEqual(Object.keys(state.placed),["wm-crate"],"a piece that is not owned is not placed");
  assert.equal(state.placed["wm-crate"].x,1.24);
  assert.equal(state.daily.earned,village.DAILY_CAP);
  assert.deepEqual(village.normalise(null),village.emptyState());
  assert.deepEqual(village.normalise("nonsense"),village.emptyState());
});

test("placing, moving and putting a piece away all keep the saved shape",()=>{
  const state=village.normalise({owned:["ap-mallet","ap-shovel"]});
  assert.equal(village.canPlace(state,"ap-mallet"),true);
  assert.equal(village.canPlace(state,"ap-bell"),false,"a piece you do not own cannot be placed");
  const placed=village.placeItem(state,"ap-mallet",{x:3.141,z:-2.718,r:0.785});
  assert.deepEqual(placed.placed["ap-mallet"],{x:3.14,z:-2.72,r:0.79});
  assert.equal(village.canPlace(placed,"ap-mallet"),false,"a placed piece is not offered again");
  const moved=village.moveItem(placed,"ap-mallet",{x:0,z:0,r:0});
  assert.deepEqual(moved.placed["ap-mallet"],{x:0,z:0,r:0});
  const removed=village.removeItem(moved,"ap-mallet");
  assert.equal(removed.placed["ap-mallet"],undefined);
  assert.ok(removed.owned.includes("ap-mallet"),"putting it away keeps the piece");
  assert.deepEqual(village.placeItem(state,"ap-mallet",{x:NaN,z:0}),village.normalise(state),"a bad spot is refused");
});

test("progress reports every house and the total",()=>{
  const state=village.normalise({owned:["wd-flowers","wd-lily"],rounds:{"word-detective":3},daily:{date:"2026-12-12",earned:1},placed:{"wd-flowers":{x:1,z:1,r:0}}});
  const summary=village.progress(state);
  assert.equal(summary.rows["word-detective"].owned,2);
  assert.equal(summary.rows["word-detective"].rounds,3);
  assert.equal(summary.rows["word-detective"].roundsToNext,5);
  assert.equal(summary.rows["word-match"].owned,0);
  assert.equal(summary.owned,2);
  assert.equal(summary.total,village.HOUSES.length*village.SET_SIZE);
  assert.equal(summary.placed,1);
  assert.equal(summary.earnedToday,1);
  assert.equal(summary.cap,village.DAILY_CAP);
});

test("every bank entry has a real model on disk and a sensible size",()=>{
  const ids=new Set();
  for(const house of village.HOUSES){
    const bank=village.BANKS[house];
    assert.equal(bank.items.length,village.SET_SIZE,house+" has the standard set size");
    assert.ok(bank.label&&bank.theme&&bank.emoji,house+" is labelled for the collection sheet");
    const rarities=new Set(bank.items.map(item=>item.rarity));
    for(const rarity of rarities)assert.ok(village.RARITIES.includes(rarity),house+" uses a known rarity");
    for(const item of bank.items){
      assert.ok(!ids.has(item.id),"unique id "+item.id);
      ids.add(item.id);
      assert.ok(item.name.length>1&&item.emoji,"readable name and icon for "+item.id);
      assert.ok(item.height>0.2&&item.height<3.2,"a village-sized height for "+item.id);
      const file=path.join(root,"assets/forest-town/collectibles",item.id+".glb");
      assert.ok(fs.existsSync(file),"model on disk for "+item.id);
      const bytes=fs.readFileSync(file);
      assert.equal(bytes.subarray(0,4).toString(),"glTF",item.id+" is a binary glTF");
      assert.ok(bytes.length>4000&&bytes.length<800000,"a phone-sized model for "+item.id);
    }
  }
  assert.equal(ids.size,village.HOUSES.length*village.SET_SIZE);
});

test("the page loads the rules before the store, and both are kept out of the Lumvee embed",()=>{
  const html=read("index.html");
  const rules=html.indexOf("js/village-collectibles.js");
  const store=html.indexOf("js/firebase.js");
  const ui=html.indexOf("js/village-ui.js");
  assert.ok(rules>0&&store>rules,"the collectible rules load before the store");
  assert.ok(ui>store,"the sheet loads after the store it reads");
  assert.match(html,/css\/village\.css\?v=/);
  assert.match(html,/id="village-collection-btn"/);
  assert.match(html,/id="village-sheet"/);
  assert.match(html,/id="village-reward"/);
  const build=read("scripts/build-lumvee-quiz.cjs");
  assert.match(build,/scriptTagFor\("village-collectibles\.js"\)/,"the embed strips the rules by path, whatever the version");
  assert.match(build,/scriptTagFor\("village-ui\.js"\)/);
});

test("the store awards inside the round transaction and never before the round is saved",()=>{
  const store=read("js/firebase.js");
  const start=store.indexOf("run.saving=db.runTransaction");
  const transaction=store.slice(start,store.indexOf("}).then(",start));
  assert.match(transaction,/village\.applyRound\(/,"the award is decided in the same transaction as the score");
  assert.match(transaction,/village:earned\.state/,"the village is written with the round");
  assert.match(transaction,/tier:data\.difficulty/,"the round's difficulty reaches the roll");
  assert.match(transaction,/bonusXp/,"a duplicate pays bonus XP");
  assert.match(store,/window\.WAVillageUI\?\.announce\(/,"the reward is queued for the sheet");
  assert.doesNotMatch(transaction,/bumpUsage\(/,"the counter stays outside the transaction");
});

test("every house that records a round also says how hard it was",()=>{
  const app=read("js/app.js");
  const calls=app.match(/recordAttempt\(\{.*\}\);/g)||[];
  assert.ok(calls.length>=7,"every recording house is present");
  for(const call of calls) assert.match(call,/difficulty:/,"each recorded round carries a difficulty: "+call.slice(0,70));
  assert.match(app,/function villageTier\(/);
  assert.match(app,/difficulty:villageTier\(state\.vocabDifficulty\)/);
  assert.match(app,/difficulty:villageTier\(state\.detectiveDifficulty\)/);
  assert.match(app,/difficulty:villageTier\(state\.arithmeticDifficulty\)/);
});

test("the reward card waits for the results screen and never covers a question",()=>{
  const ui=read("js/village-ui.js");
  assert.match(ui,/-game\$\/\.test\(id\)/,"question screens are recognised");
  assert.match(ui,/if\(busyScreen\(\)\)\{/,"a reward is held while a question is on screen");
  assert.match(ui,/setTimeout\(flushQueue,900\)/,"and retried after the screen changes");
  assert.match(ui,/new MutationObserver/);
});

test("placement only accepts open ground, and the village keeps the child's pieces",()=>{
  const town=read("js/forest-town.js");
  assert.match(town,/window\.forestTownDecorate=/,"the sheet talks to the village through one bridge");
  assert.match(town,/setVillage/);
  const three=read("js/foxwood-3d.mjs");
  assert.match(three,/function canPlaceAt\(x,z,radius,ignore\)/);
  assert.match(three,/if\(onWater\(x\+dx,z\+dz\)\)return false/,"the river stays clear");
  assert.match(three,/for\(const entry of buildings\)/,"buildings stay clear");
  assert.match(three,/beginPlacement/);
  assert.match(three,/assets\/forest-town\/collectibles\/'\+id\+'\.glb/);
  assert.match(three,/function setVillage/);
});

test("no quiz type is a dead end: every recording house feeds a village house",()=>{
  const store=read("js/firebase.js");
  const aliases=(store.match(/const VILLAGE_HOUSE = \{([\s\S]*?)\};/)||[])[1];
  assert.ok(aliases,"the alias table exists");
  const pairs=[...aliases.matchAll(/"([a-z-]+)":"([a-z-]+)"/g)].map(match=>[match[1],match[2]]);
  assert.deepEqual(pairs,[["fill-in-the-blank","sentence-builder"]]);
  for(const [mode,house] of pairs){
    assert.ok(village.BANKS[house],house+" has a bank");
    assert.ok(!village.BANKS[mode],mode+" has no bank of its own");
  }
  assert.match(store,/const house=VILLAGE_HOUSE\[mode\]\|\|mode;/,"the award uses the aliased house");
  assert.match(store,/village\.applyRound\(village\.normalise\(d\.village\),house,/);
  // Every mode the app records lands in a bank once the aliases are applied.
  const recorded=(store.match(/const USAGE_MODES = \[([^\]]+)\]/)||[])[1].split(",").map(value=>value.trim().replace(/"/g,""));
  const map=new Map(pairs);
  for(const mode of recorded){
    const house=map.get(mode)||mode;
    assert.ok(village.BANKS[house]||house==="chinese-reading",mode+" feeds "+house);
  }
});

test("every house hands out a fence, and every set is the same size",()=>{
  for(const house of village.HOUSES){
    const bank=village.BANKS[house];
    assert.equal(bank.items.length,village.SET_SIZE,house+" keeps up with the set size");
    const fences=bank.items.filter(item=>/fence/i.test(item.id));
    assert.ok(fences.length>=1,house+" gives fencing");
    for(const fence of fences)assert.equal(fence.rarity,"common",house+"'s fence is an early piece, not a rare one");
  }
  assert.equal(village.SET_SIZE,13);
  const total=village.HOUSES.reduce((sum,house)=>sum+village.BANKS[house].items.length,0);
  assert.equal(total,78,"six houses of thirteen");
});

test("a fence is never the capstone: the building still needs the whole set",()=>{
  for(const house of village.HOUSES){
    const bank=village.BANKS[house];
    const everything=bank.items.map(item=>item.id);
    const withoutOneFence=everything.filter(id=>!/fence/i.test(id));
    assert.equal(village.capstoneFor({owned:withoutOneFence},house),null,house+" waits for its fence too");
    const full=village.capstoneFor({owned:everything},house);
    assert.ok(full&&full.name===village.BUILDINGS[house].name,house+" raises its building once complete");
  }
});

test("a moved animal keeps its new home, and only known animals are kept",()=>{
  const moved=village.moveAnimal(village.emptyState(),"mq-sheep-1",{x:4.5,z:-2.25});
  assert.deepEqual(moved.animals["mq-sheep-1"],{x:4.5,z:-2.25});
  const bad=village.moveAnimal(moved,"not-an-animal",{x:1,z:1});
  assert.deepEqual(bad.animals,moved.animals,"an unknown animal changes nothing");
  const refused=village.moveAnimal(moved,"mq-sheep-1",{x:NaN,z:0});
  assert.deepEqual(refused.animals["mq-sheep-1"],{x:4.5,z:-2.25},"a bad spot is refused");
  const restored=village.normalise({animals:{"mq-dog-1":{x:2.5,z:3.5},"junk":{x:0,z:0}}});
  assert.deepEqual(restored.animals,{"mq-dog-1":{x:2.5,z:3.5}},"only the roaming animals survive a reload");
  assert.ok(village.ROAMING_IDS.includes("fox"),"the fox is one of them");
});
