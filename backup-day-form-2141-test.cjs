const assert=require('node:assert/strict'), B=require('./backup.js');
const k='fitnesslab-day-form';
const store=(data={})=>({getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v,removeItem:k=>delete data[k]});
const value=JSON.stringify({date:'2026-12-03',form:'exhausted'});
const text=B.exportData(store({[k]:value}));
const target=store();assert.equal(B.restore(target,text),1);assert.equal(target.getItem(k),value);assert.equal(B.restore(target,text),0);
const local=JSON.stringify({date:'2026-12-03',form:'tired'});const own=store({[k]:local});B.restore(own,text);assert.equal(own.getItem(k),local);
for(const x of [{date:'2026-02-30',form:'fit'},{date:'2026-12-03',form:'unknown'},null])assert.throws(()=>B.exportData(store({[k]:JSON.stringify(x)})));
console.log('Day form backup roundtrip, local precedence and validation passed');
