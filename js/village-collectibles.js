/* Foxwood Village collectibles.
   The six quiz houses each keep a bank of village pieces. A child earns one
   piece from a house every ROUNDS_PER_AWARD finished rounds of that house, so
   completing a village means playing every house. Higher difficulty raises the
   chance of a rarer piece. Nothing repeats until that house's set is complete;
   after that a duplicate turns into a small XP bonus. This file is data and
   pure functions only, so the rules can be tested without a browser. */
(function(global){
"use strict";

const ROUNDS_PER_AWARD = 8;
const DAILY_CAP = 2;
const DUPLICATE_XP = 10;
const STATE_VERSION = 1;
const RARITIES = ["common","uncommon","rare"];
// Percent chance of each rarity, by difficulty tier (1 easy, 2 medium, 3 hard).
const RARITY_CHANCE = {
  1: {common:70, uncommon:25, rare:5},
  2: {common:50, uncommon:35, rare:15},
  3: {common:30, uncommon:40, rare:30}
};
// Where a tired rarity roll falls back to when that rarity is already complete.
const RARITY_FALLBACK = {
  common: ["common","uncommon","rare"],
  uncommon: ["uncommon","rare","common"],
  rare: ["rare","uncommon","common"]
};

// One bank per house. height is the piece's height in village units, used to
// scale the model so a chicken stays chicken-sized next to a cottage.
const BANKS = {
  "word-detective": {
    label: "Word Detective",
    place: "Owl Archive",
    emoji: "🔎",
    theme: "Wildflowers and garden",
    items: [
      {id:"wd-flowers", name:"Wildflowers", emoji:"🌸", rarity:"common", height:0.9},
      {id:"wd-lily", name:"Water Lily", emoji:"🪷", rarity:"common", height:0.5},
      {id:"wd-bush", name:"Berry Bush", emoji:"🫐", rarity:"common", height:1.0},
      {id:"wd-grass", name:"Tall Grass", emoji:"🌾", rarity:"common", height:0.8},
      {id:"wd-crop", name:"Wheat Patch", emoji:"🌾", rarity:"common", height:0.7},
      {id:"wd-soil", name:"Vegetable Patch", emoji:"🥬", rarity:"common", height:0.5},
      {id:"wd-carrot", name:"Ripe Carrots", emoji:"🥕", rarity:"uncommon", height:0.6},
      {id:"wd-stump", name:"Old Stump", emoji:"🪵", rarity:"uncommon", height:0.6},
      {id:"wd-rock", name:"Mossy Rock", emoji:"🪨", rarity:"uncommon", height:0.9},
      {id:"wd-gate", name:"Garden Gate", emoji:"🚪", rarity:"uncommon", height:1.6},
      {id:"wd-herb", name:"Herb Spiral", emoji:"🌿", rarity:"rare", height:2.4},
      {id:"wd-fence", name:"Garden Fence", emoji:"🚧", rarity:"common", height:0.95},      {id:"wd-deadtree", name:"Hollow Old Tree", emoji:"🌳", rarity:"rare", height:2.6}
    ]
  },
  "word-match": {
    label: "Word Match",
    place: "Word Cottage",
    emoji: "🍄",
    theme: "Woodland finds",
    items: [
      {id:"wm-crate", name:"Wooden Crate", emoji:"📦", rarity:"common", height:0.8},
      {id:"wm-barrel", name:"Barrel", emoji:"🛢️", rarity:"common", height:1.0},
      {id:"wm-sack", name:"Sack", emoji:"👜", rarity:"common", height:0.7},
      {id:"wm-wood", name:"Log Pile", emoji:"🪵", rarity:"common", height:0.7},
      {id:"wm-flint", name:"Flint Stone", emoji:"🪨", rarity:"common", height:0.6},
      {id:"wm-tree", name:"Young Tree", emoji:"🌲", rarity:"common", height:2.2},
      {id:"wm-chest", name:"Treasure Chest", emoji:"🧰", rarity:"uncommon", height:0.9},
      {id:"wm-waystone", name:"Waystone", emoji:"🗿", rarity:"uncommon", height:1.5},
      {id:"wm-beacon", name:"Beacon", emoji:"🔥", rarity:"uncommon", height:1.6},
      {id:"wm-pillar", name:"Stone Pillar", emoji:"🏛️", rarity:"uncommon", height:1.8},
      {id:"wm-mooncap", name:"Mooncap Cellar", emoji:"🍄", rarity:"rare", height:2.6},
      {id:"wm-fence", name:"Log Fence", emoji:"🚧", rarity:"common", height:0.95},      {id:"wm-mountain", name:"Little Mountain", emoji:"⛰️", rarity:"rare", height:2.8}
    ]
  },
  "arithmetic-practice": {
    label: "Arithmetic Practice",
    place: "Forge",
    emoji: "➕",
    theme: "Tools and workshop",
    items: [
      {id:"ap-mallet", name:"Mallet", emoji:"🔨", rarity:"common", height:0.6},
      {id:"ap-shovel", name:"Shovel", emoji:"🪏", rarity:"common", height:0.9},
      {id:"ap-bucket", name:"Water Bucket", emoji:"🪣", rarity:"common", height:0.6},
      {id:"ap-mug", name:"Mug", emoji:"☕", rarity:"common", height:0.5},
      {id:"ap-cauldron", name:"Cauldron", emoji:"🍲", rarity:"common", height:0.9},
      {id:"ap-barricade", name:"Barricade", emoji:"🚧", rarity:"common", height:0.8},
      {id:"ap-wheelbarrow", name:"Wheelbarrow", emoji:"🛒", rarity:"uncommon", height:0.9},
      {id:"ap-bonfire", name:"Bonfire", emoji:"🔥", rarity:"uncommon", height:1.0},
      {id:"ap-stand", name:"Market Stall", emoji:"🏪", rarity:"uncommon", height:1.7},
      {id:"ap-path", name:"Stone Path", emoji:"🧱", rarity:"uncommon", height:0.3},
      {id:"ap-bell", name:"Village Bell", emoji:"🔔", rarity:"rare", height:1.6},
      {id:"ap-fence", name:"Yard Fence", emoji:"🚧", rarity:"common", height:0.95},      {id:"ap-weigh", name:"Weigh House", emoji:"⚖️", rarity:"rare", height:2.8}
    ]
  },
  "story-blanks": {
    label: "Story Blanks",
    place: "Hearth Hall",
    emoji: "✦",
    theme: "Camp, flags and trade",
    items: [
      {id:"sb-bench", name:"Garden Bench", emoji:"🪑", rarity:"common", height:0.7},
      {id:"sb-tent", name:"Little Tent", emoji:"⛺", rarity:"common", height:1.2},
      {id:"sb-flagred", name:"Red Flag", emoji:"🚩", rarity:"common", height:1.4},
      {id:"sb-flagblue", name:"Blue Flag", emoji:"🏳️", rarity:"common", height:1.4},
      {id:"sb-flaggreen", name:"Green Flag", emoji:"🏴", rarity:"common", height:1.4},
      {id:"sb-door", name:"Old Door", emoji:"🚪", rarity:"common", height:1.4},
      {id:"sb-stand1", name:"Bread Stall", emoji:"🥖", rarity:"uncommon", height:1.7},
      {id:"sb-wagon", name:"Trade Wagon", emoji:"🛻", rarity:"uncommon", height:1.4},
      {id:"sb-market", name:"Village Market", emoji:"🏘️", rarity:"uncommon", height:2.4},
      {id:"sb-guesthouse", name:"Guest House", emoji:"🏠", rarity:"uncommon", height:2.6},
      {id:"sb-inn", name:"Travellers' Inn", emoji:"🍺", rarity:"rare", height:2.6},
      {id:"sb-fence", name:"Camp Fence", emoji:"🚧", rarity:"common", height:0.95},      {id:"sb-lanternhall", name:"Lantern Hall", emoji:"🏮", rarity:"rare", height:2.6}
    ]
  },
  "sentence-builder": {
    label: "Sentence Builder",
    place: "Schoolhouse",
    emoji: "📝",
    theme: "Towers and libraries",
    items: [
      {id:"sn-banner", name:"Banner", emoji:"🎏", rarity:"common", height:1.4},
      {id:"sn-pointy", name:"Pointy Tower", emoji:"🗼", rarity:"common", height:2.2},
      {id:"sn-square", name:"Square Tower", emoji:"🏯", rarity:"common", height:1.8},
      {id:"sn-wall", name:"Brick Gate", emoji:"🧱", rarity:"common", height:1.2},
      {id:"sn-flaggold", name:"Golden Flag", emoji:"🚩", rarity:"common", height:1.4},
      {id:"sn-well", name:"Old Well", emoji:"🪣", rarity:"common", height:1.6},
      {id:"sn-mapmaker", name:"Mapmaker's Tower", emoji:"🗺️", rarity:"uncommon", height:2.8},
      {id:"sn-study", name:"Study Tower", emoji:"📚", rarity:"uncommon", height:2.6},
      {id:"sn-sawmill", name:"Sawmill", emoji:"🪚", rarity:"uncommon", height:2.4},
      {id:"sn-granary", name:"Granary", emoji:"🌾", rarity:"uncommon", height:2.6},
      {id:"sn-kite", name:"Kite School", emoji:"🪁", rarity:"rare", height:2.4},
      {id:"sn-fence", name:"Courtyard Fence", emoji:"🚧", rarity:"common", height:0.95},      {id:"sn-vault", name:"Story Vault Library", emoji:"📖", rarity:"rare", height:2.8}
    ]
  },
  "math-quiz": {
    label: "Math Quiz",
    place: "Mill",
    emoji: "✚",
    theme: "River animals",
    items: [
      {id:"mq-chicken", name:"Chicken", emoji:"🐔", rarity:"common", height:0.8},
      {id:"mq-fish", name:"River Fish", emoji:"🐟", rarity:"common", height:0.5},
      {id:"mq-bridge", name:"Little Bridge", emoji:"🌉", rarity:"common", height:0.8},
      {id:"mq-fence", name:"Fence", emoji:"🪵", rarity:"common", height:0.9},
      {id:"mq-fence2", name:"River Fence", emoji:"🚧", rarity:"common", height:0.95},
      {id:"mq-well", name:"Green Well", emoji:"⛲", rarity:"common", height:1.0},
      {id:"mq-gazebo", name:"Garden Gazebo", emoji:"⛱️", rarity:"common", height:1.8},
      {id:"mq-sheep", name:"Sheep", emoji:"🐑", rarity:"uncommon", height:1.0},
      {id:"mq-dog", name:"Village Dog", emoji:"🐕", rarity:"uncommon", height:1.0},
      {id:"mq-cow", name:"Cow", emoji:"🐄", rarity:"uncommon", height:1.2},
      {id:"mq-ducks", name:"Duck Pond", emoji:"🦆", rarity:"uncommon", height:2.2},
      {id:"mq-horse", name:"Horse", emoji:"🐴", rarity:"rare", height:1.4},
      {id:"mq-carousel", name:"Acorn Carousel", emoji:"🎠", rarity:"rare", height:2.2}
    ]
  }
};

const HOUSES = Object.keys(BANKS);

// Every house hands out the same number of pieces, so "finish the set" means
// the same thing everywhere. Fencing is the one piece every house gives: a
// child earns panels from whichever house they are playing and can run them
// into a fence around the village.
const SET_SIZE = BANKS[HOUSES[0]].items.length;

// The animals that live in the village. They roam on their own; a child can
// pick one up and set it down somewhere legal, and that new home is saved.
const ROAMING = [
  {id:"fox", name:"Fox", model:"fox"},
  {id:"mq-chicken-1", name:"Chicken", model:"mq-chicken"},
  {id:"mq-chicken-2", name:"Chicken", model:"mq-chicken"},
  {id:"mq-sheep-1", name:"Sheep", model:"mq-sheep"},
  {id:"mq-dog-1", name:"Dog", model:"mq-dog"}
];
const ROAMING_IDS = ROAMING.map(animal=>animal.id);

// The village starts with one modest cottage: the fox's home, and the seed the
// rest of the village grows from.
const STARTER = {
  id:"starter-home",
  name:"Fox Cottage",
  emoji:"🏡",
  model:"starter-home",
  note:"Where the fox lives"
};

// Each quiz house raises its own building as the capstone of its piece set
// (SET_SIZE pieces, fencing included). The building is never in the bank and never in the collection: it
// appears on the map when that house's set is complete, after the last piece,
// and it stays. Change the model or the position here only.
const BUILDINGS = {
  "word-detective":      {name:"Owl Archive",       model:"owlArchive"},
  "word-match":          {name:"Word Cottage",      model:"cottageRed"},
  "arithmetic-practice": {name:"Forge",             model:"forge"},
  "story-blanks":        {name:"Hearth Hall",       model:"hearthHall"},
  "sentence-builder":    {name:"Schoolhouse",       model:"schoolhouse"},
  "math-quiz":           {name:"Mill",              model:"mill"}
};

// A house building is raised exactly when every piece in its bank is owned.
// Derived from ownership on purpose: there is no second flag that can drift.
function capstoneFor(rawState, house){
  const bank=BANKS[house];
  if(!bank)return null;
  const state=normalise(rawState);
  const complete=bank.items.every(item=>state.owned.includes(item.id));
  return complete?{...BUILDINGS[house],house}:null;
}

function capstones(rawState){
  return HOUSES.map(house=>capstoneFor(rawState,house)).filter(Boolean);
}


function emptyState(){
  return {v:STATE_VERSION, rounds:{}, owned:[], placed:{}, animals:{}, daily:{date:"",earned:0}};
}

function itemById(id){
  for(const house of HOUSES){
    const found=BANKS[house].items.find(item=>item.id===id);
    if(found)return {...found, house};
  }
  return null;
}

function houseOf(id){
  const item=itemById(id);
  return item?item.house:null;
}

// Accept whatever is in the child's saved profile and return something the
// rules can trust: known ids only, whole numbers only, placed pieces only when
// they are actually owned.
function normalise(raw){
  const state=emptyState();
  if(!raw||typeof raw!=="object")return state;
  const rounds=raw.rounds&&typeof raw.rounds==="object"?raw.rounds:null;
  if(rounds)for(const house of HOUSES){
    const value=Math.floor(Number(rounds[house]));
    if(Number.isFinite(value)&&value>0)state.rounds[house]=Math.min(value,ROUNDS_PER_AWARD);
  }
  if(Array.isArray(raw.owned)){
    for(const id of raw.owned){
      if(typeof id==="string"&&itemById(id)&&!state.owned.includes(id))state.owned.push(id);
    }
  }
  const placed=raw.placed&&typeof raw.placed==="object"?raw.placed:{};
  for(const [id,spot] of Object.entries(placed)){
    if(!state.owned.includes(id)||!spot||typeof spot!=="object")continue;
    const x=Number(spot.x), z=Number(spot.z), r=Number(spot.r);
    if(!Number.isFinite(x)||!Number.isFinite(z))continue;
    state.placed[id]={x:Math.round(x*100)/100,z:Math.round(z*100)/100,r:Number.isFinite(r)?Math.round(r*100)/100:0};
  }
  const animals=raw.animals&&typeof raw.animals==="object"?raw.animals:{};
  for(const [id,spot] of Object.entries(animals)){
    if(!ROAMING_IDS.includes(id)||!spot||typeof spot!=="object")continue;
    const x=Number(spot.x), z=Number(spot.z);
    if(!Number.isFinite(x)||!Number.isFinite(z))continue;
    state.animals[id]={x:Math.round(x*100)/100,z:Math.round(z*100)/100};
  }
  const daily=raw.daily&&typeof raw.daily==="object"?raw.daily:null;
  if(daily&&typeof daily.date==="string"&&/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(daily.date)){
    state.daily={date:daily.date,earned:Math.max(0,Math.min(DAILY_CAP,Math.floor(Number(daily.earned)||0)))};
  }
  return state;
}

function clone(state){
  return normalise(state);
}

function missingFor(house, owned){
  const bank=BANKS[house];
  if(!bank)return [];
  return bank.items.filter(item=>!owned.includes(item.id));
}

// The rarity roll for one award. Tier 1 is the easiest difficulty.
function rollRarity(tier, random){
  const chances=RARITY_CHANCE[tier]||RARITY_CHANCE[2];
  const roll=(typeof random==="function"?random:Math.random)()*100;
  if(roll<chances.rare)return "rare";
  if(roll<chances.rare+chances.uncommon)return "uncommon";
  return "common";
}

// Choose the piece this award hands over, or null when the set is complete.
function pickItem(house, owned, tier, random){
  const rand=typeof random==="function"?random:Math.random;
  const missing=missingFor(house, owned);
  if(!missing.length)return null;
  const wanted=rollRarity(tier, random);
  for(const rarity of RARITY_FALLBACK[wanted]||RARITIES){
    const pool=missing.filter(item=>item.rarity===rarity);
    if(pool.length)return pool[Math.min(pool.length-1,Math.floor(rand()*pool.length))];
  }
  return missing[Math.min(missing.length-1,Math.floor(rand()*missing.length))];
}

// Apply one finished round. Returns a new state plus what the round earned:
//   {kind:"round"}            nothing yet
//   {kind:"item", item}       a new village piece
//   {kind:"duplicate", item, xp}  set already complete, small XP instead
//   {kind:"ready"}            eight rounds done but today's limit is reached
function applyRound(rawState, house, options){
  const opts=options||{};
  const state=clone(rawState);
  const result={state, award:{kind:"round"}, house};
  if(!BANKS[house])return result;
  const tier=Math.max(1,Math.min(3,Math.floor(Number(opts.tier)||2)));
  const dayKey=typeof opts.day==="string"&&/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(opts.day)?opts.day:"";
  state.rounds[house]=Math.min(ROUNDS_PER_AWARD,(state.rounds[house]||0)+1);
  if(state.rounds[house]<ROUNDS_PER_AWARD)return result;
  if(dayKey&&state.daily.date!==dayKey)state.daily={date:dayKey,earned:0};
  if(state.daily.earned>=DAILY_CAP){
    // Keep the finished milestone waiting instead of spending it.
    result.award={kind:"ready"};
    return result;
  }
  const item=pickItem(house, state.owned, tier, opts.random);
  if(!item){
    const bank=BANKS[house].items;
    const random=typeof opts.random==="function"?opts.random:Math.random;
    const duplicate=bank[Math.min(bank.length-1,Math.floor(random()*bank.length))];
    state.rounds[house]=0;
    state.daily.earned+=1;
    result.award={kind:"duplicate", item:{...duplicate, house}, xp:DUPLICATE_XP};
    return result;
  }
  state.owned.push(item.id);
  state.rounds[house]=0;
  state.daily.earned+=1;
  result.award={kind:"item", item:{...item, house}};
  return result;
}

// Progress for the town's collection panel.
function progress(rawState){
  const state=clone(rawState);
  const rows={};
  for(const house of HOUSES){
    const bank=BANKS[house];
    const owned=bank.items.filter(item=>state.owned.includes(item.id)).length;
    rows[house]={
      house, label:bank.label, place:bank.place, emoji:bank.emoji, theme:bank.theme,
      total:bank.items.length, owned, missing:bank.items.length-owned,
      rounds:state.rounds[house]||0, roundsToNext:ROUNDS_PER_AWARD-(state.rounds[house]||0),
      complete:owned>=bank.items.length
    };
  }
  for(const house of HOUSES){
    const building=capstoneFor(state,house);
    rows[house].capstone=building;
    rows[house].raised=Boolean(building);
  }
  const total=Object.values(rows).reduce((sum,row)=>sum+row.total,0);
  const owned=Object.values(rows).reduce((sum,row)=>sum+row.owned,0);
  const raised=Object.values(rows).filter(row=>row.raised).length;
  return {
    rows, total, owned, complete:owned>=total,
    earnedToday:state.daily.date?state.daily.earned:0, cap:DAILY_CAP,
    placed:Object.keys(state.placed).length,
    inStorage:owned-Object.keys(state.placed).length,
    raised, starter:STARTER
  };
}

function canPlace(rawState, id){
  const state=clone(rawState);
  return Boolean(itemById(id))&&state.owned.includes(id)&&!state.placed[id];
}

function placeItem(rawState, id, spot){
  const state=clone(rawState);
  if(!canPlace(state,id))return state;
  const x=Number(spot&&spot.x), z=Number(spot&&spot.z), r=Number(spot&&spot.r);
  if(!Number.isFinite(x)||!Number.isFinite(z))return state;
  state.placed[id]={x:Math.round(x*100)/100,z:Math.round(z*100)/100,r:Number.isFinite(r)?Math.round(r*100)/100:0};
  return state;
}

function moveItem(rawState, id, spot){
  const state=clone(rawState);
  if(!state.owned.includes(id))return state;
  const x=Number(spot&&spot.x), z=Number(spot&&spot.z), r=Number(spot&&spot.r);
  if(!Number.isFinite(x)||!Number.isFinite(z))return state;
  state.placed[id]={x:Math.round(x*100)/100,z:Math.round(z*100)/100,r:Number.isFinite(r)?Math.round(r*100)/100:0};
  return state;
}

// An animal's home is where the child last set it down. Nothing else about an
// animal is stored: it still roams from there on its own.
function moveAnimal(rawState, id, spot){
  const state=clone(rawState);
  if(!ROAMING_IDS.includes(id))return state;
  const x=Number(spot&&spot.x), z=Number(spot&&spot.z);
  if(!Number.isFinite(x)||!Number.isFinite(z))return state;
  state.animals[id]={x:Math.round(x*100)/100,z:Math.round(z*100)/100};
  return state;
}

function removeItem(rawState, id){
  const state=clone(rawState);
  if(state.placed[id])delete state.placed[id];
  return state;
}

const api={
  ROUNDS_PER_AWARD, DAILY_CAP, DUPLICATE_XP, STATE_VERSION, RARITIES, RARITY_CHANCE,
  BANKS, HOUSES, STARTER, BUILDINGS, SET_SIZE, ROAMING, ROAMING_IDS,
  emptyState, normalise, itemById, houseOf, missingFor,
  rollRarity, pickItem, applyRound, progress, canPlace, placeItem, moveItem, removeItem,
  moveAnimal, capstoneFor, capstones
};
global.WAVillage=api;
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})(typeof window!=="undefined"?window:globalThis);
