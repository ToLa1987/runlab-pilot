const fs=require('fs'),assert=require('assert');
const a=fs.readFileSync('app.js','utf8'),n=fs.readFileSync('navigation.js','utf8'),w=fs.readFileSync('clean-run-ui.js','utf8');
assert(a.includes("if(state==='running'&&!document.hidden)render()"));
assert(n.includes('if(!force&&key===previous)return'));
assert(n.includes('if(!document.hidden)draw(false)'));
assert(w.includes('Date.now()-began>=60000'));
assert(w.includes('clearWatch(watch);watch=null;generation++'));
console.log('Energy integration checks passed');
