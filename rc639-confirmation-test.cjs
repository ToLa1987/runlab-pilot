const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
let dialogs=[];
class El {
 constructor(tag){this.tag=tag;this.children=[];this.open=false;this.events={};}
 setAttribute(k,v){this[k]=v} append(...c){this.children.push(...c)} addEventListener(k,f){this.events[k]=f} showModal(){this.open=true} close(){this.open=false;this.events.close?.()} focus(){} remove(){dialogs=dialogs.filter(d=>d!==this)}
}
const document={createElement:t=>new El(t),querySelector:()=>dialogs.find(x=>x.open),body:{append:d=>dialogs.push(d),classList:{toggle(){}}},getElementById:()=>null};
const sandbox={document,window:{},setInterval(){}};
vm.runInNewContext(fs.readFileSync('training-mode.js','utf8'),sandbox);
const T=sandbox.window.TrainingMode;let count=0;
T.confirmEnd(()=>count++);T.confirmEnd(()=>count++);assert.equal(dialogs.length,1);
let d=dialogs[0];assert.equal(d.children[2].type,'button');d.children[2].onclick();assert.equal(count,0);assert.equal(dialogs.length,0);
T.confirmEnd(()=>count++);d=dialogs[0];d.children[3].onclick();d.children[3].onclick();assert.equal(count,1);
T.confirmSafety('Sicherheit',()=>count++);T.confirmSafety('Sicherheit',()=>count++);assert.equal(dialogs.length,1);d=dialogs[0];assert.equal(d.children[1].textContent,'Sicherheit');d.children[2].onclick();assert.equal(count,1);
T.confirmSafety('Sicherheit',()=>count++);d=dialogs[0];d.children[3].onclick();d.children[3].onclick();assert.equal(count,2);assert.equal(dialogs.length,0);
assert.match(fs.readFileSync('football-analysis-ui.js','utf8'),/else window\.alert\('Sicherheitsabfrage nicht verfügbar/);
require('./version-contract-test-helper.cjs').checkVersion();
console.log('RC63.9: confirmation, cancel, repeat click, fail-closed safety and cache version checks passed');
