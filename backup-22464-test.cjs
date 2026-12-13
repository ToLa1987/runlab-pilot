const assert = require('node:assert/strict');
const B = require('./backup');
const key='fitnesslab-adaptive-v1', challenge='fitnesslab-challenges-unlocked', run='runlab-draft';
const storage=(data={})=>({getItem:k=>data[k]??null,setItem:(k,v)=>{data[k]=v},removeItem:k=>{delete data[k]}});
const date='2026-12-10', started=date+'T08:30:00Z';
const draft={id:'a',date,started:Date.parse(started),extra:false,index:0,done:0,kind:'daily',
  ids:['FIT-002'],answers:[],phase:'exercise',exchangeStarted:0,context:'normal',warmup:120,
  environment:{space:true,quiet:false},requestedMinutes:10,targets:{'FIT-002':8},group:-1};
const runDraft={started,points:[{lat:48,lon:9}],meters:50,elapsed:20,gaps:0,guidedProgram:'RL-P001'};
const source=storage({[key]:JSON.stringify({levels:{},sessions:[],draft}),[challenge]:'12',[run]:JSON.stringify(runDraft)});
const text=B.exportData(source), target=storage({[challenge]:'15'});
B.restore(target,text);
assert.equal(target.getItem(challenge),'15');
assert.deepEqual(JSON.parse(target.getItem(run)),runDraft);
const restored=JSON.parse(target.getItem(key)).draft;
for(const field of ['exchangeStarted','context','environment','requestedMinutes','targets'])assert.deepEqual(restored[field],draft[field]);
assert.equal(B.restore(target,text),0);
const completed=storage({'runlab-history':JSON.stringify([{started,points:[],meters:70,seconds:30}])});
B.restore(completed,text);
assert.equal(completed.getItem(run),null);
assert.equal(completed.getItem(challenge),'12');
