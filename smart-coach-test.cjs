const assert=require('node:assert/strict'),A=require('./adaptive.js'),C=require('./smart-coach.js');
const week=['free','team','free','team','free','match','free'];
const plan=(d,r=[],w=week)=>C.adapt(A.weeklyPlan(d,r),d,r,w,A);
for(let i=1;i<=7;i++){const d='2026-12-0'+i;assert.deepEqual(plan(d),plan(d,[],null));assert.equal(plan(d).context,'normal');assert(plan(d).ids.length>0);}
const r=['2026-11-30','2026-12-01'].map(date=>({date,kind:'daily',finishedPlan:true,done:7,total:7,sessionEffort:4}));
assert.equal(plan('2026-12-02',r,null).context,'light');
assert.equal(plan('2026-12-02',r.slice(0,1),null).context,'normal');
assert.equal(plan('2026-12-02',r.map(x=>({...x,done:6})),null).context,'dailyRecovery');
console.log('Smart coach tests passed');
