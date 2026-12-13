'use strict';
const RecoveryCheck=(()=>{
const fields=['sleep','fatigue','soreness','team','match','wellbeing'];
const values=['unknown','good','medium','high'];
function normalize(input){return Object.fromEntries(fields.map(k=>[k,values.includes(input?.[k])?input[k]:'unknown']));}
function assess(input,manual='normal'){
 const a=normalize(input);const high=fields.filter(k=>a[k]==='high').length;
 const rest=manual==='rest'||a.fatigue==='high'||a.wellbeing==='high'||high>=2;
 const light=manual==='light'||high>0||fields.some(k=>a[k]==='medium');
 return {readiness:rest?'rest':light?'light':'normal',reason:rest?'Erholung bevorzugen. Keine Nachholpflicht.':light?'Heute nur locker, sofern beschwerdefrei.':'Keine zusätzliche Einschränkung aus deinen Angaben.'};
}
return {fields,normalize,assess};})();
if(typeof module!=='undefined')module.exports=RecoveryCheck;
