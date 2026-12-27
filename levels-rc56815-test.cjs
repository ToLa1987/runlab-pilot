const A=require('node:assert/strict'),L=require('./levels'),P=require('./programs');let count=0,blocked=0;
for(const p of P){const available=L.available(p);A.ok(available.includes(1));A.deepEqual(L.build(p,1).steps,p.steps);for(const l of [1,2,3]){if(!available.includes(l)){A.throws(()=>L.build(p,l));blocked++;continue;}const q=L.build(p,l);A.equal(q.steps.reduce((a,s)=>a+(s.seconds||0),0),p.steps.reduce((a,s)=>a+(s.seconds||0),0));A.deepEqual(q.steps.map(s=>s.id),p.steps.map(s=>s.id));count++;}}
console.log({programs:P.length,valid:count,blocked});
