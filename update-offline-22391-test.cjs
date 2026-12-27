const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict');
const handlers={},deleted=[];const scope='https://example.test/app/';let fail=true;const source=fs.readFileSync('sw.js','utf8');const assets=vm.runInNewContext(source.match(/const assets=(\[[^\n]+\]);/)[1]);
for(const path of assets)a.ok(fs.existsSync(path),path);
for(let i=1;i<=120;i++){const id='FIT-'+String(i).padStart(3,'0');a.ok(assets.includes('./fitness/'+id+'.webp'),id);a.ok(assets.includes('./fitness/animations/'+id+'.mp4'),id);}
const current=source.match(/const cache='([^']+)'/)[1]+encodeURIComponent(scope);const old='runlab-v22390-'+encodeURIComponent(scope),other='runlab-v22390-'+encodeURIComponent('https://example.test/other/');
const self={registration:{scope},location:{origin:'https://example.test'},addEventListener:(n,f)=>{if(n==='install'||n==='activate')handlers[n]=f}};
vm.runInNewContext(source,{self,URL,Request,encodeURIComponent,caches:{open:async()=>({match:async()=>new Response(fs.readFileSync('index.html','utf8')),addAll:async()=>{if(fail)throw Error('interrupted')}}),keys:async()=>[old,other,'unrelated'],delete:async k=>deleted.push(k)}});
async function event(n){let p;handlers[n]({waitUntil:x=>p=x});return p;}
(async()=>{await a.rejects(event('install'),/interrupted/);a.deepEqual(deleted,[current]);fail=false;await event('install');a.deepEqual(deleted,[current]);await event('activate');a.deepEqual(deleted,[current,old]);console.log('Offline assets:',assets.length,'; 120 images and 120 videos; interrupted install and scoped cleanup passed');})().catch(e=>{console.error(e);process.exitCode=1});
