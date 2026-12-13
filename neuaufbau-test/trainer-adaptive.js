'use strict';
const TrainerAdaptive=(()=>{
function report(members,sessions,tests,start,end){return members.map(m=>{const rows=sessions.filter(s=>s.user_id===m.user_id&&s.day>=start&&s.day<=end);return {id:m.user_id,name:m.name,days:new Set(rows.filter(s=>s.done>0).map(s=>s.day)).size,complete:rows.filter(s=>!s.extra&&s.total>0&&s.done===s.total).length,partial:rows.filter(s=>!s.extra&&s.done>0&&s.done<s.total).length,extra:rows.filter(s=>s.extra&&s.done>0).length,skipped:rows.reduce((n,s)=>n+s.total-s.done,0),seconds:rows.reduce((n,s)=>n+s.seconds,0),rows,tests:tests.filter(t=>t.user_id===m.user_id&&t.day>=start&&t.day<=end)}})}
function rank(rows,id){return rows.flatMap(p=>{const values=p.tests.filter(t=>t.test_id===id&&t.variant==='standard'&&t.protocol===1).map(t=>t.value);return values.length?[{name:p.name,value:Math.max(...values)}]:[]}).sort((a,b)=>b.value-a.value)}
return {report,rank};})();if(typeof module!=='undefined')module.exports=TrainerAdaptive;
