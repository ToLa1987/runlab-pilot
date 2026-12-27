const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('update-ui.js','utf8');
class Element {
 constructor(){this.style={};this.children=[];this.hidden=false;this.inert=false}
 setAttribute(){}
 append(...nodes){this.children.push(...nodes)}
}
async function boot(){
 const events={},intervals=[],timeouts=new Map(),swEvents={},profile=new Element(),dest=new Element(),badge=new Element(),body=new Element(),main=new Element(),nav=new Element();
 let busy=true,dialog=false,posted=0,reloads=0,mode='paused',response=null,port,tid=0;
 const persisted=new Map([['runlab-history','[{"meters":1000}]'],['fitnesslab-adaptive-v1','{"sessions":[{"id":"old"}]}'],['runlab-player','Testspieler'],['runlab-draft','{"state":"paused"}']]);
 const original=JSON.stringify([...persisted]);
 const localStorage={getItem:k=>persisted.get(k)??null,setItem:(k,v)=>persisted.set(k,v),removeItem:k=>persisted.delete(k),clear:()=>persisted.clear()};
 const doc={hidden:false,body,querySelector:s=>s==='dialog[open]'?(dialog?{}:null):{content:'2.31.00-RC57-DEV'},
 getElementById:id=>({'app-version':badge,profile,'profile-update-section':dest}[id]),createElement:()=>new Element(),
 querySelectorAll:()=>[main,nav],addEventListener:(n,f)=>events[n]=f};
 const reg={waiting:{postMessage(msg,[transfer]){assert.equal(msg,'activate-update');posted++;port=transfer;if(response!==null)port.reply(response);}},update:async()=>{}};
 const sw={controller:{},register:async()=>reg,addEventListener:(n,f)=>swEvents[n]=f};
 class Channel{constructor(){this.port1={close(){}};this.port2={reply:v=>this.port1.onmessage?.({data:{accepted:v}})};}}
 const ctx={document:doc,navigator:{serviceWorker:sw,onLine:true},window:{fitnessBusy:()=>busy,addEventListener(){}},get state(){return mode},localStorage,
 location:{reload(){reloads++}},MessageChannel:Channel,setTimeout:f=>{timeouts.set(++tid,f);return tid},clearTimeout:id=>timeouts.delete(id),setInterval:(f,ms)=>intervals.push([f,ms]),Date};
 vm.runInNewContext(source,ctx);await new Promise(setImmediate);await new Promise(setImmediate);
 const tick=()=>intervals.find(x=>x[1]===1000)[0]();
 return {doc,main,nav,badge,body,dest,persisted,original,tick,
  setBusy:v=>busy=v,setMode:v=>mode=v,setDialog:v=>dialog=v,setResponse:v=>response=v,
  get posted(){return posted},get reloads(){return reloads},controllerChange:()=>swEvents.controllerchange(),
  reply:v=>port.reply(v),fireTimeout:()=>{const [id,f]=[...timeouts.entries()][0];assert(f);timeouts.delete(id);f();}};
}
(async()=>{
 const t=await boot();assert.equal(t.badge.textContent,'V2.31.00-RC57-DEV');
 assert.equal(t.posted,0);assert.equal(t.reloads,0);
 t.setMode('idle');t.tick();assert.equal(t.posted,0,'Active fitness must block update');
 t.setBusy(false);t.setDialog(true);t.tick();assert.equal(t.posted,0,'Dialog must block update');
 t.setDialog(false);t.doc.hidden=true;t.tick();assert.equal(t.posted,0,'Hidden tab must block update');
 t.doc.hidden=false;t.setResponse(false);t.tick();assert.equal(t.posted,1);assert(!t.main.inert&&!t.nav.inert,'Rejected activation unlocks controls');
 t.setResponse(null);t.tick();assert.equal(t.posted,2);assert(t.main.inert&&t.nav.inert);
 t.fireTimeout();assert(!t.main.inert&&!t.nav.inert,'Timeout unlocks controls');
 t.setResponse(true);t.tick();assert.equal(t.posted,3);assert.equal(t.reloads,0);assert(t.main.inert&&t.nav.inert);
 t.controllerChange();assert.equal(t.reloads,1);assert.equal(JSON.stringify([...t.persisted]),t.original,'Update leaves local data unchanged');
 const x=await boot();x.controllerChange();assert.equal(x.reloads,0,'Unexpected controller change must not reload during training');
 x.setBusy(false);x.setMode('idle');x.tick();assert.equal(x.reloads,1);
 assert.equal(JSON.stringify([...x.persisted]),x.original);
 console.log('Update UI: running/paused/fitness/dialog/hidden guards; rejected, timeout, accepted, controllerchange and local storage passed');
})().catch(e=>{console.error(e);process.exitCode=1});
