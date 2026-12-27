const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const version=require('./version-contract-test-helper.cjs').checkVersion();
const scope='https://example.test/fitness/',handlers={};let shell,networkVersion='9.99.99-RC99-DEV',networkCalls=0,puts=0,offline=false,deleted=0;
const html=v=>'<html><head><meta name="fitnesslab-version" content="'+v+'"></head><body></body></html>';
const c={addAll:async()=>{shell=new Response(html(networkVersion))},match:async k=>k==='./index.html'?shell?.clone():undefined,put:async(k,v)=>{assert.equal(k,'./index.html');shell=v;puts++}};
const self={registration:{scope},location:{origin:'https://example.test'},addEventListener:(n,f)=>{handlers[n]=f}};
vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{self,URL,Request,Response,caches:{open:async()=>c,delete:async()=>{deleted++;shell=undefined}},fetch:async()=>{networkCalls++;if(offline)throw Error('offline');return new Response(html(networkVersion))}});
async function install(){let p;handlers.install({waitUntil:x=>p=x});return p;}
async function navigate(path){let p;const request=new Request(scope+path);Object.defineProperty(request,'mode',{value:'navigate'});handlers.fetch({request,respondWith:x=>p=x});assert.ok(p);return p;}
(async()=>{
 await assert.rejects(install(),/Versionswechsel/);assert.equal(deleted,1);assert.equal(shell,undefined);
 networkVersion=version;await install();assert.equal(deleted,1);networkVersion='9.99.99-RC99-DEV';
 for(const p of ['', '?source=pwa','index.html','index.html?reload=1'])assert.equal(await (await navigate(p)).text(),html(version));
 assert.equal(networkCalls,0);assert.equal(puts,0,'Never replace installed HTML with a different version');
 offline=true;assert.equal(await (await navigate('')).text(),html(version));assert.equal(networkCalls,0);
 shell=undefined;offline=false;
 assert.equal((await navigate('')).status,503);assert.equal(puts,0,'Wrong version must not enter current cache');
 // Real Request construction for the missing-cache fallback is simulated using a URL string.
 networkVersion=version;
 assert.equal(await (await navigate('')).text(),html(version));assert.equal(puts,1);
 offline=true;assert.equal(await (await navigate('')).text(),html(version));
 console.log('Same-release navigation, offline, missing-cache recovery and mixed-version prevention passed');
})().catch(e=>{console.error(e);process.exitCode=1});
