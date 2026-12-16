const a=require('node:assert/strict'),fs=require('fs'),R=require('./route-map.js');
for(const [v,c] of [[null,'#2163a5'],[0,'#2163a5'],[7.99,'#2163a5'],[8,'#35bd78'],[14,'#35bd78'],[14.01,'#f5c542'],[20,'#f5c542'],[20.01,'#ef6262']])a.equal(R.speedColor(v),c);
a.ok(fs.readFileSync('live-route.js','utf8').includes('RouteMap.speedColor(q.velocity)'));
a.ok(fs.readFileSync('route-map.js','utf8').includes('colors&&q.velocity!==null?speedColor(q.velocity)'));
a.ok(fs.readFileSync('route-map.js','utf8').includes('grün 8–14, gelb > 14 bis 20, rot > 20'));
console.log('Shared speed colors and boundaries passed');
