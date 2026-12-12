'use strict';
function createSpeechCoordinator(synth){
 let active=null;
 function cancel(){const old=active;active=null;try{synth?.cancel()}catch{}if(old)old.finish();}
 function speak(u,priority='high'){
  if(!synth||!u)return false;
  if(priority==='optional'&&(active||synth.speaking||synth.pending))return false;
  cancel();
  const end=u.onend,error=u.onerror;let finished=false;
  const token={finish(){if(finished)return;finished=true;try{end?.call(u)}catch{}}};
  u.onend=e=>{if(finished)return;finished=true;if(active===token)active=null;end?.call(u,e)};
  u.onerror=e=>{if(finished)return;finished=true;if(active===token)active=null;error?.call(u,e)};
  active=token;try{synth.speak(u);return true}catch{active=null;token.finish();return false}
 }
 return {speak,cancel,busy:()=>!!active||!!synth?.speaking||!!synth?.pending};
}
if(typeof module!=='undefined')module.exports=createSpeechCoordinator;
if(typeof window!=='undefined')window.SpeechCoordinator=createSpeechCoordinator(window.speechSynthesis);
