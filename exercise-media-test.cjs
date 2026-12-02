const assert=require('node:assert/strict'),fs=require('node:fs'),M=require('./exercise-media');
for(let i=1;i<=120;i++){const id='FIT-'+String(i).padStart(3,'0');assert.equal(M.get(id),i===15?`fitness/animations/${id}.mp4`:null);assert(M.valid(id,`fitness/animations/${id}.mp4`));if(i!==15)assert.equal(M.mount(null,id,null,null),false);}
for(const path of ['https://example.com/FIT-015.mp4','../FIT-015.mp4','fitness/animations/FIT-016.mp4','fitness/animations/FIT-015.gif'])assert(!M.valid('FIT-015',path));
assert(!M.valid('FIT-121','fitness/animations/FIT-121.mp4'));
const h=fs.readFileSync('index.html','utf8');assert(h.indexOf('src="exercise-media.js"')<h.indexOf('src="adaptive-ui.js"'));assert(h.includes('src="exercise-media.js"'));assert(fs.readFileSync('sw.js','utf8').includes('./exercise-media.js'));console.log('Media registry and static fallback checks passed');

assert(fs.statSync(M.get("FIT-015")).size>1000);assert(fs.readFileSync("sw.js","utf8").includes("./"+M.get("FIT-015")));
