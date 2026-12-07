'use strict';
const ProgramFilter=(()=>{
function duration(p){return p.steps.some(s=>s.reps)?null:p.steps.reduce((n,s)=>n+s.seconds,0)}
function matches(p,f,levels){const d=duration(p);return (!f.category||p.category===f.category)&&(!f.query||(p.title+' '+p.id+' '+p.category).toLowerCase().includes(f.query.trim().toLowerCase()))&&(!f.time||(f.time==='mixed'?d===null:d!==null&&d<=Number(f.time)*60))&&(!f.level||levels(p).includes(Number(f.level)))}
const goals={'Ganzkörper':'Ganzkörper','Beine':'Beinkraft','Oberkörper':'Oberkörper','Rumpf':'Stabilität','Beweglichkeit':'Beweglichkeit','Koordination':'Koordination'};
function recommend(all,goal,minutes){if(![5,10,15,20].includes(minutes))return null;if(goal==='Mix')goal='Beine + Oberkörper + Rumpf';const exact=all.find(p=>p.timedGoal===goal&&p.timedMinutes===minutes);if(exact)return exact;if(!Object.hasOwn(goals,goal))return null;const candidates=all.filter(p=>p.category===goals[goal]&&!p.outdoor&&!p.supervised&&!p.optional&&duration(p)!==null&&duration(p)<=minutes*60);return candidates.sort((a,b)=>duration(b)-duration(a))[0]||null;}
// Conservative recommendation only; never increase load or alter saved plans.
function adaptive(all,goal,minutes,{readiness='normal',circuits=[],runs=[],daily=[],form="fit",now=Date.now()}={}){
 const recent=(rows,hours)=> (Array.isArray(rows)?rows:[]).filter(r=>{const t=Date.parse(r?.ended||r?.started);return Number.isFinite(t)&&t<=now&&now-t<hours*3600000&&Number(r.seconds)>0;});
 const c=recent(circuits,24),r=recent(runs,24);
 const d=new Date(now), day=x=>`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;
 const yesterday=new Date(now);yesterday.setDate(d.getDate()-1);
 const today=day(d), prior=day(yesterday);
 const active=(Array.isArray(daily)?daily:[]).filter(x=>x&&(x.date===today||x.date===prior)&&(Number(x.done)>0||Number(x.seconds)>0));
 const hard=active.some(x=>Number(x.sessionEffort)>=4)||c.some(x=>Number(x.rpe)>=8)||r.some(x=>Number(x.sessionEffort)>=4);
 if(readiness==='rest'||hard||form==='exhausted')return {program:null,reason:'Heute Erholung bevorzugen. Kein zusätzliches Programm empfohlen.'};
 if(readiness==='light'||form==='tired'||active.some(x=>x.date===today)||c.length||r.length){if(goal!=='Beweglichkeit')return {program:null,reason:'Heute lieber lockere Beweglichkeit wählen oder erholen.'};const p=recommend(all,goal,5);return {program:p,reason:'Wegen deiner aktuellen Belastung: höchstens fünf Minuten locker und beschwerdefrei.'};}
 return {program:recommend(all,goal,minutes),reason:'Grundlagenstufe – saubere Technik vor Belastungssteigerung.'};
}
return {duration,matches,goals,recommend,adaptive};})();
if(typeof module!=='undefined')module.exports=ProgramFilter;
