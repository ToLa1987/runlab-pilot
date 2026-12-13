const A=require('./adaptive.js'),assert=require('node:assert/strict');
const date='2026-12-09';
for(const minutes of [5,10,15]){
 const records=[{date,answers:A.weeklyPlan(date).ids.map(id=>({id,feedback:'right'}))}];
 for(let i=0;i<20;i++){
  const p=A.extension(records,date,{},()=>0.5,minutes);
  assert(p.seconds<=minutes*60);assert.equal(p.requestedMinutes,minutes);
  assert.equal(new Set(p.ids).size,p.ids.length);
  assert(p.ids.every(id=>[3,4,5,6].includes(A.rule(id).g)&&!records.some(r=>r.answers.some(a=>a.id===id))));
  if(!p.ids.length)break;
  records.push({date,answers:p.ids.map(id=>({id,feedback:'right'}))});
 }
}
console.log('Extension budgets and repeat exclusion passed');
