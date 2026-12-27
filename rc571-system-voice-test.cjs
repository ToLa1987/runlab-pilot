const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const create=require('./voice-preferences'),coordinator=require('./speech-coordinator'),{createFitnessVoice}=require('./fitness-voice');
const anna={name:'Anna',lang:'de-DE',voiceURI:'anna',localService:true};
let list=[anna],spoken=[],lookups=0,cancels=0,tone=0;const data=new Map();const storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
class Utterance{constructor(t){this.text=t;this.voice=null;this.lang='';this.rate=1;this.pitch=1;}}
const synth={getVoices:()=>{lookups++;return list},cancel(){cancels++},speak(u){spoken.push(u)},speaking:false,pending:false};
const prefs=create(storage,synth),speech=coordinator(synth,storage,prefs.apply);
const window={CoachVoicePreferences:prefs,SpeechCoordinator:speech,speechSynthesis:synth};
const f=createFitnessVoice(synth,Utterance);
const app=fs.readFileSync('app.js','utf8'),pilot=fs.readFileSync('pilot-ui.js','utf8');
const enabled={checked:true},status={textContent:''},ctx={window,SpeechSynthesisUtterance:Utterance,speechSynthesis:synth,$:()=>enabled,el:id=>id==='pilotAudio'?enabled:status,audioCtx:null,ctx:null,voiceSeq:0,silence(){}};
vm.runInNewContext(app.slice(app.indexOf('function announce('),app.indexOf('function renderPhase('))+';this.announce=announce;',ctx);
vm.runInNewContext(pilot.slice(pilot.indexOf('function say('),pilot.indexOf("el('pilotVoiceTest')"))+';this.say=say;',ctx);
global.window=window;
function all(){f.say('Fitness');ctx.announce('Freier Lauf');ctx.say('Geführter Lauf');speech.speak(new Utterance('Hörprobe'));return spoken.slice(-4);}
try{
 // User's preferred comparison B: German, no selected voice, rate .95, pitch 1.
 for(const u of all()){assert.equal(u.voice,null);assert.equal(u.lang,'de-DE');assert.equal(u.rate,.95);assert.equal(u.pitch,1);}
 assert.equal(lookups,0,'Default must not depend on voice enumeration');
 prefs.save({uri:'anna',rate:1.1,pitch:.9});for(const u of all()){assert.equal(u.voice,anna);assert.equal(u.rate,1.1);assert.equal(u.pitch,.9);}
 list=[];for(const u of all())assert.equal(u.voice,null);assert.equal(prefs.read().uri,'anna');
 list=[anna];for(const u of all())assert.equal(u.voice,anna);
 prefs.save({uri:prefs.localAuto,rate:.95,pitch:1});for(const u of all())assert.equal(u.voice,anna);
 prefs.save({uri:'',rate:.95,pitch:1});const before=spoken.length;speech.setMuted(true);f.say('Muted');ctx.announce('Muted');ctx.say('Muted');assert.equal(spoken.length,before);
 speech.setMuted(false);for(const u of all())assert.equal(u.voice,null);
 const nav=fs.readFileSync('redesign-nav.js','utf8');assert(nav.includes("new Option('Systemstandard (empfohlen)','')"));assert(nav.includes("prefs.save({uri:'',rate:.95,pitch:1})"));assert(nav.includes("new Option('Automatisch (bevorzugt lokal)',prefs.localAuto)"));
 console.log('System voice B, manual/local selection, missing voice, restoration, all voice routes and mute passed');
}finally{delete global.window}
