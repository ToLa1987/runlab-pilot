require('./version-contract-test-helper.cjs').checkVersion();
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const B = require('./backup');
const A = require('./adaptive');
const S = require('./smart-coach');
const D = require('./diagnostics');
const R = require('./adaptive-requirements');

const scope = 'https://example.test/fitness/';
const old = 'runlab-v22453-'+encodeURIComponent(scope);
const html=fs.readFileSync('index.html','utf8');
const version=html.match(/name="fitnesslab-version" content="([\d.]+(?:-RC\d+(?:\.\d+)*(?:-DEV)?)?)"/)[1];
const newCache = 'runlab-v'+version.replaceAll('.','').toLowerCase()+'-'+encodeURIComponent(scope);
const caches = new Map([[old,new Set()]]);
const events = {};
const self = {registration:{scope},location:{origin:new URL(scope).origin},
  addEventListener:(name,fn)=>{events[name]=fn}};
const cacheStorage = {
  open: async key => {
    if(!caches.has(key))caches.set(key,new Set());
    return {match:async path=>path==='./index.html'&&caches.get(key).has('index.html')?new Response(html):undefined,addAll:async requests=>{
      for(const request of requests){
        const path = new URL(request.url).pathname.slice('/fitness/'.length);
        assert.ok(fs.existsSync(path||'.'),request.url);
        caches.get(key).add(path);
      }
    }};
  },
  keys:async()=>[...caches.keys()],
  delete:async key=>caches.delete(key)
};
const day='2026-12-15', now = Date.parse(day+'T12:00Z');
const data = new Map(Object.entries({
  'fitnesslab-adaptive-v1':JSON.stringify({levels:{'FIT-002':{value:12,streak:1}},sessions:[{kind:'daily',date:'2026-12-01',finishedPlan:true,done:1,total:1,seconds:900,extra:false,answers:[]}]}),
  'runlab-history':JSON.stringify([{started:day+'T06:00Z',seconds:120,meters:200,points:[]}]),
  'athletilab-fitness-history':JSON.stringify([{started:day+'T07:00Z',id:'CIR-003',status:'completed',seconds:180}]),
  'fitnesslab-diagnostics-v1':JSON.stringify([D.record('squat',8,'standard','2026-12-01'),D.record('squat',9,'standard','2026-12-10')]),
  'fitnesslab-reaction-measure-v1':JSON.stringify([{date:day,protocol:1,value:300,samples:[300,300,300,300,300]}]),
  'fitnesslab-favorites-v1':'["FIT-002"]',
  'fitnesslab-challenges-unlocked':'15',
  'runlab-player':'Alex'
}));
const before=[...data];
const storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
function dispatch(name) {
  let promise;
  events[name]({waitUntil:value=>{promise=value;}});
  return promise;
}
(async()=>{
  vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{self,caches:cacheStorage,URL,Request,encodeURIComponent});
  await dispatch('install');
  assert.ok(caches.get(newCache).size>300);
  assert.ok(caches.has(old));
  await dispatch('activate');
  assert.ok(!caches.has(old));
  assert.deepEqual([...data],before);
  const own=JSON.parse(storage.getItem('fitnesslab-adaptive-v1'));
  const load=S.adapt(A.weeklyPlan(day,own.sessions,own.levels),day,own.sessions,[],A);
  const plan=A.select(R.apply(load,JSON.parse(storage.getItem('fitnesslab-diagnostics-v1')),now,D,A));
  assert(plan.seconds>0&&plan.warmup+plan.seconds+plan.cooldown<=900);
  assert.equal(plan.targets['FIT-002'],11);
  const restored=new Map();
  B.restore({getItem:k=>restored.get(k)??null,setItem:(k,v)=>restored.set(k,v),removeItem:k=>restored.delete(k)},B.exportData(storage));
  for(const [key,value] of before){
    if(key==='fitnesslab-diagnostics-v1')assert.deepEqual(JSON.parse(restored.get(key)).reverse(),JSON.parse(value));
    else assert.equal(restored.get(key),value,key);
  }
  assert.match(fs.readFileSync('diagnostics-ui.js','utf8'),
    /\.sort\(\(a,b\)=>Date\.parse\(a\.date\)-Date\.parse\(b\.date\)\)\.slice\(-8\)/);
  assert.deepEqual([...data],before);
})().catch(error=>{console.error(error);process.exitCode=1;});
