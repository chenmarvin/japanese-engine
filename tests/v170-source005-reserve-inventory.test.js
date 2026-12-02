'use strict';

// Source005 reserve inventory for v1.70: selection is NOT lexical acceptance.
// This audit does not promote candidates or assign new controlled IDs.
const assert = require('assert');
const base = '../web/data/';
const batches = ['001','002','003','004'].map(n =>
  require(base + 'n4-source005-selection-batch' + n + '.js')
);
const promoted = require(base + 'n4-source005-promotion-330.js');
const master = require(base + 'v170-master-baseline.js');
const selections = batches.flatMap(b => b.selections || b.records || []);
const key = r => JSON.stringify([r.japanese.normalize('NFKC').trim(),r.kana.normalize('NFKC').trim()]);
const promotedKeys = new Set(promoted.mappings.map(key));
const masterKeys = new Set(master.entries.map(key));
const reserve = selections.filter(r => !promotedKeys.has(key(r)));
assert.strictEqual(selections.length,426,'Source005 frozen selection reservoir');
assert.strictEqual(promoted.mappings.length,330,'Frozen promoted cohort');
assert.strictEqual(reserve.length,96,'Source005 unpromoted selection reserve');
assert.strictEqual(new Set(reserve.map(key)).size,reserve.length,'Duplicate reserve surfaces');
assert.ok(reserve.every(r => !promotedKeys.has(key(r))),'Already-promoted selection in reserve');
const collisions = reserve.filter(r => masterKeys.has(key(r)));
const sourceIds = reserve.map(r => r.entryId || r.sourceEntryId);
assert.ok(sourceIds.every(x => typeof x === 'string' && x.length>0),'Missing source entry ID');
const byBatch = batches.map(b => (b.selections || b.records || []).filter(r => !promotedKeys.has(key(r))).length);
assert.strictEqual(byBatch.reduce((a,b)=>a+b,0),reserve.length);
console.log('PASS: v1.70 Source005 reserve inventory: ' + reserve.length +
  ' selected but unpromoted, batch counts=' + byBatch.join('/') +
  ', exact current-Master collisions=' + collisions.length +
  '; none is automatically accepted or promoted');
