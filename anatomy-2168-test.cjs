const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync('fitness.js','utf8').split('(()=>')[0];
function node(){return {children:[],append(...x){this.children.push(...x)},setAttribute(){}}}
const ctx=vm.createContext({document:{createElement:node,createTextNode:s=>s},parent:node()});vm.runInContext(src,ctx);const d=vm.runInContext('mountAnatomyLegend(parent)',ctx);assert.equal(d.children.length,6);assert.equal(d.children[2].children[1],'Rot – Hauptmuskulatur');assert.equal(d.children[3].children[1],'Orange – Unterstützend');assert.equal(d.children[4].children[1],'Blau – Dehnung / Mobilisation');assert(fs.readFileSync('adaptive-ui.js','utf8').includes('mountAnatomyLegend(anatomy)'));console.log('Anatomy legend checks passed');
