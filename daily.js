'use strict';
const DailyPlan=(()=>{
const names=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
const defaults=['free','team','free','team','pre','match','recovery'];
function key(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
// Calendar-anchored rotation, using civil dates to avoid DST drift.
const rotation=[['CIR-010','CIR-011','CIR-014'],['CIR-018','CIR-015','CIR-012'],['CIR-019','CIR-020','CIR-014'],['CIR-010','CIR-021','CIR-013']];
function cycle(m){const days=(Date.UTC(m.getFullYear(),m.getMonth(),m.getDate())-Date.UTC(2026,10,30))/86400000;return ((Math.floor(days/7)%4)+4)%4;}
function week(d,settings=defaults){const m=new Date(d.getFullYear(),d.getMonth(),d.getDate(),12);m.setDate(m.getDate()-(m.getDay()+6)%7);const c=cycle(m),types=names.map((_,i)=>['free','team','pre','match','recovery','rest'].includes(settings[i])?settings[i]:defaults[i]);let free=0;return names.map((name,i)=>{const day=new Date(m);day.setDate(m.getDate()+i);const type=types[i];const beforeMatch=types[(i+1)%7]==='match',afterMatch=types[(i+6)%7]==='match';let id=null;if(type==='free'){id=beforeMatch?'CIR-008':afterMatch?'CIR-009':rotation[c][free++%3];}else if(type==='team')id=['CIR-007','CIR-022','CIR-023','CIR-007'][c];else if(type==='recovery')id='CIR-009';else if(type==='pre'||type==='match')id='CIR-008';return {name,date:key(day),type,id,cycle:c+1,adjusted:type==='free'&&(beforeMatch||afterMatch)};});}
function completed(day,history){return !!day.id&&history.some(r=>{const d=new Date(r.started);return (r.source==='BASIC'?r.planDate===day.date:!r.source&&r.id===day.id)&&r.status==='completed'&&Number.isFinite(+d)&&key(d)===day.date})}
return {names,defaults,key,week,completed};})();
if(typeof module!=='undefined')module.exports=DailyPlan;
