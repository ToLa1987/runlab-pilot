const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const reaction=fs.readFileSync('reaction-programs.js','utf8'),resultUI=fs.readFileSync('result-ui.js','utf8');
const css=fs.readFileSync('fitnesslab.css','utf8').split('/* RC55.4')[1];
assert(css.includes('safe-area-inset-top')&&css.includes('safe-area-inset-bottom'));
assert(css.includes('repeat(2,minmax(0,1fr))'));
assert(css.includes('rp-fullscreen.shared-result-surface'));
const rel=fs.readFileSync('index.html','utf8').match(/name="fitnesslab-version" content="2\.31\.00-RC(\d+)(?:\.(\d+)(?:\.\d+)*)?(-DEV)?"/);
assert(rel && (Number(rel[1])>55 || Number(rel[1])===55 && Number(rel[2])>=4));
require('./version-contract-test-helper.cjs').checkVersion();
const resume='fitnesslab-reaction-resume-v1',history='fitnesslab-football-reaction-v1';
const names=['Reaktionssprint','Reaktive Agilität','Abbremsen & Beschleunigen','Reaktion mit Ball','Ballannahme & Mitnahme','Orientierung & Bewegung'];
function test({idx=0,done=true,seconds=100,fail=false}={}){
 let now=1000,tick,homeClicks=0,savedFeedback=0,failWrite=fail;
 class E{
   constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.attributes={};this.className='';this.hidden=false;
     this.classList={add:(...v)=>{this.className=[...new Set([...this.className.split(/\s+/).filter(Boolean),...v])].join(' ')},remove:(...v)=>{this.className=this.className.split(/\s+/).filter(x=>!v.includes(x)).join(' ')}};
   }
   append(...x){this.children.push(...x)} replaceChildren(){this.children=[]} setAttribute(k,v){this.attributes[k]=v} focus(){this.focused=true}
   querySelector(s){return s.includes('h2')?heading:s.includes('redesign-back')?nav:null}
 }
 const root=new E('root'),tr=new E('training'),heading=new E('h2'),nav=new E('button'),audio={checked:true};
 const walk=e=>[e,...e.children.flatMap(walk)];const find=(pred)=>walk(root).find(pred);
 const total=idx===3||idx===4?600000:480000;
 const store={[resume]:JSON.stringify({idx,started:'2026-12-25T10:00:00Z',count:0,durationMs:total,warmMs:0,remaining:total-seconds*1000})};
 const document={hidden:false,createElement:t=>new E(t),createElementNS:(_,t)=>new E(t),getElementById:id=>({'mode-reaction':root,training:tr,fitnessAudio:audio}[id]||find(e=>e.id===id)),addEventListener(){},querySelector:s=>s==='[data-tab=home]'?{click(){homeClicks++}}:null};
 const window={scrollTo(){},speechSynthesis:{},FitnessVoice:{say(){},cancel(){}},addEventListener(){}};
 const localStorage={getItem:k=>store[k]||null,setItem:(k,v)=>{if(k===history&&failWrite)throw Error('blocked');store[k]=v},removeItem:k=>delete store[k]};
 const context=vm.createContext({document,window,localStorage,state:'idle',performance:{now:()=>now},setInterval:f=>(tick=f,1),clearInterval(){},clearTimeout(){},matchMedia:()=>({matches:true}),TrainingMode:{clock:s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),confirmEnd:fn=>fn()},SessionFeedback:{prompt(record,persist,finish){savedFeedback++;record.sessionEffort=3;failWrite=false;assert(persist());finish()}},alert(){throw Error('unexpected alert')}});
 vm.runInContext(resultUI,context);vm.runInContext(reaction,context);window.resetReactionPrograms();
 find(e=>e.tag==='button'&&e.textContent==='Training fortsetzen').onclick();
 if(done){document.getElementById('rp-pause').onclick();now+=total-seconds*1000;tick()}else document.getElementById('rp-stop').onclick();
 const panel=document.getElementById('reaction-programs');assert(panel.className.includes('shared-result-surface'));
 const h=panel.children.find(e=>e.tag==='h2');assert.equal(h.textContent,done?'Training geschafft!':'Training vorzeitig beendet');assert(h.focused);assert.equal(panel.scrollTop,0);
 assert.equal(panel.children.filter(e=>e.className==='result-crest').length,1);
 assert.equal(find(e=>e.className==='rp-result-program').textContent,names[idx]);
 const metrics=find(e=>e.className.includes('shared-result-metrics'));assert.equal(metrics.children.length,2);
 assert.equal(metrics.children[0].children[0].children[0].textContent,done?context.TrainingMode.clock(total/1000):context.TrainingMode.clock(seconds));
 assert.equal(metrics.children[1].children[0].children[0].textContent,'0'); // no fabricated performance measurement
 const status=panel.children[2];const eligible=done||seconds>=60;
 assert.equal(status.textContent,fail?'Speicherung fehlgeschlagen.':!eligible?'Unter 1 Min. · nicht gespeichert.':'');
 assert.equal(status.hidden,eligible&&!fail);
 assert(!store[resume]);
 if(eligible&&!fail){assert.equal(JSON.parse(store[history]).length,1);assert.equal(JSON.parse(store[history])[0].status,done?'completed':'aborted')}
 else assert(!store[history]);
 find(e=>e.className.includes('shared-result-action')).onclick();
 assert.equal(savedFeedback,eligible?1:0);assert.equal(homeClicks,1);
 if(eligible){assert.equal(JSON.parse(store[history]).length,1);assert.equal(JSON.parse(store[history])[0].sessionEffort,3)}
 assert(!panel.className.includes('shared-result-surface'));
}
for(let idx=0;idx<6;idx++)test({idx});
test({done:false,seconds:20});test({done:false,seconds:100});test({done:true,fail:true});
console.log('PASS 9 result flows: 6 completed programs, short/eligible abort, failed persistence and retry; shared crest, real metrics, feedback, home navigation');
