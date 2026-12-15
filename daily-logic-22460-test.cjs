const assert = require('node:assert/strict');
const A = require('./adaptive');
const S = require('./smart-coach');
const date = '2026-12-15';
const base=A.weeklyPlan(date);
const loadPlan=S.adapt(base,date,[],Array(7).fill('team'),A);
for(const source of [base,loadPlan])for(const form of ['fit','tired','exhausted']){
  const selected=A.select(source,{form,space:true,quiet:true});
  if(form==='exhausted')assert.deepEqual(selected.ids,A.select(source,{form:'fit',space:true,quiet:true}).ids);
  assert.equal(selected.warmup+selected.seconds+selected.cooldown,900);
  assert.ok(selected.cooldown>=75);
}
const dense={...base,ids:Array.from({length:40},(_,i)=>'FIT-'+String(i+1).padStart(3,'0'))};
dense.targets=Object.fromEntries(dense.ids.map(id=>[id,A.rule(id).initial]));
const trimmed=A.select(dense);
assert.ok(trimmed.ids.length<dense.ids.length);
assert.equal(trimmed.warmup+trimmed.seconds+trimmed.cooldown,900);
assert.ok(trimmed.cooldown>=75);
assert.ok(A.select(base,{minutes:5}).seconds<base.seconds);
