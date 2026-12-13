const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const assets=vm.runInNewContext(fs.readFileSync('sw.js','utf8').match(/const assets=(\[[^\n]+\]);/)[1]);
const rows=vm.runInNewContext(fs.readFileSync('fitness.js','utf8').split('(()=>')[0]+'\nfitnessExercises.map(e=>[e[0],fitnessImagePath(e)])');
const approval=JSON.parse(fs.readFileSync('media-approval.json'));
assert.equal(rows.length,120);assert.equal(new Set(rows.map(r=>r[0])).size,120);assert.equal(approval.images.length,120);
for(let i=1;i<=120;i++){const id='FIT-'+String(i).padStart(3,'0'),path='fitness/'+id+'.webp';assert(rows.some(r=>r[0]===id&&r[1]===path));assert(approval.images.includes(id));assert(assets.includes('./'+path));const b=fs.readFileSync(path);assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');assert.equal(b.readUInt32LE(4)+8,b.length);}
for(const icon of JSON.parse(fs.readFileSync('manifest.json')).icons){assert(fs.existsSync(icon.src));assert(assets.includes('./'+icon.src));}
console.log('120 final media paths, WebP headers, approval and manifest icons verified');
