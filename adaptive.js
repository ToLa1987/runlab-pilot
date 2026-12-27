'use strict';
const Adaptive=(()=>{
const groups=[[1,37,38,39,40,41,42,43,44,103,104,105,106],[2,5,7,9,12,14,51,52,53,54,55,56,57,58],[3,4,6,10,11,59,60,61,62,63,64],[8,13,25,26,27,28,29,30,97,98,99,100,101,102],[15,16,17,18,19,20,21,22,23,24,65,66,67,68,69,70,71,72,73,74,107,108,109,110,111,112],[31,32,33,34,35,36,113,114,115,116],[117,118,120],[45,46,47,48,49,50,91,92,93,94,95,96],[75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,119]];
const holds=new Set([3,6,8,13,25,33,44,59,62,63,104,113,114]);const stretches=new Set([16,20,22,23,69,70,73,110,111]);const sides=new Set([4,6,7,8,10,11,12,13,14,16,17,18,19,20,21,22,23,24,25,26,29,30,31,32,34,36,42,43,47,50,51,56,57,58,60,62,69,70,73,74,106,108,109,110,113,115,116]);
const paths=[[37,38,1],[5,58,12],[25,13,26,8],[62,6],[2,52]];const idOf=n=>'FIT-'+String(n).padStart(3,'0');
// Historical doses remain in the journal. Only records for the current movement feed progression.
const revisedMovements=new Set([29, 75, 76, 77, 78, 79, 80, 81, 82, 84, 85, 86, 87, 89, 90, 98, 99, 100, 102, 109, 112, 119].map(idOf));
function current(id,record){return !revisedMovements.has(id)||record?.movementRevision===1;}
function revisedDraft(draft){
  if(!draft||draft.movementRevision===1)return draft;
  const targets={...draft.targets};
  const pending=draft.ids.slice(draft.index);
  for(const id of pending)if(!current(id,draft))targets[id]=Math.min(targets[id]??rule(id).initial,rule(id).initial);
  return {...draft,targets,movementRevision:1,timer:draft.phase!=='exercise'||current(pending[0],draft)?draft.timer:undefined};
}
function rule(id){const n=Number(id.slice(-3)),g=groups.findIndex(a=>a.includes(n)),timed=holds.has(n)||stretches.has(n)||g===6||[67,72,48,93,94].includes(n),side=sides.has(n),fixed=[4,6,7,8].includes(g)||g===3&&!timed;const initial=timed?([6,8,62].includes(n)?15:g===6?30:20):g===7?([45,91].includes(n)?3:4):side?6:n===2||n===9?12:8;return {id,g,fixed,timed,side,initial,limit:g===7?(timed?20:6):timed?40:side?12:20,eligible:g>=0&&g!==8,rest:g===7?60:[0,1,2,5].includes(g)?30:15};}
function counting(r){if(r.timed)return r.side?"Haltezeit oder Bewegungszeit gilt je Seite. Nach dem Signal die Seite wechseln.":"Die Zeit gilt insgesamt. Bei Ermüdung früher aufhören.";if(r.id==='FIT-015')return "Jeder Wechsel auf die andere Seite zählt einmal.";return r.side?"Die Wiederholungszahl gilt für jede Seite. Bei abwechselnder Bewegung beide Seiten gleich oft ausführen.":"Die Wiederholungszahl gilt insgesamt. Kontrolliert ausführen und bei Ermüdung aufhören.";}
function next(r,old={},feedback){if(!current(r.id,old))old={};return {...nextDose(r,old,feedback),...(revisedMovements.has(r.id)?{movementRevision:1}:{})};}
function nextDose(r,old,feedback){let v=Math.min(r.limit,Math.max(1,old.value??r.initial));if(feedback==='skip'||feedback==='hard'||r.fixed||!['easy','right','done'].includes(feedback))return {value:v,streak:old.streak??0};return {value:Math.min(r.limit,v+(r.timed?2:1)),streak:v>=r.limit?Math.min(2,(old.streak??0)+1):0};}
function value(r,levels){return Math.min(r.limit,Math.max(1,(current(r.id,levels[r.id])?levels[r.id]?.value:undefined)??r.initial))}
function estimate(r,v){return (r.timed?v:v*4)*(r.side?2:1)+r.rest+15}
function variant(n,levels){const path=paths.find(p=>p.includes(n));if(!path)return n;const i=path.indexOf(n),r=rule(idOf(n));return i<path.length-1&&levels[r.id]?.value>=r.limit&&levels[r.id]?.streak>=2?path[i+1]:n}
// Only comparable movement families are promoted automatically.
const progressionPaths=[[37,38,1],[2,52]];
function promoted(n,levels){const path=progressionPaths.find(p=>p.includes(n));if(!path)return n;let i=path.indexOf(n);while(i<path.length-1){const r=rule(idOf(path[i])),l=levels[r.id];if(!(l?.value>=r.limit&&l?.streak>=2))break;i++;}return path[i];}
function plan(date,records=[],extra=false,levels={},dayType='free'){
const day=Math.floor(Date.parse(date)/86400000), recent=records.filter(x=>Date.parse(date)-Date.parse(x.date)>=0&&Date.parse(date)-Date.parse(x.date)<=86400000);
const used=new Set(recent.flatMap(x=>(x.answers||[]).filter(a=>a.feedback!=='skip').map(a=>a.id)));
const loaded=new Set([...used].map(id=>rule(id).g));
const ids=[];let seconds=0;const max=extra?420:600;
const gentle=false;
function add(n){n=promoted(n,levels);const id=idOf(n),r=rule(id),cost=estimate(r,value(r,levels));if(ids.includes(id)||seconds+cost>max)return false;ids.push(id);seconds+=cost;return true}
function pick(g){const pool=groups[g],offset=((day%pool.length)+pool.length)%pool.length;const candidates=pool.map((_,i)=>pool[(i+offset)%pool.length]);for(const n of [...candidates.filter(n=>!used.has(idOf(n))),...candidates]){if(add(n))return true}return false}
const light=extra||day%3===0||[0,1,2].every(g=>loaded.has(g));
if(gentle){
  for(const g of [4,6,4,4,6,4,6,4,4,4,4,4,4,4]){
    if(seconds>=max-50)break;
    pick(g);
  }
}else{
  for(const g of light?[4,3,5,6,2]:[1,0,2,3,4])pick(g);
  for(const g of [4,5,6,3,4,6,5]){
    if(seconds>=max-55)break;
    pick(g);
  }
}
const g=-1;
return {group:g,ids,seconds,light,warmup:0,cooldown:0};}
const weekly = [
  {focus:'Oberkörper und Rumpf', exercises:[37,40,3,4,19,66,117,109,112]},
  {focus:'Beine und Gleichgewicht', exercises:[2,33,9,13,17,20,114,21,65]},
  {focus:'Beweglichkeit und Regeneration', exercises:[15,16,18,22,65,120,117,19,20,109]},
  {focus:'Oberkörper und Körperspannung', exercises:[38,39,105,6,10,19,118,109,112]},
  {focus:'Beinachsen und Hüftstabilität', exercises:[7,54,32,55,36,23,120,17,20]},
  {focus:'Koordination und Gleichgewicht', exercises:[25,26,27,28,29,30,118,17,19,102]},
  {focus:'Lockere Mobilität', exercises:[16,17,19,20,22,120,117,15,65,109]}
];
// Cache only deterministic rotation, never individual training targets.
const rotationCache=new Map();
function weeklyPlan(date,records=[],levels={}){
  const weekday=(new Date(date+"T12:00:00Z").getUTCDay()+6)%7;
  const day=weekly[weekday];
  // Rebuild a deterministic rolling schedule, including the actual previous day's substitutions.
  const epoch=Date.UTC(2020,0,6), dayNumber=Math.floor((Date.parse(date+'T12:00:00Z')-epoch)/86400000);
  const historyByDate=new Map();
  for(const r of records){if(r.kind!=='daily')continue;const set=historyByDate.get(r.date)||new Set();for(const a of r.answers||[])set.add(a.id);historyByDate.set(r.date,set);}
  const key=JSON.stringify([...historyByDate].filter(([d])=>d<date).sort(([a],[b])=>a.localeCompare(b)).map(([d,set])=>[d,[...set].sort()]));
  let cache=rotationCache.get(key);
  if(!cache){cache=new Map();rotationCache.set(key,cache);if(rotationCache.size>4)rotationCache.delete(rotationCache.keys().next().value);}
  let ids=[],start=0;
  if(cache.has(dayNumber)){ids=cache.get(dayNumber).slice();start=dayNumber+1;}
  else if(cache.size){for(const [n,previous] of cache){if(n<dayNumber&&n>=start){start=n+1;ids=previous.slice();}}}
  for(let n=start;n<=dayNumber;n++){
    const base=weekly[n%7].exercises.map(idOf);
    const priorDate=new Date(epoch+(n-1)*86400000).toISOString().slice(0,10);
    const used=new Set([...ids,...(historyByDate.get(priorDate)||[])]);
    const next=[];
    for(const id of base){
      const pool=groups[rule(id).g].map(idOf);
      const offset=Math.floor(n/7)%pool.length;
      const rotated=pool.slice(offset).concat(pool.slice(0,offset));
      const replacement=rotated.find(x=>!used.has(x)&&!next.includes(x)&&!base.includes(x));
      next.push((used.has(id)||next.includes(id))&&replacement?replacement:id);
    }
    ids=next;
  }
  if(ids.length&&Number.isFinite(dayNumber)){cache.set(dayNumber,ids.slice());if(cache.size>64)cache.delete(cache.keys().next().value);}
  if(!ids.length)ids=day.exercises.map(idOf);
  const history={};
  const selected=new Set(ids);
  for(const record of records){
    if(record.kind!=='daily'||typeof record.date!=='string'||record.date>date||!/^\d{4}-\d{2}-\d{2}$/.test(record.date)||!Number.isFinite(Date.parse(record.date+'T12:00:00Z')))continue;
    for(const answer of record.answers||[]){
      if(!current(answer.id,answer))continue;
      const confirmed=answer.confirmed===true&&['easy','right'].includes(answer.feedback);
      const heavySession=Number.isInteger(record.sessionEffort)&&record.sessionEffort>=4&&record.sessionEffort<=5;
      if((confirmed||answer.feedback==='hard')&&selected.has(answer.id)&&
        Number.isFinite(answer.value)&&answer.value>0){
        const entry={date:record.date,confirmed:confirmed&&!heavySession,value:answer.value,effort:record.sessionEffort};
        const entries=history[answer.id]??=new Map();
        const old=entries.get(entry.date);
        // Repeated sessions on one day count once; conflicting feedback cannot grant progression.
        entries.set(entry.date,old?{
          date:entry.date,confirmed:old.confirmed&&entry.confirmed&&old.value===entry.value,
          value:Math.min(old.value,entry.value),effort:Math.max(old.effort||0,entry.effort||0)||undefined
        }:entry);
      }
    }
  }
  const targets=Object.fromEntries(ids.map(id=>{
    const exercise=rule(id);
    if(exercise.fixed)return [id,exercise.initial];
    const limit=Math.min(exercise.limit,exercise.initial+(exercise.timed?8:3));
    let previous,earlier;
    for(const entry of history[id]?.values()??[]){
      if(!previous||entry.date>previous.date){earlier=previous;previous=entry;}
      else if(!earlier||entry.date>earlier.date)earlier=entry;
    }
    let target=value(exercise,levels);
    if(previous){
      const gap=(Date.parse(date+'T12:00:00Z')-Date.parse(previous.date+'T12:00:00Z'))/86400000;
      const step=exercise.timed?2:1;
      target=previous.value;
      if(gap>=28)target=Math.min(target,exercise.initial);
      else if(gap>=14)target=Math.min(target,Math.max(exercise.initial,target-step));
      else if(gap>0&&!previous.confirmed&&earlier&&!earlier.confirmed)target=Math.max(1,target-step);
      else if(gap>0&&previous.confirmed){
        // Explicit feedback: require two successful exposures at the same dose before increasing.
        // Missing session feedback cannot authorize an increase.
        const explicit=Number.isInteger(previous.effort)&&previous.effort>=1&&previous.effort<=3;
        if(explicit&&(earlier?.confirmed&&(Date.parse(previous.date)-Date.parse(earlier.date))/86400000<28&&earlier.value===previous.value&&Number.isInteger(earlier.effort)&&earlier.effort>=1&&earlier.effort<=3))target=next(exercise,{value:target},'right').value;
      }
    }
    return [id,Math.max(1,Math.min(limit,target))];
  }));
  const seconds=ids.reduce((sum,id)=>sum+estimate(rule(id),targets[id]),0);
  const warmup=0;
  const cooldown=0;
  return {group:-1,ids,targets,seconds,warmup,cooldown,focus:day.focus,weekday};
}
const weekFocus=weekly.map(day=>day.focus);
function extension(records,date,levels,random=Math.random,minutes=6){
  const budget=[5,10,15].includes(minutes)?minutes*60:360;
  const answers=records.filter(record=>record.date===date).flatMap(record=>record.answers||[])
    .filter(answer=>/^FIT-\d{3}$/.test(answer.id));
  const used=new Set(answers.map(answer=>answer.id));
  const loaded=new Set(answers.filter(answer=>answer.feedback!=='skip').map(answer=>rule(answer.id).g));
  const grouped=[4,5,6,3].map(g=>({
    loaded:loaded.has(g),order:random(),pool:groups[g].map(idOf).filter(id=>!used.has(id))
  })).sort((a,b)=>Number(a.loaded)-Number(b.loaded)||a.order-b.order);
  const ids=[];
  let seconds=0;
  for(let round=0;round<(minutes===6?1:20);round++){
  const before=ids.length;
  for(const {pool} of grouped){
    if(minutes===6&&ids.length===3)break;
    const affordable=pool.filter(id=>!ids.includes(id)&&seconds+estimate(rule(id),value(rule(id),levels))<=budget);
    if(!affordable.length)continue;
    const id=affordable[Math.floor(random()*affordable.length)];
    ids.push(id);
    seconds+=estimate(rule(id),value(rule(id),levels));
  }
  if(ids.length===before)break;
  }
  return {group:-1,ids,seconds,warmup:0,cooldown:0,requestedMinutes:minutes};
}
function shorten(base,minutes){
 if(![5,10,15].includes(minutes)||!base.ids.length)return base;
 const budget=minutes*60;
 if(base.warmup+base.seconds+base.cooldown<=budget)return base;
 const warmup=0,cooldown=0;
 const ids=[];let seconds=0;
 for(const id of base.ids){const cost=estimate(rule(id),base.targets[id]);if(seconds+cost<=budget-warmup-cooldown){ids.push(id);seconds+=cost;}}
 return {...base,ids,targets:Object.fromEntries(ids.map(id=>[id,base.targets[id]])),seconds,warmup,cooldown,requestedMinutes:minutes};
}
// Conservative substitutions for the existing daily plan; never increase estimated dose.
function environment(base,{space=false,quiet=false}={}){
 if(!space&&!quiet||!base.ids.length)return base;
 const replacements=space?{ 'FIT-007':'FIT-051','FIT-030':base.ids.includes('FIT-102')?'FIT-101':'FIT-102' }:{};
 const ids=[],targets={},changes=[];let seconds=0;
 for(const old of base.ids){
  const id=replacements[old]||old,r=rule(id),cost=estimate(rule(old),base.targets[old]);
  // Current daily plans contain no jumps; reject any unsupported future jump or running exercise.
  if((quiet||space)&&[7,8].includes(r.g))return {...base,environmentUnavailable:true};
  if(ids.includes(id))return {...base,environmentUnavailable:true};
  let target=id===old?base.targets[old]:Math.min(r.initial,base.targets[old]);
  while(target>1&&estimate(r,target)>cost)target--;
  if(estimate(r,target)>cost)return {...base,environmentUnavailable:true};
  ids.push(id);targets[id]=target;seconds+=estimate(r,target);
  if(id!==old)changes.push({from:old,to:id});
 }
 return {...base,ids,targets,seconds,cooldown:0,environment:{space,quiet},changes};
}
function readiness(base,form){
 if(!base.ids.length||!['tired','exhausted'].includes(form))return base;
 if(form==='exhausted')return {...base,readiness:form};
 if(base.context&&base.context!=='normal'&&base.context!=='footballRecovery')return {...base,readiness:form};
 const pool=['FIT-015','FIT-016','FIT-017','FIT-019','FIT-020','FIT-022','FIT-065','FIT-117','FIT-120','FIT-109'];
 const budget=base.seconds+base.warmup+base.cooldown,ids=[],targets={};let seconds=0;
 for(const id of pool){const r=rule(id),cost=estimate(r,r.initial);if(seconds+cost<=budget){ids.push(id);targets[id]=r.initial;seconds+=cost;}}
 return {...base,ids,targets,seconds,warmup:0,cooldown:0,focus:'Lockere Mobilität',readiness:form};
}
// The same selected plan drives the preview and the session snapshot.
function select(base,{form='fit',minutes=15,space=false,quiet=false}={}){
 const plan=environment(shorten(readiness(base,form),minutes),{space,quiet});
 return plan;
}
// Conservative, explicitly paired movement families. No generic category swaps.
function alternatives(session,id){
 const pairs={'FIT-001':['FIT-038','FIT-037'],'FIT-038':['FIT-037'],'FIT-012':['FIT-005'],'FIT-058':['FIT-005'],'FIT-052':['FIT-002']};
 if(!session||session.phase!=='exercise'||session.ids[session.index]!==id||session.timer||session.exchangeStarted===session.index||session.readiness||session.regionalAdjusted||session.context&&session.context!=='normal')return [];
 const old=rule(id),v=session.targets?.[id];if(!Number.isInteger(v)||v<1||v>old.limit)return [];
 return (pairs[id]||[]).filter(to=>!session.ids.includes(to)).flatMap(to=>{
  const r=rule(to),target=Math.min(r.initial,v);if(estimate(r,target)>estimate(old,v))return [];
  return [{id:to,target}];
 });
}
function confirmedHistory(id,sessions){
 const r=rule(id);if(!r.eligible||r.fixed||![0,1,2,5].includes(r.g))return [];
 return (Array.isArray(sessions)?sessions:[]).slice().reverse().flatMap(s=>Array.isArray(s?.answers)?s.answers:[]).filter(a=>a&&a.id===id&&current(id,a)&&a.confirmed===true&&['right','easy'].includes(a.feedback)&&Number.isInteger(a.value)&&a.value>0&&a.value<=r.limit);
}
function datedHistory(id,sessions,today=new Date().toLocaleDateString('sv-SE')){
 return (Array.isArray(sessions)?sessions:[]).slice().reverse().filter(s=>s&&typeof s.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s.date)&&s.date<=today&&Number.isFinite(Date.parse(s.date))&&new Date(s.date).toISOString().slice(0,10)===s.date).sort((a,b)=>a.date.localeCompare(b.date)).flatMap(s=>confirmedHistory(id,[s]).map(a=>({date:s.date,value:a.value})));
}
return {select,datedHistory,alternatives,confirmedHistory,current,revisedDraft,readiness,environment,shorten,rule,counting,next,plan,weeklyPlan,weekFocus,extension,value,estimate,variant,promoted};})();if(typeof module!=='undefined')module.exports=Adaptive;
