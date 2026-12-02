const assert=require('node:assert/strict'),fs=require('node:fs'),B=require('./backup.js'),D=require('./diagnostics.js');
const html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
assert(html.includes('<meta name="fitnesslab-version" content="2.04.0-live-test01">'));assert(/const cache='runlab-v2400(?:-img\d+)?-'/.test(sw));
const assets=[...sw.split('self.addEventListener')[0].matchAll(/'\.\/([^']*)'/g)].map(m=>m[1]);assert.equal(new Set(assets).size,assets.length);
for(const t of D.tests){const row=D.record(t.id,t.max,'standard','2026-11-30T12:00:00Z');const data={'fitnesslab-diagnostics-v1':JSON.stringify([row])};const wrap=()=>JSON.stringify({format:'Fitness-Lab',version:1,created:row.date,data});assert.doesNotThrow(()=>B.parse(wrap()));data['fitnesslab-diagnostics-v1']=JSON.stringify([{...row,value:t.max+1}]);assert.throws(()=>B.parse(wrap()));data['fitnesslab-diagnostics-v1']=JSON.stringify([{...row,id:'unknown'}]);assert.throws(()=>B.parse(wrap()));}
console.log('Release candidate cache and diagnostic backup boundaries OK');
