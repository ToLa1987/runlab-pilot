'use strict';
const TrainingContext=(()=>{
 let pending=null;
 function choose(id,source,date=null){pending={id,source,date};}
 function clear(){pending=null;}
 function consume(id,date){const p=pending;clear();return p&&p.id===id&&(!p.date||p.date===date)?{source:p.source,planDate:p.date}:{source:'EXTRA'};}
 function snapshot(days,previous,today){const out={...previous};for(const d of days){if(d.date>=today||!Object.hasOwn(out,d.date))out[d.date]={...d};}return out;}
 function merge(days,archive,today){return days.map(d=>d.date<today&&archive[d.date]?archive[d.date]:d);}
 function read(){try{return JSON.parse(localStorage.getItem('fitnesslab-plan-archive')||'{}')||{}}catch{return {}}}
 function archive(days,today){const old=read();const merged=merge(days,old,today);try{const next=snapshot(days.filter(d=>d.date>=today),old,today);localStorage.setItem('fitnesslab-plan-archive',JSON.stringify(next));}catch{}return merged;}
 return {choose,clear,consume,snapshot,merge,archive};
})();
if(typeof module!=='undefined')module.exports=TrainingContext;
