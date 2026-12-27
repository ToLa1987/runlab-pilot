const a=require('node:assert/strict'), F=require('./program-filter'), P=require('./programs');let n=0;
for(const p of P.filter(p=>p.timedGoal)){const d=F.duration(p);a(d>0&&d<=p.timedMinutes*60,p.id);const r=F.manual(P,p.timedGoal,p.timedMinutes);a(r.program);a(F.duration(r.program)<=p.timedMinutes*60);n++;}
const p=F.manual(P,'Ganzkörper',5).program;a.equal(F.duration(p),280);a.equal(F.manual([{...p,steps:[{seconds:301}]}],'Ganzkörper',5).program,null);console.log(n+' timed programs checked; no added load');
