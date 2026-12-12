'use strict';
const Challenges=(()=>{
 const list=x=>Array.isArray(x)?x.filter(Boolean):[];
 function count(db,runs,fitness){return list(db?.sessions).filter(r=>r.finishedPlan===true&&r.done>0&&r.done===r.total&&r.seconds>=300&&r.kind!=='single').length+list(runs).filter(r=>r.guided?r.guided.completed===true&&r.seconds>=300:r.seconds>=300&&r.meters>=200).length+list(fitness).filter(r=>r.status==='completed'&&r.seconds>=300&&r.id!=='RX-001').length;}
 function available(n){return Math.min(3,Math.floor(Math.max(0,n)/5));}
 function unlocked(n,previous=0){return Math.max(available(n),Math.min(3,Math.max(0,Number.isInteger(previous)?previous:0)));}
 return {count,available,unlocked};
})();
if(typeof module!=='undefined')module.exports=Challenges;
