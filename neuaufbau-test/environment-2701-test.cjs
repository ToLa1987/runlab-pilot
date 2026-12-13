const assert=require('node:assert/strict'),A=require('./adaptive.js');
for(let i=1;i<=7;i++){const p=A.weeklyPlan('2026-12-0'+i);assert.equal(A.environment(p),p);for(const m of [5,10,15])for(const space of [true,false])for(const quiet of [true,false]){const b=A.shorten(p,m),q=A.environment(b,{space,quiet});assert(!q.environmentUnavailable);assert(q.seconds<=b.seconds);assert.equal(q.ids.length,b.ids.length);assert.equal(q.focus,b.focus);assert.equal(new Set(q.ids).size,q.ids.length);assert(q.ids.every(id=>![7,8].includes(A.rule(id).g)));}}
console.log('Environment checks passed');
