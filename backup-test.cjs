const assert=require('node:assert/strict'),B=require('./backup.js');
function store(data={}){return {getItem:k=>data[k]??null,setItem:(k,v)=>{data[k]=v},removeItem:k=>delete data[k]};}
const r={started:'2026-11-30T12:00:00Z',meters:100,seconds:30,points:[]};const a=store({'runlab-history':JSON.stringify([r]),'runlab-cloud-session':'secret','runlab-player':'Test'}),text=B.exportData(a);assert(!text.includes('secret'));const b=store({'runlab-history':JSON.stringify([{...r,meters:200}])});B.restore(b,text);assert.equal(JSON.parse(b.getItem('runlab-history')).length,1);assert.equal(JSON.parse(b.getItem('runlab-history'))[0].meters,200);assert.equal(b.getItem('runlab-player'),'Test');assert.equal(B.restore(b,text),0);assert.throws(()=>B.parse('{"format":"Fitness-Lab","version":1,"created":"2026-11-30","data":{"runlab-cloud-session":"x"}}'));assert.throws(()=>B.parse('broken'));const c=store();const original=c.setItem;c.setItem=(k,v)=>{if(k==='runlab-player')throw Error('quota');original(k,v)};assert.throws(()=>B.restore(c,text));assert.equal(c.getItem('runlab-history'),null);console.log('Backup checks passed');

const adaptiveKey = 'fitnesslab-adaptive-v1';
const draft = {
  id: 'ongoing', date: '2026-12-02', extra: true, started: 1796202000000,
  phase: 'exercise', ids: ['FIT-006'], index: 0, done: 0, answers: [],
  targets: {'FIT-006': 15}, activeMs: 18000,
  timer: {phase: 'exercise', index: 0, side: 2, remainingMs: 12000}
};
const adaptive = (fields={}) => ({levels: {}, sessions: [], ...fields});
const saveTo = (fields, extra={}) => store({[adaptiveKey]: JSON.stringify(adaptive(fields)), ...extra});
const enclosing = data => JSON.stringify({format:'Fitness-Lab',version:1,created:'2026-12-02',data});
const readAdaptive = storage => JSON.parse(storage.getItem(adaptiveKey));
const withDraft = B.exportData(saveTo({draft}));
const target = store();
assert.equal(B.restore(target, withDraft), 1);
assert.deepEqual(readAdaptive(target).draft.timer, draft.timer);
assert.equal(B.restore(target, withDraft), 0);
const own = saveTo({draft: {...draft, id: 'local'}});
B.restore(own, withDraft);
assert.equal(readAdaptive(own).draft.id, 'local');
B.restore(own, B.exportData(saveTo({})));
assert.equal(readAdaptive(own).draft.id, 'local');
const finished = {id: draft.id, date: draft.date, extra: true, done: 1, total: 1, seconds: 30, answers: []};
const alreadyFinished = saveTo({sessions:[finished]});
B.restore(alreadyFinished, withDraft);
assert.equal(readAdaptive(alreadyFinished).draft, undefined);
for(const invalid of [
  {...draft,ids:['FIT-121']}, {...draft,phase:'rest'},
  {...draft,timer:{...draft.timer,index:1}}, {...draft,timer:{...draft.timer,side:3}},
  {...draft,timer:{...draft.timer,remainingMs:15001}}
]){
  assert.throws(()=>B.parse(enclosing({[adaptiveKey]:JSON.stringify(adaptive({draft:invalid}))})));
}

const rollback = saveTo({draft});
const originalAdaptive = rollback.getItem(adaptiveKey);
const write = rollback.setItem;
rollback.setItem = (key,value)=>{
  if(key==='runlab-player')throw Error('quota');
  write(key,value);
};
const incoming = B.exportData(saveTo({sessions:[finished]}, {'runlab-player':'Test'}));
assert.throws(()=>B.restore(rollback,incoming), /Änderungen zurückgenommen/);
assert.equal(rollback.getItem(adaptiveKey),originalAdaptive);
assert.equal(rollback.getItem('runlab-player'),null);
console.log('Draft roundtrip, validation, merge and exact rollback passed');

