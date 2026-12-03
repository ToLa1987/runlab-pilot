const assert=require('node:assert/strict'),R=require('./clean-run');
const now=Date.parse('2026-12-03T12:00:00Z'),day=x=>new Date(x).toISOString().slice(0,10),week=Array(7).fill('free');
const rec=form=>R.contextualRecommendation([],now,week,[],day,form);
for(const form of ['tired','exhausted']){assert.equal(rec({date:'2026-12-03',form}).id,null);assert.equal(rec({date:'2026-12-02',form}).id,'RL-P002');}
assert.equal(rec({date:'2026-12-03',form:'fit'}).id,'RL-P002');assert.equal(rec(null).id,'RL-P002');assert.equal(rec({date:'2026-12-03',form:'invalid'}).id,'RL-P002');
console.log('Cross-readiness checks passed');
