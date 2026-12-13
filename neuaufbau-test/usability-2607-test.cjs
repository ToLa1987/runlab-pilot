const A=require('node:assert/strict'),fs=require('node:fs'),R=require('./clean-run'),P=require('./run-programs');
const src=fs.readFileSync('clean-run-ui.js','utf8');
A.ok(src.includes('if(busy())return;oldShow();if(!comboMode)landing.prepend(listBack);window.scrollTo(0,0)'));
A.ok(src.includes('const groups='));
A.equal(new Set(P.list.map(p=>p.id)).size,18);
for(const p of P.list) A.ok(!R.duration(p).includes('null'));
console.log('Run menu coverage and static navigation checks passed');
