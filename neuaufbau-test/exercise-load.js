'use strict';
const ExerciseLoad=(()=>{
// Broad movement focus, not measured muscle activation or intensity.
const groups={legs:[2,7,9,14,31,32,33,34,35,36,45,46,47,48,49,50,51,52,53,54,55,56,57,58,75,76,77,78,79,80,81,82,83,84,85,86,87,89,90,91,92,93,94,95,96,113,114,115,116],core:[3,4,6,10,11,59,60,61,62,63],upper:[1,11,37,38,39,40,42,43,44,64,88,103,104,105,106],hip:[5,8,12,26,32,33,36,53,54,56,57,58,77,82,90,99,115],balance:[8,13,25,26,27,28,29,30,50,76,77,78,79,81,82,90,97,98,99,100,101,102],mobility:[15,16,17,18,19,20,21,22,23,24,41,65,66,67,68,69,70,71,72,73,74,107,108,109,110,111,112,120],recovery:[117,118,119,120]};
const labels={legs:'Beine',core:'Rumpf',upper:'Oberkörper',hip:'Hüfte / hintere Kette',balance:'Koordination / Gleichgewicht',mobility:'Beweglichkeit',recovery:'Regeneration'};
const id=n=>'FIT-'+String(n).padStart(3,'0');
const map=Object.fromEntries(Array.from({length:120},(_,i)=>[id(i+1),Object.freeze(Object.keys(groups).filter(k=>groups[k].includes(i+1)))]));
function profile(p){return [...new Set((p?.steps||[]).flatMap(s=>map[s.id]||[]))]}
function forId(key,programs){return map[key]||profile(programs.find(p=>p.id===key))}
function overlapsLegs(key,programs){return forId(key,programs).some(k=>k==='legs'||k==='hip')}
return {labels,map,profile,forId,overlapsLegs};})();
if(typeof module!=='undefined')module.exports=ExerciseLoad;
