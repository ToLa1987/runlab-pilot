const a=require('node:assert/strict'),F=require('./program-filter'),P=require('./programs'),R=require('./clean-run');
const now=new Date(2026,11,7,12).getTime(),schedule=['team','free','free','free','free','free','free'];
a.equal(R.contextualRecommendation([],now,schedule).id,'RL-P002');
for(const goal of Object.keys(F.goals))for(const minutes of [5,10,15,20]){const r=F.selection(P,goal,minutes,{now,schedule});a.deepEqual(r.manual,F.recommend(P,goal,minutes));}
const r=F.selection(P,'Ganzkörper',15,{now,schedule,form:'exhausted'});a.equal(r.program,null);a.ok(r.manual);
a.equal(R.contextualRecommendation([],now,schedule,[],undefined,{date:'2026-12-07',form:'exhausted'}).id,null);
console.log('Manual choice independent of recommendation; calendar-independent recommendation.');
