const assert=require('node:assert/strict'), E=require('./clean-evaluation.js');
const db={sessions:[{date:'2026-12-04',done:2},{date:'2026-12-04',done:1},{date:'2026-11-28',done:1},{date:'2026-11-27',done:1},{date:'2026-12-05',done:1},{date:'2026-12-03',done:0}]};
const s=E.consistency(db,[{started:'2026-12-04',seconds:10},{started:'2026-12-02',seconds:20}],[], '2026-12-04',v=>v.slice(0,10));assert.equal(s.current,3);assert.equal(s.previous,1);assert.equal(s.month,4);assert.equal(E.consistency({},[],[],'2026-12-04',v=>v).current,0);console.log('Consistency passed');
