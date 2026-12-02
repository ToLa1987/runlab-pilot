const A=require('./adaptive.js'),assert=require('node:assert/strict');
const levels={'FIT-037':{value:20,streak:2},'FIT-038':{value:20,streak:2},'FIT-002':{value:20,streak:2}};
assert.equal(A.promoted(37,levels),1);assert.equal(A.promoted(37,{'FIT-037':{value:20,streak:1}}),37);assert.equal(A.promoted(2,levels),52);assert.equal(A.promoted(25,levels),25);
for(let i=1;i<=28;i++)for(const extra of [true,false]){const p=A.plan(`2026-11-${String(i).padStart(2,'0')}`,[],extra,levels);assert(!p.ids.includes('FIT-037'));assert(!p.ids.includes('FIT-038'));assert(!p.ids.includes('FIT-002'));assert.equal(new Set(p.ids).size,p.ids.length);assert(p.seconds<=(extra?420:600));}
console.log('Variant promotion and 56 plans passed');
