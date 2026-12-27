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
 const open=idx=>{find(root,names[idx]).click();assert.equal(root.querySelectorAll('.rp-expanded').length,1);const expanded=root.querySelector('.rp-expanded');assert.equal(expanded.querySelectorAll('svg').length,1);if(idx>=6)assert(expanded.querySelector('.rp-solo-setup'));assert.equal(expanded.querySelectorAll('li').length,3);assert.equal(heading.textContent,'Kickplatz-Training');assert(expanded.querySelector('.rp-inline-preparation'));find(root,'▶ Starten').click();const d=body.querySelector('dialog');assert(d.open);assert.equal(d.getAttribute('aria-labelledby'),'rp-safety-title');assert(d.querySelector('h2').focused);return d;};
 return {root,body,find,open,document,window,store,audio,walk,spoken,advance(ms){now+=ms;tick?.()}};
}



const fsw=fs.readFileSync('sw.js','utf8'),html=fs.readFileSync('index.html','utf8');
const version=require('./version-contract-test-helper.cjs').checkVersion();const [,major,minor='0']=version.match(/-RC(\d+)(?:\.(\d+))?/)||[];assert(Number(major)>56||Number(major)===56&&Number(minor)>=4);
assert.equal(solo.list.length,30);
const h0=init();
for(const [label,n] of [['Allein',12],['Zu zweit',8],['Zu dritt',8],['Zu viert',8],['Allein',12]]){
 h0.find(h0.root,label).click();assert.equal(h0.root.querySelectorAll('.rp-menu-card').length,n);assert.equal(h0.find(h0.root,label).getAttribute('aria-pressed'),'true');
 assert.equal(h0.root.querySelector('.rp-player-switch').querySelectorAll('button').filter(b=>b.getAttribute('aria-pressed')==='true').length,1);
}
for(let i=0;i<16;i++){
 const e=solo.list[i+14],idx=i+20,group=e.players===3?'Zu dritt':'Zu viert';assert.equal(e.id,'KP-'+String(i+21).padStart(3,'0'));
 const total=e.timing.mainMinutesDefault*60000, work=e.timing.workSeconds,restSec=e.timing.restSeconds;
 const f0=solo.frame(e,0), fLast=solo.frame(e,work*1000-1), fRest=solo.frame(e,work*1000), fNext=solo.frame(e,60000);
 assert.equal(f0.phase,'work');assert.equal(f0.round,1);assert(f0.instruction&&f0.cue);
 assert.equal(fLast.phase,'work');assert.equal(fRest.phase,'rest');assert.equal(fNext.round,2);assert.equal(solo.frame(e,total).phase,'complete');
 if(e.rolePolicy==='rotating_round'){
  assert(total===720000);assert(f0.roleText.startsWith('A:'));assert(fNext.roleText.startsWith('B:'));assert(fRest.voice.includes('Rollen wechseln'));
  const tally=Object.fromEntries(Array.from({length:e.players},(_,r)=>[String.fromCharCode(65+r),0]));
  for(let r=0;r<12;r++){const f=solo.frame(e,r*60000);tally[f.roleText[0]]++;assert.equal(f.roleText.split(' · ').length,e.players);}
  assert(Object.values(tally).every(n=>n===12/e.players));
  assert(!solo.frame(e,total-restSec*1000).voice.includes('Rollen wechseln'));
 }
 const h=init();h.find(h.root,group).click();
 assert.equal(h.root.querySelectorAll('.rp-menu-card').length,8);
 const d=h.open(idx);h.find(d,'Weiter').click();h.find(d,'Ja · direkt starten').click();
 const key='fitnesslab-reaction-resume-v1',history='fitnesslab-football-reaction-v1';
 let state=JSON.parse(h.store[key]);assert.equal(state.exerciseId,e.id);assert.equal(state.durationMs,total);assert.equal(state.count,1);
 if(e.rolePolicy==='rotating_round')assert(h.spoken[0].includes('A:'));
 h.advance(5000);assert.equal(JSON.parse(h.store[key]).count,1);
 h.document.getElementById('rp-pause').click();const snap=JSON.parse(h.store[key]);h.advance(100000);assert.deepEqual(JSON.parse(h.store[key]),snap);
 h.document.getElementById('rp-pause').click();assert.equal(JSON.parse(h.store[key]).count,1);
 h.advance(10000);assert.equal(JSON.parse(h.store[key]).count,2);
 h.advance((work-15)*1000);assert.equal(h.document.getElementById('rp-cue').textContent,'Pause');
 const rest=JSON.parse(h.store[key]);assert(rest.soloLastKey.startsWith('r:'));
 const restored=init(false,{[key]:h.store[key]});restored.find(restored.root,'Training fortsetzen').click();assert.equal(restored.document.getElementById('rp-pause').textContent,'Fortsetzen');
 restored.document.getElementById('rp-pause').click();assert.equal(JSON.parse(restored.store[key]).count,rest.count);
 restored.advance(restSec*1000);assert.equal(JSON.parse(restored.store[key]).count,rest.count+1);
 if(e.rolePolicy==='rotating_round')assert(restored.spoken.at(-1).startsWith('B:'));
 restored.advance(total);restored.find(restored.root,'Training abschließen').click();const record=JSON.parse(restored.store[history])[0];assert.equal(record.exerciseId,e.id);assert.equal(record.players,e.players);assert.equal(record.seconds,total/1000);assert.equal(record.status,'completed');assert(!restored.store[key]);
 restored.window.resetReactionPrograms();assert.equal(restored.root.querySelectorAll('.rp-menu-card').length,8);assert.equal(restored.find(restored.root,group).getAttribute('aria-pressed'),'true');
}
console.log('PASS all four player filters, 16 group sessions, role rotation fairness, resume, results with actual player count');
