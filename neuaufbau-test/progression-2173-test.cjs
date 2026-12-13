const A=require('./adaptive'),assert=require('node:assert/strict');
for(const day of ['07','08','09','10','11','12','13']){
 const date='2026-12-'+day,p=A.weeklyPlan(date);
 for(const id of p.ids){const r=A.rule(id),v=p.targets[id],step=r.timed?2:1;
 const row=(offset,effort)=>({kind:'daily',date:new Date(Date.parse(date)-offset*86400000).toISOString().slice(0,10),sessionEffort:effort,answers:[{id,value:v,confirmed:true,feedback:'right',movementRevision:1}]});
 for(const pair of [[undefined,undefined],[2,undefined],[undefined,2],[2,5]])assert.equal(A.weeklyPlan(date,[row(14,pair[0]),row(7,pair[1])]).targets[id],v);
 assert.equal(A.weeklyPlan(date,[row(14,2),row(7,2)]).targets[id],r.fixed?v:v+step);
 }
}
console.log('66 weekly positions: missing feedback cannot authorize increase');
