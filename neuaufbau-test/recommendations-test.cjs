const assert=require('node:assert/strict'), R=require('./recommendations.js'), P=require('./programs.js');
const now=Date.parse('2026-11-30T12:00:00Z'),day={id:'CIR-010',type:'free'};
const rec=(d=day,g='core',r='normal',h=[])=>R.recommend(d,g,r,h,now);
assert.equal(rec().id,'CIR-020');assert.equal(rec(day,'core','rest').id,null);assert.equal(rec(day,'core','light').id,'CIR-009');assert.equal(rec({...day,type:'rest'}).id,null);assert.equal(rec({...day,adjusted:true}).id,day.id);assert.equal(rec({...day,development:'Plan'}).id,day.id);assert.equal(rec({...day,type:'team'}).id,day.id);assert.equal(rec(day,'core','normal',[{id:'CIR-020',status:'completed',started:'2026-11-29T12:00:00Z'}]).id,'CIR-011');assert.equal(rec(day,'core','normal',[{id:'CIR-020',status:'completed',started:new Date(now).toISOString()}]).id,null);for(const g of Object.values(R.goals))for(const id of g[1])assert(P.find(p=>p.id===id));console.log('Recommendations passed');
assert.equal(rec(day,'legs','normal',[{id:'CIR-018',status:'completed',started:'2026-11-29T12:00:00Z'}]).id,'CIR-007');
assert.equal(rec(day,'core','normal',[{id:'CIR-020',status:'completed',started:'2026-11-29T18:00:00Z',rpe:9}]).id,null);
assert.equal(rec(day,'core','normal',[{id:'CIR-020',status:'completed',started:'2026-11-29T18:00:00Z',rpe:99}]).id,'CIR-011');
