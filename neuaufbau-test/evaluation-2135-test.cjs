const assert=require('node:assert/strict'),e=require('./clean-evaluation'),fs=require('fs');
const db={sessions:[{date:'2026-11-30',done:1,finishedPlan:false},{date:'2026-11-30',done:2,seconds:60},{date:'2026-12-01',done:0},{date:'2026-12-04',done:2}]};
const day=v=>typeof v==='string'?v.slice(0,10):null;
assert.equal(e.activeDays(db,[{started:'2026-12-02',seconds:10},{started:'2026-12-01',seconds:0}],[{started:'2026-12-02',status:'completed',seconds:60},{started:'2026-12-01',status:'aborted'}],'2026-11-30','2026-12-03',day),2);
assert.equal(e.activeDays({},[],[],'2026-11-30','2026-12-03',day),0);
const ui=fs.readFileSync('clean-evaluation-ui.js','utf8');assert(ui.includes('CleanEvaluation.activeDays('));assert(!ui.includes('geplante Pausentage'));console.log('Evaluation activity checks passed');
