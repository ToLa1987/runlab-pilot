'use strict';
const PilotGPS=(()=>{
function ready(last,accuracy,now=Date.now()){return Number.isFinite(last)&&last>0&&now-last>=0&&now-last<=10000&&Number.isFinite(accuracy)&&accuracy>0&&accuracy<=20;}
class Pace{constructor(){this.reset()}reset(){this.samples=[]}add(speed,time){if(!Number.isFinite(speed)||speed<0||speed>12)return;this.samples.push({speed,time});this.samples=this.samples.filter(s=>time-s.time<=10000).slice(-10)}value(now){const a=this.samples.filter(s=>now-s.time<=10000).map(s=>s.speed).sort((a,b)=>a-b);return a.length<3?null:a[Math.floor(a.length/2)]*3.6}}
function quality(samples,now=Date.now()){const a=samples.filter(p=>Number.isFinite(p.t)&&p.t<=now&&now-p.t<=8000&&Number.isFinite(p.accuracy)&&p.accuracy>0).sort((a,b)=>a.t-b.t).filter((p,i,a)=>i===0||p.t!==a[i-1].t);const last=a.at(-1);if(!last)return {label:'GPS wird gesucht',ready:false};const n=last.accuracy;const label=n<=5?'Sehr gut':n<=10?'Gut':n<=20?'Ausreichend':n<=35?'Schwach':'Ungenügend';return {label,accuracy:n,ready:a.length>=3&&last.t-a.at(-3).t>=2000&&a.slice(-3).every(p=>p.accuracy<=20)&&now-last.t<=5000};}
return {ready,Pace,quality};})();
if(typeof module!=='undefined')module.exports=PilotGPS;
