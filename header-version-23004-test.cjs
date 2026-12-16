const fs=require('fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8'),css=fs.readFileSync('fitnesslab.css','utf8'),js=fs.readFileSync('update-ui.js','utf8');
const version=html.match(/name="fitnesslab-version" content="([^"]+)"/)[1];
assert.equal(version,'2.31.00-RC5');assert.match(html,/<header class="brand">[^]*?id="app-version"[^]*?<\/header>/);assert.equal((html.match(/id="app-version"/g)||[]).length,1);
assert.match(css,/main>\.brand #app-version\{grid-column:2;grid-row:2;justify-self:end/);
for(const v of [version,'9.8.7']){const badge={textContent:''};vm.runInNewContext(js,{navigator:{},document:{querySelector:()=>({content:v}),getElementById:id=>id==='app-version'?badge:null}});assert.equal(badge.textContent,'V'+v);}
assert.match(fs.readFileSync('redesign-nav.js','utf8'),/version\.className='build-version'/);
console.log('Header placement, unique ID, dynamic version and retained profile version: OK');
