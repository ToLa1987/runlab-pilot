const A=require('node:assert/strict'),R=require('./clean-run'),P=require('./run-programs');
for(const p of P.list){for(let l=0;l<=3;l++){const q=R.plan(p,l),d=R.duration(q);if(q.openEnded)A.equal(d,'Keine feste Gesamtdauer');else if(!q.phases||q.phases.some(x=>x.unit==='meters'))A.equal(d,'Zeit & Strecke');else A.ok(d.startsWith('ca. '));}}
console.log('92 program/level duration labels checked');
