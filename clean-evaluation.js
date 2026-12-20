'use strict';
(function(root){
const arr=x=>Array.isArray(x)?x.filter(r=>r!==null&&typeof r==='object'&&!Array.isArray(r)):[];const num=x=>Number.isFinite(x)&&x>=0?x:0;
const combo=r=>{const c=r?.guided?.combination;return c&&[c.runSeconds,c.fitnessSeconds].every(x=>Number.isFinite(x)&&x>=0)&&Math.abs(c.runSeconds+c.fitnessSeconds-r.seconds)<0.01?c:null;};
const runTime=r=>combo(r)?.runSeconds??num(r.seconds);
const validRun=r=>!!r&&(r.guided?r.guided.completed===true&&num(r.seconds)>=60:num(r.seconds)>=300&&num(r.meters)>=200);
const effort=r=>Number.isInteger(r.sessionEffort)&&r.sessionEffort>=1&&r.sessionEffort<=5?' · Belastung: '+['Sehr leicht','Leicht','Genau richtig','Schwer','Sehr schwer'][r.sessionEffort-1]:'';
function summarize(db,runs,fitness,tests){
 const sessions=arr(db?.sessions).filter(s=>typeof s.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s.date));const run=arr(runs).filter(r=>validRun(r)&&Number.isFinite(Date.parse(r.started)));const old=arr(fitness).filter(r=>Number.isFinite(Date.parse(r.started)));const test=arr(tests).filter(r=>Number.isFinite(Date.parse(r.date))&&[1,2].includes(r.protocol)&&r.method==='manual'&&Number.isFinite(r.value));
 const active=sessions.filter(s=>s.done>0), completed=old.filter(r=>r.status==='completed');const exercises={};
 for(const s of [...sessions].reverse().sort((a,b)=>a.date.localeCompare(b.date)))for(const a of arr(s.answers))if(a.confirmed===true&&['easy','right'].includes(a.feedback)&&/^FIT-\d{3}$/.test(a.id)&&Number.isFinite(a.value)&&a.value>0)(exercises[a.id]??=[]).push({date:s.date,value:a.value});
 const rows=[...sessions.filter(s=>num(s.done)>0||num(s.seconds)>0).map(s=>({storageKey:'fitnesslab-adaptive-v1',record:s,status:s.finishedPlan===true&&s.done===s.total?"Abgeschlossen":"Unterbrochen",date:s.date,kind:s.kind==='single'?'Einzelübung':s.kind==='daily'?'Basisprogramm':s.extra?'Zusatztraining':'Ganzkörpertraining',detail:`${num(s.done)}/${num(s.total)} Übungen · ${Math.round(num(s.seconds)/60)} Min.${effort(s)}`})),...run.map(r=>({storageKey:'runlab-history',record:r,date:r.started,kind:r.footballAnalysis?'Fußball':combo(r)?'Kombitraining':'Lauftraining',detail:`${(num(r.meters)/1000).toFixed(2)} km · ${Math.round(num(r.seconds)/60)} Min.${combo(r)?` · Lauf ${Math.round(runTime(r)/60)} Min. · Fitness ${Math.round(combo(r).fitnessSeconds/60)} Min. · ${combo(r).exercises} Übungen`:""}${effort(r)}`})),...old.map(r=>({storageKey:'athletilab-fitness-history',record:r,date:r.started,kind:r.source==='BASIC'?'Früheres Basisprogramm':r.source==='COACH'?'Frühere Traineraufgabe':/^CIR-/.test(r.id)?'Freier Zirkel':'Früheres Fitnesstraining',detail:r.status==='completed'?'Abgeschlossen':r.status==='aborted'?'Abgebrochen':'Status unbekannt'})),...test.map(r=>({storageKey:'fitnesslab-diagnostics-v1',record:r,date:r.date,kind:'Fitnesstest',detail:r.id+' · '+r.value}))].sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
 return {fitness:active.length+completed.length,runs:run.length,tests:test.length,seconds:[...active,...completed,...run].reduce((n,r)=>n+num(r.seconds),0),done:active.reduce((n,s)=>n+num(s.done),0),meters:run.reduce((n,r)=>n+num(r.meters),0),longest:run.reduce((max,r)=>Math.max(max,num(r.meters)),0),exercises,rows,run,test};
}function series(points){return arr(points).filter(p=>Number.isFinite(Date.parse(p.date))&&Number.isFinite(p.value)&&p.value>=0).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date)).slice(-20);}
function ift3015(runs){return series(arr(runs).filter(r=>r?.guided?.id==='RL-P023'&&Number.isFinite(r?.guided?.ift3015?.vift)&&r.guided.ift3015.vift>=8).map(r=>({date:r.started,value:r.guided.ift3015.vift,stages:r.guided.ift3015.completedStages})));}
function geometry(points){const p=series(points);const max=Math.max(1,...p.map(x=>x.value));return p.map((x,i)=>({...x,x:24+i*272/Math.max(1,p.length-1),y:126-100*x.value/max}));}
function weekly(db,runs,fitness,start,today,localDay){
 const inWeek=day=>typeof day==='string'&&day>=start&&day<=today;
 const adaptive=arr(db?.sessions).filter(row=>row.done>0&&num(row.seconds)>0&&row.finishedPlan!==false&&inWeek(row.date));
 const circuits=arr(fitness).filter(row=>row.status==='completed'&&num(row.seconds)>0&&inWeek(localDay(row.started)));
 const running=arr(runs).filter(row=>validRun(row)&&inWeek(localDay(row.started)));
 return {
  fitness:adaptive.length+circuits.length,
  runs:running.length,
  minutes:Math.round([...adaptive,...circuits,...running].reduce((sum,row)=>sum+num(row.seconds),0)/60)
 };
}
function activeDays(db,runs,fitness,start,today,localDay){
 const days=[...arr(db?.sessions).filter(r=>r.done>0&&num(r.seconds)>0&&r.finishedPlan!==false).map(r=>r.date),...arr(runs).filter(validRun).map(r=>localDay(r.started)),...arr(fitness).filter(r=>r.status==='completed'&&num(r.seconds)>0).map(r=>localDay(r.started))];
 return new Set(days.filter(d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&d>=start&&d<=today)).size;
}
function consistency(db,runs,fitness,today,localDay){
 const end=Date.parse(today+'T12:00:00Z');
 const day=n=>new Date(end-n*86400000).toISOString().slice(0,10);
 const current=activeDays(db,runs,fitness,day(6),today,localDay);
 const previous=activeDays(db,runs,fitness,day(13),day(7),localDay);
 const month=activeDays(db,runs,fitness,day(27),today,localDay);
 return {current,previous,month,message:current===0?'Starte mit einer passenden Einheit, wenn du dich fit fühlst.':current>previous?'Du warst häufiger aktiv als in den sieben Tagen davor.': 'Jede passende Einheit zählt. Erholung gehört dazu.'};
}
function calendar(rows,year,month,localDay){
 const first=new Date(year,month,1), count=new Date(year,month+1,0).getDate(), offset=(first.getDay()+6)%7;
 const prefix=year+'-'+String(month+1).padStart(2,'0')+'-';
 const days=Array.from({length:count},(_,i)=>({date:prefix+String(i+1).padStart(2,'0'),rows:[]}));
 const lookup=new Map(days.map(d=>[d.date,d]));
 for(const row of arr(rows)){const day=/^\d{4}-\d{2}-\d{2}$/.test(row.date)?row.date:localDay(row.date);if(lookup.has(day))lookup.get(day).rows.push(row);}
 return {offset,days};
}
// Counts confirmed exercise entries, not muscle load or measured ability.
function focus(db,catalog,today,fitness=[],localDay=x=>String(x).slice(0,10)){
 const start=new Date(Date.parse(today+'T12:00:00Z')-13*86400000).toISOString().slice(0,10);
 const lookup=new Map(catalog.map(e=>[e[0],e[2]]));
 const counts=new Map([...new Set(lookup.values())].map(c=>[c,0]));
 for(const row of arr(db?.sessions))if(typeof row.date==='string'&&row.date>=start&&row.date<=today)
 for(const a of arr(row.answers))if(a.confirmed===true&&a.feedback==='right'&&lookup.has(a.id)){
 const c=lookup.get(a.id);counts.set(c,counts.get(c)+1);}
 for(const row of arr(fitness)){
 const stamp=row.ended||row.started;if(!Number.isFinite(Date.parse(stamp)))continue;
 const day=localDay(stamp);if(!day||day<start||day>today)continue;
 if(!["completed","aborted"].includes(row.status))continue;
 for(const a of arr(row.steps))if(a.skipped!==true&&lookup.has(a.id)&&(num(a.repetitions)>0||num(a.seconds)>0)){const c=lookup.get(a.id);counts.set(c,counts.get(c)+1);}
 }
 return [...counts].map(([label,count])=>({label,count})).sort((a,b)=>b.count-a.count||a.label.localeCompare(b.label,'de'));
}
function runningWindow(runs,today,localDay){
 const day=n=>new Date(Date.parse(today+'T12:00:00Z')-n*86400000).toISOString().slice(0,10);
 function period(from,to){const rows=arr(runs).filter(r=>Number.isFinite(Date.parse(r.started))&&validRun(r)&&localDay(r.started)>=from&&localDay(r.started)<=to);return {count:rows.length,meters:rows.reduce((n,r)=>n+num(r.meters),0),minutes:Math.round(rows.reduce((n,r)=>n+runTime(r),0)/60),completed:rows.filter(r=>r.guided?.completed===true).length};}
 return {current:period(day(6),today),previous:period(day(13),day(7))};
}
// Personal change relative to first comparable measurement, not an ability score.
function performance(areas,reaction,now=Date.now()){
 const rows=arr(reaction).filter(r=>r.protocol===1&&Number.isFinite(Date.parse(r.date))&&Date.parse(r.date)<=now&&Array.isArray(r.samples)&&r.samples.length===5&&r.samples.every(v=>Number.isInteger(v)&&v>=100&&v<=2000)&&[...r.samples].sort((a,b)=>a-b)[2]===r.value).sort((a,b)=>Date.parse(a.date)-Date.parse(b.date));
 const result=areas.map(a=>{const changes=a.tests.map(t=>{const series=arr(t.series).filter(r=>Date.parse(r.date)<=now&&Number.isFinite(Date.parse(r.date))&&Number.isFinite(r.value)&&r.value>=0);return series.length>=2&&series[0].value>0?100*(series.at(-1).value/series[0].value-1):null}).filter(v=>v!==null);return {label:a.label,value:changes.length?changes.reduce((x,y)=>x+y,0)/changes.length:null,count:changes.length,total:a.tests.length}});
 result.push({label:'Reaktion',value:rows.length>=2?100*(1-rows.at(-1).value/rows[0].value):null,count:rows.length>=2?1:0,total:1});return result;
}
function balance(focus){const groups=[['Beine',['Beine','Beine & Rücken']],['Oberkörper',['Oberkörper']],['Rumpf & Rücken',['Rumpf','Rücken']],['Beweglichkeit',['Beweglichkeit','Regeneration']],['Schnelligkeit',['Explosivität','Antritt und Schnelligkeit','Lauftechnik']],['Koordination',['Koordination','Gleichgewicht']],['Prävention',['Prävention']]];return groups.map(([label,keys])=>({label,value:arr(focus).filter(x=>keys.includes(x.label)).reduce((n,x)=>n+num(x.count),0)}));}
// Comparable unit: days with recorded activity in each area, not intensity or ability.
function trainingDays(db,catalog,runs,fitness,today,localDay,windowDays=14){
 const labels=['Beine','Oberkörper','Rumpf','Beweglichkeit','Ausdauer','Schnelligkeit','Koordination','Prävention'];
 const days=Array.from({length:8},()=>new Set());
 const start=new Date(Date.parse(today+'T12:00:00Z')-(windowDays-1)*86400000).toISOString().slice(0,10);
 const valid=d=>typeof d==='string'&&d>=start&&d<=today;
 const lookup=new Map(catalog.map(e=>[e[0],e[2]]));
 const groups=[['Beine','Beine & Rücken'],['Oberkörper'],['Rumpf','Rücken'],['Beweglichkeit','Regeneration'],[],['Explosivität','Antritt und Schnelligkeit'],['Koordination','Gleichgewicht','Lauftechnik'],['Prävention']];
 const add=(i,d)=>{if(i>=0&&valid(d))days[i].add(d)};
 for(const r of arr(db?.sessions))if(r.done>0)for(const a of arr(r.answers))if((a.confirmed===true||['easy','hard'].includes(a.feedback))&&['easy','right','hard'].includes(a.feedback)&&num(a.value)>0)add(groups.findIndex(g=>g.includes(lookup.get(a.id))),r.date);
 for(const r of arr(fitness))if(['completed','aborted'].includes(r.status)&&(typeof r.program==='string'||r.method==='reaction-signals')&&num(r.seconds)>=60&&num(r.signals)>0)add(6,localDay(r.started));
 for(const r of arr(fitness))if(['completed','aborted'].includes(r.status))for(const a of arr(r.steps))if(a.skipped!==true&&(num(a.seconds)>0||num(a.repetitions)>0))add(groups.findIndex(g=>g.includes(lookup.get(a.id))),localDay(r.ended||r.started));
 const map={1:[4],2:[4],3:[4],4:[4],5:[4],6:[],7:[5],8:[6],9:[4,0,6],10:[4,2],11:[4,6],12:[4,0],13:[5,6],14:[4,0,2,6],15:[3],16:[6],17:[5,6],18:[6],19:[5],20:[5],21:[5],22:[5],23:[4]};
 for(const r of arr(runs)){if(num(r.seconds)<60||!Number.isFinite(Date.parse(r.started)))continue;const d=localDay(r.started);if(r.guided){if(r.guided.completed!==true)continue;const m=/^RL-P(\d{3})$/.exec(r.guided.id);if(m){const c=combo(r),n=Number(m[1]);for(const i of map[n]||[])if(!(c&&n>=9&&n<=14&&c.exercises===0&&i!==4&&!(n===13&&i===5)))add(i,d);}}else if(r.workout==='free'&&validRun(r))add(4,d);}
 return labels.map((label,i)=>({label,value:days[i].size}));
}
// Calendar month, using local training dates and confirmed exercise histories.
function monthly(db,runs,fitness,histories,year,month,today,localDay){
 const prefix=year+'-'+String(month+1).padStart(2,'0')+'-';
 const valid=d=>typeof d==='string'&&d.startsWith(prefix)&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&d<=today&&Number(d.slice(-2))>=1&&Number(d.slice(-2))<=new Date(year,month+1,0).getDate();
 const days=new Set(),ids=new Set(),weeks=Array.from({length:Math.ceil(new Date(year,month+1,0).getDate()/7)},(_,i)=>({label:(i*7+1)+'–'+Math.min(i*7+7,new Date(year,month+1,0).getDate()),seconds:0}));
 let fitnessSeconds=0,runSeconds=0,meters=0;
 function add(day,seconds){days.add(day);weeks[Math.floor((Number(day.slice(-2))-1)/7)].seconds+=num(seconds);}
 for(const r of arr(db?.sessions))if(r.done>0&&num(r.seconds)>0&&r.finishedPlan!==false&&valid(r.date)){add(r.date,r.seconds);fitnessSeconds+=num(r.seconds);for(const a of arr(r.answers))if(a.confirmed===true&&a.feedback==='right'&&/^FIT-\d{3}$/.test(a.id))ids.add(a.id);}
 for(const r of arr(fitness)){const d=localDay(r.started);if(r.status==='completed'&&num(r.seconds)>0&&valid(d)){add(d,r.seconds);fitnessSeconds+=num(r.seconds);for(const a of arr(r.steps))if(a.skipped!==true&&/^FIT-\d{3}$/.test(a.id)&&(num(a.seconds)>0||num(a.repetitions)>0))ids.add(a.id);}}
 for(const r of arr(runs)){const d=localDay(r.started);if(validRun(r)&&valid(d)){add(d,r.seconds);runSeconds+=runTime(r);fitnessSeconds+=combo(r)?.fitnessSeconds??0;meters+=num(r.meters);}}
 let improved=0;for(const h of Object.values(histories||{})){const rows=arr(h).filter(a=>Number.isFinite(a.value)&&a.value>0&&typeof a.date==='string'&&a.date<=today).sort((a,b)=>a.date.localeCompare(b.date));const current=rows.filter(a=>valid(a.date));const prior=rows.filter(a=>a.date<prefix+'01');if(current.length&&(prior.length||current.length>1)&&current.at(-1).value>(prior.at(-1)||current[0]).value)improved++;}
 return {days:days.size,fitnessSeconds,runSeconds,meters,exercises:ids.size,improved,weeks};
}
const api={validRun,monthly,summarize,series,ift3015,geometry,weekly,activeDays,consistency,calendar,focus,runningWindow,performance,balance,trainingDays};if(typeof module!=='undefined')module.exports=api;else root.CleanEvaluation=api;
})(globalThis);
