const assert=require('node:assert/strict'),fs=require('node:fs');const s=fs.readFileSync('clean-evaluation-ui.js','utf8');assert(!s.includes("el('button','Eintrag löschen'"));assert(!s.includes("FeatureHelp.create('progress')"));assert(s.includes('← Auswertungen'));assert(s.includes("nav.addEventListener('touchend'"));assert(s.includes('prev.onclick=()=>move(-1)'));assert(s.includes('next.onclick=()=>move(1)'));assert(s.includes("section='Leistungsentwicklung';page='Lauftraining'"));assert(s.includes('if(t.last===null)continue'));assert(s.includes('CleanEvaluation.trainingDays'));console.log('Compact evaluation structure passed');

{
  const {runInNewContext}=require('node:vm');
  const start=s.indexOf('function chart(');
  const end=s.indexOf('window.testAccess=',start);
  const node=tag=>({tag,children:[],append(child){this.children.push(child);},setAttribute(key,value){this[key]=value;}});
  const scope={document:{createElementNS:(_,tag)=>node(tag)},CleanEvaluation:require('./clean-evaluation.js'),el(tag,text,parent){const child=node(tag);child.textContent=text;parent.append(child);return child;}};
  runInNewContext(s.slice(start,end),scope);
  const samples=[{date:'2026-12-01',value:8},{date:'2026-12-14',value:12}];
  for(const size of [0,1,2]){
    const parent=node('div');
    scope.chart(samples.slice(0,size),'Liegestütze · Wiederholungen',parent);
    const svg=parent.children[0];
    assert.equal(svg.children.filter(child=>child.tag==='circle').length,size);
    assert.equal(svg.children.filter(child=>child.tag==='polyline').length,size===2?1:0);
    assert.equal(svg['aria-label'],'Liegestütze · Wiederholungen');
    assert.equal(svg.children.filter(child=>child.tag==='text').length,4+size);
  }
  console.log('Test diagram: empty, baseline and comparison checked');
}
