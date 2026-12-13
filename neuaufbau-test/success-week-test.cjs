const a=require('node:assert/strict'),A=require('./achievements.js');
const schedule=['free','team','free','team','free','match','free'];
const row=date=>({date,kind:'daily',finishedPlan:true,done:4,total:4});
let x=A.plannedWeek('2026-12-05',[row('2026-12-01'),row('2026-12-01'),row('2026-12-05')],schedule);
a.equal(x.target,7);a.equal(x.due,6);a.equal(x.done,2);a.equal(x.rest,0);a.equal(x.days[5].status,'done');a.equal(x.days[6].status,'future');
x=A.plannedWeek('2026-12-05',[],Array(7).fill('match'));a.equal(x.target,7);a.equal(x.due,6);a.equal(x.done,0);
x=A.plannedWeek('2026-12-02',[row('2026-12-03'),{...row('2026-12-02'),done:3}],null);a.equal(x.done,0);a.equal(x.due,3);a.equal(x.target,7);
console.log('Planned week tests passed');
