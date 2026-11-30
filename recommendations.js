'use strict';
const FitnessRecommendations=(()=>{
const load=typeof module!=='undefined'?require('./exercise-load.js'):ExerciseLoad;
const programs=typeof module!=='undefined'?require('./programs.js'):FitnessPrograms;
const goals={balanced:['Ausgewogen',[]],legs:['Beinkraft',['CIR-010','CIR-018','CIR-019']],core:['Rumpf',['CIR-020','CIR-011','CIR-021']],upper:['Oberkörper',['CIR-015','CIR-011']],balance:['Gleichgewicht',['CIR-012','CIR-010']],mobility:['Beweglichkeit',['CIR-007','CIR-022','CIR-023']]};
function recommend(day,goal,readiness,history,now){
 if(!day||!day.id||day.type==='rest')return {id:null,reason:'Ruhetag bleibt Ruhetag.'};
 if(readiness==='rest')return {id:null,reason:'Heute pausieren. Keine Nachholpflicht.'};
 const rows=Array.isArray(history)?history:[];
 const recent=rows.filter(r=>r&&r.status==='completed'&&Number.isFinite(Date.parse(r.started))&&now-Date.parse(r.started)>=0&&now-Date.parse(r.started)<7*86400000);
 if(recent.some(r=>new Date(r.started).toDateString()===new Date(now).toDateString()))return {id:null,reason:'Heute bereits Fitness absolviert. Kein zusätzliches Basisprogramm nötig.'};
 if(recent.some(r=>now-Date.parse(r.started)<24*3600000&&Number.isInteger(r.rpe)&&r.rpe>=8&&r.rpe<=10))return {id:null,reason:'Zuletzt sehr anstrengend trainiert. Heute Erholung bevorzugen; keine Nachholpflicht.',recovery:true};
 if(readiness==='light')return {id:'CIR-009',reason:'Heute nur lockere Bewegung, sofern beschwerdefrei.'};
 const yesterday=recent.filter(r=>now-Date.parse(r.started)<36*3600000);
 const legFocus=id=>load.overlapsLegs(id,programs);
 if(day.type==='free'&&!day.adjusted&&yesterday.some(r=>legFocus(r.id))&&(goal==='legs'||legFocus(day.id)))return {id:'CIR-007',reason:'Zuletzt Bein- oder Sprungtraining: heute lockere Beweglichkeit statt erneuter Beinbelastung.'};
 if(day.type!=='free'||day.adjusted||day.development||day.season)return {id:day.id,reason:'Wochenplan, Spielbelastung oder Entwicklungs-/Saisonplan hat Vorrang.'};
 const choices=Object.hasOwn(goals,goal)?goals[goal][1]:[];
 if(!choices.length)return {id:day.id,reason:'Ausgewogener Wochenplan.'};
 const count=id=>recent.filter(r=>r.id===id).length;
 const id=choices.reduce((a,b)=>count(b)<count(a)?b:a);
 return {id,reason:'Dein gewählter Schwerpunkt; zuletzt seltener absolviertes Programm bevorzugt.'};
}
return {goals,recommend};})();
if(typeof module!=='undefined')module.exports=FitnessRecommendations;
