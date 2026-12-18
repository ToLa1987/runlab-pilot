const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const data = new Map();
const draftKey = 'runlab-draft';
const historyKey = 'runlab-history';
const reportKey = 'runlab-pilot-last';
const load = key => JSON.parse(data.get(key) ?? 'null');

function boot(){
  let now = 0;
  let wall = 1796202000000;
  let gps;
  let gpsError;
  let failKey;
  const elements = new Map();
  const listeners = new Map();
  const intervals = [];
  const writes = [];
  const events = [];
  function listen(name, callback){
    if(!listeners.has(name))listeners.set(name,[]);
    listeners.get(name).push(callback);
  }
  class Element {
    constructor(id) {
      this.id = id;
      this.children = [];
      this.dataset = {};
      this.attrs = new Map();
      this.classList = { remove() {}, add() {} };
      this.style = { setProperty() {} };
    }
    append(...children) { this.children.push(...children); }
    replaceChildren() { this.children = []; }
    after(...children) { this.children.push(...children); }
    remove() {}
    click() { if(!this.disabled)this.onclick?.(); }
    addEventListener() {}
    querySelectorAll() { return []; }
    setAttribute(name,value) { this.attrs.set(name,value); }
    getAttribute(name) { return this.attrs.get(name); }
  }
  function el(id){
    if(!elements.has(id))elements.set(id,new Element(id));
    return elements.get(id);
  }
  const tabs = ['home','training'].map(id=>{
    const button = el('tab-'+id);
    button.dataset.tab = id;
    button.setAttribute('aria-selected',String(id==='home'));
    return button;
  });
  const panels = ['home','training'].map(el);
  const modes=['fitness','pilot','free'].map(mode=>{const b=el('pick-'+mode);b.dataset.mode=mode;return b;});
  const document = {
    body: new Element("body"),
    hidden: false,
    getElementById: el,
    createElement: tag => new Element(tag),
    addEventListener: listen,
    querySelectorAll: selector => selector==='.panel'?panels:selector==='[data-mode]'?modes:tabs,
    querySelector: () => tabs.find(tab=>tab.attrs.get('aria-selected')==='true')
  };
  const ctx = vm.createContext({
    document,
    window: { addEventListener:listen, dispatchEvent:event=>events.push(event.type) },
    navigator: { geolocation:{
      watchPosition(callback,error){ gps=callback;gpsError=error;return 0; },
      clearWatch(){ gps=null; }
    }},
    isSecureContext: true,
    cancelAnimationFrame(){},
    performance: { now:()=>now },
    Date: class TestDate extends Date {
      constructor(...args){ super(...(args.length?args:[wall])); }
      static now(){ return wall; }
    },
    localStorage: {
      getItem: key=>data.get(key)??null,
      setItem(key,value){
        if(key===failKey)throw Error('quota');
        writes.push(key);
        data.set(key,value);
      },
      removeItem: key=>data.delete(key)
    },
    setInterval(callback,ms){ intervals.push({callback,ms}); },
    Event: class Event { constructor(type){ this.type=type; } },
    renderAnalysis(){}, renderProgress(){}, initProgress(){},
    RunPrograms: {list:[{id:'RL-P001', name:'Testlauf'}],get:id=>({id})},
    CleanRun: {...require("./clean-run.js"),level:()=>1,plan:p=>({...p,phases:[{unit:'seconds',value:1,speech:'Laufen'}]})},
    RunningCoach: {create:()=>({cue(){}}),start:()=>'',finish:()=>''}
  });
  el('runProgram').value='RL-P001';
  for(const file of ['training.js','pilot-engine.js','pilot-gps.js','pilot-report.js','pilot-voice.js','session-feedback.js','app.js','pilot-ui.js','navigation.js']){
    vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
  }
  return {
    el, writes, events,
    get state(){return vm.runInContext('state',ctx);},
    get tab(){return document.querySelector().dataset.tab;},
    get watching(){return !!gps;},
    callback(){return gps;},
    error(){gpsError({message:"Test"});},
    freeze(){for(const callback of listeners.get("freeze"))callback();},
    advance(ms){now+=ms;wall+=ms;},
    changeClock(ms){wall+=ms;},
    sample(lon){gps({timestamp:wall,coords:{latitude:48,longitude:lon,accuracy:4,speed:3}});},
    tick(ms){for(const i of intervals)if(i.ms===ms)i.callback();},
    hide(){document.hidden=true;for(const callback of listeners.get('visibilitychange'))callback();},
    pagehide(){for(const callback of listeners.get('pagehide'))callback();},
    failOn(key){failKey=key;}
  };
}

