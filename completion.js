'use strict';
const FitnessCompletion=(()=>{
function summary(record,total){return {completed:record.status==='completed',stations:record.steps.filter(s=>!s.skipped).length,total,exercises:record.steps.filter(s=>s.id&&!s.skipped).length,seconds:record.seconds};}
function validEffort(v){return Number.isInteger(v)&&v>=1&&v<=10;}
function update(history,record,effort){if(!validEffort(effort)||!Array.isArray(history))return false;const row=history.find(r=>r.id===record.id&&r.started===record.started&&r.ended===record.ended&&r.status==='completed');if(!row)return false;row.rpe=effort;return true;}
return {summary,validEffort,update};})();
if(typeof module!=='undefined')module.exports=FitnessCompletion;