const circuitKey='fitnesslab-circuit-draft-v1';
const circuitProgram=require('./programs.js')[0];
const {CircuitSession}=require('./circuit.js');
const circuitSession=new CircuitSession(circuitProgram.steps);
circuitSession.start();
circuitSession.tick(1.25);
const circuitDraft={
  id:circuitProgram.id,level:1,started:'2026-12-02T18:00:00Z',
  plan:JSON.stringify(circuitProgram.steps),session:circuitSession
};
const circuitBackup=B.exportData(store({[circuitKey]:JSON.stringify(circuitDraft)}));
const newDevice=store();
assert.equal(B.restore(newDevice,circuitBackup),1);
assert.equal(JSON.parse(newDevice.getItem(circuitKey)).session.remaining,circuitSession.remaining);assert.equal(circuitSession.remaining,circuitProgram.steps[0].seconds-1.25);
assert.equal(B.restore(newDevice,circuitBackup),0);
const ownCircuit={...circuitDraft,started:'2026-12-02T19:00:00Z'};
const ownDevice=store({[circuitKey]:JSON.stringify(ownCircuit)});
B.restore(ownDevice,circuitBackup);
assert.equal(JSON.parse(ownDevice.getItem(circuitKey)).started,ownCircuit.started);
const completedDevice=store({
  'athletilab-fitness-history':JSON.stringify([{id:circuitDraft.id,started:circuitDraft.started,status:'completed'}])
});
assert.equal(B.restore(completedDevice,circuitBackup),0);
assert.equal(completedDevice.getItem(circuitKey),null);
const invalidCircuit={...circuitDraft, session:{...circuitSession,remaining:9999}};
assert.throws(()=>B.parse(enclosing({[circuitKey]:JSON.stringify(invalidCircuit)})),/Ungültiger Zirkelentwurf/);
console.log('Circuit backup: active roundtrip, conflict, completed record and invalid time passed');

const dateOverrides='fitnesslab-daily-overrides';
const dateSource=store({[dateOverrides]:JSON.stringify({'2026-12-05':'free','2026-12-06':'match'})});
const dateBackup=B.exportData(dateSource);
const dateTarget=store();
assert.equal(B.restore(dateTarget,dateBackup),1);
assert.deepEqual(JSON.parse(dateTarget.getItem(dateOverrides)),{'2026-12-05':'free','2026-12-06':'match'});
const localDates=store({[dateOverrides]:'{"2026-12-05":"rest"}'});
assert.equal(B.restore(localDates,dateBackup),0);
assert.throws(()=>B.parse(enclosing({[dateOverrides]:'{"2026-02-30":"match"}'})));
assert.throws(()=>B.parse(enclosing({[dateOverrides]:'{"2026-12-01":"unknown"}'})));
const difficult={...draft,ids:['FIT-006','FIT-002'],index:1,done:0,answers:[
  {id:'FIT-006',value:15,feedback:'hard',confirmed:false}
],phase:'rest',timer:{phase:'rest',remainingMs:1000}};
assert.doesNotThrow(()=>B.parse(B.exportData(saveTo({draft:difficult}))));
const voiceKey='fitnesslab-voice-preferences', modeKey='fitnesslab-coach-mode';
const voiceData={[voiceKey]:JSON.stringify({uri:'German',rate:1.05,pitch:1}),[modeKey]:'compact'};
const voiceTarget=store();
assert.equal(B.restore(voiceTarget,B.exportData(store(voiceData))),2);
assert.equal(voiceTarget.getItem(voiceKey),voiceData[voiceKey]);
assert.equal(voiceTarget.getItem(modeKey),'compact');
assert.equal(B.restore(voiceTarget,B.exportData(store(voiceData))),0);
assert.throws(()=>B.exportData(store({[modeKey]:'invalid'})));
assert.throws(()=>B.exportData(store({[voiceKey]:JSON.stringify({uri:'',rate:9,pitch:1})})));
console.log('Voice preferences backup roundtrip and validation passed');

const plannedSource=saveTo({plannedDays:{'2026-12-02':true}});
const plannedTarget=saveTo({plannedDays:{'2026-12-03':true}});
assert.equal(B.restore(plannedTarget,B.exportData(plannedSource)),1);
assert.deepEqual(readAdaptive(plannedTarget).plannedDays,{'2026-12-02':true,'2026-12-03':true});
assert.throws(()=>B.exportData(saveTo({plannedDays:{'2026-12-03':false}})),/Ungültige gespeicherte Trainingstage/);
