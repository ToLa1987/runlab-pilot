'use strict';
const RunPersonalProgress=(()=>{
 const valid=r=>r&&Number.isFinite(Date.parse(r.started))&&Number.isFinite(r.seconds)&&r.seconds>=300&&Number.isFinite(r.meters)&&r.meters>=200&&(!r.guided||r.guided.completed===true);
 const quality=r=>valid(r)&&r.gaps===0&&r.gpsDiagnosis?.accepted>=20&&r.gpsDiagnosis.goodSeconds>=r.seconds*.7&&r.gpsDiagnosis.accuracySum/r.gpsDiagnosis.accepted<=10;
 function summarize(record,history){
  if(!valid(record))return null;
  const now=new Date(record.started),start=new Date(now.getFullYear(),now.getMonth(),now.getDate());start.setDate(start.getDate()-(start.getDay()+6)%7);
  const prior=(Array.isArray(history)?history:[]).filter(r=>valid(r)&&Date.parse(r.started)<+now);
  const week=1+new Set(prior.filter(r=>Date.parse(r.started)>=+start).map(r=>r.started)).size;
  const result={week,comparison:null};
  // Only equal-duration, unguided base sessions; never compare recovery or intervals.
  const eligible=r=>quality(r)&&!r.guided&&r.workout==='base'&&r.targetType==='time'&&Number.isFinite(r.target)&&r.target>=5&&Math.abs(r.seconds-r.target*60)<=10;
  if(!eligible(record))return result;
  const previous=prior.filter(r=>eligible(r)&&r.target===record.target&&Math.abs(r.seconds-record.seconds)<=10&&+now-Date.parse(r.started)<=42*86400000).sort((a,b)=>Date.parse(b.started)-Date.parse(a.started))[0];
  if(previous)result.comparison={previousMeters:previous.meters,currentMeters:record.meters,minutes:record.target};
  return result;
 }
 return {summarize};
})();
if(typeof module!=='undefined')module.exports=RunPersonalProgress;
