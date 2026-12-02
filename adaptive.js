'use strict';
const Adaptive=(()=>{
const groups=[[1,37,38,39,40,41,42,43,44,103,104,105,106],[2,5,7,9,12,14,51,52,53,54,55,56,57,58],[3,4,6,10,11,59,60,61,62,63,64],[8,13,25,26,27,28,29,30,97,98,99,100,101,102],[15,16,17,18,19,20,21,22,23,24,65,66,67,68,69,70,71,72,73,74,107,108,109,110,111,112],[31,32,33,34,35,36,113,114,115,116],[117,118,120],[45,46,47,48,49,50,91,92,93,94,95,96],[75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,119]];
const holds=new Set([3,6,8,13,25,33,44,59,62,63,104,113,114]);const stretches=new Set([16,20,22,23,69,70,73,110,111]);const sides=new Set([4,6,7,8,10,11,12,13,14,16,17,18,19,20,21,22,23,24,25,26,29,30,31,32,34,36,47,50,51,56,57,58,60,62,70,73,74,106,109,110,113,115,116]);
const paths=[[37,38,1],[5,58,12],[25,13,26,8],[62,6],[2,52]];const idOf=n=>'FIT-'+String(n).padStart(3,'0');
function rule(id){const n=Number(id.slice(-3)),g=groups.findIndex(a=>a.includes(n)),timed=holds.has(n)||stretches.has(n)||g===6||[67,72,48,93,94].includes(n),side=sides.has(n),fixed=[4,6,7,8].includes(g)||g===3&&!timed;const initial=timed?([6,8,62].includes(n)?15:g===6?30:20):g===7?([45,91].includes(n)?3:4):side?6:n===2||n===9?12:8;return {id,g,fixed,timed,side,initial,limit:g===7?(timed?20:6):timed?40:side?12:20,eligible:g>=0&&g!==8,rest:g===7?60:[0,1,2,5].includes(g)?30:15};}
function next(r,old={},feedback){let v=Math.min(r.limit,Math.max(1,old.value??r.initial));if(feedback==='skip'||feedback==='hard'||r.fixed||!['easy','right','done'].includes(feedback))return {value:v,streak:old.streak??0};return {value:Math.min(r.limit,v+(r.timed?2:1)),streak:v>=r.limit?Math.min(2,(old.streak??0)+1):0};}
function value(r,levels){return Math.min(r.limit,Math.max(1,levels[r.id]?.value??r.initial))}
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
const gentle=['team','pre','match','recovery'].includes(dayType);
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
return {group:g,ids,seconds,light,warmup:extra?0:180,cooldown:extra?0:Math.max(120,720-seconds)};}
const weekly = [
  {focus:'Oberkörper und Rumpf', exercises:[37,40,3,4,19,66,117]},
  {focus:'Beine und Gleichgewicht', exercises:[2,5,9,13,17,20,118]},
  {focus:'Beweglichkeit und Regeneration', exercises:[15,16,18,22,65,120,117]},
  {focus:'Oberkörper und Körperspannung', exercises:[38,39,44,6,10,19,118]},
  {focus:'Beinachsen und Hüftstabilität', exercises:[7,12,32,34,36,23,120]},
  {focus:'Koordination und Gleichgewicht', exercises:[25,26,27,28,29,30,118]},
  {focus:'Lockere Mobilität', exercises:[16,17,19,20,22,120,117]}
];
function weeklyPlan(date,records=[],levels={}){
  const weekday=(new Date(date+'T12:00:00Z').getUTCDay()+6)%7;
  const day=weekly[weekday];
  const ids=day.exercises.map(idOf);
  const latest={};
  const history={};
  for(const record of records){
    if(record.kind!=='daily'||typeof record.date!=='string'||record.date>date)continue;
    for(const answer of record.answers||[]){
      const confirmed=answer.confirmed===true&&['easy','right'].includes(answer.feedback);
      if((confirmed||answer.feedback==='hard')&&ids.includes(answer.id)&&
        Number.isFinite(answer.value)&&answer.value>0){
        const entry={date:record.date,confirmed,value:answer.value};
        (history[answer.id]??=[]).push(entry);
        if(!latest[answer.id]||record.date>latest[answer.id].date)latest[answer.id]=entry;
      }
    }
  }
  const targets=Object.fromEntries(ids.map(id=>{
    const exercise=rule(id);
    if(exercise.fixed)return [id,exercise.initial];
    const limit=Math.min(exercise.limit,exercise.initial+(exercise.timed?8:3));
    const previous=latest[id];
    let target=value(exercise,levels);
    if(previous){
      const gap=(Date.parse(date+'T12:00:00Z')-Date.parse(previous.date+'T12:00:00Z'))/86400000;
      const step=exercise.timed?2:1;
      const earlier=history[id].filter(a=>a.date<previous.date).sort((a,b)=>b.date.localeCompare(a.date))[0];
      target=previous.value;
      if(gap>=28)target=Math.min(target,exercise.initial);
      else if(gap>=14)target=Math.min(target,Math.max(exercise.initial,target-step));
      else if(gap>0&&!previous.confirmed&&earlier&&!earlier.confirmed)target=Math.max(1,target-step);
      else if(gap>0&&previous.confirmed)target=next(exercise,{value:target},'right').value;
    }
    return [id,Math.min(limit,target)];
  }));
  const seconds=ids.reduce((sum,id)=>sum+estimate(rule(id),targets[id]),0);
  const warmup=120;
  const cooldown=Math.max(75,Math.min(240,900-seconds-warmup));
  return {group:-1,ids,targets,seconds,warmup,cooldown,focus:day.focus,weekday};
}
const weekFocus=weekly.map(day=>day.focus);
function extension(records,date,levels,random=Math.random){
  const answers=records.filter(record=>record.date===date).flatMap(record=>record.answers||[])
    .filter(answer=>/^FIT-\d{3}$/.test(answer.id));
  const used=new Set(answers.map(answer=>answer.id));
  const loaded=new Set(answers.filter(answer=>answer.feedback!=='skip').map(answer=>rule(answer.id).g));
  const grouped=[4,5,6,3].map(g=>({
    loaded:loaded.has(g),order:random(),pool:groups[g].map(idOf).filter(id=>!used.has(id))
  })).sort((a,b)=>Number(a.loaded)-Number(b.loaded)||a.order-b.order);
  const ids=[];
  let seconds=0;
  for(const {pool} of grouped){
    if(ids.length===3)break;
    const affordable=pool.filter(id=>seconds+estimate(rule(id),value(rule(id),levels))<=360);
    if(!affordable.length)continue;
    const id=affordable[Math.floor(random()*affordable.length)];
    ids.push(id);
    seconds+=estimate(rule(id),value(rule(id),levels));
  }
  return {group:-1,ids,seconds,warmup:0,cooldown:0};
}
return {rule,next,plan,weeklyPlan,weekFocus,extension,value,estimate,variant,promoted};})();if(typeof module!=='undefined')module.exports=Adaptive;
