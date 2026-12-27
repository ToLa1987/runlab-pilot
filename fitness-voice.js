'use strict';
function createFitnessVoice(synth,Utterance,enabled=()=>true){
 function cancel(){try{(typeof window!=='undefined'&&window.SpeechCoordinator?window.SpeechCoordinator.cancel():synth?.cancel())}catch{}}
 function say(text,optional=false){try{if(!enabled()||!synth||!Utterance||!text)return false;if(optional&&(synth.speaking||synth.pending))return false;if(typeof window==='undefined'||!window.SpeechCoordinator)cancel();const u=new Utterance(text);u.lang='de-DE';u.rate=.95;if(typeof window!=='undefined'&&window.SpeechCoordinator)return window.SpeechCoordinator.speak(u,optional?'optional':'high');if(typeof window!=='undefined'&&window.CoachVoicePreferences)window.CoachVoicePreferences.apply(u);else{const voices=synth.getVoices().filter(v=>v.lang.toLowerCase().startsWith('de'));const v=voices.find(v=>v.localService)||voices[0];if(v)u.voice=v;}synth.speak(u);return true}catch{return false}}
 return {say,cancel};
}
function fitnessWarning(before,after,duration){return duration>=15&&before>5&&after<=5&&after>=4?'Noch fünf Sekunden.':null}
if(typeof module!=='undefined')module.exports={createFitnessVoice,fitnessWarning};
if(typeof window!=='undefined')window.FitnessVoice=createFitnessVoice(window.speechSynthesis,window.SpeechSynthesisUtterance,()=>document.getElementById('fitnessAudio').checked);
if(typeof window!=='undefined'){
 const toggle=document.getElementById('fitnessAudio');toggle.addEventListener('change',()=>{if(!toggle.checked)FitnessVoice.cancel()});
 document.getElementById('fitnessVoiceTest').onclick=()=>{if(window.fitnessBusy?.()||state!=='idle')return;document.getElementById('fitnessVoiceStatus').textContent=FitnessVoice.say('Willkommen bei Fitness-Lab. Trainiere kontrolliert und atme ruhig weiter.')?'Ansage angefordert. Bitte Hörbarkeit prüfen.':'Ansage nicht verfügbar oder deaktiviert.'};
}
