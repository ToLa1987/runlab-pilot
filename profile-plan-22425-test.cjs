const fs=require('node:fs'),assert=require('node:assert/strict');
const css=fs.readFileSync('performance.css','utf8'),ui=fs.readFileSync('adaptive-ui.js','utf8');
assert(css.includes('.today-plan[hidden]{display:none!important}'));
assert(css.includes('.today-plan button.local-primary{background:#1765b5;color:white'));
assert(css.includes('.plan-exercise-row span:first-child{min-width:0;overflow-wrap:anywhere}'));
assert(css.includes('.profile-menu-item{width:100%;box-sizing:border-box;min-height:96px'));
assert(ui.includes('card.hidden=false'));assert(ui.includes('card.hidden=true'));
console.log('Scoped profile and plan style contracts passed');
