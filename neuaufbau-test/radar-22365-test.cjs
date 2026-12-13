const assert=require('node:assert/strict'),e=require('./clean-evaluation');
const d='2026-12-11',run=(id,seconds=600,completed=true)=>({started:d,seconds,guided:{id,completed}});
const rows=e.trainingDays({sessions:[{date:d,done:1,answers:[{id:'FIT-001',confirmed:true,feedback:'right',value:5}]}]},[['FIT-001','','Beine']],[run('RL-P002'),run('RL-P002'),run('RL-P007'),run('RL-P015',10),run('RL-P010',600,false)],[],d,x=>x.slice(0,10));
assert.equal(rows.length,8);assert.deepEqual(rows.map(x=>x.value),[1,0,0,0,1,1,0,0]);
