const assert = require('node:assert/strict');
const A = require('./adaptive');
const S = require('./smart-coach');
const date = '2026-12-15';
const base=A.weeklyPlan(date);
const loadPlan=S.adapt(base,date,[],Array(7).fill('team'),A);
for(const source of [base,loadPlan])for(const form of ['fit','tired','exhausted']){
  const selected=A.select(source,{form,space:true,quiet:true});
  if(form==='exhausted')assert.deepEqual(selected.ids,A.select(source,{form:'fit',space:true,quiet:true}).ids);
  assert(selected.seconds>0&&selected.warmup+selected.seconds+selected.cooldown<=900);
  assert.equal(selected.seconds,selected.ids.reduce((n,id)=>n+A.estimate(A.rule(id),selected.targets[id]),0));
}
const dense={...base,ids:Array.from({length:40},(_,i)=>'FIT-'+String(i+1).padStart(3,'0'))};
dense.targets=Object.fromEntries(dense.ids.map(id=>[id,A.rule(id).initial]));
dense.seconds=dense.ids.reduce((n,id)=>n+A.estimate(A.rule(id),dense.targets[id]),0);const trimmed=A.select(dense);
assert.ok(trimmed.ids.length<dense.ids.length);
assert(trimmed.seconds>0&&trimmed.warmup+trimmed.seconds+trimmed.cooldown<=900);
assert.equal(trimmed.seconds,trimmed.ids.reduce((n,id)=>n+A.estimate(A.rule(id),trimmed.targets[id]),0));
assert.ok(A.select(base,{minutes:5}).seconds<base.seconds);
