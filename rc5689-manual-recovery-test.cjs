const a=require('node:assert/strict'), F=require('./program-filter'),P=require('./programs'),fs=require('fs');
const now=Date.parse('2026-12-27T12:00:00Z');
for(const context of [{readiness:'rest'},{form:'exhausted'},{circuits:[{started:new Date(now-60000).toISOString(),seconds:300,rpe:8}]},{form:'tired'}]){
 const r=F.manual(P,'Beine',15,{now,...context});a(r.program);a(r.confirmation);a(r.reason.length>0);a.equal(F.adaptive(P,'Beine',15,{now,...context}).program,null);
}
a.equal(F.manual(P,'Beine',15,{now}).confirmation,false);
a.equal(F.manual(P,'Beweglichkeit',5,{now,form:'tired'}).confirmation,false);
const ui=fs.readFileSync('adaptive-ui.js','utf8'),ci=fs.readFileSync('circuit-ui.js','utf8'),extra=fs.readFileSync('program-filter-ui.js','utf8');
a.match(ui,/selected\.readiness==='exhausted'\)[\s\S]*?TrainingMode\.confirmSafety/);
a.match(ci,/if\(selected\.outdoor\|\|selected\.supervised\|\|\(typeof coachWarning==='string'&&coachWarning\)\)/);
a.match(extra,/original\(a.confirmation\?a.reason:''\)/);a.doesNotMatch(extra,/window\.confirm\(a.reason/);
console.log('Manual selections retained; recovery warning visible and uses existing safety dialog.');
const vm=require('node:vm');let dialog,starts=0;
function element(tag){return {tag,children:[],append(...children){this.children.push(...children);},setAttribute(){},addEventListener(n,f){this[n]=f;},showModal(){this.open=true;},close(){this.open=false;this.closeHandler?.();},remove(){this.removed=true;},focus(){this.focused=true;}}}
const document={querySelector(selector){a.equal(selector,"dialog.training-dialog[open]");return dialog?.open?dialog:null;},createElement(tag){const e=element(tag);e.addEventListener=(n,f)=>{if(n==='close')e.closeHandler=f;};return e;},body:{append(d){dialog=d;},classList:{toggle(){}}},getElementById(){return null;}};
const window={};vm.runInNewContext(fs.readFileSync('training-mode.js','utf8'),{document,window,setInterval:()=>0});
const warning=F.manual(P,'Beine',15,{now,form:'exhausted'}).reason;
window.TrainingMode.confirmSafety(warning,()=>starts++);
a.equal(dialog.open,true);a.equal(dialog.children[1].textContent,warning);a.equal(starts,0);a.equal(dialog.children[2].textContent,'Zurück');dialog.children[2].onclick();a.equal(dialog.removed,true);a.equal(starts,0);
window.TrainingMode.confirmSafety(warning,()=>starts++);dialog.children[3].onclick();a.equal(dialog.removed,true);a.equal(starts,1);
console.log('Real safety dialog in DOM model: cancel safe, acceptance invokes start once.');
a.match(fs.readFileSync('index.html','utf8'),/<label for="extra-time">Max\. Dauer<\/label>/);
a.match(extra,/Maximale Trainingsdauer/);a.match(extra,/ProgramFilter\.duration\(p\)/);
