const assert=require('node:assert/strict'),{feedback}=require('./run-phase-analysis');
const r=(kmh,tone='brisk',plannedSeconds=30,seconds=30)=>({kmh,tone,plannedSeconds,seconds});
assert.match(feedback([r(12),r(12.1),r(11.9)])[0],/ähnlich/);
assert.match(feedback([r(15),r(14),r(11)])[0],/langsamer/);
assert.match(feedback([r(15),r(14),r(11,'brisk',60,60)])[0],/nicht genügend/);
assert.match(feedback([r(15),r(14),r(11,'brisk',30,10)])[0],/nicht genügend/);
assert.match(feedback([r(12),r(6,'walk'),r(12),r(6,'walk')])[0],/deutlich/);
assert.match(feedback([r(12),r(11.5,'easy'),r(12),r(11.5,'easy')])[0],/gering/);
assert.deepEqual(feedback(null),[]);assert.match(feedback([r(null),r(null)])[0],/nicht genügend/);
