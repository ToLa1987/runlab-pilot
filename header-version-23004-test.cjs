require('./version-contract-test-helper.cjs').checkVersion();
const fs=require('fs'),a=require('node:assert/strict');const h=fs.readFileSync('index.html','utf8');a.doesNotMatch(h,/id="app-version"/);a.match(fs.readFileSync('redesign-nav.js','utf8'),/version\.className='build-version'.*fitnesslab-version.*p.append\(version\)/);console.log('Profile-only version OK');
