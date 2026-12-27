const assert=require('node:assert/strict'),fs=require('node:fs');
const src=fs.readFileSync('adaptive-ui.js','utf8');
const start=src.indexOf('const target=v+');const end=src.indexOf("const visual=el('div','');",start);
const fragment=src.slice(start,end);assert(start>=0&&end>start);
for(const timed of [true,false])for(const side of [true,false])for(const pilot of [null,{}]){
 const calls=[];const el=(tag,text)=>{const x={tag,text};calls.push(x);return x;};
 new Function('v','r','hint','pilot','el','Adaptive','id','db','renderedIndex','s',fragment)(20,{timed,side},'Hinweis',pilot,el,{counting:()=> 'Zählweise',confirmedHistory:()=>[]},'FIT-001',{sessions:[]},1,{ids:['FIT-002','FIT-001','FIT-003']});
 assert.equal(calls[0].text,'2/3 · 20'+(timed?' Sek.':' Wdh.')+(side?' je Seite':''));assert.equal(calls[0].className,'exercise-target');
}
console.log('Eight target display combinations passed');
