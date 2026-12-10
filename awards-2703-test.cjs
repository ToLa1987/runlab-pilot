const a=require('node:assert/strict'),A=require('./achievements.js');
const row=date=>({date,kind:'daily',finishedPlan:true,done:3,total:3});
const today='2026-12-06',schedule=['free','team','free','team','free','match','free'];
const days=['2026-11-10','2026-11-30','2026-12-01','2026-12-02','2026-12-03','2026-12-04','2026-12-05','2026-12-06'].map(row);
const earned=(rows,day=today,plan=schedule)=>A.awards(day,rows,plan).filter(x=>x.earned).map(x=>x.id);
a.deepEqual(earned([]),[]);a.deepEqual(earned([row(today),row(today)]),['start']);a.deepEqual(earned(days),['start','regular','return']);a.ok(earned(days,'2026-12-04').includes('regular'));a.deepEqual(earned([{...row(today),done:1},{...row(today),kind:'extension'},row('2026-12-07')]),['start']);a.deepEqual(earned(days,today,Array(7).fill('match')),earned(days));a.ok(earned(days.filter(r=>r.date!=='2026-12-05')).includes('regular'));console.log('Awards checks passed');
