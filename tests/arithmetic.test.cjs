const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const mainScript = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');

// Execute the actual game script with a small DOM and a progress recorder.
// No Firebase connection or student account is used by these tests.
function game(){
  const elements = new Map(), listeners = {}, records = [];
  const document = {
    activeElement:null,
    createElement(tag){
      const classes = new Set();
      return {
        tagName:tag.toUpperCase(), style:{}, value:'', textContent:'', disabled:false,
        maxLength:-1, children:[], attributes:{},
        classList:{add(...names){names.forEach(n=>classes.add(n));}, remove(...names){names.forEach(n=>classes.delete(n));}, contains(n){return classes.has(n);}},
        setAttribute(name,value){this.attributes[name]=String(value);},
        appendChild(child){this.children.push(child);},
        replaceChildren(){this.children=[];},
        showModal(){this.open=true;}, close(){this.open=false;},
        focus(){document.activeElement=this;}, remove(){}
      };
    },
    getElementById(id){assert.ok(elements.has(id), 'Missing DOM element: '+id); return elements.get(id);},
    querySelectorAll(selector){
      if(selector==='.screen') return [...elements.values()].filter(e=>e.classList.contains('screen'));
      if(selector==='.arithmetic-key') return keys;
      return [];
    },
    addEventListener(name,fn){listeners[name]=fn;}
  };
  document.body=document.createElement('body');
  for(const match of html.matchAll(/<([a-z0-9]+)\b([^>]*\bid="([^"]+)"[^>]*)>/g)){
    const element=document.createElement(match[1]);
    const className=match[2].match(/\bclass="([^"]+)"/);
    if(className) element.classList.add(...className[1].split(/\s+/));
    const maxLength=match[2].match(/\bmaxlength="(\d+)"/);
    if(maxLength) element.maxLength=Number(maxLength[1]);
    elements.set(match[3],element);
  }
  const keys=Array.from({length:12},()=>document.createElement('button'));
  const environment={document,scrollTo(){},WAStudent:{beginAttempt(){},recordAttempt(data){records.push(data);}},setTimeout(){},requestAnimationFrame(){},console};
  environment.window=environment;
  const context=vm.createContext(environment);
  vm.runInContext(mainScript,context);
  for(const name of ['playCorrectSound','playWrongSound','playFanfare','launchConfetti']) context[name]=()=>{};
  const state=vm.runInContext('state',context);
  return {
    context,state,records,document,keys,
    el:id=>document.getElementById(id),
    start(operation='addition',difficulty='easy'){
      context.pickArithmeticOperation(operation);
      const levels=['easy','medium','hard'];
      document.getElementById('arithmetic-difficulty-grid').children[levels.indexOf(difficulty)].onclick();
      context.startArithmeticGame();
    },
    answer(value){for(const digit of String(value)) context.enterArithmeticKey(digit); context.checkArithmeticAnswer();},
    key(key,extra={}){
      let prevented=false;
      listeners.keydown({key,target:document.activeElement||document.body,preventDefault(){prevented=true;},...extra});
      return prevented;
    }
  };
}

test('all inline scripts and handlers parse; DOM IDs are unique',()=>{
  for(const script of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)) new vm.Script(script[1]);
  const markup=html.replace(/<script(?:\s[^>]*)?>[\s\S]*?<\/script>/g,'');
  for(const handler of markup.matchAll(/\bon(?:click|keydown)="([^"]+)"/g)) new vm.Script('(function(event){'+handler[1]+'})');
  const ids=[...markup.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  assert.ok(!html.includes('screen-ringgit-'));
  assert.ok(html.includes('screen-mathquiz-game'));
});

