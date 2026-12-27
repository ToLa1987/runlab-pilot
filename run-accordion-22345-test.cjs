const A=require('node:assert/strict'),fs=require('fs'),R=require('./clean-run'),P=require('./run-programs');
for(const p of P.list) A.ok(!R.duration(p).includes('Flächenprüfung'));
const ui=fs.readFileSync('clean-run-ui.js','utf8');A.ok(ui.includes("details.className='fl-run-phase'"));A.ok(ui.includes("filter(p=>p.unit!=='confirm'&&!p.optionalWarmup)"));const vm=require('node:vm');const handler=ui.match(/start.onclick=\(\)=>\{if\(busy\(\)\)return;fn\(\);\}/)[0];let opened=0,busy=false;const start={};vm.runInNewContext(handler,{start,busy:()=>busy,fn:()=>opened++});start.onclick();A.equal(opened,1);busy=true;start.onclick();A.equal(opened,1);A.ok(ui.includes("prepend(back,$('pilotStart'))"));
console.log('Program accordion source and duration labels checked');
