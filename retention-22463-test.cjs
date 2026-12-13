const assert = require('node:assert/strict');
const fs = require('node:fs');
const B = require('./backup');
const D = require('./diagnostics');
const initial = Date.parse('2025-01-01');
const date = i => new Date(initial+i*86400000).toISOString();
const keys = B.arrays.slice(2);
const measurement = [
  i=>D.record('push',8,'standard',date(i),i===0?1:2),
  i=>({date:date(i),protocol:1,value:300,samples:[300,300,300,300,300]})
];
for(const [i,key] of keys.entries()){
  const data=new Map();
  const storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
  const previous=Array.from({length:500},(_,j)=>measurement[i](j));
  storage.setItem(key,JSON.stringify(previous));
  const result=B.appendMeasurement(storage,key,measurement[i](500));
  assert.equal(result.length,501);
  assert.deepEqual(result.slice(0,500),previous);
  assert.deepEqual(JSON.parse(storage.getItem(key)),result);
  storage.setItem(key,'broken');
  assert.throws(()=>B.appendMeasurement(storage,key,measurement[i](501)));
  assert.equal(storage.getItem(key),'broken');
}
for(const path of ['diagnostics-ui.js','reaction-measure-ui.js']){
  const text=fs.readFileSync(path,'utf8');
  assert.match(text,/FitnessBackup\.appendMeasurement/);
  assert.doesNotMatch(text,/slice\(-500\)/);
}
