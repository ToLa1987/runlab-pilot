const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {CircuitSession,restoreCircuit,validateCircuitDraft} = require('./circuit.js');

const draftKey = 'fitnesslab-circuit-draft-v1';
const historyKey = 'athletilab-fitness-history';
const data = new Map();
const read = key => JSON.parse(data.get(key) ?? 'null');
const program = {
  id:'CIR-001',title:'Testzirkel',category:'Kraft',
  steps:[{name:'Halten',id:'FIT-003',seconds:10},{name:'Kniebeugen',id:'FIT-002',reps:3}]
};

function boot(){
  let now=0;
  let failHistory=false;
  const elements=new Map();
  const events=new Map();
  const timers=new Map();
  let nextTimer=0;
  class Element {
    constructor(){this.children=[];this.dataset={};this.value='';const classes=new Set();this.classList={add:(...names)=>names.forEach(n=>classes.add(n)),contains:n=>classes.has(n)};}
    querySelector(selector){return this.children.find(c=>'.'+c.className===selector)||null;}
    append(...children){
      this.children.push(...children);
      if(this.value==='' && children[0]?.value!==undefined)this.value=children[0].value;
    }
    replaceChildren(){this.children=[];this.value='';}
    click(){if(!this.disabled&&!this.hidden)this.onclick?.();}
    focus(){}
    scrollIntoView(){}
  }
  function el(id){
    if(!elements.has(id))elements.set(id,new Element());
    return elements.get(id);
  }
  const listen=(name,callback)=>events.set(name,callback);
  const document={
    hidden:false,
    body:{classList:{toggle(){}}},
    getElementById:id=>el(id.slice(3)),
    createElement:()=>new Element(),
    createTextNode:text=>({text}),
    addEventListener:listen
  };
  vm.runInNewContext(fs.readFileSync('circuit-ui.js','utf8'),{
    document,window:{confirm:()=>true,addEventListener:listen,TrainingMode:{clock:seconds=>Math.floor(Math.round(seconds)/60)+':'+String(Math.round(seconds)%60).padStart(2,'0'),confirmEnd:action=>action()}},navigator:{},state:'idle',
    Option:class Option { constructor(label,value){ this.value=String(value); } },
    performance:{now:()=>now},
    setInterval(callback){timers.set(++nextTimer,callback);return nextTimer;},
    clearInterval:id=>timers.delete(id),
    localStorage:{
      getItem:key=>data.get(key)??null,
      setItem(key,value){if(key===historyKey&&failHistory)throw Error('quota');data.set(key,value);},
      removeItem:key=>data.delete(key)
    },
    CircuitSession,restoreCircuit,validateCircuitDraft,FitnessPrograms:[program],
    circuitSetNumbers:require('./circuit.js').circuitSetNumbers,
    FitnessLevels:{recommended:()=>1,available:()=>[1,2],build:(p,level)=>({...p,level})},
    FitnessVoice:{say(){},cancel(){}},fitnessExercises:[],setFitnessImage(){},fitnessWarning(){},
    TrainingContext:{clear(){},consume:()=>({source:'EXTRA'})},
    DailyPlan:{key:()=>'2026-12-02'},
    FitnessCompletion:require('./completion.js'),TrainingMode:{clock:seconds=>Math.floor(Math.round(seconds)/60)+':'+String(Math.round(seconds)%60).padStart(2,'0'),confirmEnd:action=>action()}
  });
  return {
    el,
    click:id=>el(id).click(),
    advance(milliseconds){
      for(let elapsed=0;elapsed<milliseconds;elapsed+=100){
        now+=Math.min(100,milliseconds-elapsed);
        for(const tick of timers.values())tick();
      }
    },
    event(name){
      if(name==='visibilitychange')document.hidden=true;
      events.get(name)();
    },
    failWrites(){failHistory=true;}
  };
}

let app=boot();
app.el('level').value='2';
app.el('level').onchange();
app.click('start');
assert.equal(read(draftKey).session.phase,'work');
app.advance(2350);
app.event('pagehide');
assert.equal(read(draftKey).level,2);
assert.ok(Math.abs(read(draftKey).session.remaining-7.65)<1e-8);
app=boot();
assert.equal(app.el('start').disabled,true);
app.click('restore');
assert.equal(app.el('phase').textContent,'Unterbrochen');
assert.equal(app.el('count').textContent,'0:08');
app.advance(900);
assert.equal(app.el('count').textContent,'0:08');
app.click('resume');
app.advance(7700);
app.click('ready');
app.click('hit');
assert.equal(read(draftKey).session.count,1);
app.event('visibilitychange');
app=boot();
app.click('restore');
assert.equal(app.el('count').textContent,'1 / 3');
app.click('resume');
app.click('hit');
app.advance(1000);
app.failWrites();
app.click('hit');
assert.equal(read(historyKey),null);
assert.equal(read(draftKey).status,'completed');
const ended=read(draftKey).ended;
assert.equal(app.el('completion-retry').hidden,false);

// A reload after failed history write still offers the finished record for saving.
app=boot();
assert.match(app.el('restore').textContent,/Zirkelabschluss/);
app.click('restore');
assert.equal(read(historyKey).length,1);
assert.equal(read(historyKey)[0].level,2);
assert.equal(read(historyKey)[0].ended,ended);
assert.equal(read(historyKey)[0].steps[1].repetitions,3);
assert.equal(read(draftKey),null);
app.click('completion-retry');
assert.equal(read(historyKey).length,1);

data.clear();
app=boot();
app.click('start');
assert.equal(read(draftKey).session.phase,'work');
app.click('skip');
app.failWrites();
app.click('stop');
assert.equal(read(draftKey).status,'aborted');
assert.equal(app.el('completion-retry').hidden,false);
app=boot();
app.click('restore');
assert.equal(read(historyKey)[0].status,'aborted');
assert.equal(read(historyKey)[0].steps[0].skipped,true);
console.log('Circuit UI: timed and repetition reload, failed save and restart retry passed');
