'use strict';
const CentralPlans=(()=>{function active(rows,date,plans){const day=Date.parse(date+'T00:00:00Z');return rows.filter(r=>{const p=plans.find(p=>p.id===r.plan),s=Date.parse(r.start_day+'T00:00:00Z');return p&&day>=s&&day<s+p.weeks*604800000}).sort((a,b)=>b.start_day.localeCompare(a.start_day))[0]||null}return {active}})();
if(typeof module!=='undefined')module.exports=CentralPlans;
