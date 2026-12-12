const assert=require('node:assert/strict'),A=require('./run-phase-analysis');
const p=(active,m,extra={})=>({active,m,t:100000+active*1000,accuracy:5,segment:0,runPhase:0,...extra});
const record={guided:{phasePlan:[{tone:'easy'}]},points:[p(0,0),p(1,2),p(9,18),p(10,20),p(11,22,{accuracy:20}),p(12,24)]};
assert.deepEqual(A.speedProfile(record).map(v=>[v.start,v.end,v.kmh]),[[0,1,7.2],[9,10,7.2]]);
assert.equal(A.speedProfile({...record,points:[p(0,0),p(1,2,{segment:1})]}).length,0);
assert.equal(A.speedProfile({points:[]}).length,0);
