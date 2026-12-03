'use strict';
const AdaptiveProgress=(()=>{
const movement=typeof module!=='undefined'?require('./adaptive.js'):null;
function summarize(db,days=28,now=new Date()){
 const end=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),start=new Date(end);start.setDate(start.getDate()-days);const key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 const all=(Array.isArray(db?.sessions)?db.sessions:[]).filter(s=>s&&/^\d{4}-\d{2}-\d{2}$/.test(s.date)&&s.date<key(end));const rows=all.filter(s=>s.date>=key(start));const exercises={};
 for(const s of [...all].reverse())for(const a of s.answers||[]){if(!(movement||Adaptive).current(a.id,a)||!/^FIT-\d{3}$/.test(a.id)||!['easy','right','hard'].includes(a.feedback)||!Number.isFinite(a.value)||a.value<=0)continue;(exercises[a.id]??=[]).push({date:s.date,value:a.value,feedback:a.feedback});}
 return {rows,exercises,days:new Set(rows.filter(s=>s.done>0).map(s=>s.date)).size,complete:rows.filter(s=>s.total>0&&s.done===s.total).length,partial:rows.filter(s=>s.done>0&&s.done<s.total).length,empty:rows.filter(s=>!s.done).length,seconds:rows.reduce((n,s)=>n+(Number.isFinite(s.seconds)&&s.seconds>=0?s.seconds:0),0)};
}return {summarize};})();if(typeof module!=='undefined')module.exports=AdaptiveProgress;
