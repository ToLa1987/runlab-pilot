const assert=require('node:assert/strict'),e=require('./clean-evaluation');
const date='2026-12-01',later='2026-12-02',now=Date.parse('2026-12-09');
const areas=[{label:'Kraft',tests:[{series:[{date,value:10},{date:later,value:12}]},{series:[{date,value:0},{date:later,value:5}]}]},{label:'Ausdauer',tests:[]}];
const r=(date,value)=>({date,value,protocol:1,samples:Array(5).fill(value)});
const p=e.performance(areas,[r(date,300),r(later,240),r('2027-01-01',100),r(later,10)],now);
assert.ok(Math.abs(p[0].value-20)<1e-8);assert.equal(p[0].count,1);assert.equal(p[1].value,null);assert.ok(Math.abs(p[2].value-20)<1e-8);
assert.equal(e.performance([],[],now)[0].value,null);
const b=e.balance([{label:'Beine & Rücken',count:3},{label:'Rücken',count:2},{label:'Prävention',count:1}]);assert.equal(b.reduce((n,r)=>n+r.value,0),6);assert.equal(b[0].value,3);assert.equal(b[1].value,0);