test('generated questions satisfy every operation and level, without repeats',()=>{
  const {context}=game();
  for(const [difficulty,limit,factor] of [['easy',20,5],['medium',100,10],['hard',1000,12]]){
    for(const operation of ['addition','subtraction','multiplication','division']){
      for(let round=0;round<100;round++){
        const used=new Set();
        for(let i=0;i<10;i++){
          const q=context.generateArithmeticQuestion(operation,difficulty,used);
          assert.equal(used.size,i+1);
          assert.ok(Number.isInteger(q.answer)&&q.answer>=0);
          if(operation==='addition'){assert.equal(q.answer,q.a+q.b);assert.ok(q.answer<=limit);}
          if(operation==='subtraction'){assert.equal(q.answer,q.a-q.b);assert.ok(q.a<=limit&&q.b<=q.a);}
          if(operation==='multiplication'){
            const min=difficulty==='hard'?2:0;
            assert.equal(q.answer,q.a*q.b);
            assert.ok(q.a>=min&&q.a<=factor&&q.b>=min&&q.b<=factor);
            assert.equal(q.key,`multiplication:${Math.min(q.a,q.b)}:${Math.max(q.a,q.b)}`);
          }
          if(operation==='division'){assert.ok(q.b>=1&&q.b<=factor);assert.equal(q.a/q.b,q.answer);assert.ok(q.answer<=factor);}
        }
      }
    }
  }
});

test('generation remains bounded and unique with a constant random source',()=>{
  const {context}=game();
  vm.runInContext('Math.random=()=>0',context);
  for(const operation of ['addition','subtraction','multiplication','division']){
    const used=new Set();
    for(let i=0;i<10;i++) context.generateArithmeticQuestion(operation,'easy',used);
    assert.equal(used.size,10);
  }
});

test('mixed rounds contain two or three of each operation',()=>{
  const g=game();
  for(let i=0;i<100;i++){
    g.start('mixed');
    const counts={};
    for(const op of g.state.arithmeticSchedule) counts[op]=(counts[op]||0)+1;
    assert.equal(g.state.arithmeticSchedule.length,10);
    assert.equal(Object.keys(counts).length,4);
    assert.ok(Object.values(counts).every(count=>count===2||count===3));
  }
});

test('number pad handles zero, clear, backspace and the four-digit limit',()=>{
  const g=game(); g.start();
  g.context.checkArithmeticAnswer();
  assert.equal(g.state.arithmeticAttempts,0);
  assert.match(g.el('arithmetic-feedback').textContent,/Enter your answer/);
  for(const key of ['0','0','1','2','3','4','5']) g.context.enterArithmeticKey(key);
  assert.equal(g.el('arithmetic-answer').value,'1234');
  g.context.enterArithmeticKey('backspace');
  assert.equal(g.el('arithmetic-answer').value,'123');
  for(const key of ['.','-','e','+']) g.context.enterArithmeticKey(key);
  assert.equal(g.el('arithmetic-answer').value,'123');
  g.context.enterArithmeticKey('clear');
  assert.equal(g.el('arithmetic-answer').value,'');
  vm.runInContext('Math.random=()=>0',g.context);
  g.start('multiplication');
  g.state.arithmeticQuestion={operation:'multiplication',a:0,b:5,answer:0};
  assert.equal(g.state.arithmeticQuestion.answer,0);
  g.answer(0);
  assert.equal(g.state.arithmeticScore,10);
});

test('first and second attempts award 10 and 5 marks; two errors reveal the answer',()=>{
  const g=game(); g.start();
  g.context.nextArithmeticQuestion();
  assert.equal(g.state.arithmeticIndex,0);
  g.answer(g.state.arithmeticQuestion.answer);
  assert.equal(g.state.arithmeticScore,10);
  assert.ok(g.keys.every(key=>key.disabled));
  g.answer(g.state.arithmeticQuestion.answer);
  assert.equal(g.state.arithmeticScore,10);
  g.context.nextArithmeticQuestion();
  assert.ok(g.keys.every(key=>!key.disabled));
  g.answer(9999);
  assert.equal(g.el('arithmetic-answer').value,'');
  assert.equal(g.state.arithmeticResolved,false);
  g.answer(g.state.arithmeticQuestion.answer);
  assert.equal(g.state.arithmeticScore,15);
  g.context.nextArithmeticQuestion();
  g.answer(9999);g.answer(9999);
  assert.equal(g.state.arithmeticWrongCount,1);
  assert.equal(g.state.arithmeticCorrectCount,2);
  assert.equal(g.state.arithmeticScore,15);
  assert.ok(g.el('arithmetic-feedback').textContent.includes('= '+g.state.arithmeticQuestion.answer));
  assert.equal(g.el('arithmetic-progress').attributes['aria-valuenow'],'3');
});

