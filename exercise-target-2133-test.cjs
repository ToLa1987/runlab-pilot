const assert=require('node:assert/strict'),fs=require('node:fs');
const src=fs.readFileSync('adaptive-ui.js','utf8');
const start=src.indexOf('const target=v+');const end=src.indexOf("const actions=el('div','');",start);
const fragment=src.slice(start,end);assert(start>=0&&end>start);
for(const timed of [true,false])for(const side of [true,false])for(const pilot of [null,{}]){
 const calls=[];const el=(tag,text)=>{const x={tag,text};calls.push(x);return x;};
 new Function('v','r','hint','pilot','el','Adaptive','id','db',fragment)(20,{timed,side},'Hinweis',pilot,el,{counting:()=> 'Zählweise',confirmedHistory:()=>[]},'FIT-001',{sessions:[]});
 assert.equal(calls[0].text,'20'+(timed?' Sekunden':' Wiederholungen')+(side?' je Seite':''));assert.equal(calls[0].className,'exercise-target');
}
console.log('Eight target display combinations passed');
