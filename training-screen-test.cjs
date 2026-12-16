const fs=require('node:fs'),assert=require('node:assert/strict');
const js=fs.readFileSync('adaptive-ui.js','utf8'),css=fs.readFileSync('clean.css','utf8');
const draw=js.slice(js.indexOf('function draw(autoStart=false){'),js.indexOf('function rest('));
assert(draw.includes("zoom.className='exercise-zoom'"));
assert(draw.includes("()=>img.click()"));
assert(draw.indexOf('const actions=')<draw.indexOf('const visual='));
assert(draw.indexOf('const visual=')<draw.indexOf('const instructions='));
assert(css.includes('46dvh'));assert(css.includes('img[hidden]+button'));
console.log('Training screen structure checks passed');
