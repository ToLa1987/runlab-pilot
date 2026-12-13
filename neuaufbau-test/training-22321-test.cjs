const assert=require('node:assert/strict'),fs=require('node:fs');
const css=fs.readFileSync('professional.css','utf8'),ui=fs.readFileSync('adaptive-ui.js','utf8');
assert.ok(ui.includes('control.dataset.action="pause"'));assert.ok(ui.includes('control.dataset.action="resume"'));
assert.ok(css.includes('main #ci-pause,main #pause'));assert.ok(css.includes('main #ci-stage #ci-count,body.guided-focus #pilotLeft'));
assert.ok(css.includes('main #ci-stage [hidden],main #runControls [hidden]'));
assert.ok(ui.includes("nextLine.className='session-next'"));
console.log('Training UI source checks passed');
