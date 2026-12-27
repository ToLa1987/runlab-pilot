'use strict';
function createVoicePreferences(storage,synth){
 const key='fitnesslab-voice-preferences';
 const clamp=(n,min,max,fallback)=>Number.isFinite(Number(n))&&n!==null?Math.max(min,Math.min(max,Number(n))):fallback;
 function read(){let p={};try{p=JSON.parse(storage.getItem(key)||'{}')||{}}catch{}return {uri:typeof p.uri==='string'?p.uri:'',rate:clamp(p.rate,.8,1.2,.95),pitch:clamp(p.pitch,.8,1.2,1)}}
 function save(p){try{storage.setItem(key,JSON.stringify(p))}catch{}}
 // Quality is a name-based heuristic, not a measured property of Web Speech.
 function quality(v){const n=String(v.name||"");return /premium|enhanced|erweitert|neural|natural|natürlich/i.test(n)?2:/compact|basic|standard/i.test(n)?0:1;}
 function voices(){try{return [...new Map(synth.getVoices().filter(v=>/^de(?:[-_]|$)/i.test(v.lang)&&v.voiceURI).map(v=>[v.voiceURI,v])).values()].sort((a,b)=>Number(!!b.localService)-Number(!!a.localService)||quality(b)-quality(a)||Number(b.lang.toLowerCase()==='de-de')-Number(a.lang.toLowerCase()==='de-de')||String(a.name||a.voiceURI).localeCompare(String(b.name||b.voiceURI),'de'))}catch{return []}}
 // Systemstandard (Voice-Test B): set German, rate and pitch, but leave the
 // concrete voice to the browser. The legacy local preference remains opt-in.
 const localAuto='@fitnesslab-local-auto';
 function apply(u){
  const p=read();
  const vs=p.uri?voices():[];
  const v=p.uri===localAuto?(vs.find(v=>v.localService)||vs[0]):vs.find(v=>p.uri&&v.voiceURI===p.uri);
  u.lang=v?.lang||'de-DE';u.rate=p.rate;u.pitch=p.pitch;
  if(v)u.voice=v;
  else if(u.voice!=null)u.voice=null;
  return u;
 }
 return {read,save,voices,apply,localAuto};
}
if(typeof module!=='undefined')module.exports=createVoicePreferences;
if(typeof window!=='undefined')window.CoachVoicePreferences=createVoicePreferences(window.localStorage,window.speechSynthesis);
