const a=require('node:assert/strict'), A=require('./adaptive'), F=require('./program-filter'), P=require('./programs'), R=require('./adaptive-requirements'), D=require('./diagnostics');
const {history}=require('./rotation-fixture.cjs');
let daily=0,short=0,rec=0;let min=Infinity,max=0;
for(let i=1;i<=28;i++){
 const date=`2026-11-${String(i).padStart(2,'0')}`; const p=A.plan(date); a(p.seconds>0&&p.seconds<=600);a.equal(p.seconds,p.ids.reduce((s,id)=>s+A.estimate(A.rule(id),A.rule(id).initial),0));a.equal(new Set(p.ids).size,p.ids.length);a(p.ids.every(id=>A.rule(id).eligible));min=Math.min(min,p.seconds);max=Math.max(max,p.seconds);daily++;
 const w=A.weeklyPlan(date,history(i-1));for(const m of [5,10]){const q=A.shorten(w,m);a(q.seconds<=m*60);a(q.ids.every(id=>w.ids.includes(id)&&q.targets[id]===w.targets[id]));short++;}
}
const now=Date.parse('2026-12-04T10:00:00Z');
for(const g of Object.keys(F.goals))for(const m of [5,10,15,20]){const p=F.adaptive(P,g,m,{now}).program;a(p);a(F.duration(p)>0&&F.duration(p)<=m*60);a.equal(F.adaptive(P,g,m,{now,readiness:'rest'}).program,null);a.equal(F.adaptive(P,g,m,{now,circuits:[{started:'2026-12-04T09:00:00Z',seconds:600,rpe:8}]}).program,null);rec++;}
const p=A.weeklyPlan('2026-12-15',history(1));const q=R.apply(p,[D.record('squat',8,'standard','2026-12-01',2),D.record('squat',9,'standard','2026-12-11',2)],Date.parse('2026-12-15T12:00Z'),D,A);a.deepEqual(q.ids,p.ids);a.equal(q.targets['FIT-002'],p.targets['FIT-002']-1);a.equal(q.seconds,q.ids.reduce((s,id)=>s+A.estimate(A.rule(id),q.targets[id]),0));a(q.seconds<p.seconds);console.log(JSON.stringify({daily,short,rec,min,max,diagnosticBefore:p.seconds,diagnosticAfter:q.seconds}));
