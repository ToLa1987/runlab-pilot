const assert=require('assert'),fs=require('fs');
const css=fs.readFileSync('professional.css','utf8'),html=fs.readFileSync('index.html','utf8');
for(const token of ['--fl-radius:12px','--fl-touch:44px','--fl-primary:#174B78','--fl-soft:#D4E6F8','--fl-line:#b6cce0'])assert(css.includes(token));
assert(css.includes('#extra-times button[aria-pressed=true]'));
assert(css.includes('box-shadow:inset 0 -3px 0 var(--fl-primary)'));
assert(css.includes('main .coach-home button:focus-visible{outline-color:white'));
assert(html.includes('professional.css'));
console.log('Design token and selection rules present');
