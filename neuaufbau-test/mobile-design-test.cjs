const assert=require('node:assert/strict');const fs=require('node:fs');
const css=fs.readFileSync('clean.css','utf8').split('/* V2.08.2:')[1];
assert(css.includes('main .redesign-menu button::after{color:#fff}'));
assert(css.includes('main .redesign-menu .run-list-back::after{display:none}'));
assert(css.includes('main .run-step{flex-wrap:wrap'));
assert(css.includes('main .po-grid strong{color:#174c80}'));
assert(css.includes('@media(max-width:360px)'));
assert(css.includes('main .week-dots span{width:24px;height:24px}'));
console.log('Mobile design source checks passed');
