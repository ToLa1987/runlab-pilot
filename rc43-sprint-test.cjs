
const A=require('node:assert/strict'),R=require('./run-programs'),P=require('./pilot-engine');
for(const id of ['RL-P019','RL-P020','RL-P021','RL-P022']){
 const p=R.get(id); A.ok(p); A.ok(p.phases.some(x=>x.unit==='confirm'));
 const e=new P.Engine(p.phases,id); let guard=0;
 while(!e.done&&guard++<200){const x=e.phase;if(x.unit==='confirm')e.confirm(true);else e.step(x.value,0);}
 A.ok(e.done); A.ok(p.phases.some(x=>/keine Sprintzeitmessung/.test(x.speech)));
}
console.log('RC43 sprint engine PASS');
