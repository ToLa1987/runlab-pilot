const assert=require('node:assert/strict');
class E {constructor(){this.children=[];this.attrs={};this.style={};this.hidden=false;this.classList={contains:()=>pocket};this.ownerDocument=doc;} append(...elements){for(const e of elements){this.children.push(e);e.parent=this;}} insertBefore(e){this.append(e);} querySelector(){return null;} closest(){return free?this:null;} setAttribute(k,v){this.attrs[k]=v;} removeAttribute(k){delete this.attrs[k];} addEventListener(){} replaceChildren(){this.children=[];} remove(){this.parent.children=this.parent.children.filter(x=>x!==this);}}
let pocket=false,free=false;const doc={hidden:false,createElement:()=>new E(),createElementNS:()=>new E()};const shield=new E(),controls=new E();doc.getElementById=id=>id==='shield'?shield:id==='runControls'?controls:null;global.document=doc;global.window={};global.RouteMap=require('./route-map');global.state='idle';global.points=[];global.MutationObserver=class{observe(){}};const ticks=[];global.setInterval=f=>ticks.push(f);require('./live-route');const tick=()=>ticks.forEach(f=>f());const root=controls.children[0],button=root.children[4].children[1],svg=root.children[0],layer=svg.children[0],path=svg.children[1];assert.equal(root.hidden,true);global.state='running';tick();assert.equal(root.hidden,false);assert.equal(svg.style.display,'none');global.points=[{lat:48.7,lon:9.2,t:1000,segment:0,m:0},{lat:48.701,lon:9.201,t:2000,segment:0,m:100}];tick();assert.match(path.attrs.d,/^M.*L/);assert.equal(svg.children[4].children.length,1);assert.equal(svg.children[4].children[0].attrs.stroke,'#ef6262');assert.ok(layer.children.length>0);button.onclick();assert.equal(layer.children.length,0);button.onclick();assert.ok(layer.children.length>0);const tiles=layer.children.slice();tick();assert.deepEqual(layer.children,tiles);pocket=true;tick();assert.equal(root.hidden,true);global.points.push({...points[1],lat:48.702,t:3000});tick();assert.deepEqual(layer.children,tiles);assert.equal(shield.children[0].children[0].style.display,'');global.state='paused';tick();assert.equal(shield.children[0].children[0].style.display,'');pocket=false;tick();assert.equal(root.hidden,false);global.state='idle';tick();assert.equal(root.hidden,true);assert.equal(layer.children.length,0);assert.equal(shield.children[0].children[0].style.display,'none');free=true;tick();
assert.equal(root.hidden,false,'Freier Lauf zeigt die Streckenfläche vor dem Start');
assert.equal(root.children[1].textContent,'Warte auf GPS-Strecke');
assert.equal(svg.style.display,'none','Kein alter GPS-Pfad vor dem Start');
global.state='running';global.points=[];tick();
assert.equal(root.hidden,false,'Dieselbe Fläche bleibt beim Start sichtbar');
assert.equal(button.hidden,true,'Straßenkarte benötigt zunächst einen GPS-Punkt');
global.points=[{lat:48.7,lon:9.2,t:1000,segment:0,m:0},{lat:48.701,lon:9.201,t:2000,segment:0,m:100}];tick();
assert.match(path.attrs.d,/^M.*L/);assert.equal(svg.children[4].children.length,1);assert.equal(svg.children[4].children[0].attrs.stroke,'#ef6262');
assert.equal(button.hidden,false);
pocket=true;tick();assert.equal(root.hidden,true);
assert.match(shield.children[0].children[0].children[0].attrs.d,/^M.*L/);
pocket=false;tick();assert.equal(root.hidden,false);
global.state='idle';tick();assert.equal(svg.style.display,'none');
console.log('Live route lifecycle OK');
