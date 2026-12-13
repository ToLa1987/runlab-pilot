const a=require('node:assert/strict'),E=require('./clean-evaluation');
const rows=[{started:'2026-12-12',seconds:10,meters:0},{started:'2026-12-12',seconds:300,meters:200},{started:'2026-12-12',seconds:300,meters:200,guided:{completed:false}},{started:'2026-12-12',seconds:60,meters:0,guided:{completed:true}}];
a.deepEqual(rows.map(E.validRun),[false,true,false,true]);
a.equal(E.weekly({},rows,[],'2026-12-07','2026-12-12',x=>x).runs,2);
a.equal(E.summarize({},rows,[],[]).runs,2);
a.equal(E.activeDays({},[rows[0]],[],'2026-12-07','2026-12-12',x=>x),0);
console.log('Run qualification checks passed');
