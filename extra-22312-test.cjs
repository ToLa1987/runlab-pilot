const a=require('node:assert/strict'),F=require('./program-filter'),P=require('./programs'),fs=require('fs');
const now=Date.parse('2026-12-04T10:00:00Z'),run={started:'2026-12-04T09:00:00Z',seconds:300,sessionEffort:2};
for(const goal of Object.keys(F.goals)){
 const get=(opts,t=20)=>F.adaptive(P,goal,t,{now,...opts}).program;
 a.ok(F.duration(get({runs:[run]}))>0 && F.duration(get({runs:[run]}))<=600);
 a.ok(F.duration(get({runs:[run]},5))>0 && F.duration(get({runs:[run]},5))<=300);
 a.equal(get({runs:[{...run,sessionEffort:4}]}),null);
 a.equal(get({runs:[run],circuits:[{...run,sessionEffort:4}]}),null);
 a.equal(get({runs:[run],readiness:'rest'}),null);
 for(const rows of [[{...run,sessionEffort:undefined}],[{...run,seconds:601}],[run,run,run]]){const p=get({runs:rows});if(goal==='Beweglichkeit'){a.ok(p);a.ok(F.duration(p)>0&&F.duration(p)<=300);}else a.equal(p,null);}
}
a.equal(Object.keys(F.goals).length,8);a.ok(fs.readFileSync('program-filter-ui.js','utf8').includes('const names=Object.keys(ProgramFilter.goals)'));a.ok(!fs.readFileSync('clean.css','utf8').includes('#extra-goals button:last-child{grid-column:1/-1}'));
console.log('Extra training duration and effort checks passed');
