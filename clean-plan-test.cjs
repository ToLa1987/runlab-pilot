const A=require('./adaptive.js'),assert=require('node:assert/strict');let records=[];for(let i=1;i<=28;i++){const date=`2026-11-${String(i).padStart(2,'0')}`;const p=A.plan(date,records);assert(p.seconds<=600);assert(p.ids.length>=4);assert(new Set(p.ids.map(id=>A.rule(id).g)).size>=4);assert.equal(new Set(p.ids).size,p.ids.length);assert(p.seconds>0&&p.warmup+p.seconds+p.cooldown<=900);records.push({date,done:p.ids.length,answers:p.ids.map(id=>({id,feedback:'right'}))});}console.log('28 mixed sessions passed');

const sampleDay='2026-12-02';
const sample=A.plan(sampleDay);
assert(sample.ids.every(id=>A.rule(id).g!==8));
const today=[{date:sampleDay,answers:sample.ids.map((id,i)=>({id,feedback:i===0?'skip':'right'}))}];
const first=A.extension(today,sampleDay,{},()=>0.1);
const second=A.extension(today,sampleDay,{},()=>0.9);
assert(first.ids.length>0&&first.ids.length<=3);
assert(first.ids.every(id=>!sample.ids.includes(id)&&[3,4,5,6].includes(A.rule(id).g)));
assert(new Set(first.ids.map(id=>A.rule(id).g)).size===first.ids.length);
assert.notDeepEqual(first.ids,second.ids);
assert(first.seconds<=360);
console.log('Daily extension: variable, complementary and without repeats');

const D=require('./daily.js');
const week=['free','team','free','free','free','match','free'];
assert.equal(D.context('2026-12-01',week),'team');
assert.equal(D.context('2026-12-04',week),'pre');
assert.equal(D.context('2026-12-05',week),'match');
assert.equal(D.context('2026-12-06',week),'recovery');
assert.equal(D.context('2026-12-07',['free','free','free','free','free','free','match']),'recovery');
assert.equal(D.context('2026-12-05',[]),'free');
for(const dayType of ['team','pre','match','recovery']){
  const gentle=A.plan(sampleDay,today,false,{},dayType);
  assert.deepEqual(gentle,A.plan(sampleDay,today,false,{},'free'));
  assert(gentle.seconds>0&&gentle.seconds+gentle.warmup+gentle.cooldown<=900);
}
console.log('Weekly context: calendar labels do not change training');

const movedMatch={'2026-12-05':'free','2026-12-06':'match'};
assert.equal(D.context('2026-12-04',week,movedMatch),'free');
assert.equal(D.context('2026-12-05',week,movedMatch),'pre');
assert.equal(D.context('2026-12-06',week,movedMatch),'match');
assert.equal(D.context('2026-12-07',week,movedMatch),'recovery');
assert.equal(D.context('2026-12-06',[],movedMatch),'match');
assert.equal(D.context('2026-12-07',[],{...movedMatch,'2026-12-07':'rest'}),'rest');
assert.equal(D.validDate('2028-02-29'),true);
assert.equal(D.validDate('2027-02-29'),false);

