const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),sw=fs.readFileSync('sw.js','utf8');
for(const name of ['cloud.js','cloud-config.js','adaptive-sync.js','trainer-adaptive.js','adaptive-sync-ui.js','trainer-adaptive-ui.js']){assert(!html.includes(`src="${name}"`));assert(!sw.includes(`'./${name}'`));assert(fs.existsSync(name));}
const code=fs.readFileSync('app.js','utf8').match(/function tab\(id\)\{.*?\}for\(const b of document.querySelectorAll\('\[data-tab\]'\)\)b.onclick/)[0].split("}for(const b of document.querySelectorAll('[data-tab]'))b.onclick")[0]+'}';
const ids=['home','training','development','profile','coach'];const panels=ids.map(id=>({id,hidden:id!=='home'}));const buttons=ids.map(tab=>({dataset:{tab},selected:tab==='home',setAttribute(k,v){this.selected=v==='true'}}));
const ctx={state:'idle',window:{fitnessBusy:()=>false},document:{querySelectorAll:s=>s==='.panel'?panels:buttons,querySelector:()=>buttons.find(b=>b.selected)}};vm.createContext(ctx);vm.runInContext(code,ctx);
for(const id of ids.slice(0,4)){ctx.tab(id);assert.deepEqual(panels.filter(p=>!p.hidden).map(p=>p.id),[id]);}for(const id of ['coach','unknown']){ctx.tab(id);assert.equal(panels.find(p=>!p.hidden).id,'profile');}ctx.state='paused';ctx.tab('home');assert.equal(panels.find(p=>!p.hidden).id,'profile');ctx.state='idle';ctx.window.fitnessBusy=()=>true;ctx.tab('training');assert.equal(panels.find(p=>!p.hidden).id,'profile');
console.log('Local navigation and dormant cloud modules OK');
