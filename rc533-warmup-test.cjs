const assert=require('node:assert/strict');
const R=require('./run-programs');
assert.equal(R.list.length,23);
for(const p of R.list){
  const warms=(p.phases||[]).filter(x=>x.optionalWarmup);
  if(p.id==='RL-P001'||p.id==='RL-P006') assert.equal(warms.length,0);
  else assert.equal(warms.length,1,p.id+' optional warmup');
}
const ift=R.get('RL-P023');
assert.equal(ift.openEnded,true);
assert(!ift.phases.some(x=>x.value>=300),'IFT must not contain artificial 5/10 min block');
const ui=require('fs').readFileSync('pilot-ui.js','utf8');
for(const s of ['Bist du bereits aufgewärmt?','Kurz · 1 Min.','Mittel · 2 Min.','Ordentlich · 3 Min.','Keine feste Gesamtdauer · Ende individuell'])assert(ui.includes(s),s);
console.log('RC53.3 warm-up and open-ended IFT contract PASS');
