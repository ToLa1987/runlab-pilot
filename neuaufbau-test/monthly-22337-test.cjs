const assert=require('node:assert/strict');const {monthly}=require('./clean-evaluation.js');
const db={sessions:[{date:'2026-12-01',done:1,seconds:60,answers:[{id:'FIT-001',confirmed:true,feedback:'right'}]},{date:'2026-12-09',done:1,seconds:120},{date:'2026-12-10',done:1,seconds:999}]};
const m=monthly(db,[{started:'2026-12-01',seconds:300,meters:500}],[],{'FIT-001':[{date:'2026-11-30',value:8},{date:'2026-12-01',value:10}]},2026,11,'2026-12-09',x=>x);
assert.equal(m.days,2);assert.equal(m.fitnessSeconds,180);assert.equal(m.runSeconds,300);assert.equal(m.meters,500);assert.equal(m.exercises,1);assert.equal(m.improved,1);assert.equal(m.weeks[0].seconds,360);assert.equal(m.weeks[1].seconds,120);assert.equal(monthly({},[],[],{},2026,1,'2026-12-09',x=>x).weeks.length,4);
