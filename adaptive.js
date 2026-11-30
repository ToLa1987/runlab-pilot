'use strict';
const Adaptive=(()=>{
const groups=[[1,37,38,39,40,41,42,43,44,103,104,105,106],[2,5,7,9,12,14,51,52,53,54,55,56,57,58],[3,4,6,10,11,59,60,61,62,63,64],[8,13,25,26,27,28,29,30,97,98,99,100,101,102],[15,16,17,18,19,20,21,22,23,24,65,66,67,68,69,70,71,72,73,74,107,108,109,110,111,112],[31,32,33,34,35,36,113,114,115,116],[117,118,120],[45,46,47,48,49,50,91,92,93,94,95,96],[75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,119]];
const holds=new Set([3,6,8,13,25,33,44,59,62,63,104,113,114]);const stretches=new Set([16,20,22,23,69,70,73,110,111]);const sides=new Set([4,6,7,8,10,11,12,13,14,16,17,18,19,20,21,22,23,24,26,31,32,34,36,47,50,51,56,57,58,60,62,70,73,74,106,109,110,113,115,116]);
const paths=[[37,38,1],[5,58,12],[25,13,26,8],[62,6],[2,52]];const idOf=n=>'FIT-'+String(n).padStart(3,'0');
function rule(id){const n=Number(id.slice(-3)),g=groups.findIndex(a=>a.includes(n)),timed=holds.has(n)||stretches.has(n)||g===6||[67,72,48,93,94].includes(n),side=sides.has(n),fixed=[4,6,7,8].includes(g)||g===3&&!timed;const initial=timed?([6,8,62].includes(n)?15:g===6?30:20):g===7?4:side?6:n===2||n===9?12:8;return {id,g,fixed,timed,side,initial,limit:g===7?(timed?20:6):timed?40:side?12:20,eligible:g>=0&&g!==8,rest:g===7?60:[0,1,2,5].includes(g)?30:15};}
function next(r,old={},feedback){let v=Math.min(r.limit,Math.max(1,old.value??r.initial)),s=old.streak??0;if(feedback==='skip')return {value:v,streak:0};if(feedback==='hard')return {value:Math.max(r.timed?10:2,v-(r.timed?5:Math.max(1,Math.floor(v*.15)))),streak:0};if(r.fixed)return {value:v,streak:0};if(feedback==='easy'||(feedback==='right'&&++s>=3)){const before=v;v=Math.min(r.limit,v+(r.timed?5:Math.max(1,Math.round(v*.1))));s=before===r.limit?2:0}return {value:v,streak:s};}
function value(r,levels){return Math.min(r.limit,Math.max(1,levels[r.id]?.value??r.initial))}
function estimate(r,v){return (r.timed?v:v*4)*(r.side?2:1)+r.rest+15}
function variant(n,levels){const path=paths.find(p=>p.includes(n));if(!path)return n;const i=path.indexOf(n),r=rule(idOf(n));return i<path.length-1&&levels[r.id]?.value>=r.limit&&levels[r.id]?.streak>=2?path[i+1]:n}
function plan(date,records=[],extra=false,levels={}){
const day=new Date(date+'T12:00:00').getDay(),order=[6,1,0,4,2,3,7];let g=order[day];
const recent=records.filter(x=>{const delta=Date.parse(date)-Date.parse(x.date);return delta>=0&&delta<=86400000&&x.done>0});
const used=new Set(recent.flatMap(x=>(x.answers||[]).filter(a=>a.feedback!=='skip').map(a=>a.id)));
const loaded=new Set([...used].map(id=>rule(id).g));for(const x of recent)if(!(x.answers||[]).length)loaded.add(x.group);
const strenuous=[0,1,2,5,7];if(extra||loaded.has(g)&&strenuous.includes(g)||g===7&&loaded.has(1)||g===1&&loaded.has(7))g=4;
const target=extra?420:720,max=extra?600:900,min=extra?300:600;let seconds=0;const ids=[];let jumps=0;
function add(n,repeat=false){const id=idOf(n),r=rule(id);if(!r.eligible||ids.includes(id)||(!repeat&&used.has(id))||r.g===7&&jumps>=3)return;const cost=estimate(r,value(r,levels));if(seconds+cost>max)return;ids.push(id);seconds+=cost;if(r.g===7)jumps++}
add(67,true);add(72,true);
const pool=groups[g],offset=((Math.floor(Date.parse(date)/86400000)%pool.length)+pool.length)%pool.length;
for(let i=0;i<pool.length;i++){if(seconds>=target-120||ids.length>=10)break;let n=pool[(offset+i)%pool.length];const path=paths.find(p=>p.includes(n));if(path){let k=0;while(k<path.length-1&&variant(path[k],levels)!==path[k])k++;n=path[k];if(ids.some(id=>path.includes(Number(id.slice(-3)))))continue;}add(n)}
add(15,true);add(20,true);
for(const n of [...groups[4],...groups[6]]){if(seconds>=min)break;add(n,true)}
return {group:g,ids,seconds};}
return {rule,next,plan,value,estimate,variant};})();if(typeof module!=='undefined')module.exports=Adaptive;