test('complete rounds save one result and replay resets the game',()=>{
  const g=game();g.start('mixed','hard');
  const facts=new Set();
  for(let i=0;i<10;i++){
    const q=g.state.arithmeticQuestion;
    if(q.operation==='multiplication'){
      assert.ok(q.a>=2&&q.b>=2);
      const key=[Math.min(q.a,q.b),Math.max(q.a,q.b)].join(':');
      assert.ok(!facts.has(key));
      facts.add(key);
    }
    g.answer(q.answer);
    g.context.nextArithmeticQuestion();
  }
  assert.ok(facts.size>=2);
  assert.equal(g.el('stat-score').textContent,'100/100');
  assert.equal(g.el('stat-correct').textContent,10);
  assert.equal(g.records.length,1);
  assert.equal(g.records[0].gameMode,'arithmetic-practice');
  assert.equal(g.records[0].maxScore,100);
  assert.equal(g.el('arithmetic-progress-fill').style.width,'100%');
  g.context.showArithmeticResults();g.context.nextArithmeticQuestion();
  assert.equal(g.records.length,1);
  const oldUsed=g.state.arithmeticUsed;
  g.el('btn-result-1').onclick();
  assert.equal(g.state.arithmeticScore,0);
  assert.equal(g.state.arithmeticIndex,0);
  assert.equal(g.state.arithmeticUsed.size,1);
  assert.notEqual(g.state.arithmeticUsed,oldUsed);
  assert.equal(g.state.arithmeticFinished,false);
  assert.equal(g.state.arithmeticDifficulty,'hard');
  assert.equal(g.state.arithmeticOperation,'mixed');
});

test('keyboard respects quit modal, modifiers and inactive screens',()=>{
  const g=game();g.start();
  assert.equal(g.key('7'),true);
  assert.equal(g.el('arithmetic-answer').value,'7');
  g.key('8',{ctrlKey:true});g.key('9',{repeat:true});
  assert.equal(g.el('arithmetic-answer').value,'7');
  g.key('Backspace');assert.equal(g.el('arithmetic-answer').value,'');
  g.context.quitArithmeticGame();
  g.key('4');g.key('Enter');
  assert.equal(g.el('arithmetic-answer').value,'');
  assert.equal(g.state.arithmeticAttempts,0);
  g.context.closeQuitModal();
  for(const digit of String(g.state.arithmeticQuestion.answer)) g.key(digit);
  g.key('Enter');assert.equal(g.state.arithmeticScore,10);
  g.context.goTo('welcome');g.key('5');
  assert.equal(g.state.arithmeticScore,10);
});

test('early exit counts completed questions; quitting before answering saves nothing',()=>{
  const g=game();g.start();
  g.context.quitArithmeticGame();g.context.confirmQuitNow();
  assert.equal(g.records.length,0);
  assert.ok(g.el('screen-welcome').classList.contains('active'));
  g.start();g.answer(g.state.arithmeticQuestion.answer);g.context.nextArithmeticQuestion();
  g.answer(9999);
  g.context.quitArithmeticGame();g.context.confirmQuitNow();
  assert.equal(g.records.length,1);
  assert.equal(g.records[0].maxScore,10);
  assert.equal(g.records[0].correct,1);
  assert.equal(g.records[0].incorrect,0);
  assert.equal(g.el('stat-score').textContent,'10/10');
});

