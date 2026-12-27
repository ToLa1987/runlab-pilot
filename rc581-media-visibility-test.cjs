const assert=require('node:assert/strict'),fs=require('node:fs'),M=require('./exercise-media');
function node(tag){return {tag,children:[],events:{},attrs:{},hidden:false,append(...nodes){for(const n of nodes){n.remove();n.parentNode=this;this.children.push(n)}},remove(){if(this.parentNode){this.parentNode.children=this.parentNode.children.filter(n=>n!==this);this.parentNode=null}},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,f){(this.events[k]??=[]).push(f)},fire(k){for(const f of this.events[k]||[])f()},play(){return Promise.resolve()},pause(){this.paused=true}}}
function fixture(prebroken=false){
 const c=node('div'),i=node('img'),z=node('button'),v=node('video');i.hidden=prebroken;
 const rejectors=[];v.play=()=>new Promise((resolve,reject)=>rejectors.push(reject));c.ownerDocument={createElement:t=>t==='video'?v:node(t)};c.append(i,z);assert(M.mount(c,'FIT-015',i,z));return {c,i,v,first:c.children[2],second:c.children[3],status:c.children.at(-1),rejectors};
}
(async()=>{
 const x=fixture();x.second.onclick();x.first.onclick();x.second.onclick();
 x.rejectors[0](new Error('stale'));await Promise.resolve();await Promise.resolve();assert(x.status.hidden,'old playback rejection must not change newer selection');
 x.rejectors[1](new Error('current'));await Promise.resolve();await Promise.resolve();assert(!x.status.hidden);assert.match(x.status.textContent,/erneut auf „Animation“/);
 x.second.onclick();assert(x.status.hidden,'retry works with visible button');x.first.onclick();assert(!x.i.hidden&&x.v.hidden);
 x.i.fire('error');assert(x.i.hidden&&!x.status.hidden);x.second.onclick();x.v.fire('error');assert(x.i.hidden);assert.match(x.status.textContent,/Bild und Animation/);
 const y=fixture(true);assert(y.i.hidden);assert.match(y.status.textContent,/Übungsbild nicht verfügbar/);y.second.onclick();y.first.onclick();assert(y.i.hidden);
 const c=node('div'),i=node('img');c.ownerDocument={createElement:node};c.append(i);assert(M.mount(c,'FIT-015',i,null));c.children[3].onclick();assert(i.hidden);c.children[1].fire('error');assert(!i.hidden);
 const css=fs.readFileSync('fitnesslab.css','utf8').split('/* RC58.1')[1];
 assert.match(css,/#adaptive-home\[data-screen=exercise\] \.exercise-visual\.media-carousel\{\s*grid-template-columns:repeat\(2,minmax\(0,1fr\)\)!important/);
 assert.match(css,/details \.fitness-quick-guide>li\{\s*background:#e7f0f7!important;color:#102744!important/);
 assert.match(css,/details \.fitness-quick-safety\{\s*background:#fff3dd!important;color:#69470d!important/);
 function luminance(hex){const rgb=hex.match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];}
 const ratio=(a,b)=>(Math.max(luminance(a),luminance(b))+.05)/(Math.min(luminance(a),luminance(b))+.05);
 assert(ratio('e7f0f7','102744')>=4.5);assert(ratio('fff3dd','69470d')>=4.5);
 console.log('PASS stale play rejection, visible retry, image/video failures, optional zoom, intended two-column and contrast declarations; contrast '+ratio('e7f0f7','102744').toFixed(2)+':1 / '+ratio('fff3dd','69470d').toFixed(2)+':1');
})().catch(e=>{console.error(e);process.exitCode=1});