const fixedDays=Array.from({length:7},(_,i)=>'2026-12-'+String(i+7).padStart(2,'0'));
const rotation=n=>Array.from({length:n},(_,i)=>({kind:'daily',date:'2026-10-'+String(i+1).padStart(2,'0'),finishedPlan:true,done:1,total:1}));
const programs=fixedDays.map((date,i)=>A.weeklyPlan(date,rotation(i))); 
assert.equal(new Set(programs.map(p=>p.ids.join(','))).size,7);
for(const [i,p] of programs.entries()){
  const following=A.weeklyPlan('2026-12-'+String(i+14).padStart(2,'0'),rotation(i));
  assert.equal(following.focus,p.focus);
  assert.deepEqual(following.ids,A.weeklyPlan('2026-12-'+String(i+14).padStart(2,'0'),rotation(i)).ids);
  assert.equal(new Set(following.ids).size,following.ids.length);
  assert.deepEqual(following.ids.map(id=>A.rule(id).g),p.ids.map(id=>A.rule(id).g));
  assert.equal(following.weekday,i);
  assert(p.ids.every(id=>A.rule(id).g<7));
}
const strength=programs[0], loaded=strength.ids[0], hold=strength.ids[2], missed=strength.ids[1];
const completed={kind:'daily',date:fixedDays[0],answers:[
  {id:loaded,value:strength.targets[loaded],confirmed:true,feedback:'right'},
  {id:hold,value:strength.targets[hold],confirmed:true,feedback:'right'},
  {id:missed,value:strength.targets[missed],confirmed:false,feedback:'skip'}
]};
const nextWeek=A.weeklyPlan('2026-12-14',[completed]);
assert.equal(nextWeek.focus,strength.focus);
for(const id of [loaded,hold,missed])assert(nextWeek.ids.includes(id));
assert.equal(nextWeek.targets[loaded],strength.targets[loaded]);
assert.equal(nextWeek.targets[hold],strength.targets[hold]);
assert.equal(nextWeek.targets[missed],strength.targets[missed]);
const sameDay=A.weeklyPlan(fixedDays[0],[completed],{[loaded]:{value:strength.targets[loaded]+1}});
assert.equal(sameDay.targets[loaded],strength.targets[loaded]);
console.log('Fixed weekly focus: deterministic daily rotation, 7 distinct days and confirmation-based progression');
const hardDay={kind:'daily',date:'2026-12-14',answers:[
  {id:loaded,value:nextWeek.targets[loaded],confirmed:false,feedback:'hard'}
]};
assert.equal(A.weeklyPlan('2026-12-21',[completed,hardDay]).targets[loaded],nextWeek.targets[loaded]);
const laterSuccess={kind:'daily',date:'2026-12-21',answers:[
  {id:loaded,value:nextWeek.targets[loaded],confirmed:true,feedback:'right'}
]};
assert.equal(A.weeklyPlan('2026-12-28',[laterSuccess,completed,hardDay]).targets[loaded],nextWeek.targets[loaded]);
// Fixed mobility/recovery prescriptions must not inherit reduced legacy targets.
for(const date of fixedDays){
  const baseline=A.weeklyPlan(date);
  const fixed=baseline.ids.filter(id=>A.rule(id).fixed);
  const levels=Object.fromEntries(fixed.map(id=>[id,{value:1}]));
  const history=[{kind:'daily',date:'2026-12-01',answers:fixed.map(id=>({id,value:1,confirmed:false,feedback:'hard'}))}];
  const actual=A.weeklyPlan(date,history,levels);
  for(const id of actual.ids.filter(id=>A.rule(id).fixed))assert.equal(actual.targets[id],A.rule(id).initial);
  const maxLevels=Object.fromEntries(baseline.ids.map(id=>[id,{value:999}]));
  const max=A.weeklyPlan(date,[],maxLevels);
  assert(max.ids.every(id=>max.targets[id]<=A.rule(id).limit));
  console.log(date, 'estimated seconds',baseline.seconds+baseline.warmup+baseline.cooldown,max.seconds+max.warmup+max.cooldown);
}
// Bilateral coordination exercises must prescribe both sides.
const saturday=A.weeklyPlan('2026-12-12',rotation(5));
for(const id of ['FIT-025','FIT-026','FIT-029','FIT-030'])assert(A.rule(id).side && saturday.ids.includes(id));
assert(A.rule('FIT-025').timed);
// Return after absence and repeated difficulty, without changing fixed plan.
const secondHard={kind:'daily',date:'2026-12-21',answers:[{id:loaded,value:nextWeek.targets[loaded],confirmed:false,feedback:'hard'}]};
assert.equal(A.weeklyPlan('2026-12-28',[secondHard,hardDay,completed]).targets[loaded],nextWeek.targets[loaded]-1);
assert.equal(A.weeklyPlan('2026-12-28',[completed]).targets[loaded],strength.targets[loaded]);
const high={kind:'daily',date:'2026-12-07',answers:[{id:loaded,value:strength.targets[loaded]+3,confirmed:true,feedback:'right'}]};
assert.equal(A.weeklyPlan('2026-12-21',[high]).targets[loaded],strength.targets[loaded]+2);
assert.equal(A.weeklyPlan('2027-01-04',[high]).targets[loaded],strength.targets[loaded]);
assert.equal(A.weeklyPlan('2027-01-04',[high]).focus,strength.focus);
