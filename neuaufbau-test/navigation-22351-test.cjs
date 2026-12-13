const assert=require('node:assert/strict'),fs=require('node:fs');
const nav=fs.readFileSync('redesign-nav.js','utf8'),lib=fs.readFileSync('fitness.js','utf8'),css=fs.readFileSync('professional.css','utf8');
assert(nav.includes('filter(e=>e!==heading)'));assert(nav.includes('heading.textContent=group?group.title:title'));assert(nav.includes('trainingHeading.textContent='));assert(nav.includes('voiceSettings.open=false'));assert(lib.includes('(b.hidden?returnButton:b).focus()'));assert(css.includes('#profile > section input'));console.log('Navigation source checks passed');
