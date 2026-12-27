const assert=require('node:assert/strict'), A=require('./adaptive.js'), B=require(process.argv[2]||'./adaptive-reference.cjs');
const dates=['2026-12-27','2026-12-20','2026-12-28','2020-01-05','2020-01-06','2027-01-02'];
for(const records of [[],[{kind:'daily',date:'2026-12-26',answers:[{id:'FIT-037',value:8,feedback:'right',confirmed:true}]}],[{kind:'daily',date:'2026-12-19',answers:[{id:'FIT-002'}]}]])for(const date of dates)for(const levels of [{},{'FIT-037':{value:12}}]){const p=A.weeklyPlan(date,records,levels);assert.deepEqual(p,B.weeklyPlan(date,records,levels));p.ids.push('mutation');assert.deepEqual(A.weeklyPlan(date,records,levels),B.weeklyPlan(date,records,levels));}
console.log('36 comparison cases and 36 mutation checks passed');
