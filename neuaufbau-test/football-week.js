'use strict';
const FootballWeek=(()=>{
 const key='fitnesslab-football-week';
 const names=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
 const labels={free:'Kein Fußball',team:'Vereinstraining',match:'Spieltag'};
 const valid=a=>Array.isArray(a)&&a.length===7&&a.every(v=>Object.hasOwn(labels,v));
 function read(storage){try{const a=JSON.parse(storage.getItem(key));if(valid(a))return a;}catch{}return Array(7).fill('free');}
 function save(storage,a){if(!valid(a))return false;try{storage.setItem(key,JSON.stringify(a));return true;}catch{return false;}}
 return {key,names,labels,valid,read,save};
})();
if(typeof module!=='undefined')module.exports=FootballWeek;
if(typeof window!=='undefined')(()=>{
 const $=id=>document.getElementById(id),root=$('football-week-days'),status=$('football-week-status');
 const inputs=FootballWeek.names.map((name,i)=>{const label=document.createElement('label'),select=document.createElement('select');label.textContent=name;for(const [v,n] of Object.entries(FootballWeek.labels))select.append(new Option(n,v));label.append(select);root.append(label);select.addEventListener('change',()=>status.textContent='Noch nicht gespeichert.');return select;});
 function load(){const a=FootballWeek.read(localStorage);inputs.forEach((s,i)=>s.value=a[i]);status.textContent='';}
 load();
 $('football-week-save').onclick=()=>{const a=inputs.map(s=>s.value);const saved=FootballWeek.save(localStorage,a);if(saved)window.dispatchEvent(new Event('football-week-saved'));status.textContent=saved?`Lokal gespeichert: ${a.filter(v=>v==='team').length} Vereinstrainings · ${a.filter(v=>v==='match').length} Spieltage pro Woche.`:'Speicherung fehlgeschlagen. Bitte erneut versuchen.';};
})();
