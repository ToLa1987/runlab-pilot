const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict');
const S=n=>fs.readFileSync(n,'utf8');
class Element{constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.dataset={};this.hidden=false;this.attrs={};this.style={};this.classList={add(){}};this.textContent='';}
 append(...nodes){this.children.push(...nodes)} prepend(...nodes){this.children.unshift(...nodes)} before(node){this.beforeNode=node}
 replaceChildren(){this.children=[]} setAttribute(k,v){this.attrs[k]=v} querySelector(){return null} closest(){return this.host||null}}
const document={createElement:t=>new Element(t)};
const source=S('fitness.js').split('(()=>{const root=')[0];
const lib=vm.runInNewContext(source+';({rows:fitnessExercises,guides:fitnessQuickGuides,path:fitnessImagePath,mount:mountFitnessQuickGuide,thumb:mountFitnessPlanThumb})',{document});
const Media=require('./exercise-media');
A.equal(lib.rows.length,120);A.equal(Object.keys(lib.guides).length,120);
for(const [i,e] of lib.rows.entries()){
 A.equal(e[0],'FIT-'+String(i+1).padStart(3,'0'));
 const g=lib.guides[e[0]];A.equal(g.length,3);A(g.every(x=>typeof x==='string'&&x.trim().length>4));
 A(fs.existsSync(lib.path(e)));A(fs.existsSync(Media.get(e[0])));
 const parent=new Element('section');const list=lib.mount(parent,e);
 A.equal(list.children.length,3);A.equal(list.children.map(x=>x.textContent).join('|'),g.join('|'));
 A.equal(parent.children[1].textContent,e[5]);const t=new Element('div');lib.thumb(t,e);A.equal(t.children[0].src,lib.path(e));A.equal(t.children[0].alt,'');
}
for(const id of ['FIT-045','FIT-084','FIT-091','FIT-093','FIT-094'])A.match(lib.guides[id].join(' '),/3/);
A.match(lib.guides['FIT-046'].join(' '),/30 cm/);A.match(lib.guides['FIT-075'].join(' '),/5 s/);
const own=S('own-training-ui.js');const group=vm.runInNewContext(own.slice(own.indexOf('function groupRows('),own.indexOf('function fmt('))+';groupRows');
const programs=require('./programs.js');let grouped=0;
for(const p of programs){const rows=p.steps.map(x=>({id:x.id||'',name:x.name,seconds:x.seconds||0,reps:x.reps||0}));const g=group(rows);
 A.equal(JSON.stringify([...g.warm,...g.work,...g.cool]),JSON.stringify(rows),p.id);
 A(g.warm.every(x=>!x.id));A(g.cool.every(x=>!x.id));A.equal(g.work.filter(x=>x.id).length,rows.filter(x=>x.id).length,p.id);grouped++;
}
const E={};for(const id of ['ci-setup','ci-preview','ci-start-bar','ci-back','ci-start'])E[id]=new Element('div');
const host=new Element('details');E['ci-preview'].host=host;
E['ci-preview'].children=[Object.assign(new Element('li'),{dataset:{exerciseId:'FIT-001',stepName:'Liegestütze',seconds:'0',reps:'5'},textContent:'Liegestütze · 5 Wdh.'})];
const observers=[];vm.runInNewContext(own,{document:{...document,getElementById:id=>E[id]},MutationObserver:class{constructor(f){this.f=f;observers.push(this)}observe(){}},fitnessExercises:lib.rows,mountFitnessPlanThumb:lib.thumb});
const phase=host.beforeNode;A(!phase.hidden);A.equal(phase.children.length,1);A.equal(phase.children[0].children[0].children[0].textContent,'Hauptteil');host.hidden=true;observers[1].f();A(phase.hidden);host.hidden=false;observers[1].f();A(!phase.hidden);
const R=require('./clean-run'),P=require('./run-programs');let plans=0;
for(const p of P.list)for(let level=0;level<4;level++){
 const plan=R.plan(p,level);const blocks=R.previewBlocks(plan);A(blocks.length>0);
 const phases=plan.phases.filter(x=>x.unit!=='confirm'&&!x.optionalWarmup);
 if(p.id==='RL-P023'){A.equal(blocks[0].count,null);A.equal(blocks[0].items.map(x=>x.dose).join('/'),'30 s/15 s');}
 else{
  const expanded=blocks.flatMap(b=>Array.from({length:b.count},()=>b.items).flat());
  A.equal(expanded.length,phases.length,p.id);
  for(let i=0;i<phases.length;i++){
   const x=expanded[i];A(x.label&&x.dose);
   const sprint=/auf signal (\d+) meter.*sprinten/i.exec(phases[i].speech);
   A.equal(x.dose,sprint?sprint[1]+' m':R.phaseTime(phases[i]),p.id);
   if(x.imageId)A(lib.rows.some(e=>e[0]===x.imageId));
  }
 }
 plans++;
}
const stand=R.previewPhase({unit:'seconds',value:30,speech:'Aufrecht stehen, Bauch sanft anspannen und ruhig atmen'});A.equal(stand.imageId,null);
require('./version-contract-test-helper.cjs').checkVersion();
A(S('fitness.js').includes("Genaue Anleitung & Trainingswissen"));A(S('adaptive-ui.js').includes("Vollständige Ausführung"));
A(S('fitnesslab.css').includes('.exercise-visual :is(img,video)[hidden]'));
console.log('PASS 120 exercise guides / 120 image and video references; '+grouped+' circuit plans, '+plans+' running variants, hidden plan toggles, sprint/IFT labels and safety text.');
