const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const version=fs.readFileSync('index.html','utf8').match(/name="fitnesslab-version" content="(\d+\.\d+\.\d+(?:-RC\d+)?)"/);assert.ok(version,'Missing app version');
const handlers={},deleted=[];const scope='https://example.test/app/';let fail=true;
const self={registration:{scope},addEventListener:(n,f)=>{handlers[n]=f}};
vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{self,URL,Request,encodeURIComponent,caches:{open:async()=>({addAll:async()=>{if(fail)throw Error('quota')}}),delete:async k=>deleted.push(k)}});
(async()=>{let p;handlers.install({waitUntil:x=>p=x});await assert.rejects(p,/quota/);assert.deepEqual(deleted,['runlab-v'+version[1].replace(/\./g,'').toLowerCase()+'-'+encodeURIComponent(scope)]);fail=false;handlers.install({waitUntil:x=>p=x});await p;assert.equal(deleted.length,1);console.log('Failed install cleans only new cache; retry succeeds');})().catch(e=>{console.error(e);process.exitCode=1});