test('random addition and subtraction are not skewed toward zero operands',()=>{
  const g=game();
  vm.runInContext('let randomSeed=12345; Math.random=()=>((randomSeed=(Math.imul(randomSeed,1664525)+1013904223)>>>0)/4294967296)',g.context);
  for(const operation of ['addition','subtraction']){
    let zeroOperands=0;
    for(let i=0;i<2000;i++){
      const q=g.context.generateArithmeticQuestion(operation,'hard',new Set());
      if(q.a===0||q.b===0) zeroOperands++;
    }
    assert.ok(zeroOperands<100,operation+' generated '+zeroOperands+'/2000 questions with a zero operand');
  }
});

test('student profile fields keep their keyboard input during a game',()=>{
  const g=game();g.start();
  g.el('wa-profile-modal').classList.add('open');
  assert.equal(g.key('7',{target:g.el('wa-nickname')}),false);
  assert.equal(g.el('arithmetic-answer').value,'');
  g.el('wa-profile-modal').classList.remove('open');
  g.key('7');
  assert.equal(g.el('arithmetic-answer').value,'7');
});

test('easy generators cover every valid equation and stop when exhausted',()=>{
  const {context}=game();
  vm.runInContext('Math.random=()=>0',context);
  for(const [operation,total] of [['addition',231],['subtraction',231],['multiplication',21],['division',30]]){
    const used=new Set();
    for(let i=0;i<total;i++){
      const q=context.generateArithmeticQuestion(operation,'easy',used);
      assert.ok(q.a>=0&&q.b>=0&&q.answer>=0);
      if(operation==='addition') assert.equal(q.a+q.b,q.answer);
      if(operation==='subtraction') assert.equal(q.a-q.b,q.answer);
      if(operation==='multiplication') assert.equal(q.a*q.b,q.answer);
      if(operation==='division') assert.equal(q.a/q.b,q.answer);
    }
    assert.equal(used.size,total);
    assert.throws(()=>context.generateArithmeticQuestion(operation,'easy',used),/No unused arithmetic questions/);
  }
});

test('every operation and level completes with correct, retried and incorrect answers',()=>{
  const g=game();
  for(const operation of ['addition','subtraction','multiplication','division','mixed']){
    for(const difficulty of ['easy','medium','hard']){
      for(const outcome of ['correct','retry','incorrect']){
        g.start(operation,difficulty);
        for(let i=0;i<10;i++){
          assert.ok(g.el('screen-arithmetic-game').classList.contains('active'));
          assert.equal(g.el('arithmetic-counter').textContent,'Q '+(i+1)+'/10');
          if(outcome!=='correct') g.answer(9999);
          g.answer(outcome==='incorrect'?9999:g.state.arithmeticQuestion.answer);
          g.context.nextArithmeticQuestion();
        }
        const result=g.records.at(-1);
        assert.equal(result.score,outcome==='correct'?100:outcome==='retry'?50:0);
        assert.equal(result.correct,outcome==='incorrect'?0:10);
        assert.equal(result.incorrect,outcome==='incorrect'?10:0);
        assert.equal(result.maxScore,100);
        assert.ok(g.el('screen-results').classList.contains('active'));
        g.el('btn-result-2').onclick();
        assert.ok(g.el('screen-arithmetic-operation').classList.contains('active'));
      }
    }
  }
  assert.equal(g.records.length,45);
});

test('generation boundaries and the largest possible answer fit the numpad',()=>{
  const g=game();
  vm.runInContext('Math.random=()=>1-Number.EPSILON',g.context);
  for(const [difficulty,limit,factor] of [['easy',20,5],['medium',100,10],['hard',1000,12]]){
    for(const operation of ['addition','subtraction','multiplication','division']){
      const used=new Set();
      // Leave just the largest fact available to check it remains reachable
      // even when the generator normally favours less-practised numbers.
      if(operation==='multiplication')for(let a=difficulty==='hard'?2:0;a<=factor;a++)for(let b=a;b<=factor;b++){
        if(a!==factor||b!==factor)used.add(operation+':'+a+':'+b);
      }
      if(operation==='division')for(let divisor=1;divisor<=factor;divisor++)for(let answer=0;answer<=factor;answer++){
        if(divisor!==factor||answer!==factor)used.add(operation+':'+(divisor*answer)+':'+divisor);
      }
      const q=g.context.generateArithmeticQuestion(operation,difficulty,used);
      const expected=operation==='addition'?limit:operation==='subtraction'?0:operation==='multiplication'?factor*factor:factor;
      assert.equal(q.answer,expected);
    }
  }
  g.start('addition','hard');
  g.answer(1000);
  assert.equal(g.el('arithmetic-answer').value,'1000');
  assert.equal(g.state.arithmeticScore,10);
});

