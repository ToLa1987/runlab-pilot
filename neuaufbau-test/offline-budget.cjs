const fs=require('node:fs'),vm=require('node:vm');
const assets=vm.runInNewContext(fs.readFileSync('sw.js','utf8').match(/const assets=(\[[^\n]+\]);/)[1]);
const rows=assets.filter(a=>a!=='./').map(path=>({path,bytes:fs.statSync(path).size}));
const total=rows.reduce((s,r)=>s+r.bytes,0);const media=rows.filter(r=>r.path.startsWith('./fitness/')).reduce((s,r)=>s+r.bytes,0);
module.exports={total,media,rows};if(require.main===module)console.log(JSON.stringify({total,media,files:rows.length},null,2));
