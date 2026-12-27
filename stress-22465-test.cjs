const assert = require('node:assert/strict');
const A = require('./adaptive');
const B = require('./backup');
const key='fitnesslab-adaptive-v1', testKey='fitnesslab-diagnostics-v1';
const makeStorage=(values={},failureKey='')=>{
  const data = new Map(Object.entries(values));
  return {getItem:k=>data.get(k)??null,setItem:(k,v)=>{
    if(k===failureKey)throw Error('quota');
    data.set(k,v);
  },removeItem:k=>data.delete(k)};
};
const end=Date.parse('2026-12-15'), date=offset=>new Date(end-offset*86400000).toISOString().slice(0,10);
const sessions=Array.from({length:6000},(_,i)=>({
  id:'s'+i,date:date(i+1),extra:false,kind:'daily',done:1,total:1,seconds:900,sessionEffort:2,
  answers:[{id:'FIT-002',feedback:'right',confirmed:true,value:12}]
}));
const raw=JSON.stringify({levels:{},sessions});
const diagnostics=JSON.stringify(Array.from({length:1600},(_,i)=>({
  date:date(i+1),id:'push',protocol:i%2+1,method:'manual',variant:'standard',value:8
})));
const original=makeStorage({[key]:raw,[testKey]:diagnostics});
const backup=B.exportData(original);
const restored=makeStorage();
assert.equal(B.restore(restored,backup),2);
assert.equal(B.restore(restored,backup),0);
assert.deepEqual(JSON.parse(restored.getItem(key)),JSON.parse(raw));
assert.equal(JSON.parse(restored.getItem(testKey)).length,1600);
assert.deepEqual(A.weeklyPlan(date(-7),[...sessions,{kind:'daily',date:'2026-10-01',finishedPlan:true,done:1,total:1}]),A.weeklyPlan(date(-7),[...sessions.slice(0,3),{kind:'daily',date:'2026-10-01',finishedPlan:true,done:1,total:1}]));
assert.equal(A.weeklyPlan(date(-7),[...sessions,{kind:'daily',date:'2026-10-01',finishedPlan:true,done:1,total:1}]).targets['FIT-002'],13);
const conflict={...sessions[0],answers:[{id:'FIT-002',value:11,feedback:'hard',confirmed:false}]};
assert.equal(A.weeklyPlan(date(-7),[...sessions,conflict,{kind:'daily',date:'2026-10-01',finishedPlan:true,done:1,total:1}]).targets['FIT-002'],11);
const fails=makeStorage({[testKey]:'[]'},key);
assert.throws(()=>B.restore(fails,backup),/zurückgenommen/);
assert.equal(fails.getItem(testKey),'[]');
assert.equal(fails.getItem(key),null);
