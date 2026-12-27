const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const src=fs.readFileSync('fitness.js','utf8').split('(()=>')[0];
const ctx=vm.createContext({});vm.runInContext(src,ctx);
const img={dataset:{},classList:{add(x){assert.equal(x,'zoomable-exercise')}},removeAttribute(x){delete this[x]}};ctx.img=img;
assert(vm.runInContext('setFitnessImage(img,fitnessExercises[0])',ctx));assert.equal(img.src,'fitness/FIT-001.webp');
assert(vm.runInContext('setFitnessImage(img,fitnessExercises[40])',ctx));assert.equal(img.src,'fitness/FIT-041.webp');
img.onerror();assert(img.hidden);assert(!vm.runInContext('setFitnessImage(img,null)',ctx));assert(!img.src);
const html=fs.readFileSync('index.html','utf8'),css=fs.readFileSync('clean.css','utf8');assert(html.includes('id="ci-image"'));assert(!html.includes('id="ci-image-zoom"'));assert(fs.readFileSync('circuit-ui.js','utf8').includes("setFitnessImage($('image'),e)"));assert(fs.readFileSync('fitness.js','utf8').includes("zoom.onclick=()=>img.click()"));assert(css.includes('#ci-image[hidden]+.exercise-zoom'));
console.log('Shared image state simulation and control wiring checks passed');
