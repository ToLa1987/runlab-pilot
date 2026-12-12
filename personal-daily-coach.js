'use strict';
const PersonalDailyCoach=(()=>{
 function greeting(name){const n=typeof name==='string'?name.trim().split(/\s+/)[0].slice(0,30):'';return n?n+', ':'';}
 function message({name,recent=[],plan={},completed=false,run={}}){
 const hello=greeting(name),legs=recent.find(x=>x.label==='Beine')?.value||0, endurance=recent.find(x=>x.label==='Ausdauer')?.value||0;
 if(plan.readiness==='exhausted'||(!completed&&!plan.ids?.length))return hello+'heute ist Erholung sinnvoll. Gib deinem Körper Zeit.';
 if(plan.readiness==='tired'||['dailyRecovery','extraRecovery','light','cycleRecovery'].includes(plan.context))return hello+'heute empfehle ich eine lockere Einheit. Erholung gehört zum Training.';
 const prefix=legs>=3?'An '+legs+' der letzten fünf Tage hast du Beine trainiert. ':'';
 if(completed)return hello+'dein Tagestraining ist beendet. '+(run.id&&run.id!=='RL-P006'&&endurance===0?'Wenn du gut erholt bist, kannst du auch ein Lauftraining wählen.':'Jetzt zählt auch Erholung.');
 const focus=String(plan.focus||'Körperfitness').slice(0,80);
 return hello+prefix+'heute steht '+focus+' an. '+(run.id&&run.id!=='RL-P006'&&endurance===0?'Alternativ kannst du bei guter Erholung laufen.':'Wähle passend zu deiner Tagesform.');
 }
 return {greeting,message};
})();
if(typeof module!=='undefined')module.exports=PersonalDailyCoach;
