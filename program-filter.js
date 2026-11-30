'use strict';
const ProgramFilter=(()=>{
function duration(p){return p.steps.some(s=>s.reps)?null:p.steps.reduce((n,s)=>n+s.seconds,0)}
function matches(p,f,levels){const d=duration(p);return (!f.category||p.category===f.category)&&(!f.query||(p.title+' '+p.id+' '+p.category).toLowerCase().includes(f.query.trim().toLowerCase()))&&(!f.time||(f.time==='mixed'?d===null:d!==null&&d<=Number(f.time)*60))&&(!f.level||levels(p).includes(Number(f.level)))}
return {duration,matches};})();
if(typeof module!=='undefined')module.exports=ProgramFilter;
