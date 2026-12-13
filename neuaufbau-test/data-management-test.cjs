const assert=require('node:assert/strict'),B=require('./backup.js');
const k='runlab-history',a={started:'2026-12-01',meters:100,seconds:20,points:[]},b={...a,started:'2026-12-02'};
const data={[k]:JSON.stringify([a,b])};const storage={getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v};
assert.equal(B.preview(B.exportData(storage)).entries,2);B.removeEntry(storage,k,a);assert.deepEqual(JSON.parse(data[k]),[b]);assert.throws(()=>B.removeEntry(storage,k,a));assert.throws(()=>B.removeEntry(storage,'runlab-player',a));
const ad='fitnesslab-adaptive-v1',r={id:'a',date:'2026-12-02',done:1,total:1,seconds:20,extra:false,answers:[]};data[ad]=JSON.stringify({levels:{'FIT-001':{value:9,streak:0}},sessions:[r]});B.removeEntry(storage,ad,r);assert.equal(JSON.parse(data[ad]).levels['FIT-001'].value,9);assert.equal(JSON.parse(data[ad]).sessions.length,0);console.log('Data management passed');
