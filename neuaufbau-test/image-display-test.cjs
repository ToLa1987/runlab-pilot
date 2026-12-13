const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('fitness.js','utf8').split('(()=>')[0];
vm.runInNewContext(src+`\nconst img={dataset:{},removeAttribute(k){delete this[k]}};const e=fitnessExercises[0];assert(setFitnessImage(img,e));assert.equal(img.src,'fitness/FIT-001.webp');img.onerror();assert(img.hidden);assert(!setFitnessImage(img,e));assert(!setFitnessImage(img,null));assert.equal(img.src,undefined);assert(setFitnessImage(img,e));assert(!img.hidden);`,{assert});
for(const f of ['adaptive-ui.js','circuit-ui.js'])assert(fs.readFileSync(f,'utf8').includes('setFitnessImage('));console.log('Image fallback verified');
