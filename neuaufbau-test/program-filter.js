'use strict';
const ProgramFilter=(()=>{
function duration(p){return p.steps.some(s=>s.reps)?null:p.steps.reduce((n,s)=>n+s.seconds,0)}
function matches(p,f,levels){const d=duration(p);return (!f.category||p.category===f.category)&&(!f.query||(p.title+' '+p.id+' '+p.category).toLowerCase().includes(f.query.trim().toLowerCase()))&&(!f.time||(f.time==='mixed'?d===null:d!==null&&d<=Number(f.time)*60))&&(!f.level||levels(p).includes(Number(f.level)))}
const goals={'Ganzkörper':'Ganzkörper','Beine':'Beinkraft','Oberkörper':'Oberkörper','Rumpf':'Stabilität','Beweglichkeit':'Beweglichkeit','Koordination':'Koordination','Schnelligkeit':'Explosivität','Prävention':'Prävention'};
function toggleGoal(selected,g){if(!Object.hasOwn(goals,g))return selected;if(g==='Ganzkörper')return [g];const next=selected.includes(g)?selected.filter(x=>x!==g):[...selected.filter(x=>x!=='Ganzkörper'),g];return next.length>3?selected:next.length?next:['Ganzkörper'];}
function goalKey(selected){return selected.includes('Ganzkörper')?'Ganzkörper':Object.keys(goals).filter(g=>selected.includes(g)).join(' + ');}
function recommend(all,goal,minutes){if(![5,10,15,20].includes(minutes))return null;if(goal==='Mix')goal='Beine + Oberkörper + Rumpf';const exact=all.find(p=>p.timedGoal===goal&&p.timedMinutes===minutes);if(exact)return exact;if(!Object.hasOwn(goals,goal))return null;const candidates=all.filter(p=>p.category===goals[goal]&&!p.outdoor&&!p.supervised&&!p.optional&&duration(p)!==null&&duration(p)<=minutes*60);return candidates.sort((a,b)=>duration(b)-duration(a))[0]||null;}
// Conservative recommendation only; never increase load or alter saved plans.
function adaptive(all,goal,minutes,{readiness='normal',circuits=[],runs=[],daily=[],form="fit",schedule=[],now=Date.now()}={}){
 const recent=(rows,hours)=> (Array.isArray(rows)?rows:[]).filter(r=>{const t=Date.parse(r?.ended||r?.started);return Number.isFinite(t)&&t<=now&&now-t<hours*3600000&&Number.isFinite(r.seconds)&&r.seconds>0;});
 const c=recent(circuits,24),r=recent(runs,24);
 const d=new Date(now), day=x=>`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;
 const yesterday=new Date(now);yesterday.setDate(d.getDate()-1);
 const today=day(d), prior=day(yesterday);
 const active=(Array.isArray(daily)?daily:[]).filter(x=>x&&(x.date===today||x.date===prior)&&(Number(x.done)>0||Number(x.seconds)>0));
 const hard=c.some(x=>Number(x.sessionEffort)>=4)||active.some(x=>Number(x.sessionEffort)>=4)||c.some(x=>Number(x.rpe)>=8)||r.some(x=>Number(x.sessionEffort)>=4);
 if(readiness==='rest'||hard||form==='exhausted')return {program:null,reason:'Heute Erholung bevorzugen. Kein zusätzliches Programm empfohlen.'};
 const i=(d.getDay()+6)%7;
 const valid=Array.isArray(schedule)&&schedule.length===7&&schedule.every(v=>['free','team','match'].includes(v));
 if(!goal||![5,10,15,20].includes(minutes))return {program:null,reason:'Bitte Trainingsbereich und Dauer auswählen.'};
 const football=valid&&(schedule[i]!=='free'||schedule[(i+6)%7]!=='free'||schedule[(i+1)%7]==='match'||schedule[(i+2)%7]==='match');
 const lightRun=x=>Number.isInteger(x.sessionEffort)&&x.sessionEffort>=1&&x.sessionEffort<=2;
 const runSeconds=r.reduce((n,x)=>n+x.seconds,0);
 const shortEasy=r.length>0&&r.every(lightRun)&&runSeconds<=600;
 if(readiness==='light'||form==='tired'||active.some(x=>x.date===today)||c.length||(r.length&&!shortEasy)){if(goal!=='Beweglichkeit')return {program:null,reason:'Heute lieber lockere Beweglichkeit wählen oder erholen.'};const p=recommend(all,goal,5);return {program:p,reason:'Wegen deiner aktuellen Belastung: höchstens fünf Minuten locker und beschwerdefrei.'};}
 if(football){const selected=['Oberkörper','Rumpf','Beweglichkeit'].includes(goal)?goal:'Beweglichkeit';const limit=schedule[i]==='match'||schedule[(i+1)%7]==='match'?5:10;const p=recommend(all,selected,Math.min(minutes,limit));return {program:p,selectedGoal:selected,reason:'Rund um deine Fußballtermine: optional '+selected+' auf Grundlagenstufe, locker und beschwerdefrei.'};}
 if(shortEasy){const p=recommend(all,goal,Math.min(minutes,10));return {program:p,reason:p?'Kurzer, locker bewerteter Lauf: höchstens zehn Minuten zusätzlich auf Grundlagenstufe.':'Für diese Kombination sind zehn Minuten nicht ausreichend. Wähle weniger Bereiche.'};}
 const p=recommend(all,goal,minutes);return {program:p,reason:p?'Grundlagenstufe – saubere Technik vor Belastungssteigerung.':'Wähle mehr Zeit oder weniger Trainingsbereiche.'};
}
function manual(all,goal,minutes,context={}){
 const advice=adaptive(all,goal,minutes,context);
 if(advice.reason.startsWith('Heute Erholung'))return advice;
 const program=recommend(all,goal,minutes);
 if(!program||duration(program)!==minutes*60)return {program:null,reason:'Für diese Auswahl ist kein passender Plan verfügbar. Wähle mehr Zeit oder weniger Bereiche.'};
 const differs=advice.program?.id!==program.id;
 return {program,reason:differs?advice.reason:'',confirmation:differs};
}
function selection(all,goal,minutes,context){const advice=adaptive(all,goal,minutes,context);return {...advice,manual:recommend(all,goal,minutes)};}
function simple(all,goal,minutes,context={}){
 const advice=adaptive(all,goal,minutes,context);
 if(advice.program)return advice;
 if(advice.reason.startsWith('Wähle mehr Zeit')||advice.reason.startsWith('Für diese Kombination'))return advice;
 if(!goal||![5,10,15,20].includes(minutes)||context.readiness==='rest'||context.form==='exhausted'||advice.reason.startsWith('Heute Erholung'))return advice;
 const gentle=adaptive(all,'Beweglichkeit',5,context);
 return gentle.program?{...gentle,selectedGoal:'Beweglichkeit',reason:'Heute passt eine kurze, lockere Beweglichkeitseinheit besser.'}:advice;
}
return {duration,matches,goals,toggleGoal,goalKey,recommend,adaptive,selection,simple,manual};})();
if(typeof module!=='undefined')module.exports=ProgramFilter;
