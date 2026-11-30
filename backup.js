'use strict';
const FitnessBackup=(()=>{
const arrays=['runlab-history','athletilab-fitness-history','fitnesslab-diagnostics-v1'];
const settings=['runlab-player','runlab-weekgoal','fitnesslab-daily-settings','fitnesslab-development-plan','fitnesslab-goal','fitnesslab-season','fitnesslab-fitness-audio','fitnesslab-pilot-audio','fitnesslab-plan-archive'];
const adaptive='fitnesslab-adaptive-v1';const keys=[...arrays,...settings,adaptive];
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x), date=x=>typeof x==='string'&&Number.isFinite(Date.parse(x)), num=x=>typeof x==='number'&&Number.isFinite(x)&&x>=0;
const testLimits={push:15,squat:15,plank:30,'side-l':20,'side-r':20,'balance-l':30,'balance-r':30,'heel-l':12,'heel-r':12,cross:20,bridge:30};
const types=['free','team','pre','match','recovery','rest'];
function validate(k,s){if(typeof s!=='string')throw Error('Ungültiger Datentyp: '+k);let x;
if(arrays.includes(k)||['fitnesslab-daily-settings','fitnesslab-development-plan','fitnesslab-plan-archive'].includes(k))x=JSON.parse(s);
let ok=false;
if(k===adaptive){x=JSON.parse(s);ok=obj(x)&&obj(x.levels)&&Object.entries(x.levels).every(([id,l])=>/^FIT-\d{3}$/.test(id)&&obj(l)&&num(l.value)&&l.value<=100&&num(l.streak))&&Array.isArray(x.sessions)&&x.sessions.every(r=>obj(r)&&date(r.date)&&num(r.done)&&num(r.total)&&r.done<=r.total&&r.total<=120&&num(r.seconds)&&typeof r.extra==='boolean'&&Array.isArray(r.answers)&&r.answers.every(a=>obj(a)&&/^FIT-\d{3}$/.test(a.id)&&num(a.value)&&['easy','right','hard','skip'].includes(a.feedback)));if(!ok)throw Error('Ungültige adaptive Daten');return JSON.stringify({levels:x.levels,sessions:x.sessions});}
if(k===arrays[0])ok=Array.isArray(x)&&x.every(r=>obj(r)&&date(r.started)&&num(r.meters)&&num(r.seconds)&&Array.isArray(r.points)&&r.points.every(p=>obj(p)&&Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180)&&(!r.plan||Array.isArray(r.plan)));
else if(k===arrays[1])ok=Array.isArray(x)&&x.every(r=>obj(r)&&date(r.started)&&/^(FIT|CIR|RX)-\d{3}$/.test(r.id)&&['completed','aborted'].includes(r.status)&&(!r.steps||Array.isArray(r.steps)&&r.steps.every(obj)));
else if(k===arrays[2])ok=Array.isArray(x)&&x.every(r=>obj(r)&&r.protocol===1&&r.method==='manual'&&date(r.date)&&['standard','leicht'].includes(r.variant)&&Number.isInteger(r.value)&&r.value>=0&&Object.hasOwn(testLimits,r.id)&&r.value<=testLimits[r.id]);
else if(k==='fitnesslab-daily-settings')ok=Array.isArray(x)&&x.length===7&&x.every(t=>types.includes(t));
else if(k==='fitnesslab-development-plan')ok=x===null||obj(x)&&typeof x.id==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x.start)&&date(x.start);
else if(k==='fitnesslab-plan-archive')ok=obj(x)&&Object.entries(x).every(([d,r])=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&obj(r)&&r.date===d&&types.includes(r.type)&&(r.id===null||/^CIR-\d{3}$/.test(r.id)));
else if(k==='runlab-player')ok=s.length<=200;
else if(k==='runlab-weekgoal')ok=s===''||num(Number(s))&&Number(s)<=1000;
else if(k==='fitnesslab-goal')ok=['balanced','legs','core','upper','balance','mobility'].includes(s);
else if(k==='fitnesslab-season')ok=['auto','summerprep','first','winterbreak','winterprep','second','summerbreak'].includes(s);
else if(k.endsWith('-audio'))ok=['on','off'].includes(s);
if(!ok)throw Error('Ungültige Daten: '+k);return s;}
function read(storage){const data={};for(const k of keys){const v=storage.getItem(k);if(v!==null)data[k]=validate(k,v);}return data;}
function exportData(storage){return JSON.stringify({format:'Fitness-Lab',version:1,created:new Date().toISOString(),data:read(storage)});}
function parse(text){if(typeof text!=='string'||text.length>10000000)throw Error('Datei zu groß');const b=JSON.parse(text);if(!obj(b)||b.format!=='Fitness-Lab'||b.version!==1||!date(b.created)||!obj(b.data))throw Error('Unbekanntes Sicherungsformat');for(const [k,v] of Object.entries(b.data)){if(!keys.includes(k))throw Error('Nicht erlaubter Schlüssel');validate(k,v);}return b;}
function identity(k,r){return k===arrays[0]?String(Date.parse(r.started)):k===arrays[1]?r.id+'|'+Date.parse(r.started):[r.id,r.variant,Date.parse(r.date)].join('|');}
function prepare(storage,b){const current=read(storage),next={...current};for(const [k,v] of Object.entries(b.data)){if(k===adaptive){const a=JSON.parse(v),c=JSON.parse(current[k]||'{"levels":{},"sessions":[]}');const map=new Map();for(const r of [...a.sessions,...c.sessions])map.set(r.id||JSON.stringify(r),r);next[k]=JSON.stringify({levels:{...a.levels,...c.levels},sessions:[...map.values()].sort((a,b)=>b.date.localeCompare(a.date))});}else if(arrays.includes(k)){const map=new Map();for(const r of [...JSON.parse(v),...JSON.parse(current[k]||'[]')])map.set(identity(k,r),r);next[k]=JSON.stringify([...map.values()].sort((a,b)=>Date.parse(b.started||b.date)-Date.parse(a.started||a.date)));}else if(k==='fitnesslab-plan-archive')next[k]=JSON.stringify({...JSON.parse(v),...JSON.parse(current[k]||'{}')});else if(current[k]===undefined)next[k]=v;}return next;}
function restore(storage,text){const b=parse(text),next=prepare(storage,b),old=read(storage),changed=[];try{for(const [k,v] of Object.entries(next)){if(v===old[k])continue;storage.setItem(k,v);changed.push(k);}}catch(e){let failed=false;for(const k of changed.reverse())try{if(old[k]===undefined)storage.removeItem(k);else storage.setItem(k,old[k]);}catch{failed=true;}throw Error(failed?'Speicherfehler; Rücknahme unvollständig. Sicherung behalten.':'Speicherfehler; Änderungen zurückgenommen.');}return changed.length;}
return {exportData,parse,prepare,restore,arrays};})();
if(typeof module!=='undefined')module.exports=FitnessBackup;
