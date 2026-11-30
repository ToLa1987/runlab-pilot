const assert=require('node:assert/strict'), L=require('./exercise-load.js'), P=require('./programs.js'), R=require('./recommendations.js');
assert.equal(Object.keys(L.map).length,120);for(const [id,tags] of Object.entries(L.map))assert(tags.length,id);for(const p of P)for(const s of p.steps)if(s.id)assert(L.map[s.id].length,s.id);
assert(L.overlapsLegs('FIT-002',P));assert(!L.overlapsLegs('FIT-020',P));assert(L.overlapsLegs('CIR-085',P));assert(!L.overlapsLegs('unknown',P));
const now=Date.parse('2026-11-30T12:00Z');assert.equal(R.recommend({id:'CIR-010',type:'free'},'legs','normal',[{id:'CIR-085',status:'completed',started:'2026-11-29T12:00Z'}],now).id,'CIR-007');console.log('Exercise load tags passed');
