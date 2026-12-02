'use strict';
(function(root){
const arr=x=>Array.isArray(x)?x.filter(Boolean):[];const num=x=>Number.isFinite(x)&&x>=0?x:0;
function summarize(db,runs,fitness,tests){
 const sessions=arr(db?.sessions).filter(s=>/^\d{4}-\d{2}-\d{2}$/.test(s.date));const run=arr(runs).filter(r=>Number.isFinite(Date.parse(r.started)));const old=arr(fitness).filter(r=>Number.isFinite(Date.parse(r.started)));const test=arr(tests).filter(r=>Number.isFinite(Date.parse(r.date))&&r.protocol===1&&r.method==='manual'&&Number.isFinite(r.value));
 const active=sessions.filter(s=>s.done>0), completed=old.filter(r=>r.status==='completed');const exercises={};
 for(const s of [...sessions].reverse().sort((a,b)=>a.date.localeCompare(b.date)))for(const a of arr(s.answers))if(a.confirmed===true&&['easy','right'].includes(a.feedback)&&/^FIT-\d{3}$/.test(a.id)&&Number.isFinite(a.value)&&a.value>0)(exercises[a.id]??=[]).push({date:s.date,value:a.value});
 const rows=[...sessions.filter(s=>num(s.done)>0||num(s.seconds)>0).map(s=>({status:s.finishedPlan===true&&s.done===s.total?"Abgeschlossen":"Unterbrochen",date:s.date,kind:s.kind==='single'?'Einzelübung':s.kind==='daily'?'Basisprogramm':s.extra?'Zusatztraining':'Ganzkörpertraining',detail:`${num(s.done)}/${num(s.total)} Übungen · ${Math.round(num(s.seconds)/60)} Min.`})),...run.map(r=>({date:r.started,kind:'Lauftraining',detail:`${(num(r.meters)/1000).toFixed(2)} km · ${Math.round(num(r.seconds)/60)} Min.`})),...old.map(r=>({date:r.started,kind:r.source==='BASIC'?'Früheres Basisprogramm':r.source==='COACH'?'Frühere Traineraufgabe':/^CIR-/.test(r.id)?'Freier Zirkel':'Früheres Fitnesstraining',detail:r.status==='completed'?'Abgeschlossen':r.status==='aborted'?'Abgebrochen':'Status unbekannt'})),...test.map(r=>({date:r.date,kind:'Fitnesstest',detail:r.id+' · '+r.value}))].sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
 return {fitness:active.length+completed.length,runs:run.length,tests:test.length,seconds:[...active,...completed,...run].reduce((n,r)=>n+num(r.seconds),0),done:active.reduce((n,s)=>n+num(s.done),0),meters:run.reduce((n,r)=>n+num(r.meters),0),longest:Math.max(0,...run.map(r=>num(r.meters))),exercises,rows,run,test};
}function series(points){return arr(points).filter(p=>Number.isFinite(Date.parse(p.date))&&Number.isFinite(p.value)&&p.value>=0).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date)).slice(-20);}
function geometry(points){const p=series(points);const max=Math.max(1,...p.map(x=>x.value));return p.map((x,i)=>({...x,x:24+i*272/Math.max(1,p.length-1),y:126-100*x.value/max}));}
function weekly(db,runs,fitness,start,today,localDay){
 const inWeek=day=>typeof day==='string'&&day>=start&&day<=today;
 const adaptive=arr(db?.sessions).filter(row=>row.done>0&&row.finishedPlan!==false&&inWeek(row.date));
 const circuits=arr(fitness).filter(row=>row.status==='completed'&&inWeek(localDay(row.started)));
 const running=arr(runs).filter(row=>num(row.seconds)>0&&inWeek(localDay(row.started)));
 return {
  fitness:adaptive.length+circuits.length,
  runs:running.length,
  minutes:Math.round([...adaptive,...circuits,...running].reduce((sum,row)=>sum+num(row.seconds),0)/60)
 };
}
const api={summarize,series,geometry,weekly};if(typeof module!=='undefined')module.exports=api;else root.CleanEvaluation=api;
})(globalThis);
