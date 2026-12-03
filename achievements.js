(function(root){'use strict';
const movement=typeof module!=='undefined'?require('./adaptive.js'):null;
const valid=a=>a&&(movement||Adaptive).current(a.id,a)&&a.confirmed===true&&['easy','right'].includes(a.feedback)&&/^FIT-\d{3}$/.test(a.id)&&Number.isFinite(a.value)&&a.value>0;
function records(sessions,eligible){const best={};for(const s of sessions||[])for(const a of s.answers||[])if(valid(a)&&eligible(a.id))best[a.id]=Math.max(best[a.id]||0,a.value);return best;}
function improvements(sessions,answers,eligible){const old=records(sessions,eligible),now=records([{answers}],eligible);return Object.keys(now).filter(id=>old[id]>0&&now[id]>old[id]).map(id=>({id,before:old[id],value:now[id]}));}
function milestones(sessions,runs){const n=sessions.filter(s=>s.done>0).length,m=runs.reduce((sum,r)=>sum+(Number.isFinite(r.meters)&&r.meters>0?r.meters:0),0)/1000;return [{label:'Fitnesseinheiten',value:n,steps:[1,5,10,25,50,100]},{label:'Laufkilometer',value:m,steps:[1,5,10,25,50,100]}].map(x=>({...x,reached:x.steps.filter(v=>v<=x.value).at(-1)||0,next:x.steps.find(v=>v>x.value)||null}));}
function weekStart(today){
  const current=new Date(today+'T00:00:00Z');
  const monday=new Date(current);
  monday.setUTCDate(current.getUTCDate()-(current.getUTCDay()+6)%7);
  return monday.toISOString().slice(0,10);
}
function weekCount(today,days){
  const start=weekStart(today);
  return new Set(days.filter(day=>typeof day==='string'&&day>=start&&day<=today)).size;
}
function basisComplete(s){return !!s&&s.kind==='daily'&&s.finishedPlan===true&&Number.isInteger(s.done)&&s.done>0&&s.done===s.total;}
function weeklyBasis(today,sessions){
  const completed=new Set(sessions.filter(basisComplete).map(s=>s.date));
  const start=weekStart(today);
  const due=Math.min(7,Math.max(1,Math.round((Date.parse(today)-Date.parse(start))/86400000)+1));
  return {done:weekCount(today,[...completed]),due};
}
// Current schedule, not a reconstruction of past schedule changes.
function plannedWeek(today,sessions,schedule){
 const valid=false;
 const start=Date.parse(weekStart(today));
 const days=Array.from({length:7},(_,i)=>{
  const date=new Date(start+i*86400000).toISOString().slice(0,10);
  const rest=valid&&schedule[i]==='match';
  const complete=date<=today&&sessions.some(s=>s.date===date&&basisComplete(s));
  return {date,rest,complete,status:rest?'rest':complete?'done':date<today?'open':date===today?'today':'future'};
 });
 const planned=days.filter(d=>!d.rest),due=planned.filter(d=>d.date<=today);
 return {days,target:planned.length,due:due.length,done:due.filter(d=>d.complete).length,rest:days.filter(d=>d.rest&&d.date<=today).length};
}
function latestImprovement(sessions,eligible){
  const best={};
  let latest=null;
  for(const session of [...sessions].reverse().sort((a,b)=>a.date.localeCompare(b.date))){
    for(const [id,value] of Object.entries(records([session],eligible))){
      const before=best[id]||0;
      if(before&&value>before)latest={id,before,value};
      best[id]=Math.max(before,value);
    }
  }
  return latest;
}
// Awards are derived from saved records, not extra training targets.
function awards(today,sessions,schedule){
 const days=[...new Set((Array.isArray(sessions)?sessions:[]).filter(s=>basisComplete(s)&&/^\d{4}-\d{2}-\d{2}$/.test(s.date)&&s.date<=today).map(s=>s.date))].sort();
 const week=plannedWeek(today,sessions.filter(Boolean),schedule);
 const fullWeek=week.target>0&&week.due===week.target&&week.done===week.target&&week.days[6].date<=today;
 const comeback=days.some((day,i)=>i>0&&Date.parse(day)-Date.parse(days[i-1])>=14*86400000);
 return [
 {id:'start',title:'Kick-off',description:'Erstes vollständiges Tagestraining',earned:days.length>=1},
 {id:'regular',title:'Am Ball',description:'Tagestraining an fünf verschiedenen Tagen',earned:days.length>=5},
 {id:'week',title:'Planwoche',description:'Sieben Tagestrainings in dieser Woche',earned:fullWeek},
 {id:'return',title:'Comeback',description:'Wiedereinstieg nach mindestens 14 Tagen',earned:comeback}
 ];
}
const api={awards,records,improvements,milestones,weekStart,weekCount,basisComplete,weeklyBasis,plannedWeek,latestImprovement};if(typeof module!=='undefined')module.exports=api;else root.Achievements=api;
})(globalThis);
