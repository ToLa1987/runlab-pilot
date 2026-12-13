'use strict';
const Challenges=(()=>{
 const list=x=>Array.isArray(x)?x.filter(Boolean):[];
 function count(db,runs,fitness){return list(db?.sessions).filter(r=>r.finishedPlan===true&&r.done>0&&r.done===r.total&&r.seconds>=300&&r.kind!=='single').length+list(runs).filter(r=>r.guided?r.guided.completed===true&&r.seconds>=300:r.seconds>=300&&r.meters>=200).length+list(fitness).filter(r=>r.status==='completed'&&r.seconds>=300&&r.id!=='RX-001').length;}
 function available(n){n=Number.isFinite(n)?Math.max(0,Math.floor(n)):0;return n<20?Math.min(3,Math.floor(n/5)):2+Math.floor(n/10);}
 function unlocked(n,previous=0){return Math.max(available(n),Math.max(0,Number.isSafeInteger(previous)?previous:0));}
 function threshold(level){return level<=3?level*5:(level-2)*10;}
 return {count,available,unlocked,threshold};
})();
if(typeof module!=='undefined')module.exports=Challenges;
