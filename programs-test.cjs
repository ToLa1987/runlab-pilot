const assert=require('node:assert/strict');const programs=require('./programs.js');const {CircuitSession}=require('./circuit.js');assert.equal(programs.length,360);for(const p of programs){const c=new CircuitSession(p.steps);for(const s of p.steps){assert(c.start());if(s.seconds){for(let i=0;i<s.seconds;i++)c.tick(1)}else for(let i=0;i<s.reps;i++)assert(c.hit(i*1000));}assert.equal(c.phase,'done');assert.equal(c.results.length,p.steps.length)}console.log('Programs OK');

for(const p of programs.slice(6)){const seconds=p.steps.reduce((a,s)=>a+s.seconds,0);assert(seconds>0&&seconds<=(p.timedMinutes?p.timedMinutes*60:p.outdoor?780:600));assert(p.steps.every(s=>s.seconds&&!s.reps));}

assert.equal(programs.filter(p=>p.optional).length,43);assert.equal(programs.filter(p=>p.outdoor).length,7);assert.equal(new Set(programs.map(p=>p.title)).size,360);
