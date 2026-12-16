const assert=require('node:assert/strict'),fs=require('node:fs');
const css=fs.readFileSync('fitnesslab.css','utf8').split('/* RC3:')[1];
assert(css.includes('>:is(svg,.fl-vector-basemap){position:absolute!important;inset:0!important;width:100%!important;height:100%!important'));
assert(css.includes('grid-template-columns:repeat(4,minmax(0,1fr))'));
assert(css.includes('height:48px!important;min-height:48px!important'));
assert(css.includes('>details:not([hidden]){position:absolute!important'));
assert(fs.readFileSync('index.html','utf8').includes('id="lock">Pocket-Modus'));
console.log('RC3 layout source guards passed');
