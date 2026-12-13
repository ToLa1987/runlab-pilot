'use strict';
const ProgressOverview=(()=>{
function summarize(rows,days,raw,now=new Date()){
 const start=new Date(now.getFullYear(),now.getMonth(),now.getDate());start.setDate(start.getDate()-(start.getDay()+6)%7);
 const current=rows.filter(r=>Date.parse(r.started)>=+start&&Date.parse(r.started)<=+now);
 const due=days.filter(d=>d.id&&d.date<=DailyPlan.key(now));
 const done=due.filter(d=>DailyPlan.completed(d,raw));
 const effort=raw.filter(r=>r.status==='completed'&&/^CIR-/.test(r.id)&&Number.isInteger(r.rpe)&&r.rpe>=1&&r.rpe<=10&&Number.isFinite(Date.parse(r.started))&&Date.parse(r.started)<=+now).sort((a,b)=>Date.parse(a.started)-Date.parse(b.started)).slice(-12).map(r=>({date:r.started,id:r.id,value:r.rpe}));
 return {days:new Set(current.filter(r=>r.status==='completed'||r.status==='recorded').map(r=>DailyPlan.key(new Date(r.started)))).size,fitness:current.filter(r=>r.status==='completed').length,runs:current.filter(r=>r.category==='run').length,due:due.length,done:done.length,effort};
}
return {summarize};})();
if(typeof module!=='undefined')module.exports=ProgressOverview;
