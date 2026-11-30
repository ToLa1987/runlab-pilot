'use strict';
const AdaptiveSync=(()=>{
const key='fitnesslab-adaptive-v1', tests='fitnesslab-diagnostics-v1';
async function uuid(text){const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))).slice(0,16);bytes[6]=(bytes[6]&15)|80;bytes[8]=(bytes[8]&63)|128;const h=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');return [h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-')}
async function rows(storage,uid){const db=JSON.parse(storage.getItem(key)||'{"sessions":[]}'), ts=JSON.parse(storage.getItem(tests)||'[]');return {fitness_adaptive_sessions:await Promise.all(db.sessions.map(async s=>({user_id:uid,session_id:s.id||await uuid(JSON.stringify(s)),day:s.date,extra:s.extra,done:s.done,total:s.total,seconds:Math.min(86400,s.seconds)}))),fitness_adaptive_tests:await Promise.all(ts.map(async t=>({user_id:uid,result_id:await uuid(JSON.stringify([t.id,t.date,t.variant,t.protocol,t.value])),day:t.date.slice(0,10),test_id:t.id,variant:t.variant,protocol:t.protocol,value:t.value})))} }
return {rows,uuid};})();if(typeof module!=='undefined')module.exports=AdaptiveSync;
