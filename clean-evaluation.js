'use strict';
(function(root){
const arr=x=>Array.isArray(x)?x.filter(Boolean):[];const num=x=>Number.isFinite(x)&&x>=0?x:0;
function summarize(db,runs,fitness,tests){
 const sessions=arr(db?.sessions).filter(s=>/^\d{4}-\d{2}-\d{2}$/.test(s.date));const run=arr(runs).filter(r=>Number.isFinite(Date.parse(r.started)));const old=arr(fitness).filter(r=>Number.isFinite(Date.parse(r.started)));const test=arr(tests).filter(r=>Number.isFinite(Date.parse(r.date))&&r.protocol===1&&r.method==='manual'&&Number.isFinite(r.value));
 const active=sessions.filter(s=>s.done>0), completed=old.filter(r=>r.status==='completed');const exercises={};
 for(const s of [...sessions].reverse().sort((a,b)=>a.date.localeCompare(b.date)))for(const a of arr(s.answers))if(a.confirmed===true&&['easy','right'].includes(a.feedback)&&/^FIT-\d{3}$/.test(a.id)&&Number.isFinite(a.value)&&a.value>0)(exercises[a.id]??=[]).push({date:s.date,value:a.value});
 const rows=[...sessions.map(s=>({date:s.date,kind:s.extra?'Zusatztraining':'Ganzkörpertraining',detail:`${num(s.done)}/${num(s.total)} Übungen · ${Math.round(num(s.seconds)/60)} Min.`})),...run.map(r=>({date:r.started,kind:'Lauftraining',detail:`${(num(r.meters)/1000).toFixed(2)} km · ${Math.round(num(r.seconds)/60)} Min.`})),...old.map(r=>({date:r.started,kind:'Früheres Fitnesstraining',detail:r.status==='completed'?'Abgeschlossen':r.status==='aborted'?'Abgebrochen':'Status unbekannt'})),...test.map(r=>({date:r.date,kind:'Fitnesstest',detail:r.id+' · '+r.value}))].sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
 return {fitness:active.length+completed.length,runs:run.length,tests:test.length,seconds:[...active,...completed,...run].reduce((n,r)=>n+num(r.seconds),0),done:active.reduce((n,s)=>n+num(s.done),0),meters:run.reduce((n,r)=>n+num(r.meters),0),longest:Math.max(0,...run.map(r=>num(r.meters))),exercises,rows,run,test};
}const api={summarize};if(typeof module!=='undefined')module.exports=api;else root.CleanEvaluation=api;
})(globalThis);
