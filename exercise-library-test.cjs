const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('fitness.js','utf8').split('(()=>{const root=')[0];
const rows=vm.runInNewContext(source+'\nfitnessExercises');
assert.equal(rows.length,120);assert.equal(new Set(rows.map(e=>e[0])).size,120);assert.equal(new Set(rows.map(e=>e[1])).size,120);
rows.forEach((e,i)=>{assert.equal(e[0],`FIT-${String(i+1).padStart(3,'0')}`);assert.equal(e.length,8);assert(e.slice(0,7).every(x=>typeof x==='string'&&x.length));if(e[7])assert(fs.existsSync('fitness/'+e[7]+'.svg'));if(i>=74){assert.equal(e[7],null);assert(e[6].includes('noch kein'));}});console.log('120 library entries verified');
