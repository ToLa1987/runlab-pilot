'use strict';
const FitnessBackup=(()=>{
const arrays=['runlab-history','athletilab-fitness-history','fitnesslab-diagnostics-v1','fitnesslab-reaction-measure-v1'];
const settings=['fitnesslab-favorites-v1','fitnesslab-player-setup-v1','fitnesslab-football-week','runlab-player','runlab-weekgoal','fitnesslab-daily-settings','fitnesslab-daily-overrides','fitnesslab-development-plan','fitnesslab-goal','fitnesslab-season','fitnesslab-fitness-audio','fitnesslab-pilot-audio','fitnesslab-plan-archive','fitnesslab-coach-mode','fitnesslab-voice-preferences','fitnesslab-day-form'];
const adaptive='fitnesslab-adaptive-v1';
const circuit='fitnesslab-circuit-draft-v1';
const runDraft='runlab-draft', lastRunReport='runlab-pilot-last', challenges='fitnesslab-challenges-unlocked';
const keys=[...arrays,...settings,adaptive,circuit,runDraft,lastRunReport,challenges];
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x), date=x=>typeof x==='string'&&Number.isFinite(Date.parse(x)), num=x=>typeof x==='number'&&Number.isFinite(x)&&x>=0;
const testLimits={push:15,squat:15,plank:30,'side-l':20,'side-r':20,'balance-l':30,'balance-r':30,'heel-l':12,'heel-r':12,cross:20,bridge:30};
const types=['free','team','pre','match','recovery','rest'];
const fitId=id=>typeof id==='string'&&/^FIT-(00[1-9]|0[1-9][0-9]|1[01][0-9]|120)$/.test(id);
const validEffort=r=>r.sessionEffort===undefined||(Number.isInteger(r.sessionEffort)&&r.sessionEffort>=1&&r.sessionEffort<=5);
const whole=(value,max)=>Number.isInteger(value)&&value>=0&&value<=max;
const within=(value,max)=>num(value)&&value<=max;
function validateDraft(d){
  if(!obj(d)||typeof d.id!=='string'||!d.id||d.id.length>100||!date(d.date)
    ||typeof d.extra!=='boolean'||!num(d.started)||!num(d.activeMs??0)
    ||!Array.isArray(d.ids)||!d.ids.length||d.ids.length>120||!d.ids.every(fitId)
    ||!whole(d.index,d.ids.length)||!whole(d.done,d.index)
    ||!Array.isArray(d.answers)||d.answers.length!==d.index
    ||!d.answers.every((a,i)=>obj(a)&&a.id===d.ids[i]&&within(a.value,100)&&a.value>0
      &&['easy','right','hard','skip'].includes(a.feedback)
      &&(a.confirmed===undefined||typeof a.confirmed==='boolean'))
    ||d.done<d.answers.filter(a=>a.feedback==='right'||a.feedback==='easy').length
    ||d.done>d.answers.filter(a=>a.feedback!=='skip').length
    ||!['warmup','exercise','rest','cooldown'].includes(d.phase)
    ||(d.phase==='rest'&&d.index>=d.ids.length)
    ||(d.phase==='warmup'&&d.index!==0)
    ||(d.phase==='cooldown'&&d.index!==d.ids.length)
    ||(d.targets!==undefined&&(!obj(d.targets)||Object.entries(d.targets)
      .some(([id,value])=>!d.ids.includes(id)||!within(value,100)||value===0)))
    ||['warmup','cooldown','restSeconds'].some(k=>d[k]!==undefined&&!within(d[k],3600))){
    throw Error('Ungültiger Trainingsentwurf');
  }
  const timer=d.timer;
  if(timer!==undefined){
    const limit={warmup:d.warmup??180,rest:d.restSeconds??20,cooldown:d.cooldown??120};
    const max=d.phase==='exercise'?(d.targets?.[d.ids[d.index]]??100):limit[d.phase];
    if(!obj(timer)||timer.phase!==d.phase||!within(timer.remainingMs,max*1000)
      ||(d.phase==='exercise'&&(d.index>=d.ids.length||timer.index!==d.index||![1,2].includes(timer.side)))){
      throw Error('Ungültige Timerposition im Trainingsentwurf');
    }
  }
  const {id,date:day,extra,started,activeMs,index,done,ids,answers,phase,targets,warmup,cooldown,restSeconds,group,kind,movementRevision}=d;
  return {id,date:day,extra,started,activeMs,index,done,ids,
    ...(movementRevision===1?{movementRevision}:{}),
    answers:answers.map(({id,value,feedback,confirmed,movementRevision})=>({id,value,feedback,confirmed,...(movementRevision===1?{movementRevision}:{})})),
    phase,targets,warmup,cooldown,restSeconds,kind:['daily','extension','single'].includes(kind)?kind:undefined,group:Number.isInteger(group)?group:-1,
    timer:timer&&{phase:timer.phase,index:timer.index,side:timer.side,remainingMs:timer.remainingMs},
    ...(whole(d.exchangeStarted,d.ids.length-1)?{exchangeStarted:d.exchangeStarted}:{}),
    ...(typeof d.focus==='string'&&d.focus.length<=120?{focus:d.focus}:{}),
    ...(within(d.seconds,3600)?{seconds:d.seconds}:{}),
    ...(['normal','footballRecovery','dailyRecovery','extraRecovery','light','cycleRecovery'].includes(d.context)?{context:d.context}:{}),
    ...(['tired','exhausted'].includes(d.readiness)?{readiness:d.readiness}:{}),
    ...([5,10,15].includes(d.requestedMinutes)?{requestedMinutes:d.requestedMinutes}:{}),
    ...(obj(d.environment)&&typeof d.environment.space==='boolean'&&typeof d.environment.quiet==='boolean'
      ?{environment:{space:d.environment.space,quiet:d.environment.quiet}}:{}),
    ...(d.regionalAdjusted===true?{regionalAdjusted:true}:{}),
    ...(d.profileAdjusted===true?{profileAdjusted:true}:{})};
}

function validate(k,s){if(typeof s!=='string')throw Error('Ungültiger Datentyp: '+k);let x;
if(arrays.includes(k)||['fitnesslab-daily-settings','fitnesslab-daily-overrides','fitnesslab-development-plan','fitnesslab-plan-archive'].includes(k))x=JSON.parse(s);
let ok=false;
if(k===circuit){
  const draft=JSON.parse(s);
  const local=typeof module!=='undefined';
  const validate=local?require('./circuit.js').validateCircuitDraft:validateCircuitDraft;
  const programs=local?require('./programs.js'):FitnessPrograms;
  const levels=local?require('./levels.js'):FitnessLevels;
  if(!validate(draft,programs,levels))throw Error('Ungültiger Zirkelentwurf');
  return JSON.stringify(draft);
}
if(k===adaptive){x=JSON.parse(s);ok=obj(x)&&obj(x.levels)&&Object.entries(x.levels).every(([id,l])=>/^FIT-\d{3}$/.test(id)&&obj(l)&&num(l.value)&&l.value<=100&&num(l.streak))&&Array.isArray(x.sessions)&&x.sessions.every(r=>obj(r)&&validEffort(r)&&date(r.date)&&num(r.done)&&num(r.total)&&r.done<=r.total&&r.total<=120&&num(r.seconds)&&typeof r.extra==='boolean'&&Array.isArray(r.answers)&&r.answers.every(a=>obj(a)&&/^FIT-\d{3}$/.test(a.id)&&num(a.value)&&['easy','right','hard','skip'].includes(a.feedback)));if(!ok)throw Error('Ungültige adaptive Daten');const result={levels:x.levels,sessions:x.sessions};
 if(x.plannedDays!=null){
   if(!obj(x.plannedDays)||!Object.entries(x.plannedDays).every(([day,planned])=>/^\d{4}-\d{2}-\d{2}$/.test(day)&&date(day)&&planned===true))throw Error('Ungültige gespeicherte Trainingstage');
   result.plannedDays=x.plannedDays;
 }
 if(x.draft!=null)result.draft=validateDraft(x.draft);return JSON.stringify(result);}
if(k===arrays[0])ok=Array.isArray(x)&&x.every(r=>obj(r)&&validEffort(r)&&date(r.started)&&num(r.meters)&&num(r.seconds)&&Array.isArray(r.points)&&r.points.every(p=>obj(p)&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180)&&(!r.plan||Array.isArray(r.plan)));
else if(k===arrays[1])ok=Array.isArray(x)&&x.every(r=>obj(r)&&date(r.started)&&/^(FIT|CIR|RX)-\d{3}$/.test(r.id)&&['completed','aborted'].includes(r.status)&&(!r.steps||Array.isArray(r.steps)&&r.steps.every(obj)));
else if(k===arrays[2])ok=Array.isArray(x)&&x.every(r=>obj(r)&&[1,2].includes(r.protocol)&&r.method==='manual'&&date(r.date)&&['standard','leicht'].includes(r.variant)&&Number.isInteger(r.value)&&r.value>=0&&Object.hasOwn(testLimits,r.id)&&r.value<=testLimits[r.id]);
else if(k===arrays[3])ok=Array.isArray(x)&&x.every(r=>obj(r)&&date(r.date)&&r.protocol===1&&Array.isArray(r.samples)&&r.samples.length===5&&r.samples.every(v=>Number.isInteger(v)&&v>=100&&v<=2000)&&r.value===[...r.samples].sort((a,b)=>a-b)[2]);
else if(k==='fitnesslab-football-week'){x=JSON.parse(s);ok=Array.isArray(x)&&x.length===7&&x.every(t=>['free','team','match'].includes(t));}
else if(k==='fitnesslab-daily-settings')ok=Array.isArray(x)&&x.length===7&&x.every(t=>types.includes(t));
else if(k==='fitnesslab-daily-overrides'){
  const plan=typeof module!=='undefined'?require('./daily.js'):DailyPlan;
  ok=obj(x)&&Object.entries(x).every(([day,type])=>plan.validDate(day)&&types.includes(type));
}
else if(k==='fitnesslab-development-plan')ok=x===null||obj(x)&&typeof x.id==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.start)&&date(x.start);
else if(k==='fitnesslab-plan-archive')ok=obj(x)&&Object.entries(x).every(([d,r])=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&obj(r)&&r.date===d&&types.includes(r.type)&&(r.id===null||/^CIR-\d{3}$/.test(r.id)));
else if(k==='fitnesslab-favorites-v1'){x=JSON.parse(s);ok=Array.isArray(x)&&x.length<=120&&x.every(fitId)&&new Set(x).size===x.length;}
else if(k==='fitnesslab-player-setup-v1')ok=s==='1';
else if(k==='runlab-player')ok=s.length<=200;
else if(k==='runlab-weekgoal')ok=s===''||num(Number(s))&&Number(s)<=1000;
else if(k==='fitnesslab-goal')ok=['balanced','legs','core','upper','balance','mobility'].includes(s);
else if(k==='fitnesslab-season')ok=['auto','summerprep','first','winterbreak','winterprep','second','summerbreak'].includes(s);
else if(k==='fitnesslab-coach-mode')ok=['full','compact','signals'].includes(s);
else if(k==='fitnesslab-day-form'){x=JSON.parse(s);const plan=typeof module!=='undefined'?require('./daily.js'):DailyPlan;ok=obj(x)&&plan.validDate(x.date)&&['fit','tired','exhausted'].includes(x.form);}
else if(k===challenges)ok=/^\d+$/.test(s)&&Number.isSafeInteger(Number(s));
else if(k===runDraft){
 x=JSON.parse(s);
 ok=obj(x)&&date(x.started)&&num(x.meters)&&num(x.elapsed)&&whole(x.gaps,Number.MAX_SAFE_INTEGER)
   &&Array.isArray(x.points)&&x.points.every(p=>obj(p)&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)
     &&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180)&&(!x.plan||Array.isArray(x.plan));
}
else if(k===lastRunReport){
 x=JSON.parse(s);
 ok=obj(x)&&x.version===1&&date(x.date)&&typeof x.id==='string'&&num(x.seconds)&&num(x.meters)
   &&typeof x.completed==='boolean'&&Array.isArray(x.segments)&&x.segments.every(obj);
}
else if(k==='fitnesslab-voice-preferences'){x=JSON.parse(s);ok=obj(x)&&typeof x.uri==='string'&&x.uri.length<=1000&&within(x.rate,1.2)&&x.rate>=.8&&within(x.pitch,1.2)&&x.pitch>=.8;}
else if(k.endsWith('-audio'))ok=['on','off'].includes(s);
if(!ok)throw Error('Ungültige Daten: '+k);return s;}
function appendMeasurement(storage,key,record){
 if(key!==arrays[2]&&key!==arrays[3])throw Error('Unbekannter Messbereich');
 validate(key,JSON.stringify([record]));
 const rows=JSON.parse(storage.getItem(key)??'[]');
 if(!Array.isArray(rows))throw Error('Bestehende Messwerte konnten nicht gelesen werden');
 const next=[...rows,record];
 storage.setItem(key,JSON.stringify(next));
 return next;
}
function read(storage){const data={};for(const k of keys){const v=storage.getItem(k);if(v!==null)data[k]=validate(k,v);}return data;}
function exportData(storage){const text=JSON.stringify({format:'Fitness-Lab',version:1,created:new Date().toISOString(),data:read(storage)});if(new TextEncoder().encode(text).length>10000000)throw Error('Sicherung überschreitet 10 MB und kann nicht importiert werden. Bitte vorhandene Sicherungen behalten.');return text;}
function parse(text){if(typeof text!=='string'||text.length>10000000||new TextEncoder().encode(text).length>10000000)throw Error('Datei zu groß');const b=JSON.parse(text);if(!obj(b)||b.format!=='Fitness-Lab'||b.version!==1||!date(b.created)||!obj(b.data))throw Error('Unbekanntes Sicherungsformat');for(const [k,v] of Object.entries(b.data)){if(!keys.includes(k))throw Error('Nicht erlaubter Schlüssel');validate(k,v);}return b;}
function identity(k,r){return k===arrays[0]?String(Date.parse(r.started)):k===arrays[1]?r.id+'|'+Date.parse(r.started):[r.id,r.variant,r.protocol,Date.parse(r.date)].join('|');}
function prepare(storage,b){const current=read(storage),next={...current};for(const [k,v] of Object.entries(b.data)){if(k===adaptive){const a=JSON.parse(validate(k,v)),c=JSON.parse(current[k]||'{"levels":{},"sessions":[]}');const map=new Map();for(const r of [...a.sessions,...c.sessions])map.set(r.id||JSON.stringify(r),r);const merged={levels:{...a.levels,...c.levels},sessions:[...map.values()].sort((a,b)=>b.date.localeCompare(a.date))};for(const [id,level] of Object.entries(a.levels))if(level.movementRevision===1&&c.levels[id]?.movementRevision!==1)merged.levels[id]=level;if(a.plannedDays||c.plannedDays)merged.plannedDays={...a.plannedDays,...c.plannedDays};const draft=[c.draft,a.draft].find(d=>d&&!map.has(d.id));if(draft)merged.draft=draft;next[k]=JSON.stringify(merged);}else if(arrays.includes(k)){const map=new Map();for(const r of [...JSON.parse(v),...JSON.parse(current[k]||'[]')])map.set(identity(k,r),r);next[k]=JSON.stringify([...map.values()].sort((a,b)=>Date.parse(b.started||b.date)-Date.parse(a.started||a.date)));}else if(k==='fitnesslab-plan-archive')next[k]=JSON.stringify({...JSON.parse(v),...JSON.parse(current[k]||'{}')});else if(k===challenges)next[k]=String(Math.max(Number(current[k]??0),Number(v)));else if(current[k]===undefined)next[k]=v;}if(current[circuit]===undefined&&b.data[circuit]!==undefined){
  const draft=JSON.parse(next[circuit]);
  const records=JSON.parse(next[arrays[1]]||'[]');
  if(records.some(record=>record.id===draft.id&&Date.parse(record.started)===Date.parse(draft.started))){
    delete next[circuit];
  }
}
if(current[runDraft]===undefined&&next[runDraft]!==undefined){
 const draft=JSON.parse(next[runDraft]);
 if(JSON.parse(next[arrays[0]]||'[]').some(record=>Date.parse(record.started)===Date.parse(draft.started)))delete next[runDraft];
}
return next;}
function restore(storage,text){const b=parse(text),next=prepare(storage,b),old=read(storage),raw=new Map(Object.keys(next).map(k=>[k,storage.getItem(k)])),changed=[];try{for(const [k,v] of Object.entries(next)){if(v===old[k])continue;storage.setItem(k,v);changed.push(k);}}catch(e){let failed=false;for(const k of changed.reverse())try{if(raw.get(k)===null)storage.removeItem(k);else storage.setItem(k,raw.get(k));}catch{failed=true;}throw Error(failed?'Speicherfehler; Rücknahme unvollständig. Sicherung behalten.':'Speicherfehler; Änderungen zurückgenommen.');}return changed.length;}
function removeEntry(storage,key,record){
 if(![...arrays,adaptive].includes(key))throw Error('Unbekannter Trainingsbereich');
 const raw=storage.getItem(key);if(raw===null)throw Error('Eintrag nicht mehr vorhanden');
 const data=JSON.parse(validate(key,raw)), list=key===adaptive?data.sessions:data;
 if(key===adaptive&&data.draft)throw Error('Offenes Training zuerst beenden.');
 const matches=list.map((r,i)=>JSON.stringify(r)===JSON.stringify(record)?i:-1).filter(i=>i>=0);
 if(matches.length!==1)throw Error('Eintrag nicht eindeutig vorhanden.');
 list.splice(matches[0],1);
 storage.setItem(key,validate(key,JSON.stringify(data)));
}
function preview(text){const b=parse(text);return {created:b.created,entries:arrays.reduce((n,k)=>n+JSON.parse(b.data[k]||'[]').length,0)+JSON.parse(b.data[adaptive]||'{"sessions":[]}').sessions.length};}
return {exportData,parse,prepare,restore,arrays,removeEntry,preview,appendMeasurement};})();
if(typeof module!=='undefined')module.exports=FitnessBackup;
