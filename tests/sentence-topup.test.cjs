"use strict";
const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const main=fs.readFileSync(path.join(__dirname,"../js/app.js"),"utf8");
const languages=["en","ms","zh"], levels=[1,2], oldSize=140;
const key=tokens=>tokens.join("").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu,"");
function element(){
  return {
    style:{}, children:[], textContent:"",
    set innerHTML(_){this.children=[];},
    appendChild(node){this.children.push(node);},setAttribute(){},addEventListener(){}
  };
}
function game(){
  const panel=element();
  const document={addEventListener(){},getElementById:()=>panel,createElement:element};
  const context=vm.createContext({window:{},document});
  const boundary=main.indexOf("function makeClouds(");
  assert.ok(boundary>0);
  vm.runInContext(main.slice(0,boundary),context);
  const {BANK,state}=vm.runInContext("({BANK,state})",context);
  return {panel,context,bank:BANK,state};
}
test("new Sentence Builder prompts are evenly split and distinct within each language",()=>{
  const {bank}=game();
  for(const lv of levels) assert.equal(languages.reduce((total,l)=>total+bank[l][lv].length,0),501);
  for(const l of languages){
    const seen=new Set(levels.flatMap(lv=>bank[l][lv].slice(0,oldSize)
      .flatMap(q=>[q.tokens,...(q.altTokens??[])]).map(key)));
    for(const lv of levels){
      assert.equal(bank[l][lv].length,167);
      for(const q of bank[l][lv].slice(oldSize)){
        assert.ok(q.topic);
        assert.ok(q.tokens.length>=(lv===1?4:6));
        const tiles=Array.from(q.tokens).sort();
        for(const order of [q.tokens,...(q.altTokens??[])]){
          assert.deepEqual(Array.from(order).sort(),tiles);
          assert.ok(!seen.has(key(order)),"Repeated sentence: "+order.join(" "));
          seen.add(key(order));
        }
      }
    }
  }
});
test("every new sentence renders two translations from the fully aligned banks",()=>{
  const {bank,context,state,panel}=game();
  for(const lang of languages) for(const lv of levels){
    state.lang=lang;
    for(const q of bank[lang][lv].slice(oldSize)){
      context.showSentenceTranslations(q);
      const others=languages.filter(l=>l!==lang);
      const labels=panel.children.map(row=>row.children[1].textContent);
      assert.equal(labels.length,2);
      others.forEach((l,j)=>{
        const paired=bank[l][lv][q.idx];
        assert.ok(paired,"Missing playable translation");
        assert.equal(paired.topic,q.topic);
        const expected=Array.from(paired.tokens).join(l==="zh"?"":" ");
        assert.ok(expected);
        assert.equal(labels[j],expected);
      });
    }
  }
});
test("new prompts support both Fill in the Blank formats with the original correct tokens",()=>{
  const {bank,context,state}=game();
  for(const lang of languages) for(const lv of levels){
    state.lang=lang;
    for(const q of bank[lang][lv].slice(oldSize)) for(const count of [1,2]){
      state.fillBlankCount=count;
      const {blanks}=context.buildFillBlankQuestion(q);
      assert.equal(blanks.length,count);
      assert.equal(new Set(blanks.map(b=>b.idx)).size,count);
      for(const b of blanks){
        assert.equal(b.correct,q.tokens[b.idx]);
        assert.equal(b.options.length,4);
        assert.equal(b.options.filter(x=>x===b.correct).length,1);
      }
    }
  }
});
