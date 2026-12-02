'use strict';
function guidedTimer(now=()=>Date.now()){
 let end=0,left=0,running=false;
 const remainingMs=()=>Math.max(0,running?end-now():left);
 return {remainingMs,restore(milliseconds){left=Math.max(0,milliseconds);running=false},start(seconds){left=Math.max(0,seconds*1000);end=now()+left;running=true},remaining(){return Math.ceil(remainingMs()/1000)},pause(){if(running){left=Math.max(0,end-now());running=false}},resume(){if(!running&&left>0){end=now()+left;running=true}},get running(){return running},reset(){running=false;left=0;end=0}};
}
if(typeof module!=='undefined')module.exports=guidedTimer;
