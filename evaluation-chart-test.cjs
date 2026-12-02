const assert=require('node:assert/strict');const e=require('./clean-evaluation');
assert.deepEqual(e.geometry([]),[]);const p=e.geometry([{date:'2026-12-02',value:15},{date:'2026-12-01',value:10},{date:'bad',value:20},{date:'2026-12-03',value:NaN}]);assert.equal(p.length,2);assert.equal(p[0].value,10);assert(p[0].y>p[1].y);assert(p.every(x=>Number.isFinite(x.x)&&Number.isFinite(x.y)));assert.equal(e.geometry([{date:'2026-12-01',value:0}]).length,1);console.log('Evaluation chart checks passed');
const db={sessions:[
  {date:'2026-11-29',done:2,seconds:360},
  {date:'2026-11-30',done:2,seconds:600,finishedPlan:true},
  {date:'2026-12-01',done:1,seconds:500,finishedPlan:false},
  {date:'2026-12-03',done:2,seconds:500}
]};
const runs=[{started:'2026-12-01T22:00:00Z',seconds:120},{started:'2026-12-02',seconds:0}];
const circuits=[{started:'2026-12-02',status:'completed',seconds:180},{started:'2026-12-02',status:'aborted',seconds:600}];
const day=value=>value.slice(0,10);
assert.deepEqual(e.weekly(db,runs,circuits,'2026-11-30','2026-12-02',day),{fitness:2,runs:1,minutes:15});
assert.deepEqual(e.weekly({},[],[],'2026-11-30','2026-12-02',day),{fitness:0,runs:0,minutes:0});
assert.equal(e.summarize({sessions:[{date:'2026-12-02',kind:'daily',done:2,total:3}]},[],[],[]).rows[0].kind,'Basisprogramm');

const legacy=e.summarize({},[],['BASIC','EXTRA','COACH'].map(source=>({source,id:'CIR-010',started:'2026-12-02',status:'completed'})),[]);assert.deepEqual(legacy.rows.map(r=>r.kind),['Früheres Basisprogramm','Freier Zirkel','Frühere Traineraufgabe']);
