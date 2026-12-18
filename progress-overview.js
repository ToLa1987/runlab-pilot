'use strict';
const ProgressOverview=(()=>{
function summarize(rows,days,raw,now=new Date()){
 const start=new Date(now.getFullYear(),now.getMonth(),now.getDate());start.setDate(start.getDate()-(start.getDay()+6)%7);
 const current=rows.filter(r=>Date.parse(r.started)>=+start&&Date.parse(r.started)<=+now);
 const due=days.filter(d=>d.id&&d.date<=DailyPlan.key(now));
 const done=due.filter(d=>DailyPlan.completed(d,raw));
 const effort=raw.filter(r=>r.status==='completed'&&/^CIR-/.test(r.id)&&Number.isInteger(r.rpe)&&r.rpe>=1&&r.rpe<=10&&Number.isFinite(Date.parse(r.started))&&Date.parse(r.started)<=+now).sort((a,b)=>Date.parse(a.started)-Date.parse(b.started)).slice(-12).map(r=>({date:r.started,id:r.id,value:r.rpe}));
 const completed=current.filter(r=>r.status==='completed'||r.status==='recorded');
 const calendar=Array.from({length:7},(_,i)=>{const d=new Date(start);d.setDate(d.getDate()+i);const key=DailyPlan.key(d);return {key,active:completed.some(r=>DailyPlan.key(new Date(r.started))===key),future:+d>+now};});
 const seconds=completed.reduce((sum,r)=>sum+(Number.isFinite(r.seconds)&&r.seconds>=0?r.seconds:0),0);
 const missingDuration=completed.filter(r=>!Number.isFinite(r.seconds)||r.seconds<0).length;
 const monthStart=new Date(now.getFullYear(),now.getMonth(),1);
 const month=rows.filter(r=>Date.parse(r.started)>=+monthStart&&Date.parse(r.started)<=+now&&['completed','recorded'].includes(r.status));
 const monthActivity={days:new Set(month.map(r=>DailyPlan.key(new Date(r.started)))).size,seconds:month.reduce((a,r)=>a+(Number.isFinite(r.seconds)&&r.seconds>=0?r.seconds:0),0),missingDuration:month.filter(r=>!Number.isFinite(r.seconds)||r.seconds<0).length};
 return {monthActivity,calendar,seconds,missingDuration,days:new Set(current.filter(r=>r.status==='completed'||r.status==='recorded').map(r=>DailyPlan.key(new Date(r.started)))).size,fitness:current.filter(r=>r.status==='completed'&&r.category!=='run').length,runs:current.filter(r=>r.category==='run'&&(r.status==='completed'||r.status==='recorded')).length,due:due.length,done:done.length,effort};
}
return {summarize};})();
if(typeof module!=='undefined')module.exports=ProgressOverview;
