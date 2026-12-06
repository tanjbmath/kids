const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const read = p => fs.readFileSync(path.join(__dirname,"..",p),"utf8");
test("review words are independent localized text nodes with a visible separator", () => {
  function node(){return {children:[], attributes:{}, style:{setProperty(){}},
    setAttribute(k,v){this.attributes[k]=v;}, append(...items){this.children.push(...items);},
    appendChild(item){this.append(item);}
  };}
  const elements = new Map();
  const document = {createElement: node, getElementById(id){
    if(!elements.has(id)) elements.set(id,node());return elements.get(id);
  }};
  const src=read("js/app.js");
  const ctx={document, launchConfetti(){}, UI_TEXT:{en:{vocabCorrectMsgs:["Nice!"]}},
    state:{baseLang:"en",targetLang:"ms",vocabPairs:[{en:"dislike",ms:"benci"},{en:"<literal>",ms:"matahari terbit"}]},
    VOCAB_PAIR_COLORS:[{bg:"#fff",border:"#444"}]};
  vm.runInNewContext(src.slice(src.indexOf("function showVocabReview(){"),src.indexOf("function vocabContinueAfterReview(){"))+"\nshowVocabReview();",ctx);
  const rows=elements.get("vocab-review-list").children;
  assert.equal(rows.length,2);
  assert.equal(rows[0].className,"vocab-review-pair");
  const [left,arrow,right]=rows[0].children;
  assert.deepEqual([left.lang,left.textContent,arrow.textContent,right.lang,right.textContent],["en","dislike","↔","ms","benci"]);
  assert.equal(arrow.attributes["aria-hidden"],"true");
  assert.equal(rows[1].children[0].textContent,"<literal>");
  assert.match(read("style.css"),/\.vocab-review-pair\s*\{[\s\S]*?minmax\(0, 1fr\) auto minmax\(0, 1fr\)/);
});
