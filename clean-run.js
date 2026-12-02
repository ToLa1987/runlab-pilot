'use strict';
const CleanRun=(()=>{
const options=[{id:'RL-P002',title:'Lockerer Dauerlauf',kind:'Ausdauer'},{id:'RL-P003',title:'Intervalltraining',kind:'Intervall'},{id:'RL-P007',title:'Antrittstraining',kind:'Schnelligkeit'},{id:'RL-P006',title:'Lockere Erholung',kind:'Erholung'}];
function records(runs,id){return (Array.isArray(runs)?runs:[]).filter(r=>r?.guided?.id===id&&r.guided.completed===true&&Number.isFinite(r.seconds)&&r.seconds>0&&Number.isFinite(Date.parse(r.started))).sort((a,b)=>Date.parse(a.started)-Date.parse(b.started));}
const caps={'RL-P002':3,'RL-P003':2,'RL-P007':2};
function level(runs,id,now=Date.now()){if(!(id in caps))return 0;const rows=records(runs,id).filter(r=>Date.parse(r.started)<=now);if(!rows.length||now-Date.parse(rows.at(-1).started)>21*86400000)return 0;let n=0;for(const r of rows){if(now-Date.parse(r.started)>42*86400000)continue;if(r.guided.level===n)n=Math.min(caps[id],n+1);}return n;}
function plan(p,l){if(!p?.phases||!(p.id in caps))return p;const n=Math.max(0,Math.min(caps[p.id],Number.isInteger(l)?l:0));const phases=p.phases.map(x=>({...x}));if(p.id==='RL-P002')phases[1].value+=60*n;else for(let i=0;i<n;i++)phases.splice(phases.length-1,0,{...phases[1]},{...phases[2]});return {...p,phases};}
function recommend(runs,now=Date.now()){const recent=(Array.isArray(runs)?runs:[]).filter(r=>r&&Number.isFinite(Date.parse(r.started))&&Date.parse(r.started)<=now&&now-Date.parse(r.started)<48*3600000);if(recent.length)return options[3];const last=(Array.isArray(runs)?runs:[]).filter(r=>r?.guided?.completed===true&&options.slice(0,3).some(o=>o.id===r.guided.id)&&Date.parse(r.started)<=now).sort((a,b)=>Date.parse(b.started)-Date.parse(a.started))[0];return options[last?(options.findIndex(o=>o.id===last.guided.id)+1)%3:0]}
function minutes(p){return p?.phases?.every(x=>x.unit==='seconds')?Math.round(p.phases.reduce((n,x)=>n+x.value,0)/60):null}
return {options,recommend,minutes,records,level,plan};})();
if(typeof module!=='undefined')module.exports=CleanRun;
