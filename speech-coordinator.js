'use strict';
function createSpeechCoordinator(synth,storage){
 const key="fitnesslab-global-mute"; let muted=false;try{muted=storage?.getItem(key)==="1"}catch{}
 function setMuted(value){muted=!!value;try{storage?.setItem(key,muted?"1":"0")}catch{}if(muted)cancel();return muted;}
 let active=null;
 function cancel(){const old=active;active=null;try{synth?.cancel()}catch{}if(old)old.finish();}
 function speak(u,priority='high'){
  if(!synth||!u)return false;
  if(muted){try{u.onend?.call(u)}catch{}return false;}
  if(priority==='optional'&&(active||synth.speaking||synth.pending))return false;
  cancel();
  const end=u.onend,error=u.onerror;let finished=false;
  const token={finish(){if(finished)return;finished=true;try{end?.call(u)}catch{}}};
  u.onend=e=>{if(finished)return;finished=true;if(active===token)active=null;end?.call(u,e)};
  u.onerror=e=>{if(finished)return;finished=true;if(active===token)active=null;error?.call(u,e)};
  active=token;try{synth.speak(u);return true}catch{active=null;token.finish();return false}
 }
 return {speak,cancel,setMuted,isMuted:()=>muted,busy:()=>!!active||!!synth?.speaking||!!synth?.pending};
}
if(typeof module!=='undefined')module.exports=createSpeechCoordinator;
if(typeof window!=='undefined')window.SpeechCoordinator=createSpeechCoordinator(window.speechSynthesis,window.localStorage);
if(typeof window!=="undefined"&&typeof document!=="undefined"){
 const init=()=>{const b=document.getElementById("global-mute");if(!b)return;const render=()=>{const m=window.SpeechCoordinator.isMuted();b.setAttribute("aria-pressed",String(m));b.setAttribute("aria-label",m?"Sprachcoach einschalten":"Sprachcoach stummschalten");b.querySelector(".mute-cross").style.display=m?"":"none";};b.onclick=()=>{window.SpeechCoordinator.setMuted(!window.SpeechCoordinator.isMuted());render();};render();};
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
}
