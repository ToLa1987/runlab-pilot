const {history:rotationHistory}=require('./rotation-fixture.cjs');
const assert=require('node:assert/strict'),A=require('./adaptive');
const plans=Array.from({length:7},(_,i)=>A.weeklyPlan('2026-12-'+String(7+i).padStart(2,'0'),rotationHistory(i)));
const all=plans.flatMap(p=>p.ids);
for(const id of ['FIT-040','FIT-105','FIT-054','FIT-032','FIT-009','FIT-055','FIT-036','FIT-003','FIT-006'])assert(all.includes(id),id);
for(const p of plans){assert(p.ids.length>=9&&p.ids.length<=10);assert.equal(new Set(p.ids).size,p.ids.length);assert(p.seconds+p.warmup+p.cooldown>=900&&p.seconds+p.warmup+p.cooldown<=960);}
assert(plans[3].ids.includes('FIT-105'));assert(plans[4].ids.includes('FIT-054'));assert(plans[4].ids.includes('FIT-055'));
console.log('Fixed week movement coverage and baseline duration checked');
