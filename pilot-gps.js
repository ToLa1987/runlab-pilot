'use strict';
const PilotGPS=(()=>{
function ready(last,accuracy,now=Date.now()){return Number.isFinite(last)&&last>0&&now-last>=0&&now-last<=10000&&Number.isFinite(accuracy)&&accuracy<=20;}
class Pace{constructor(){this.reset()}reset(){this.samples=[]}add(speed,time){if(!Number.isFinite(speed)||speed<0||speed>12)return;this.samples.push({speed,time});this.samples=this.samples.filter(s=>time-s.time<=10000).slice(-10)}value(now){const a=this.samples.filter(s=>now-s.time<=10000).map(s=>s.speed).sort((a,b)=>a-b);return a.length<3?null:a[Math.floor(a.length/2)]*3.6}}
return {ready,Pace};})();
if(typeof module!=='undefined')module.exports=PilotGPS;
