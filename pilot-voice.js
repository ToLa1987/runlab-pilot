'use strict';
const PilotVoice=(()=>{
function message(p){if(!p)return 'Deine Trainingsaufgabe ist abgeschlossen.';if(p.unit==='confirm')return 'Halte an. Prüfe die freie, ebene, verkehrsfreie Fläche und bestätige am Bildschirm oder wähle die Alternative.';return p.unit==='seconds'?`${p.speech}. ${p.value>=60&&p.value%60===0?p.value/60+' Minuten':p.value+' Sekunden'}.`:p.speech+'.';}
function warning(p,left){return p.unit==='seconds'&&p.value>=15&&left<=5&&left>0?'In fünf Sekunden beginnt der nächste Abschnitt.':p.unit==='meters'&&left<=50&&left>0?'Noch ungefähr fünfzig Meter.':null;}
return {message,warning};})();
if(typeof module!=='undefined')module.exports=PilotVoice;
