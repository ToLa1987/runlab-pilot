const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('reaction-programs.js','utf8');
const css=fs.readFileSync('fitnesslab.css','utf8').split('/* RC55.5')[1];
assert(css.includes('rp-dialog-primary')&&css.includes('rp-dialog-secondary')&&css.includes('rp-dialog-choice'));
assert(css.includes('repeat(2,minmax(0,1fr))')&&css.includes('100dvh'));
assert(css.includes('max-width:350px'));
const rel=fs.readFileSync('index.html','utf8').match(/name="fitnesslab-version" content="2\.31\.00-RC(\d+)(?:\.(\d+)(?:\.\d+)*)?(-DEV)?"/);
assert(rel && (Number(rel[1])>55 || Number(rel[1])===55 && Number(rel[2])>=5));
require('./version-contract-test-helper.cjs').checkVersion();
const names=['Reaktionssprint','Reaktive Agilität','Abbremsen & Beschleunigen','Reaktion mit Ball','Ballannahme & Mitnahme','Orientierung & Bewegung'];
function init(muted=false){
 let now=1000,store={},ticks=0;
 class E{
   constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.attributes={};this.listeners={};this.className='';this.hidden=false;this.disabled=false;
     this.classList={add:(...v)=>{this.className=[...new Set([...this.className.split(/\s+/).filter(Boolean),...v])].join(' ')},remove:(...v)=>{this.className=this.className.split(/\s+/).filter(x=>!v.includes(x)).join(' ')}};
   }
   append(...x){for(const e of x){e.parent=this;this.children.push(e)}}
   replaceChildren(){for(const e of this.children)e.parent=null;this.children=[]}
   remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this);this.parent=null}
   setAttribute(k,v){this.attributes[k]=String(v)} getAttribute(k){return this.attributes[k]??null}
   querySelectorAll(s){return walk(this).slice(1).filter(e=>s.split(',').some(t=>t.startsWith('.')?e.className.split(/\s+/).includes(t.slice(1)):e.tag===t))}
   querySelector(s){return s===':scope > h2'?heading:s===':scope > .redesign-back'?nav:this.querySelectorAll(s)[0]??null}
   focus(){this.focused=true} addEventListener(n,f){this.listeners[n]=f}
   dispatchEvent(e){this.listeners[e.type]?.(e)}
   showModal(){this.open=true} close(){this.open=false;this.listeners.close?.()}
   click(){if(!this.disabled&&!this.hidden)this.onclick?.()}
 }
 const walk=e=>[e,...e.children.flatMap(walk)];
 const root=new E('root'),tr=new E('training'),heading=new E('h2'),nav=new E('button'),body=new E('body'),audio=new E('input');audio.checked=!muted;
 const find=(area,t)=>walk(area).find(e=>e.tag==='button'&&e.textContent===t);
 const document={body,hidden:false,createElement:t=>new E(t),createElementNS:(_,t)=>new E(t),getElementById:id=>({'mode-reaction':root,training:tr,fitnessAudio:audio}[id]||walk(root).find(e=>e.id===id)),addEventListener(){}};
 const window={scrollTo(){},speechSynthesis:{},FitnessVoice:{say(){},cancel(){}},addEventListener(){}};
 vm.runInNewContext(source,{document,window,state:'idle',performance:{now:()=>now},setInterval:()=>++ticks,clearInterval(){},clearTimeout(){},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},Event:class{constructor(type){this.type=type}},alert(){throw Error('unexpected alert')}});
 window.resetReactionPrograms();
 const open=idx=>{find(root,names[idx]).click();assert.equal(root.querySelectorAll('.rp-expanded').length,1);const expanded=root.querySelector('.rp-expanded');assert.equal(expanded.querySelectorAll('svg').length,1);assert.equal(expanded.querySelectorAll('li').length,3);assert.equal(heading.textContent,'Kickplatz-Training');assert(expanded.querySelector('.rp-inline-preparation'));find(root,'▶ Starten').click();const d=body.querySelector('dialog');assert(d.open);assert.equal(d.getAttribute('aria-labelledby'),'rp-safety-title');assert(d.querySelector('h2').focused);return d;};
 return {root,body,find,open,document,window,store,audio,walk};
}
for(let idx=0;idx<6;idx++){
 const needsWarmup=[0,1,2,5].includes(idx);
 for(const duration of needsWarmup?[0,1,2,3]:[0]){
  const h=init();const d=h.open(idx);assert(d.querySelector('.rp-audio-warning').hidden);
  assert.equal(d.querySelectorAll('li').length,4);
  h.find(d,'Weiter').click();
  if(needsWarmup){
   assert.equal(d.querySelector('h2').textContent,'Bist du bereits aufgewärmt?');
   assert.equal(d.querySelector('.warmup-main-actions').querySelectorAll('.rp-dialog-choice').length,2);
   if(duration===0)h.find(d,'Ja · direkt starten').click();
   else{
    h.find(d,'Nein · aufwärmen').click();
    assert(d.querySelector('.warmup-main-actions').hidden);
    assert.equal(d.querySelector('.warmup-lengths').querySelectorAll('.rp-dialog-choice').length,3);
    h.find(d,['','Kurz · 1 Min.','Mittel · 2 Min.','Ordentlich · 3 Min.'][duration]).click();
   }
  }
  assert(h.window.fitnessBusy());
  assert.equal(h.body.querySelector('dialog'),null);
  const saved=JSON.parse(h.store['fitnesslab-reaction-resume-v1']);
  assert.equal(saved.warmMs,duration*60000);
  assert.equal(saved.durationMs,([3,4].includes(idx)?10:8)*60000+duration*60000);
 }
}
{
 const h=init(true),d=h.open(0);
 assert(!d.querySelector('.rp-audio-warning').hidden);assert(h.find(d,'Weiter').disabled);
 h.find(d,'Ton einschalten').click();assert(h.audio.checked);assert(!h.find(d,'Weiter').disabled);assert(d.querySelector('.rp-audio-warning').hidden);
 h.find(d,'Weiter').click();h.find(d,'Nein · aufwärmen').click();h.find(d.querySelector('.warmup-lengths'),'Zurück').click();assert(!d.querySelector('.warmup-main-actions').hidden);
 h.find(d.querySelector('.warmup-main-actions'),'Zurück').click();assert(!h.window.fitnessBusy());assert(!h.body.querySelector('dialog'));
}
{
 const h=init();const a=h.find(h.root,names[0]),b=h.find(h.root,names[1]);a.click();assert.equal(a.getAttribute('aria-expanded'),'true');b.click();assert.equal(a.getAttribute('aria-expanded'),'false');assert.equal(b.getAttribute('aria-expanded'),'true');assert.equal(h.root.querySelectorAll('.rp-expanded').length,1);b.click();assert.equal(h.root.querySelectorAll('.rp-expanded').length,0);
}
console.log('PASS 20 preflight/accordion scenarios: 18 program/warmup combinations, mute/back and single open card; actual DOM-independent program durations preserved');
