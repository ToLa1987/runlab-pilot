const assert=require('node:assert/strict'),A=require('./adaptive'),C=require('./smart-coach');
const d='2026-12-07',p=A.weeklyPlan(d),id=p.ids[0],v=p.targets[id];
const record={kind:'daily',date:d,finishedPlan:true,done:7,total:7,sessionEffort:5,answers:[{id,value:v,confirmed:true,feedback:'right'}]};
assert.equal(A.weeklyPlan('2026-12-14',[record,...Array.from({length:6},(_,i)=>({kind:'daily',date:'2026-10-0'+(i+1),finishedPlan:true,done:1,total:1}))]).targets[id],v);
assert.equal(A.weeklyPlan('2026-12-14',[{...record,sessionEffort:3},...Array.from({length:6},(_,i)=>({kind:'daily',date:'2026-10-0'+(i+1),finishedPlan:true,done:1,total:1}))]).targets[id],v);
for(let mask=0;mask<2187;mask++){let n=mask;const w=Array.from({length:7},()=>{const x=['free','team','match'][n%3];n=Math.floor(n/3);return x;});for(let i=0;i<7;i++){const date='2026-12-'+String(7+i).padStart(2,'0'),base=A.weeklyPlan(date),q=C.adapt(base,date,[],w,A);assert.equal(q.context,'normal');assert(q.ids.length>0);if(q.context!=='normal')assert(q.ids.every(id=>[0,2,4,6].includes(A.rule(id).g)));assert(q.ids.every(id=>A.rule(id).eligible&&A.rule(id).g<7));}}
console.log('Progression guard and 15309 schedule-day combinations passed');
