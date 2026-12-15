const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync('index.html','utf8'),css=fs.readFileSync('professional.css','utf8');
assert(fs.readFileSync('fitnesslab.css','utf8').indexOf('Source: training-focus.css')<fs.readFileSync('fitnesslab.css','utf8').indexOf('Source: professional.css'));
for(const id of ['ci-completion','ci-effort-save','ci-stage'])assert(html.includes('id="'+id+'"'));
assert(css.includes('main #ci-completion{background:#fff;color:#17334d'));
assert(css.includes('main #ci-completion #ci-effort-save{background:#174b78;color:#fff}'));
assert(css.includes('@media(max-width:360px)'));
console.log('Static circuit completion and narrow-screen CSS checks passed');
