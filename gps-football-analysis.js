(function(g){
'use strict';
const HSR=19.8,SPRINT=25.2,MAX=43.2;
const zones=[
 {id:'z1',label:'Gehen / sehr locker',min:0,max:7.2},
 {id:'z2',label:'Locker',min:7.2,max:14.4},
 {id:'z3',label:'Zügig',min:14.4,max:HSR},
 {id:'hsr',label:'High-Speed Running',min:HSR,max:SPRINT},
 {id:'sprint',label:'Sprint',min:SPRINT,max:MAX+.001}
];
const num=v=>Number.isFinite(Number(v))?Number(v):null;
function segs(route){
 const out=[]; if(!Array.isArray(route))return out;
 for(let i=1;i<route.length;i++){
  const a=route[i-1],b=route[i]; if(!a||!b||a.estimated||b.estimated)continue;
  if(a.segment!==b.segment)continue;
  const t0=num(a.active),t1=num(b.active),m0=num(a.m),m1=num(b.m),acc0=num(a.accuracy),acc1=num(b.accuracy);
  if([t0,t1,m0,m1,acc0,acc1].some(v=>v===null)||acc0>15||acc1>15)continue;
  const dt=t1-t0,dm=m1-m0;if(dt<.8||dt>6||dm<0)continue;
  const kmh=dm/dt*3.6;if(kmh<0||kmh>MAX)continue;
  out.push({t0,t1,dt,dm,kmh,lat:(Number(a.lat)+Number(b.lat))/2,lon:(Number(a.lon)+Number(b.lon))/2});
 }
 return out;
}
function events(ss,threshold,minSeconds,minMeters){
 const ev=[];let cur=null;
 const close=()=>{if(cur&&cur.seconds>=minSeconds&&cur.meters>=minMeters)ev.push(cur);cur=null};
 for(const s of ss){
  if(s.kmh>=threshold){
   if(!cur||s.t0-cur.end>3){close();cur={start:s.t0,end:s.t1,seconds:s.dt,meters:s.dm,maxKmh:s.kmh};}
   else{cur.end=s.t1;cur.seconds+=s.dt;cur.meters+=s.dm;cur.maxKmh=Math.max(cur.maxKmh,s.kmh)}
  }else close();
 } close();return ev;
}
function peak(ss,windowSec,totalSec){
 if(totalSec<windowSec||!ss.length)return null;let best=0,bestStart=0;
 const maxStart=Math.floor(totalSec-windowSec);
 for(let start=0;start<=maxStart;start++){
  const end=start+windowSec;let meters=0;
  for(const s of ss){const overlap=Math.max(0,Math.min(end,s.t1)-Math.max(start,s.t0));if(overlap)meters+=s.dm*(overlap/s.dt)}
  if(meters>best){best=meters;bestStart=start}
 }
 return {windowSeconds:windowSec,meters:+best.toFixed(1),metersPerMinute:+(best/(windowSec/60)).toFixed(1),startSecond:bestStart};
}
function analyze(route,totalSeconds,totalMeters){
 const ss=segs(route),seconds=Math.max(0,num(totalSeconds)||0),meters=Math.max(0,num(totalMeters)||0);
 const z=Object.fromEntries(zones.map(x=>[x.id,{label:x.label,meters:0,seconds:0}]));
 let acceptedMeters=0,acceptedSeconds=0,activeSeconds=0;
 for(const s of ss){acceptedMeters+=s.dm;acceptedSeconds+=s.dt;if(s.kmh>=3.6)activeSeconds+=s.dt;const zz=zones.find(x=>s.kmh>=x.min&&s.kmh<x.max);if(zz){z[zz.id].meters+=s.dm;z[zz.id].seconds+=s.dt}}
 for(const v of Object.values(z)){v.meters=+v.meters.toFixed(1);v.seconds=+v.seconds.toFixed(1)}
 const h=events(ss,HSR,2,12),sp=events(ss,SPRINT,1.5,10);
 const recovery=h.slice(1).map((e,i)=>Math.max(0,e.start-h[i].end));
 const spatial=[];const step=Math.max(1,Math.ceil(ss.length/250));for(let i=0;i<ss.length;i+=step){const s=ss[i];if(Number.isFinite(s.lat)&&Number.isFinite(s.lon))spatial.push({lat:+s.lat.toFixed(6),lon:+s.lon.toFixed(6),kmh:+s.kmh.toFixed(1),t:+s.t0.toFixed(1)})}
 const quality=meters>0?acceptedMeters/meters:null;
 return {schema:1,thresholdsKmh:{hsr:HSR,sprint:SPRINT},quality:{acceptedSegments:ss.length,acceptedMeters:+acceptedMeters.toFixed(1),acceptedSeconds:+acceptedSeconds.toFixed(1),distanceCoverage:quality===null?null:+Math.min(1,quality).toFixed(3)},intensity:{metersPerMinute:seconds>0?+(meters/(seconds/60)).toFixed(1):null,activeSeconds:+activeSeconds.toFixed(1),stationarySeconds:+Math.max(0,seconds-activeSeconds).toFixed(1),zones:z,hsrMeters:+(z.hsr.meters+z.sprint.meters).toFixed(1),sprintMeters:z.sprint.meters,hsrShare:meters>0?+((z.hsr.meters+z.sprint.meters)/meters).toFixed(4):null,sprintShare:meters>0?+(z.sprint.meters/meters).toFixed(4):null},events:{hsrCount:h.length,sprintCount:sp.length,longestHsrMeters:h.length?+Math.max(...h.map(e=>e.meters)).toFixed(1):0,longestSprintMeters:sp.length?+Math.max(...sp.map(e=>e.meters)).toFixed(1):0,longestSprintSeconds:sp.length?+Math.max(...sp.map(e=>e.seconds)).toFixed(1):0,meanHsrRecoverySeconds:recovery.length?+(recovery.reduce((a,b)=>a+b,0)/recovery.length).toFixed(1):null,minHsrRecoverySeconds:recovery.length?+Math.min(...recovery).toFixed(1):null},peaks:{oneMinute:peak(ss,60,seconds),threeMinutes:peak(ss,180,seconds),fiveMinutes:peak(ss,300,seconds)},spatial:{samples:spatial,normalizedPitch:null}};
}
g.FitnessGpsAnalysis={analyze,thresholds:{hsr:HSR,sprint:SPRINT,max:MAX}};
})(typeof window!=='undefined'?window:globalThis);
