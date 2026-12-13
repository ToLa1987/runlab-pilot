const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('fitness.js','utf8').split('(()=>')[0];
const sw=fs.readFileSync('sw.js','utf8');
vm.runInNewContext(src+`\nassert.equal(approvedIllustrations.size,120);assert.equal(illustratedDrafts.size,40);for(let n=1;n<=40;n++){const id='FIT-'+String(n).padStart(3,'0');const e=fitnessExercises.find(e=>e[0]===id);assert(e);const p=fitnessImagePath(e);assert.equal(p,'fitness/'+id+'.webp');assert(fs.existsSync(p));assert(sw.includes("'./"+p+"'"));}`,{assert,fs,sw});
