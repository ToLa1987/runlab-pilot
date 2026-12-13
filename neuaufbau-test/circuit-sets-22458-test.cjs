const assert = require('node:assert/strict');
const {circuitSetNumbers} = require('./circuit');
const programs = require('./programs');
for (const id of ['CIR-003','CIR-004','CIR-005']) {
  const {steps} = programs.find(p => p.id===id);
  const old = JSON.stringify(steps);
  const sets = circuitSetNumbers(steps);
  assert.deepEqual(sets.filter(Boolean), [{number:1,total:2},{number:2,total:2}]);
  assert.equal(sets[steps.findIndex(s=>s.name==='Erholung')],null);
  assert.equal(JSON.stringify(steps),old);
}
const side = {id:'FIT-006',seconds:15};
assert.deepEqual(circuitSetNumbers([{...side,name:'links'},{...side,name:'rechts'}]),[null,null]);
