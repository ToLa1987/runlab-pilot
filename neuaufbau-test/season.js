'use strict';
const SeasonPlan=(()=>{
 const phases={auto:{name:'Keine Saisonanpassung',ids:[]},summerprep:{name:'Sommervorbereitung',ids:[10,11,12]},first:{name:'Hinrunde',ids:[14,20,12]},winterbreak:{name:'Winterpause',ids:[9,22,23]},winterprep:{name:'Wintervorbereitung',ids:[18,20,13]},second:{name:'Rückrunde',ids:[14,11,12]},summerbreak:{name:'Sommerpause',ids:[]}};
 function apply(days,phase){const p=Object.hasOwn(phases,phase)?phases[phase]:phases.auto;if(phase==='auto'||p===phases.auto)return days;let slot=0;return days.map(d=>{if(d.type!=='free'||d.adjusted||d.development)return d;const id=p.ids.length?'CIR-'+String(p.ids[(slot++)%p.ids.length]).padStart(3,'0'):null;return {...d,id,season:p.name};});}
 return {phases,apply};
})();
if(typeof module!=='undefined')module.exports=SeasonPlan;
