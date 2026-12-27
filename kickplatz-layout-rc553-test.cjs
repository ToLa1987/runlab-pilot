const fs=require('node:fs'), assert=require('node:assert/strict');
const css=fs.readFileSync('fitnesslab.css','utf8').split('/* RC55.3')[1];
const js=fs.readFileSync('reaction-programs.js','utf8');
assert(css.includes('safe-area-inset-top')&&css.includes('safe-area-inset-bottom'));
assert(css.includes('repeat(2,minmax(0,1fr))'));
assert(css.includes('white-space:normal!important'));
assert(css.includes("content:'';margin-right:0;"));
assert(css.includes('rp-fullscreen:has(#rp-clock)'));
assert(js.includes("textContent='Fortsetzen';document.getElementById('rp-pause').dataset.paused='true'"));
const release=fs.readFileSync('index.html','utf8').match(/name="fitnesslab-version" content="2\.31\.00-RC(\d+)(?:\.(\d+)(?:\.\d+)*)?(-DEV)?"/);
assert(release && (Number(release[1])>55 || Number(release[1])===55 && Number(release[2])>=3));
require('./version-contract-test-helper.cjs').checkVersion();
console.log('PASS RC55.3 scoped layout and version contract');
// Real program code in a minimal DOM model, for each stored training.
const vm=require('node:vm');
for(let idx=0;idx<6;idx++){
  class E{
    constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.classList={add(){},remove(){}};}
    append(...x){this.children.push(...x);}
    replaceChildren(){this.children=[];}
    setAttribute(){}
    querySelector(s){return s.includes('h2')?heading:s.includes('redesign-back')?nav:null;}
  }
  const root=new E('root'),tr=new E('training'),heading=new E('h2'),nav=new E('button');
  const walk=e=>[e,...e.children.flatMap(walk)];
  const audio={checked:true},store={'fitnesslab-reaction-resume-v1':JSON.stringify({idx,started:'2026-12-25T10:00:00Z',count:1,durationMs:480000,warmMs:0,remaining:300000})};
  const document={hidden:false,createElement:t=>new E(t),createElementNS:(_,t)=>new E(t),getElementById:id=>({'mode-reaction':root,training:tr,fitnessAudio:audio}[id]||walk(root).find(e=>e.id===id)),addEventListener(){}};
  const window={scrollTo(){},speechSynthesis:{},FitnessVoice:{say(){},cancel(){}},addEventListener(){}};
  vm.runInNewContext(js,{document,window,state:'idle',performance:{now:()=>1000},setInterval:()=>1,clearInterval(){},clearTimeout(){},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},alert(){throw Error('unexpected alert')}});
  window.resetReactionPrograms();
  walk(root).find(e=>e.tag==='button'&&e.textContent==='Training fortsetzen').onclick();
  const pause=document.getElementById('rp-pause');
  assert.equal(pause.textContent,'Fortsetzen');
  assert.equal(pause.dataset.paused,'true');
  pause.onclick();
  assert.equal(pause.textContent,'Pause');
  assert.equal(pause.dataset.paused,undefined);
}
console.log('PASS 6 stored sessions: correct resume icon state and transition');
