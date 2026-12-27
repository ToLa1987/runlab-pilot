const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('reaction-programs.js','utf8');
const solo=require('./kickplatz-solo.js');const names=['Reaktionssprint','Reaktive Agilität','Abbremsen & Beschleunigen','Reaktion mit Ball','Ballannahme & Mitnahme','Orientierung & Bewegung',...solo.list.map(e=>e.title)];
function init(muted=false, initial={}){
 let now=1000,store={...initial},ticks=0,tick,spoken=[];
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
 const window={KickplatzSolo:solo,scrollTo(){},speechSynthesis:{},FitnessVoice:{say(t){spoken.push(t)},cancel(){}},addEventListener(){}};
 const ctx={document,window,state:'idle',performance:{now:()=>now},setInterval:f=>(tick=f,++ticks),clearInterval(){},clearTimeout(){},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},Event:class{constructor(type){this.type=type}},alert(){throw Error('unexpected alert')},TrainingMode:{clock:s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),confirmEnd:fn=>fn()},FitnessResultUI:{header(add,panel,title){return add('h2',title,panel)},metrics(add,panel,rows){for(const [label,value] of rows)add('p',label+': '+value,panel)},action(){},celebrate(add,panel,fn){fn()}}};vm.runInNewContext(source,ctx);
 window.resetReactionPrograms();
 const open=idx=>{find(root,names[idx]).click();assert.equal(root.querySelectorAll('.rp-expanded').length,1);const expanded=root.querySelector('.rp-expanded');assert.equal(expanded.querySelectorAll('svg').length,1);if(idx>=6)assert(expanded.querySelector('.rp-solo-setup'));assert.equal(expanded.querySelectorAll('li').length,3);assert.equal(heading.textContent,'Kickplatz-Training');assert(expanded.querySelector('.rp-inline-preparation'));find(root,'6 Min.')?.click();find(root,'Wettbewerb: Aus').click();find(root,'▶ Starten').click();const d=body.querySelector('dialog');assert(d.open);assert.equal(d.getAttribute('aria-labelledby'),'rp-safety-title');assert(d.querySelector('h2').focused);return d;};
 return {root,body,find,open,document,window,store,audio,walk,spoken,advance(ms){now+=ms;tick?.()}};
}





const key='fitnesslab-reaction-resume-v1', history='fitnesslab-football-reaction-v1';
for(const idx of [6,16,20,30]){const e=solo.get(idx),h=init();h.find(h.root,['','Allein','Zu zweit','Zu dritt','Zu viert'][e.players]).click();const d=h.open(idx);h.find(d,'Weiter').click();h.find(d,'Ja · direkt starten').click();const initial=JSON.parse(h.store[key]).durationMs;assert.equal(initial,(solo.validMinutes(e,6)?6:e.timing.mainMinutesDefault)*60000);h.advance(initial);assert.equal(JSON.parse(h.store[key]).awaitingExtension,true);assert(!h.store[history]);const r=init(false,{[key]:h.store[key]});r.find(r.root,'Training fortsetzen').click();const extra=solo.extensionMinutes(e);r.find(r.root,'+'+extra+' Min. weitertrainieren').click();assert.equal(JSON.parse(r.store[key]).durationMs,initial+extra*60000);r.advance(extra*60000);r.find(r.root,'Training abschließen').click();assert.equal(JSON.parse(r.store[history])[0].seconds,initial/1000+extra*60);r.walk(r.root).filter(x=>x.tag==='input').forEach(x=>x.value='5');r.find(r.root,'Wertung speichern').click();assert.equal(JSON.parse(r.store[history])[0].competition.mainSeconds,initial/1000+extra*60);}
console.log('PASS duration selection, extension after reload, final duration and competition scoring for four participant counts');
