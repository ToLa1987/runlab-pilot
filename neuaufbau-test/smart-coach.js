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
 return {week,cycle:Math.floor(elapsed/28)+1,label:['Grundlagen','Aufbau','Entwicklung','Entwicklung'][week-1]};
}
// Count recent completed or explicitly hard strength exposures, not physiological recovery.
function regionalLoad(date,records=[],runs=[],circuits=[],localDay=x=>String(x).slice(0,10),api){
 const counts={upper:0,legs:0,core:0};
 const recent=d=>typeof d==='string'&&[0,86400000].includes(Date.parse(date)-Date.parse(d));
 const region=id=>{if(typeof id!=='string'||!/^FIT-\d{3}$/.test(id))return null;return ({0:'upper',1:'legs',2:'core',7:'legs',8:'legs'})[api.rule(id).g]||null;};
 for(const r of records){if(!r||!recent(r.date)||!(r.done>0))continue;for(const a of r.answers||[]){if(!a||!(a.confirmed===true||a.feedback==='hard')||a.feedback==='skip'||!Number.isFinite(a.value)||a.value<=0)continue;const k=region(a.id);if(k)counts[k]++;}}
 for(const r of circuits){if(!r||!Number.isFinite(r.seconds)||r.seconds<=0||!recent(localDay(r.ended||r.started)))continue;for(const a of r.steps||[]){if(!a||a.skipped||!(a.repetitions>0||a.seconds>0))continue;const k=region(a.id);if(k)counts[k]++;}}
 for(const r of runs){if(r&&Number.isFinite(r.seconds)&&r.seconds>=900&&recent(localDay(r.started)))counts.legs+=3;}
 return counts;
}
function circuitEffort(record){
 const effort=record?.sessionEffort;
 if(Number.isInteger(effort)&&effort>=1&&effort<=5)return effort;
 return Number.isFinite(record?.rpe)&&record.rpe>=8&&record.rpe<=10?4:null;
}
function adapt(base,date,records=[],schedule=null,api,runs=[],localDay=x=>String(x).slice(0,10),circuits=[]){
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
 const age=d=>(Date.parse(date)-Date.parse(d))/86400000;
 const entries=[...records.filter(r=>r?.done>0).map(r=>({date:r.date,seconds:r.seconds,effort:r.sessionEffort})),...runs.filter(r=>r?.seconds>0).map(r=>({date:localDay(r.started),seconds:r.seconds,effort:r.sessionEffort})),...circuits.filter(r=>r?.seconds>0).map(r=>({date:localDay(r.started),seconds:r.seconds,effort:circuitEffort(r)}))].filter(r=>age(r.date)>=0&&age(r.date)<28);
 const load=n=>entries.filter(r=>age(r.date)<n).reduce((sum,r)=>sum+Math.min(180,Math.max(0,Number(r.seconds)||0)/60)*(r.effort>=4?1.5:1),0);
 const activeDays=new Set(entries.filter(r=>age(r.date)>0).map(r=>r.date)).size;
 const accumulated=load(2)>=60||load(7)>=180;
 const todayIntenseRun=runs.some(r=>r?.seconds>0&&localDay(r.started)===date&&['RL-P001','RL-P003','RL-P004','RL-P005','RL-P007','RL-P012','RL-P013','RL-P016','RL-P017','RL-P018'].includes(r.guided?.id));
 const hardCircuit=circuits.some(r=>r?.seconds>0&&recent(localDay(r.ended||r.started))&&circuitEffort(r)>=4);
 const i=(new Date(date+'T12:00:00Z').getUTCDay()+6)%7;
 const valid=Array.isArray(schedule)&&schedule.length===7&&schedule.every(v=>['free','team','match'].includes(v));
 const football=valid?(schedule[i]==='match'?'Heute ist dein regulärer Spieltag.':schedule[(i+1)%7]==='match'?'Morgen ist dein regulärer Spieltag.':schedule[(i+6)%7]==='match'?'Gestern war dein regulärer Spieltag.':schedule[i]==='team'?'Heute steht regulär Vereinstraining an.':schedule[(i+6)%7]==='team'?'Gestern stand regulär Vereinstraining an.':''):'';
 const context=(extraLoad||todayIntenseRun||hardCircuit)?'extraRecovery':heavy?'light':recentDailyLoad?'dailyRecovery':accumulated?'light':football?'footballRecovery':'normal';
 if(context==='normal'){
 const regional=regionalLoad(date,records,runs,circuits,localDay,api);
 const key=id=>({0:'upper',1:'legs',2:'core',7:'legs',8:'legs'})[api.rule(id).g];
 const affected=base.ids.filter(id=>regional[key(id)]>=3);
 if(affected.length){
   const ids=base.ids.filter(id=>!affected.includes(id));
   const targets=Object.fromEntries(ids.map(id=>[id,base.targets[id]]));
   let seconds=ids.reduce((sum,id)=>sum+api.estimate(api.rule(id),targets[id]),0);
   for(const id of ['FIT-015','FIT-016','FIT-019','FIT-020','FIT-022','FIT-065','FIT-117','FIT-120','FIT-109']){
     if(ids.includes(id)||ids.length>=base.ids.length)continue;
     const r=api.rule(id),cost=api.estimate(r,r.initial);
     if(seconds+cost>base.seconds)continue;
     ids.push(id);targets[id]=r.initial;seconds+=cost;
   }
   const labels={upper:'Oberkörper',legs:'Beine',core:'Rumpf'};
   const areas=[...new Set(affected.map(key))].map(k=>labels[k]).join(', ');
   return {...base,ids,targets,seconds,cooldown:Math.max(75,900-base.warmup-seconds),development,context:'normal',regionalAdjusted:true,focus:'Angepasstes Training',reason:'Zuletzt häufig beansprucht: '+areas+'. Heute weniger direkte Belastung dieser Bereiche.'};
 }
 const ready=activeDays>=6&&entries.some(r=>age(r.date)>0&&age(r.date)<=7)&&load(2)<15&&load(7)<75;
 const targets={...base.targets};
 // Only restore previously tolerated doses; never exceed the established weekly target.
 if(ready){for(const id of base.ids){const rule=api.rule(id);if(rule.fixed||![0,1,2,5].includes(rule.g))continue;
 const previous=records.filter(r=>age(r.date)>0&&age(r.date)<28&&r.sessionEffort>=1&&r.sessionEffort<=3).flatMap(r=>r.answers||[]).filter(a=>a.id===id&&a.confirmed===true&&['easy','right'].includes(a.feedback)&&api.current(id,a)&&a.value>=targets[id]+(rule.timed?2:1));
 if(previous.length>=2){const next=Math.min(rule.limit,rule.initial+(rule.timed?8:3),targets[id]+(rule.timed?2:1));if(next>targets[id])targets[id]=next;break;}}}
 const seconds=base.ids.reduce((sum,id)=>sum+api.estimate(api.rule(id),targets[id]),0);
 return {...base,targets,seconds,cooldown:Math.max(75,900-base.warmup-seconds),development,context,reason:ready?'Wenig kürzliche Belastung: reguläres Training mit bewährten Anforderungen.':'Dein regulärer Wochenplan.'};
 }
 if(context==='footballRecovery'){
 const regional=regionalLoad(date,records,runs,circuits,localDay,api);
 const gentle=schedule[i]==='match'||schedule[(i+1)%7]==='match';
 const pool=[...(gentle?['FIT-037','FIT-040','FIT-059','FIT-060']:['FIT-037','FIT-039','FIT-040','FIT-004','FIT-059','FIT-060']), 'FIT-015','FIT-016','FIT-019','FIT-020','FIT-022','FIT-065','FIT-117','FIT-120','FIT-109'];
 const ids=[],targets={};let seconds=0;
 for(const id of pool){const r=api.rule(id),key=({0:'upper',2:'core'})[r.g];if(key&&regional[key]>=3)continue;const cost=api.estimate(r,r.initial);if(seconds+cost>705)continue;ids.push(id);targets[id]=r.initial;seconds+=cost;}
 return {...base,development,ids,targets,seconds,warmup:120,cooldown:Math.max(75,780-seconds),focus:'Ergänzendes Training',context,footballAdjusted:true,reason:football+' Heute ergänzend und locker trainieren, ohne intensive Beinbelastung.'};
 }
 const reasons={footballRecovery:football+' Deshalb heute nur lockere Mobilität.',dailyRecovery:'Ein kürzlich als schwer bewertetes Tagestraining: heute lockere Mobilität.',cycleRecovery:'Regenerationswoche: heute lockere Mobilität.',extraRecovery:'Kürzlich belastendes Zusatz- oder Lauftraining: heute lockere Mobilität.',light:'Deine bisherige Trainingsbelastung: heute weniger Belastung.'};
 const ids=['FIT-015','FIT-016','FIT-017','FIT-019','FIT-020','FIT-022','FIT-065','FIT-117','FIT-120','FIT-109'];
 const targets=Object.fromEntries(ids.map(id=>[id,api.rule(id).initial]));
 const seconds=ids.reduce((sum,id)=>sum+api.estimate(api.rule(id),targets[id]),0);
 return {...base,development,ids,targets,seconds,warmup:120,cooldown:Math.max(75,780-seconds),focus:'Lockere Mobilität',context,reason:reasons[context],...(context==='footballRecovery'?{footballAdjusted:true}:{})};
}
return {adapt,phase,regionalLoad,circuitEffort};})();
if(typeof module!=='undefined')module.exports=SmartCoach2;
