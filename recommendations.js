'use strict';
const FitnessRecommendations=(()=>{
const goals={balanced:['Ausgewogen',[]],legs:['Beinkraft',['CIR-010','CIR-018','CIR-019']],core:['Rumpf',['CIR-020','CIR-011','CIR-021']],upper:['Oberkörper',['CIR-015','CIR-011']],balance:['Gleichgewicht',['CIR-012','CIR-010']],mobility:['Beweglichkeit',['CIR-007','CIR-022','CIR-023']]};
function recommend(day,goal,readiness,history,now){
 if(!day||!day.id||day.type==='rest')return {id:null,reason:'Ruhetag bleibt Ruhetag.'};
 if(readiness==='rest')return {id:null,reason:'Heute pausieren. Keine Nachholpflicht.'};
 const rows=Array.isArray(history)?history:[];
 const recent=rows.filter(r=>r&&r.status==='completed'&&Number.isFinite(Date.parse(r.started))&&now-Date.parse(r.started)>=0&&now-Date.parse(r.started)<7*86400000);
 if(recent.some(r=>new Date(r.started).toDateString()===new Date(now).toDateString()))return {id:null,reason:'Heute bereits Fitness absolviert. Kein zusätzliches Basisprogramm nötig.'};
 if(readiness==='light')return {id:'CIR-009',reason:'Heute nur lockere Bewegung, sofern beschwerdefrei.'};
 if(day.type!=='free'||day.adjusted||day.development)return {id:day.id,reason:'Wochenplan, Spielbelastung oder Entwicklungsplan hat Vorrang.'};
 const choices=Object.hasOwn(goals,goal)?goals[goal][1]:[];
 if(!choices.length)return {id:day.id,reason:'Ausgewogener Wochenplan.'};
 const count=id=>recent.filter(r=>r.id===id).length;
 const id=choices.reduce((a,b)=>count(b)<count(a)?b:a);
 return {id,reason:'Dein gewählter Schwerpunkt; zuletzt seltener absolviertes Programm bevorzugt.'};
}
return {goals,recommend};})();
if(typeof module!=='undefined')module.exports=FitnessRecommendations;
