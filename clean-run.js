'use strict';
const CleanRun=(()=>{
const options=[{id:'RL-P002',title:'Lockerer Dauerlauf',kind:'Ausdauer'},{id:'RL-P003',title:'Intervalltraining',kind:'Intervall'},{id:'RL-P007',title:'Antrittstraining',kind:'Schnelligkeit'},{id:'RL-P006',title:'Lockere Erholung',kind:'Erholung'}];
function records(runs,id){return (Array.isArray(runs)?runs:[]).filter(r=>r?.guided?.id===id&&r.guided.completed===true&&Number.isFinite(r.seconds)&&r.seconds>0&&Number.isFinite(Date.parse(r.started))).sort((a,b)=>Date.parse(a.started)-Date.parse(b.started));}
function level(runs,id,now=Date.now()){if(id!=='RL-P002')return 0;const rows=records(runs,id).filter(r=>Date.parse(r.started)<=now);if(!rows.length||now-Date.parse(rows.at(-1).started)>21*86400000)return 0;let n=0;for(const r of rows.slice(-12)){if(now-Date.parse(r.started)>42*86400000)continue;if(r.guided.feedback==='easy'&&r.guided.level===n)n=Math.min(3,n+1);else if(r.guided.feedback==='hard'&&r.guided.level===n)n=Math.max(0,n-1);}return n;}
function plan(p,l){if(!p||p.id!=='RL-P002'||!p.phases)return p;const n=Math.max(0,Math.min(3,Number.isInteger(l)?l:0));return {...p,phases:p.phases.map((x,i)=>i===1?{...x,value:x.value+60*n}:{...x})};}
function recommend(runs,now=Date.now()){const recent=(Array.isArray(runs)?runs:[]).filter(r=>r&&Number.isFinite(Date.parse(r.started))&&Date.parse(r.started)<=now&&now-Date.parse(r.started)<48*3600000);return options[recent.length?3:0]}
function minutes(p){return p?.phases?.every(x=>x.unit==='seconds')?Math.round(p.phases.reduce((n,x)=>n+x.value,0)/60):null}
return {options,recommend,minutes,records,level,plan};})();
if(typeof module!=='undefined')module.exports=CleanRun;