test('screen routes, inline function handlers and local image references resolve',()=>{
  const g=game();
  for(const route of html.matchAll(/\bgoTo\(["']([a-z-]+)["']\)/g)) g.el('screen-'+route[1]);
  const markup=html.replace(/<script(?:\s[^>]*)?>[\s\S]*?<\/script>/g,'');
  const arithmeticMarkup=markup.slice(markup.indexOf('<!-- ARITHMETIC: OPERATION SELECT -->'),markup.indexOf('<!-- MATH: LANGUAGE SELECT -->'));
  for(const handler of arithmeticMarkup.matchAll(/\bon(?:click|keydown)="([^"]+)"/g)){
    for(const call of handler[1].matchAll(/\b([a-zA-Z_$][\w$]*)\(/g)){
      if(call[1]==='if') continue;
      assert.ok(typeof g.context[call[1]]==='function'||['openStudentPanel','closeStudentPanel','openLeaderboardPanel'].includes(call[1]),'Missing handler: '+call[1]);
    }
  }
  for(const asset of markup.matchAll(/\bsrc="(assets\/[^"?]+)"/g)){
    assert.ok(fs.existsSync(path.join(__dirname,'..',asset[1])),'Missing asset: '+asset[1]);
  }
});

test('the actual arithmetic game reports completion through the Lumvee bridge',()=>{
  for(const operation of ['addition','subtraction','multiplication','division','mixed']){
    for(const difficulty of ['easy','medium','hard']){
      const g=game(),messages=[];
      Object.assign(g.context,{
        location:{search:'?game=arithmetic-practice&entry=1'},
        parent:{postMessage:data=>messages.push(data)},URLSearchParams,addEventListener(){}
      });
      g.document.querySelector=()=>g.el('screen-results');
      vm.runInContext(fs.readFileSync(path.join(__dirname,'../js/lumvee-bridge.js'),'utf8'),g.context);
      assert.equal(messages[0].type,'ready');
      g.start(operation,difficulty);
      for(let i=0;i<10;i++){
        g.answer(9999);g.answer(g.state.arithmeticQuestion.answer);g.context.nextArithmeticQuestion();
      }
      const result=messages.at(-1);
      assert.equal(result.type,'entry-result');
      assert.equal(result.score,50);
      assert.equal(result.completed,true);
      assert.equal(result.tier,difficulty);
      assert.equal(result.language,'en');
      assert.equal(messages.filter(m=>m.type==='entry-result').length,1);
    }
  }
});

test('every multiplication factor and division divisor/answer receives even round coverage',()=>{
  const {context}=game();
  vm.runInContext('let coverageSeed=7829;Math.random=()=>((coverageSeed=(Math.imul(coverageSeed,1664525)+1013904223)>>>0)/4294967296)',context);
  for(const [difficulty,factor] of [['easy',5],['medium',10],['hard',12]]){
    for(const operation of ['multiplication','division']){
      const sequences=new Set();
      for(let round=0;round<200;round++){
        const used=new Set(),numbers=Array(factor+1).fill(0),answers=Array(factor+1).fill(0),keys=[];
        for(let i=0;i<10;i++){
          const q=context.generateArithmeticQuestion(operation,difficulty,used);keys.push(q.key);
          if(operation==='multiplication'){numbers[q.a]++;numbers[q.b]++;}
          else{numbers[q.b]++;answers[q.answer]++;}
        }
        const balanced=counts=>assert.ok(Math.max(...counts)-Math.min(...counts)<=1,
          difficulty+'/'+operation+' coverage: '+counts.join(','));
        balanced(operation==='division'?numbers.slice(1):numbers.slice(difficulty==='hard'?2:0));
        if(operation==='division')balanced(answers);
        assert.equal(used.size,10);
        sequences.add(keys.join('|'));
      }
      assert.ok(sequences.size>190,'balanced rounds must retain random questions and ordering');
    }
  }
});

test('mixed practice balances each arithmetic operation independently',()=>{
  const {context}=game();
  for(const [difficulty,factor] of [['easy',5],['medium',10],['hard',12]])for(let round=0;round<50;round++){
    const used=new Set(),multiply=Array(factor+1).fill(0),divide=Array(factor).fill(0),quotients=Array(factor+1).fill(0);
    for(const operation of ['addition','multiplication','division','subtraction','division','multiplication','addition','multiplication','subtraction','division']){
      const q=context.generateArithmeticQuestion(operation,difficulty,used);
      if(operation==='multiplication'){multiply[q.a]++;multiply[q.b]++;}
      if(operation==='division'){divide[q.b-1]++;quotients[q.answer]++;}
    }
    for(const counts of [multiply.slice(difficulty==='hard'?2:0),divide,quotients])assert.ok(Math.max(...counts)-Math.min(...counts)<=1,counts.join(','));
    assert.equal(used.size,10);
  }
});

test('multiplication keeps every allowed fact, but counts reversed operands as one',()=>{
  const g=game();
  for(const [difficulty,min,max,total] of [['easy',0,5,21],['medium',0,10,66],['hard',2,12,66]]){
    const used=new Set(),pairs=new Set();
    for(let i=0;i<total;i++){
      const {a,b}=g.context.generateArithmeticQuestion('multiplication',difficulty,used);
      const low=Math.min(a,b),high=Math.max(a,b);
      assert.ok(low>=min&&high<=max);
      assert.ok(!pairs.has(low+':'+high));
      pairs.add(low+':'+high);
    }
    assert.equal(pairs.size,total);
    assert.throws(()=>g.context.generateArithmeticQuestion('multiplication',difficulty,used),/No unused arithmetic questions/);
  }
  g.context.pickArithmeticOperation('multiplication');
  assert.match(g.el('arithmetic-difficulty-grid').children[2].innerHTML,/Factors from 2 to 12/);
});

test('one action stays by the keypad and a retry coaches without giving away the current equation',()=>{
  const markup=html.slice(html.indexOf('class="arithmetic-numpad"'),html.indexOf('<!-- MATH: LANGUAGE SELECT -->'));
  assert.ok(markup.indexOf('arithmetic-actions') < markup.indexOf('id="arithmetic-feedback"'));
  const g=game();
  for(const [operation,tip] of [['addition',/count on/],['subtraction',/count back/],['multiplication',/equal groups/],['division',/groups fit/]]){
    g.start(operation,'easy');
    const q=g.state.arithmeticQuestion;
    assert.equal(g.el('btn-arithmetic-check').hidden,false);
    assert.equal(g.el('arithmetic-feedback').textContent,'');
    g.answer(9999);
    assert.match(g.el('arithmetic-feedback').textContent,tip);
    assert.match(g.el('arithmetic-feedback').textContent,/1 try left · 5 marks/);
    assert.ok(!g.el('arithmetic-feedback').textContent.includes('= '+q.answer));
    assert.equal(g.el('btn-arithmetic-check').hidden,false);
    g.answer(9999);
    assert.ok(g.el('arithmetic-feedback').textContent.includes('= '+q.answer));
    assert.equal(g.el('btn-arithmetic-check').hidden,true);
    assert.equal(g.el('btn-arithmetic-next').style.display,'');
    g.context.nextArithmeticQuestion();
    assert.equal(g.el('btn-arithmetic-check').hidden,false);
  }
});
