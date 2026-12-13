const A=require('./adaptive.js'),assert=require('node:assert/strict');
for(let i=1;i<=120;i++){const r=A.rule('FIT-'+String(i).padStart(3,'0'));assert(r.g>=0);assert(A.next(r,{},'hard').value<=r.initial);assert.equal(A.next(r,{},'skip').value,r.initial)}
for(let i=1;i<=28;i++){const d=`2026-11-${String(i).padStart(2,'0')}`;const p=A.plan(d);assert(p.seconds+p.warmup+p.cooldown<=900);assert(p.seconds+p.warmup+p.cooldown>=600,JSON.stringify(p));assert(p.ids.every(id=>A.rule(id).eligible));assert.equal(new Set(p.ids).size,p.ids.length)}
assert.equal(A.variant(37,{'FIT-037':{value:20,streak:2}}),38);console.log('120 rules and 28 daily plans passed');
