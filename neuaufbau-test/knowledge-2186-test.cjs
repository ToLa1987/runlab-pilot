const assert=require('node:assert/strict'), K=require('./training-knowledge.js');
const e=['FIT-001','Liegestütze','Oberkörper'];
assert.equal(K.pauseCue(e,20,'full'),null);assert.equal(K.pauseCue(e,30,'signals'),null);assert.equal(K.pauseCue(e,30,'compact'),null);assert.equal(K.pauseCue(undefined,30,'full'),null);assert.equal(K.pauseCue(e,30,'full')[0],24);assert.equal(K.pauseCue(e,30,'full')[2],'normal');assert.match(K.pauseCue(e,30,'full')[1],/Abschirmen/);
console.log('Optional pause knowledge checks passed');
