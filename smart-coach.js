'use strict';
const SmartCoach2=(()=>{
// Calendar phases never grant a dose increase; existing exercise feedback remains authoritative.
function phase(date,records=[]){
 const now=Date.parse(date+'T12:00:00Z');
 const days=[...new Set(records.filter(r=>r&&r.kind==='daily'&&r.finishedPlan===true&&r.done>0&&r.done===r.total&&typeof r.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&r.date<date&&Number.isFinite(Date.parse(r.date+'T12:00:00Z'))).map(r=>r.date))].sort();
 let anchor=days[0]||date, previous=anchor;
 for(const d of days){if(Date.parse(d)-Date.parse(previous)>=28*86400000)anchor=d;previous=d;}
 if(now-Date.parse(previous+'T12:00:00Z')>=28*86400000)anchor=date;
 const elapsed=Math.max(0,Math.floor((now-Date.parse(anchor+'T12:00:00Z'))/86400000));
 const week=Math.floor(elapsed/7)%4+1;
 return {week,cycle:Math.floor(elapsed/28)+1,label:['Grundlagen','Aufbau','Entwicklung','Regeneration'][week-1]};
}
function adapt(base,date,records=[],schedule=null,api,runs=[],localDay=x=>String(x).slice(0,10)){
 const prior=records.filter(r=>r.kind==='daily'&&r.finishedPlan===true&&r.done===r.total&&r.total>0&&r.date<date&&Date.parse(date)-Date.parse(r.date)<=7*86400000&&Number.isInteger(r.sessionEffort)&&r.sessionEffort>=1&&r.sessionEffort<=5).sort((a,b)=>b.date.localeCompare(a.date));
 const byDay=new Map();
 for(const r of prior){const old=byDay.get(r.date);if(!old||r.sessionEffort>old.sessionEffort)byDay.set(r.date,r);}
 const distinct=[...byDay.values()];
 const heavy=distinct.length>=2&&distinct.slice(0,2).every(r=>r.sessionEffort>=4);
 const recent=d=>typeof d==='string'&&(d===date||Date.parse(date)-Date.parse(d)===86400000);
 const hard=r=>Number.isInteger(r.sessionEffort)&&r.sessionEffort>=4&&r.sessionEffort<=5;
 const recentDailyLoad=records.some(r=>r&&r.kind==='daily'&&r.done>0&&recent(r.date)&&hard(r));
 const extraLoad=records.some(r=>r&&r.kind!=='daily'&&r.done>0&&recent(r.date)&&hard(r))||runs.some(r=>r&&Number.isFinite(Date.parse(r.started))&&r.seconds>0&&recent(localDay(r.started))&&hard(r));
 const development=phase(date,records);
 const context=extraLoad?'extraRecovery':heavy?'light':recentDailyLoad?'dailyRecovery':development.week===4?'cycleRecovery':'normal';
 if(context==='normal')return {...base,development,context,reason:'Dein regulärer Wochenplan.'};
 const reasons={dailyRecovery:'Ein kürzlich als schwer bewertetes Tagestraining: heute lockere Mobilität.',cycleRecovery:'Regenerationswoche: heute lockere Mobilität.',extraRecovery:'Ein kürzlich als schwer bewertetes Zusatz- oder Lauftraining: heute lockere Mobilität.',light:'Zwei zuletzt als schwer bewertete Tagestrainings: heute weniger Belastung.'};
 const ids=['FIT-015','FIT-016','FIT-017','FIT-019','FIT-020','FIT-022','FIT-065','FIT-117','FIT-120','FIT-109'];
 const targets=Object.fromEntries(ids.map(id=>[id,api.rule(id).initial]));
 const seconds=ids.reduce((sum,id)=>sum+api.estimate(api.rule(id),targets[id]),0);
 return {...base,development,ids,targets,seconds,warmup:120,cooldown:Math.max(75,780-seconds),focus:'Lockere Mobilität',context,reason:reasons[context]};
}
return {adapt,phase};})();
if(typeof module!=='undefined')module.exports=SmartCoach2;
