const a=require('node:assert/strict'),A=require('./achievements.js');const id='FIT-001',yes=()=>true,entry=(value,feedback='right',confirmed=true)=>({id,value,feedback,confirmed});const old=[{done:1,answers:[entry(8)]}];a.deepEqual(A.improvements(old,[entry(10)],yes),[{id,before:8,value:10}]);a.deepEqual(A.improvements(old,[entry(12,'skip')],yes),[]);a.deepEqual(A.improvements(old,[entry(12,'right',false)],yes),[]);a.deepEqual(A.improvements([], [entry(10)],yes),[]);a.deepEqual(A.improvements(old,[entry(10)],()=>false),[]);a.equal(A.milestones(old,[{meters:5100}])[1].reached,5);console.log('Achievement checks passed');
a.equal(A.weekCount('2026-12-02',['2026-11-29','2026-11-30','2026-12-02','2026-12-03']),2);
a.equal(A.weekCount('2027-01-02',['2026-12-27','2026-12-28','2027-01-02']),2);
a.deepEqual(A.latestImprovement([
  {date:'2026-12-01',answers:[entry(8)]},
  {date:'2026-12-02',answers:[entry(11)]},
  {date:'2026-12-03',answers:[entry(13,'skip')]}
],yes),{id,before:8,value:11});

a.equal(A.weekCount('2026-12-02',['2026-12-01','2026-12-01']),1);
const daily={kind:'daily',finishedPlan:true,done:5,total:5,date:'2026-12-01'};
a.deepEqual(A.weeklyBasis('2026-12-02',[daily,daily,{...daily,kind:'extension',date:'2026-12-02'},{...daily,done:4,date:'2026-11-30'},{...daily,date:'2026-12-03'}]),{done:1,due:3});
a.equal(A.basisComplete(daily),true);
a.equal(A.basisComplete({...daily,done:4}),false);
a.equal(A.basisComplete({...daily,kind:'extension'}),false);
a.equal(A.basisComplete({...daily,finishedPlan:false}),false);
