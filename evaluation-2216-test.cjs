const assert=require('node:assert/strict'),e=require('./clean-evaluation');
const catalog=[['FIT-001','A','Beine'],['FIT-002','B','Rumpf']],today='2026-12-07',day=x=>x.slice(0,10);
const row={started:today+'T10:00:00Z',status:'aborted',steps:[{id:'FIT-001',repetitions:8},{id:'FIT-002',seconds:30},{id:'FIT-001',skipped:true,repetitions:8},{id:'FIT-001'},{id:null,seconds:60}]};
assert.deepEqual(e.focus({},catalog,today,[row,{...row,started:'2026-11-23'},{...row,started:'2026-12-08'},{...row,status:'unknown'},null],day),[{label:'Beine',count:1},{label:'Rumpf',count:1}]);
assert.equal(e.focus({},catalog,today,[{...row,status:'completed'}],day)[0].count,1);
assert.equal(e.focus({},catalog,today,[],day)[0].count,0);
