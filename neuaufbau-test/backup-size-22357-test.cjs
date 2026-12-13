const assert=require('assert'),B=require('./backup.js');
const storage={getItem:k=>k==='runlab-history'?JSON.stringify([{started:'2026-12-01',meters:1,seconds:1,points:[],note:'ä'.repeat(5100000)}]):null};
assert.throws(()=>B.exportData(storage),/10 MB/);
const empty={getItem:()=>null};assert.equal(B.preview(B.exportData(empty)).entries,0);
console.log('Backup export size guard passed');
