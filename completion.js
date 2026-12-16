'use strict';
const FitnessCompletion=(()=>{
function summary(record,total){return {completed:record.status==='completed',stations:record.steps.filter(s=>!s.skipped).length,total,exercises:record.steps.filter(s=>s.id&&!s.skipped).length,seconds:record.seconds};}
function resultRows(record,plan){const m=summary(record,plan.length);const done=record.steps.filter(s=>s.id&&!s.skipped);const measured=done.filter(s=>Number.isInteger(s.repetitions)&&s.repetitions>=0);const total=plan.filter(s=>s.id).length;return [['Aktive Zeit',Math.floor(m.seconds/60)+' min '+m.seconds%60+' s'],['Übungen',m.exercises],['Wiederholungen',measured.length?measured.reduce((sum,s)=>sum+s.repetitions,0):null],['Abschlussquote',total?Math.round(100*m.exercises/total)+' %':null]];}
function validEffort(v){return Number.isInteger(v)&&v>=1&&v<=10;}
function update(history,record,effort){if(!validEffort(effort)||!Array.isArray(history))return false;const row=history.find(r=>r.id===record.id&&r.started===record.started&&r.ended===record.ended&&r.status==='completed');if(!row)return false;row.rpe=effort;return true;}
return {summary,resultRows,validEffort,update};})();
if(typeof module!=='undefined')module.exports=FitnessCompletion;
