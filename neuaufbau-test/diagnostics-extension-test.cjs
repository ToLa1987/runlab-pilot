const assert=require('node:assert/strict'),D=require('./diagnostics.js'),P=require('./athletic-profile.js');
for(const id of ['heel-l','heel-r','cross','bridge']){const t=D.tests.find(t=>t.id===id);assert(t);const r=D.record(id,t.max,'standard','2026-11-30');assert.throws(()=>D.record(id,t.max+1,'standard','2026-11-30'));assert.equal(P.profile([r],'standard').find(t=>t.id===id).last,t.max);assert.equal(P.profile([r],'leicht').find(t=>t.id===id).last,null)}
assert.equal(new Set(D.tests.map(t=>t.id)).size,11);
