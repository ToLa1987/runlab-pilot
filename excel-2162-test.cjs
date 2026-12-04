const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const catalog = vm.runInNewContext(fs.readFileSync('fitness.js','utf8').split('(()=>')[0]+'; fitnessExercises');
const comparison = JSON.parse(fs.readFileSync('EXCEL-ABGLEICH-2162.json'));
assert.equal(comparison.length,120);
assert.equal(new Set(comparison.map(row => row.id)).size,120);
for (const [index, row] of comparison.entries()) {
  const [id, name, category, benefit, , , measurement] = catalog[index];
  assert.equal(id,row.id);
  assert.equal(id,row.excel.ID);
  assert.equal(name,row.excelName);
  assert.equal(name,row.excel.Übungsname);
  assert.equal(category,row.excel.Kategorie);
  assert.equal(benefit,row.differences['Fußballerischer Nutzen']?.app ?? row.excel['Fußballerischer Nutzen']);
  assert.equal(measurement,row.excel['Messmodus (App)']);
  for (const [field, difference] of Object.entries(row.differences)) {
    assert.equal(difference.excel,row.excel[field]);
    assert.notEqual(difference.app,difference.excel);
  }
  assert.equal(row.differences.Übungsname?.app ?? row.excelName,row.appName);
}
assert.equal(comparison.filter(row => row.appName!==row.excelName).length,21);
console.log('120 FIT-IDs, Excel-Felder und 21 Namensänderungen abgeglichen');
