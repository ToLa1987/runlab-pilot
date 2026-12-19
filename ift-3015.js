'use strict';
const IFT3015=(()=>{
 const START=8, STEP=.5, RUN=30, REST=15, LINE=20;
 const speed=stage=>START+(stage-1)*STEP;
 const lineSeconds=stage=>LINE/(speed(stage)/3.6);
 const schedule=(stage,elapsed=0)=>{
   const dt=lineSeconds(stage),out=[];let n=Math.floor(elapsed/dt)+1;
   while(n*dt<=RUN+1e-9){out.push({at:n*dt,line:n%2?'B':'A/C'});n++;}
   return out;
 };
 const stageAt=seconds=>Math.max(1,Math.floor(Math.max(0,seconds)/(RUN+REST))+1);
 const result=(completedStages,misses=0)=>({completedStages:Math.max(0,completedStages|0),vift:completedStages>0?speed(completedStages):null,misses:Math.max(0,Math.min(3,misses|0))});
 return {START,STEP,RUN,REST,LINE,speed,lineSeconds,schedule,stageAt,result};
})();
if(typeof module!=='undefined')module.exports=IFT3015;
