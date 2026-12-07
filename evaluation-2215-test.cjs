const assert=require('node:assert/strict'),e=require('./clean-evaluation');
const catalog=[['FIT-001','A','Beine'],['FIT-002','B','Rumpf']];
const answer={id:'FIT-001',confirmed:true,feedback:'right'};
const db={sessions:[{date:'2026-12-07',answers:[answer,{...answer,confirmed:false},{...answer,id:'unknown'}]},{date:'2026-11-23',answers:[answer]},{date:'2026-12-08',answers:[answer]}]};
assert.deepEqual(e.focus(db,catalog,'2026-12-07'),[{label:'Beine',count:1},{label:'Rumpf',count:0}]);
const r=e.runningWindow([{started:'2026-12-07',seconds:120,meters:300,guided:{completed:true}},{started:'2026-11-30',seconds:60,meters:100},{started:'2026-12-08',seconds:60,meters:100},{started:'2026-12-07',seconds:0,meters:500}], '2026-12-07',s=>s.slice(0,10));
assert.deepEqual(r.current,{count:1,meters:300,minutes:2,completed:1});assert.equal(r.previous.count,1);
assert.equal(e.runningWindow([], '2026-12-07',s=>s).current.count,0);
console.log('Evaluation 2215 passed');
