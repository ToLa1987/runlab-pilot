const assert=require('node:assert/strict');
const R=require('./run-programs');
const A=require('./adaptive');
const F=require('./programs');
const L=require('./library');
assert.equal(R.list.length,23);
for(const p of R.list){
  const phases=p.phases||[];
  assert(!phases.some(x=>x.unit==='seconds' && x.value>=180 && /aufwärm|einlauf/i.test(x.speech||'')),p.id+' long forced warmup');
  assert(!phases.some(x=>x.unit==='seconds' && x.value>=120 && /auslauf|abschluss/i.test(x.speech||'')),p.id+' long forced cooldown');
}
assert.equal(R.get('RL-P023').openEnded,true);
assert(R.get('RL-P023').phases.some(x=>x.unit==='confirm'&&/40 Meter/.test(x.speech)));
assert.equal(L.find(p=>p.id==='RL-001').phases.reduce((n,x)=>n+(x.unit==='seconds'?x.value:0),0),120);
assert.equal(L.find(p=>p.id==='RL-005').phases.reduce((n,x)=>n+(x.unit==='seconds'?x.value:0),0),360);
const base=A.plan('2026-12-22',[],false,{},'free');assert.equal(base.warmup,0);assert.equal(base.cooldown,0);
const wp=A.weeklyPlan('2026-12-22',[],{});assert.equal(wp.warmup,0);assert.equal(wp.cooldown,0);
for(const p of F){
  const warm=(p.steps||[]).filter(s=>!s.id&&/aufwärm|kurzer einstieg/i.test(s.name||''));
  assert(warm.every(s=>s.seconds<=60),p.id+' excessive program warmup');
}
const reaction=require('fs').readFileSync('./reaction-programs.js','utf8');
assert(reaction.includes("warmMs=chosenWarmMs;durationMs=(soloExercise(idx)&&solo.validMinutes(soloExercise(idx),chosenMinutes)?chosenMinutes:p[1])*60000+warmMs"));
assert(!reaction.includes("warmMs=180000;durationMs"));
assert(!reaction.includes("if(left<=60000){progress.textContent='Abschluss'"));
const ui=require('fs').readFileSync('./adaptive-ui.js','utf8');
for(const x of ['Kurz · 1 Min.','Mittel · 2 Min.','Ordentlich · 3 Min.'])assert(ui.includes(x));
console.log('RC53.5 practical-flow contract PASS');
