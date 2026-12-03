const assert=require('node:assert/strict'), A=require('./adaptive');
for(let n=1;n<=120;n++){const r=A.rule('FIT-'+String(n).padStart(3,'0'));assert(r.initial>0&&r.initial<=r.limit);assert(r.rest>0);assert(A.counting(r).length>0);assert(A.estimate(r,r.initial)>r.rest);}
for(const n of [42,43,69,108])assert(A.rule('FIT-'+String(n).padStart(3,'0')).side);
assert(!A.rule('FIT-015').side);assert(A.counting(A.rule('FIT-015')).includes('einmal'));
console.log('120 dosage rules and four side corrections passed');
