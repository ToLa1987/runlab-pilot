'use strict';
const PilotReport=(()=>{
function build(engine,seconds,meters){const segments=engine.plan.map((p,i)=>{const l=engine.log.find(x=>x.index===i);return {index:i+1,task:p.speech,unit:p.unit,target:p.value??null,actual:l?.progress??(i===engine.index?engine.progress:0),status:l?.status??(i===engine.index&&!engine.done?'unterbrochen':'offen')}});return {id:engine.id||'RL-P001',version:1,date:new Date().toISOString(),completed:engine.done,seconds:Math.max(0,Math.round(seconds)),meters:Math.max(0,Math.round(meters)),segments};}
function counts(r){return {done:r.segments.filter(s=>s.status==='durchlaufen').length,replaced:r.segments.filter(s=>s.status==='sicherheitsbedingt ersetzt').length,open:r.segments.filter(s=>['offen','unterbrochen'].includes(s.status)).length};}
function combination(engine,seconds){
 if(!/^RL-P0(09|1[0-4])$/.test(engine.id))return null;
 let fitnessSeconds=0,exercises=0,totalExercises=0;const fitnessGroups=[];
 engine.plan.forEach((p,i)=>{if(!p.area)return;const l=engine.log.find(x=>x.index===i);if(p.fitnessExercise)totalExercises++;if(l?.status==='durchlaufen'){fitnessSeconds+=p.value;if(p.fitnessExercise){exercises++;if(Number.isInteger(p.fitnessGroup))fitnessGroups.push(p.fitnessGroup);}}else if(!l&&i===engine.index)fitnessSeconds+=Math.min(p.value,engine.progress);});
 fitnessSeconds=Math.min(seconds,fitnessSeconds);
 return {fitnessSeconds,runSeconds:Math.max(0,seconds-fitnessSeconds),exercises,totalExercises,fitnessGroups};
}
return {build,counts,combination};})();
if(typeof module!=='undefined')module.exports=PilotReport;
