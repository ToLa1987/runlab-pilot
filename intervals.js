function makePlan(warm,work,rest,reps,cool){return [{name:'Aufwärmen',seconds:warm},...Array.from({length:reps},()=>[{name:'Kontrolliert zügig',seconds:work},{name:'Locker erholen',seconds:rest}]).flat(),{name:'Auslaufen',seconds:cool}].filter(p=>p.seconds>0)}
function phaseAt(plan,seconds){let start=0;for(let i=0;i<plan.length;i++){let end=start+plan[i].seconds;if(seconds<end)return {index:i,name:plan[i].name,left:Math.ceil(end-seconds)};start=end}return {index:plan.length,name:'Training abgeschlossen',left:0}}
if(typeof module!=='undefined')module.exports={makePlan,phaseAt};
