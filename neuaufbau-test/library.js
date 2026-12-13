'use strict';
// Immutable catalogue draft; execution and cloud assignment follow in later versions.
const RunLabLibrary=(()=>{
const phase=(unit,value,effort,speech)=>({unit,value,effort,speech});
const t=(v,e,s)=>phase('seconds',v,e,s),m=(v,e,s)=>phase('meters',v,e,s);
const easy=v=>t(v,'locker','Trabe locker. Du solltest dich unterhalten können.');
const walk=v=>t(v,'gehen','Gehe locker weiter.');
const brisk=v=>t(v,'zügig','Laufe kontrolliert zügig, nicht maximal.');
const repeat=(n,...p)=>Array.from({length:n},()=>p).flat();
const timed=(id,title,category,goal,main)=>({id,title,category,goal,environment:'Übersichtlicher, verkehrsarmer Weg',equipment:'Keine',phases:[easy(300),...main,easy(180)]});
const distance=(id,title,goal,phases)=>({id,title,category:'Distanz-Tempowechsel',goal,environment:'Übersichtlicher, verkehrsarmer Weg',equipment:'Keine',phases});
const md=(v,e)=>m(v,e,e==='zügig'?`Laufe ${v} Meter kontrolliert zügig.`:`Laufe ${v} Meter locker.`);
const items=[
 timed('RL-001','Lockerer Einstieg','Grundlage','Aerobe Ausdauer',[easy(120)]),
 timed('RL-002','Laufen und Gehen','Grundlage','Belastung dosieren',repeat(4,easy(90),walk(60))),
 timed('RL-003','Gleichmäßiger Grundlagenlauf','Grundlage','Gleichmäßige aerobe Belastung',[easy(420)]),
 timed('RL-004','Aktive Regeneration','Regeneration','Lockere Bewegung',repeat(3,walk(60),easy(60))),
 timed('RL-005','15/45 Fußballintervalle','Intervalle','Erholung zwischen Belastungen',repeat(6,brisk(15),easy(45))),
 timed('RL-006','20/40 Fußballintervalle','Intervalle','Intermittierende Ausdauer',repeat(6,brisk(20),easy(40))),
 timed('RL-007','Zeitpyramide','Tempowechsel','Wechselnde Belastungsdauer',[brisk(15),easy(60),brisk(25),easy(60),brisk(35),easy(75),brisk(25),easy(60),brisk(15),easy(60)]),
 timed('RL-008','Umschaltlauf','Spielsimulation','Kontrollierte Tempowechsel',[brisk(10),easy(50),brisk(20),walk(40),brisk(15),easy(75),brisk(10),easy(50)]),
 distance('RL-009','3-km-Tempowechsellauf','Aerobe Ausdauer mit Tempowechseln',[md(700,'locker'),...repeat(3,md(200,'zügig'),md(300,'locker')),md(800,'locker')]),
 distance('RL-010','5-km-Fußballlauf','Längere wechselnde Belastung; nur für entsprechend vorbereitete Spieler',[md(800,'locker'),md(400,'zügig'),md(200,'locker'),md(400,'zügig'),md(200,'locker'),md(500,'locker'),md(200,'zügig'),md(300,'locker'),md(500,'zügig'),md(300,'locker'),md(400,'locker'),md(800,'locker')]),
 {...timed('RL-011','Bewegungsvielfalt','Koordination','Kontrollierte Bewegungswechsel',repeat(3,t(5,'koordination','Gehe kontrolliert rückwärts.'),t(5,'koordination','Bewege dich seitwärts nach links.'),t(5,'koordination','Bewege dich seitwärts nach rechts.'),t(5,'koordination','Bremse ab und wende kontrolliert.'),walk(60))),environment:'Ebene, freie, verkehrsfreie Fläche; nicht auf Geh- oder Feldwegen',requiresFreeArea:true},
 timed('RL-012','Kontrollierte Antritte','Beschleunigung','Sanfter Tempoaufbau',repeat(5,t(8,'zügig','Beschleunige allmählich, nicht maximal.'),easy(52)))
];
return Object.freeze(items.map(x=>Object.freeze({...x,phases:Object.freeze(x.phases.map(Object.freeze))})));
})();
if(typeof module!=='undefined')module.exports=RunLabLibrary;
