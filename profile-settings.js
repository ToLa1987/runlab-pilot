'use strict';
function readAudioPreference(storage,key){try{return storage.getItem(key)!=='off'}catch{return true}}
if(typeof module!=='undefined')module.exports={readAudioPreference};
if(typeof window!=='undefined')(()=>{
 const $=id=>document.getElementById(id);
 for(const [original,mirror,key] of [['fitnessAudio','profile-fitness-audio','fitnesslab-fitness-audio'],['pilotAudio','profile-pilot-audio','fitnesslab-pilot-audio']]){
  const a=$(original),b=$(mirror);a.checked=b.checked=readAudioPreference(localStorage,key);
  a.addEventListener('change',()=>{b.checked=a.checked;try{localStorage.setItem(key,a.checked?'on':'off');$('profile-audio-status').textContent='Lokal gespeichert.'}catch{$('profile-audio-status').textContent='Speicherung fehlgeschlagen.'}});
  b.addEventListener('change',()=>{a.checked=b.checked;a.dispatchEvent(new Event('change'))});
 }
 function openHome(id){if(state!=='idle'||window.fitnessBusy?.())return;document.querySelector('[data-tab="home"]').click();const el=$(id);for(let p=el.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;el.scrollIntoView({block:'center'});}
 $('profile-plan').onclick=()=>openHome('daily-settings');$('profile-goal').onclick=()=>openHome('rec-goal');
 $('profile-device').textContent='Gerätefunktionen: GPS '+(navigator.geolocation?'vorhanden':'nicht verfügbar')+' · Sprachsynthese '+('speechSynthesis' in window?'vorhanden':'nicht verfügbar')+' · Bildschirm-Wachhaltung '+(navigator.wakeLock?'vorhanden':'nicht verfügbar')+'. Berechtigungen und tatsächliche Funktion müssen beim Training geprüft werden.';
})();
