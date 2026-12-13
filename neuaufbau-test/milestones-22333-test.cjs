const A=require('./achievements.js'),assert=require('node:assert/strict');
const day='2026-12-09',s=(date,value=8)=>({date,done:1,answers:[{id:'FIT-001',value,confirmed:true,feedback:'right'}]});
const catalog=[['FIT-001','Test','Beine']];const get=(sessions,runs=[],fitness=[],today=day)=>Object.fromEntries(A.awards(today,sessions,null,runs,fitness,catalog).map(a=>[a.id,a.earned]));
assert.equal(get([]).start,false);assert.equal(get([s('2026-12-10')]).start,false);assert.equal(get([s('2026-02-30')]).start,false);
assert.equal(get(Array(5).fill(s(day))).regular,false);assert.equal(get([1,2,3,4,5].map(i=>s('2026-12-0'+i))).regular,true);
assert.equal(get([s('2026-11-01'),s(day)]).return,true);assert.equal(get([s('2026-11-01'),s(day)],[],[],'2027-01-01').return,true);
assert.equal(get([s(day,8),s(day,10)]).progress,false);assert.equal(get([s('2026-12-01',8),s(day,10)]).progress,true);
assert.equal(get([s(day)],[{started:day,seconds:60}]).both,true);assert.equal(get([],[{started:day,seconds:60}]).start,true);assert.equal(get([],[{started:day,seconds:0}]).start,false);
assert.equal(get([null]).start,false);console.log('Milestones passed');
