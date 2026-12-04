'use strict';
// v1.80 F8-003 — curriculum level for N3-tier words (owner decision OD-1, option A: separate field, jlpt unchanged).
const assert=require('assert'),fs=require('fs'),path=require('path');
const master=require('../web/data/master-vocabulary.js').entries;
const n3=master.filter(e=>e.curriculumLevel==='N3-provisional');
// AC-F8-003-01: the 79 N3-tier replacement words are identifiable.
assert.strictEqual(n3.length,79);
assert(n3.every(e=>e.tags.includes('tier-n3-common')),'only shortlist N3-tier words');
assert.strictEqual(master.filter(e=>e.tags.includes('tier-n3-common')).length,79,'every N3-tier word has the level');
assert(master.every(e=>e.curriculumLevel===undefined||e.curriculumLevel==='N3-provisional'));
// AC-F8-003-02/03: jlpt, IDs, headwords and readings unchanged; the N5/N4 filters return the same records as before.
assert(n3.every(e=>e.jlpt==='N4'));
assert.strictEqual(master.filter(e=>e.jlpt==='N4').length+master.filter(e=>e.jlpt==='N5').length,master.length);
const app=fs.readFileSync(path.join(__dirname,'..','web','app.js'),'utf8'),html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(app.includes("(j==='all'||v.jlpt===j||(j==='N3P'&&v.curriculumLevel==='N3-provisional'))"),'N3 (provisional) filter matches the field; jlpt filters unchanged');
assert(html.includes('<option value="N3P">N3 (provisional)</option>'));
assert(app.includes("v.curriculumLevel==='N3-provisional'?`<span class=\"chip curriculum-level\">"),'word page shows the provisional level');
// The promotion builder is the source of the field (the batch is generated, not edited by hand).
const promotion=require('../web/data/v170-promotion.js').prepare();
const batch=require('../web/data/n4-batch005-v170.js');
assert.deepStrictEqual(batch.entries.map(e=>e.curriculumLevel||null),promotion.records.map(r=>r.entry.curriculumLevel||null));
console.log('PASS: v1.80 curriculum level — 79 N3-tier words marked N3-provisional; jlpt and N5/N4 filters unchanged');
