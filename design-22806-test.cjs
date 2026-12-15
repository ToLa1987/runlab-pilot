const fs=require('node:fs'),assert=require('node:assert/strict');
const css=fs.readFileSync('fitnesslab.css','utf8');
assert.match(css,/gap:4px 12px;padding:12px 32px 12px 14px;font-size:16px;line-height:1.35/);
assert.match(css,/\.coach-support-actions button\{min-height:48px;padding:10px 14px;font-size:14px;line-height:1.35\}/);
assert.match(css,/\.library-goals button:has\(\.library-category-symbol\)\{font-size:var\(--fl-menu-size\);line-height:1.35\}/);
assert.match(css,/\.fitness-redesign #profile \.redesign-menu \.profile-menu-item\{min-height:64px;/);
console.log('Shared menu typography and touch targets checked');
