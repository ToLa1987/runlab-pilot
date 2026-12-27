require('./version-contract-test-helper.cjs').checkVersion();
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync('progress-overview.js','utf8');
const ctx={module:{exports:{}},Date,Set,DailyPlan:{key:d=>new Date(d).toISOString().slice(0,10),completed:()=>false}};
vm.createContext(ctx); vm.runInContext(src,ctx); const Q=ctx.module.exports;
const now=new Date('2026-12-17T12:00:00Z');
const rows=[
 {started:'2026-12-17T08:00:00Z',status:'aborted',category:'run',seconds:120},
 {started:'2026-12-17T09:00:00Z',status:'recorded',category:'run',seconds:600},
 {started:'2026-12-17T10:00:00Z',status:'completed',category:'fitness',seconds:900},
 {started:'2026-12-17T11:00:00Z',status:'aborted',category:'fitness',seconds:30}
];
const s=Q.summarize(rows,[],[],now);
assert.equal(s.runs,1); assert.equal(s.fitness,1); assert.equal(s.seconds,1500);
const html=fs.readFileSync('index.html','utf8');

for(const x of ['<span>Start</span>','<span>Fortschritt</span>','<span>Einstellungen</span>']) assert(html.includes(x));
console.log('RC33 shell/progress contract PASS');
