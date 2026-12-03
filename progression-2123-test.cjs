const A=require('./adaptive'),assert=require('node:assert/strict');
for(const day of ['07','08','09','10','11','12','13']){
 const date='2026-12-'+day,p=A.weeklyPlan(date);
 for(const id of p.ids){const r=A.rule(id),v=p.targets[id],step=r.timed?2:1;
 const row=(d,effort=2,value=v)=>({kind:'daily',date:d,sessionEffort:effort,answers:[{id,value,confirmed:true,feedback:'right'}]});
 const prev=new Date(Date.parse(date)-7*86400000).toISOString().slice(0,10),recent=new Date(Date.parse(date)-14*86400000).toISOString().slice(0,10),old=new Date(Date.parse(date)-35*86400000).toISOString().slice(0,10);
 assert.equal(A.weeklyPlan(date,[row(old),row(prev)]).targets[id],v);
 assert.equal(A.weeklyPlan(date,[row(recent),row(prev)]).targets[id],r.fixed?v:v+step);
 assert.equal(A.weeklyPlan(date,[row(recent),row(prev,5)]).targets[id],v);
 }
}
console.log('49 weekly positions: recent confirmations, stale confirmations, heavy feedback');
