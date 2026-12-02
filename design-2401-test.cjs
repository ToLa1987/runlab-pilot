const A=require('node:assert/strict'),R=require('./clean-run'),P=require('./run-programs');
for(const p of P.list.filter(p=>p.phases))for(let l=0;l<4;l++){const phases=R.plan(p,l).phases;const blocks=R.blocks(phases);A.deepEqual(blocks.flatMap(b=>Array.from({length:b.count},()=>b.phases).flat()),phases)}
const b=R.blocks(P.get('RL-P007').phases);A.equal(b.length,3);A.equal(b[1].count,6);A.equal(R.minutes(P.get('RL-P007')),17);
console.log('Run previews preserve all original phases and repeat counts.');
