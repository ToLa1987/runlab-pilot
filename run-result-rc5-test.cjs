const assert=require('node:assert/strict'),fs=require('node:fs');require('./result-ui.js');
const add=(tag,text,parent)=>{const n={tag,text,children:[],attrs:{},setAttribute(k,v){this.attrs[k]=v}};parent.children.push(n);return n};
const rows=[['Laufzeit','00:23'],['Distanz','0,00 km'],['Ø Lauftempo','–'],['Ø Geschwindigkeit','–']];
assert.equal(FitnessResultUI.metrics(add,{children:[]},rows,{showUnavailable:true}).children.length,4);
assert.equal(FitnessResultUI.metrics(add,{children:[]},rows).children.length,2);
const app=fs.readFileSync('app.js','utf8');assert(app.includes('{showUnavailable:true}'));assert(app.includes('Keine gültige GPS-Strecke aufgezeichnet.'));assert(app.includes('RouteMap.mount(map,record.points'));assert(app.includes('FitnessResultUI.celebrate(add,card'));assert(app.includes('(now-start)/3000'));
const css=fs.readFileSync('fitnesslab.css','utf8');assert(css.includes('clamp(18px,5.7vw,25px)'));assert(css.includes('#run-finish-card .fl-result-map>:is(svg,.fl-vector-basemap)'));
console.log('RC4/RC5 pocket and result guards passed');
