const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const rows=vm.runInNewContext(fs.readFileSync('fitness.js','utf8').split('(()=>')[0]+'\nfitnessExercises');
const ids=new Set(rows.map(r=>r[0]));
const programs=require('./programs.js');
for(const p of programs)for(const s of p.steps)if(s.id)assert(ids.has(s.id),`${p.id}: ${s.id}`);
const manifest=JSON.parse(fs.readFileSync('manifest.json'));const sw=fs.readFileSync('sw.js','utf8');
for(const i of manifest.icons){const b=fs.readFileSync(i.src);assert.equal(`${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`,i.sizes);assert(sw.includes("'./"+i.src+"'"));}
const cfg={window:{}};vm.runInNewContext(fs.readFileSync('cloud-config.js','utf8'),cfg);assert.equal(cfg.window.RUNLAB_CLOUD.key,'');assert.equal(cfg.window.RUNLAB_CLOUD.url,'');
console.log('Release references, manifest icons and empty distribution cloud configuration OK');
