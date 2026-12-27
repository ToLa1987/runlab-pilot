const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('reaction-programs.js','utf8');
const data=JSON.parse(source.match(/const routeFrames=(.*);\n/)[1]);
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





const escape=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
function xml(e){return '<'+e.tag+Object.entries(e.attributes).map(([k,v])=>' '+k+'="'+escape(v)+'"').join('')+'>'+escape(e.textContent)+e.children.map(xml).join('')+'</'+e.tag+'>'}
let total=0; const frames=[];
assert.equal(data.length,36);
for(const [label,start,end] of [['Allein',0,12],['Zu zweit',12,20],['Zu dritt',20,28],['Zu viert',28,36]]){
 const h=init();h.find(h.root,label).click();
 for(let idx=start;idx<end;idx++){
  const b=h.find(h.root,names[idx]);b.click();
  const task=h.root.querySelector('.rp-expanded'), svg=task.querySelector('svg');
  const controls=task.querySelector('.rp-frame-controls'), [prev,toggle,next]=controls.querySelectorAll('button');
  assert.equal(data[idx].frames.length,3); assert.equal(prev.disabled,true);
  const e=solo.get(idx);
  if(e)assert.equal(data[idx].cones.length,e.conditions.markers,names[idx]);
  assert.equal(data[idx].wall,!!e?.conditions.wall||idx===4);
  for(let i=0;i<3;i++){
   const frame=data[idx].frames[i];const nodes=h.walk(svg);
   assert.equal(svg.getAttribute('data-rp-frame'),String(i+1));
   assert.match(task.querySelector('.rp-frame-caption').textContent,new RegExp('^'+(i+1)+' / 3'));
   assert.equal(nodes.filter(n=>n.getAttribute('data-rp-player')!==null).length,e?.players||1,names[idx]);
   assert.equal(nodes.filter(n=>n.getAttribute('data-rp-ball')!==null).length,e?.conditions.balls??([3,4].includes(idx)?1:0),names[idx]);
   assert.equal(nodes.filter(n=>n.getAttribute('data-rp-cone')!==null).length,data[idx].cones.length);
   for(const [kind,...points] of frame.paths){assert(['run','pass','dribble','walk','look'].includes(kind));assert(points.length>=2);for(const [x,y] of points){assert(x>=10&&x<=350&&y>=10&&y<=192,names[idx]);}}
   for(const [x,y] of [...frame.players,...frame.balls,...data[idx].cones])assert(x>=10&&x<=350&&y>=10&&y<=192);
   assert.equal(nodes.filter(n=>n.getAttribute('data-rp-path')!==null).length,frame.paths.length);
   frames.push({idx:idx+1,frame:i+1,name:names[idx],title:frame.title,svg:xml(svg).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"')});
   if(i<2)next.click();
  }
  assert.equal(next.disabled,true);prev.click();assert.equal(svg.getAttribute('data-rp-frame'),'2');
  toggle.click();assert.equal(svg.getAttribute('data-rp-frame'),'1');h.advance(1800);assert.equal(svg.getAttribute('data-rp-frame'),'2');h.advance(1800);assert.equal(svg.getAttribute('data-rp-frame'),'3');h.advance(1800);assert.equal(toggle.getAttribute('aria-pressed'),'false');
  assert(!h.window.fitnessBusy());assert.equal(Object.keys(h.store).length,0);
  b.click();total++;
 }
}
assert.equal(total,36);assert.equal(frames.length,108);
assert.equal(new Set(frames.map(f=>f.svg)).size,108);
if(process.env.RP_RENDER_FRAMES)fs.writeFileSync(process.env.RP_RENDER_FRAMES,JSON.stringify(frames));
console.log('PASS 36 exercises, 108 individually rendered frames; player/ball/cone counts, path types, page controls, sequential autoplay, no training or storage effects');
