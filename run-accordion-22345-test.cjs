const A=require('node:assert/strict'),fs=require('fs'),R=require('./clean-run'),P=require('./run-programs');
for(const p of P.list) A.ok(!R.duration(p).includes('Flächenprüfung'));
const ui=fs.readFileSync('clean-run-ui.js','utf8');A.ok(ui.includes("card.className='run-program-card'"));A.ok(ui.includes("filter(p=>p.unit!=='confirm')"));A.ok(ui.includes("fn();$('pilotStart').click()"));
console.log('Program accordion source and duration labels checked');
