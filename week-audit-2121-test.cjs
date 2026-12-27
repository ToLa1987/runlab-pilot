const {history:rotationHistory}=require('./rotation-fixture.cjs');
const assert=require('node:assert/strict'),A=require('./adaptive');
const days=['07','08','09','10','11','12','13'];
const levels=Object.fromEntries(Array.from({length:120},(_,i)=>['FIT-'+String(i+1).padStart(3,'0'),{value:99}]));
for(const day of days){const date='2026-12-'+day;const p=A.weeklyPlan(date,rotationHistory(Number(day)-7));const max=A.weeklyPlan(date,rotationHistory(Number(day)-7),levels);for(const q of [p,max]){assert(q.ids.length>=9&&q.ids.length<=10);assert.equal(new Set(q.ids).size,q.ids.length);assert(q.seconds>0&&q.seconds+q.warmup+q.cooldown<=1020);assert.equal(q.seconds,q.ids.reduce((n,id)=>n+A.estimate(A.rule(id),q.targets[id]),0));assert(q.ids.every(id=>A.rule(id).eligible));}if(['09','13'].includes(day))assert(p.ids.every(id=>[4,6].includes(A.rule(id).g)));}
console.log('Seven baseline and capped plans: duration, recovery days, eligibility checked');
