'use strict';
const FitnessLevels=(()=>{
// Explicit opt-in for low-risk timed strength stations only. Preserve all recovery and side changes.
const allowed={'CIR-010':['FIT-002','FIT-009'],'CIR-011':['FIT-001','FIT-004','FIT-005'],'CIR-018':['FIT-052','FIT-053','FIT-055'],'CIR-019':['FIT-053','FIT-054'],'CIR-020':['FIT-060','FIT-061'],'CIR-015':['FIT-037','FIT-039','FIT-040'],'CIR-021':['FIT-064','FIT-004'],'CIR-024':['FIT-103'],'CIR-030':['FIT-060','FIT-010','FIT-005'],'CIR-031':['FIT-040'],'CIR-032':['FIT-002','FIT-053','FIT-009'],'CIR-036':['FIT-005'],'CIR-037':['FIT-037','FIT-002','FIT-005','FIT-040'],'CIR-038':['FIT-036'],'CIR-041':['FIT-103'],'CIR-044':['FIT-002','FIT-052','FIT-053'],'CIR-045':['FIT-009','FIT-055'],'CIR-046':['FIT-051'],'CIR-047':['FIT-005','FIT-056'],'CIR-048':['FIT-014','FIT-036'],'CIR-049':['FIT-053'],'CIR-050':['FIT-007'],'CIR-051':['FIT-037','FIT-038','FIT-039'],'CIR-054':['FIT-040','FIT-064'],'CIR-055':['FIT-103','FIT-037'],'CIR-057':['FIT-039'],'CIR-058':['FIT-060','FIT-061'],'CIR-059':['FIT-004','FIT-010'],'CIR-060':['FIT-005'],'CIR-061':['FIT-064'],'CIR-062':['FIT-036','FIT-032']};
// Technique variants preserve every station duration, recovery interval and exercise ID.
const technique={
'CIR-013':['FIT-027','FIT-028'],'CIR-026':['FIT-097','FIT-028'],'CIR-033':['FIT-088','FIT-101'],'CIR-040':['FIT-098','FIT-099'],'CIR-074':['FIT-028','FIT-097'],'CIR-075':['FIT-098','FIT-099'],
'CIR-012':['FIT-026'],'CIR-042':['FIT-116'],'CIR-053':['FIT-041'],'CIR-076':['FIT-026'],'CIR-077':['FIT-030','FIT-116'],'CIR-025':['FIT-009'],'CIR-063':['FIT-040'],'CIR-035':['FIT-102'],'CIR-072':['FIT-102'],'CIR-073':['FIT-027']};
function build(p,level=1){if(![1,2,3].includes(level))throw Error('Level');if(level!==1&&!allowed[p.id]&&!technique[p.id])throw Error('Nicht freigegeben');const steps=p.steps.map(s=>({...s}));if(level>1&&technique[p.id]){for(const s of steps){if(technique[p.id].includes(s.id)&&s.seconds)s.name+=level===2?" – langsam und gleichmäßig, bei Bedarf pausieren":" – langsam, nach jeder vollständigen Bewegung kurz stabilisieren; bei Bedarf pausieren";}}else if(level>1){let extra=0;for(const s of steps){if(allowed[p.id].includes(s.id)&&s.seconds){const add=(level-1)*5;s.seconds+=add;extra+=add}}const last=steps.at(-1);if(last.id||last.seconds-extra<60)throw Error('Erholung');last.seconds-=extra;}return {...p,level,steps};}
function available(p){return [1,2,3].filter(level=>{try{build(p,level);return true;}catch(error){if(['Erholung','Nicht freigegeben'].includes(error.message))return false;throw error;}});}
function recommended(p,history,now=Date.now()){
  const entries=(Array.isArray(history)?history:[]).filter(record=>{
    if(record?.id!==p.id||typeof record.started!=='string')return false;
    const time=Date.parse(record.ended||record.started);
    return Number.isFinite(time)&&time<=now&&now-time<28*86400000;
  }).sort((a,b)=>Date.parse(b.ended||b.started)-Date.parse(a.ended||a.started));
  const latest=entries[0];
  const level=latest?.level;
  if(level===1||!available(p).includes(level))return 1;
  const completed=record=>record.status==='completed'&&record.level===level&&
    ![4,5].includes(record.sessionEffort)&&!(record.sessionEffort==null&&record.rpe>=8)&&
    Array.isArray(record.steps)&&record.steps.some(step=>step?.id)&&
    record.steps.every(step=>step&&!step.skipped);
  if(!completed(latest))return 1;
  const otherDay=entries.find(record=>record.started.slice(0,10)!==latest.started.slice(0,10));
  return otherDay&&completed(otherDay)?level:1;
}
return {build,available,recommended};})();
if(typeof module!=='undefined')module.exports=FitnessLevels;
