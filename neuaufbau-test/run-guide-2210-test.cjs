const assert=require('node:assert/strict'),R=require('./run-programs'),C=require('./clean-run'),P=require('./pilot-engine');
assert.equal(new Set(R.list.map(p=>C.plainTitle(p.id))).size,18);
for(const p of R.list)for(let l=0;l<=3;l++){const phases=C.plan(p,l).phases||P.phases,o=C.overview(phases);assert.deepEqual(o.blocks.flatMap(b=>Array.from({length:b.count},()=>b.phases).flat()),phases);for(const x of phases){assert.ok(C.phaseGuide(x).label);assert.ok(C.phaseTime(x));}}
assert.equal(C.overview(R.get('RL-P003').phases).seconds,960);assert.equal(C.overview(R.get('RL-P005').phases).meters,600);assert.equal(C.phaseGuide({unit:'seconds',speech:'Kontrolliert zügig, kein Maximalsprint'}).tone,'brisk');console.log('18 Laufprogramme geprüft');