let app=boot();
app.el('start').click();
assert.equal(load(draftKey).elapsed,0);
app.sample(9);
app.advance(2000);
app.sample(9.00008);
app.changeClock(3600000);
app.el('pause').click();
assert.equal(app.state,'paused');
assert.equal(app.watching,false);
assert.equal(load(draftKey).elapsed,2000);
assert.ok(load(draftKey).meters>5);
app=boot();
assert.equal(app.tab,'training');
assert.equal(app.el('training').hidden,false);
assert.equal(app.state,'paused');
assert.equal(app.watching,false);
app.el('pause').click();
app.advance(1450);
app.hide();
assert.equal(load(draftKey).elapsed,3450);
assert.equal(app.state,'paused');
assert.equal(app.watching,false);
const hiddenGaps=load(draftKey).gaps;
app.pagehide();
assert.equal(load(draftKey).gaps,hiddenGaps);
app.el('pause').click();
app.advance(550);
app.pagehide();
assert.equal(app.state,'paused');
assert.equal(load(draftKey).elapsed,4000);
app.el('stop').click();
assert.equal(load(historyKey)[0].seconds,4);
assert.equal(load(draftKey),null);

data.clear();
app=boot();
app.el('pilotStart').click();
app.advance(1000);
app.failOn(historyKey);
app.tick(250);
assert.equal(app.state,'paused');
assert.equal(load(historyKey),null);
assert.equal(load(reportKey),null);
assert.equal(app.el('runProgram').disabled,true);
app.el('pause').click();
assert.equal(app.state,'paused');
app.failOn(null);
app.el('stop').click();
assert.equal(app.state,'idle');
const {phasePlan,...guidedMeta}=load(historyKey)[0].guided;assert.deepEqual(guidedMeta,{id:'RL-P001',completed:true,level:1});assert.ok(phasePlan.length>0);
assert.equal(app.writes.filter(key=>key===historyKey).length,1);
assert.ok(load(reportKey).completed);
assert.deepEqual(app.events,['clean-run-saved']);
app.el('stop').click();
assert.equal(load(historyKey).length,1);
console.log('GPS UI: immediate checkpoint, paused reload, monotonic timing and guided save retry passed');

data.clear();
app=boot();
app.el('pilotStart').click();
app.advance(400);
app.tick(250);
app.pagehide();
assert.equal(load(draftKey).guidedProgram,'RL-P001');
assert.equal(load(draftKey).guided.progress,0.4);
app=boot();
assert.equal(app.state,'paused');
assert.match(app.el('status').textContent,/Geführter Lauf wiederhergestellt/);
assert.equal(app.el('pilotCount').textContent,'Abschnitt 1 / 1');
assert.equal(app.el('pilotGroup').textContent,'Aufwärmen');
assert.equal(app.el('pilotProgress').value,0.4);
assert.equal(app.el('mode-pilot').hidden,false);
assert.equal(app.el('runControls').hidden,false);
assert.equal(app.watching,false);
app.advance(1500);
app.el('pause').click();
app.advance(650);
app.tick(250);
assert.equal(load(historyKey)[0].guided.completed,true);
assert.equal(load(historyKey)[0].seconds,1.05);
console.log('GPS UI: guided progress survives a reload while paused');

data.clear();
app=boot();
app.el('pilotStart').click();
const older=load(draftKey);
delete older.guided;
data.set(draftKey,JSON.stringify(older));
app=boot();
assert.match(app.el('status').textContent,/als freier Lauf/);

const Pilot=require('./pilot-engine.js');
const safetyPlan=[
  {unit:'meters',value:100,speech:'Laufen'},
  {unit:'confirm',speech:'Fläche prüfen'},
  {unit:'seconds',value:10,speech:'Seitwärts',area:true},
  {unit:'seconds',value:60,speech:'Auslaufen'}
];
const engine=new Pilot.Engine(safetyPlan);
engine.step(0,39.5);
assert.equal(Pilot.restore(safetyPlan,engine.id,engine).progress,39.5);
engine.step(0,60.5);
assert.equal(Pilot.restore(safetyPlan,engine.id,engine).phase.unit,'confirm');
engine.confirm(false);
engine.step(2.5,0);
const alternative=Pilot.restore(safetyPlan,engine.id,engine);
assert.equal(alternative.phase.speech,'Locker vorwärts gehen oder traben');
assert.equal(alternative.progress,2.5);
assert.equal(Pilot.restore(safetyPlan,engine.id,{...engine,progress:99}),null);
console.log('Guided restart: distance, confirmation and substitute phase passed');

// V2.23.0: old watch callbacks, GPS error, freeze and recovery.
data.clear();
app=boot();app.el('start').click();app.sample(9);app.advance(2000);app.sample(9.00008);
const old=app.callback();app.error();const before=load(draftKey).meters;
app.advance(2000);app.sample(9.001);app.tick(3000);assert.equal(load(draftKey).meters,before);
app.freeze();assert.equal(app.state,'paused');app.el('pause').click();
old({timestamp:1796202005000,coords:{latitude:48,longitude:9.002,accuracy:4,speed:3}});
app.advance(2000);app.sample(9.003);app.tick(3000);assert.equal(load(draftKey).meters,before);
app.advance(16000);app.tick(500);assert.equal(load(draftKey).meters,before);
console.log('GPS interruption tests passed');
