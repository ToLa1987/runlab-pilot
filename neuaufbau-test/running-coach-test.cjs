const assert=require('node:assert/strict'),R=require('./running-coach');const c=R.create();assert.equal(c.cue(149,0,true),null);assert(c.cue(150,0,true));assert.equal(c.cue(151,0,true),null);assert.equal(c.cue(160,1000,false),null);assert.match(c.cue(160,1000,true),/1 Kilometer/);assert.equal(c.cue(161,1000,true),null);assert.equal(c.cue(300,1000,true,false),null);assert(c.cue(300,1000,true));assert.match(R.start([], 'Max Muster'),/Hallo Max/);assert.match(R.finish({seconds:600,meters:2000}),/2,0 Kilometer/);console.log('Running coach OK');
assert.match(R.create(0,'RL-P006','Max Muster').cue(150,0,true),/Max, Heute geht es nicht um Bestzeiten/);
assert.match(R.create(0,'RL-P002').cue(150,0,true),/Grundlagenausdauer/);
assert.match(R.create(0,'RL-P003').cue(150,0,true),/Tempowechsel/);
assert.match(R.create(0,'RL-P007').cue(150,0,true),/Qualität/);
