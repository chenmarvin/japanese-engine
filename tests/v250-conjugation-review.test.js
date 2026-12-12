'use strict';
// v2.50 V250-CONJUGATION-SHEET-001: rows, reproducible sheet, import refusals, and accepted applicability overrides.
const assert=require('assert'),fs=require('fs'),path=require('path');
const review=require('../web/data/v250-conjugation-review.js'),ratification=require('../web/data/v170-owner-ratification.js');
const rows=review.rows();
assert.strictEqual(rows.length,34);
assert.deepStrictEqual(['A','B','C'].map(s=>rows.filter(r=>r.section===s).length),[4,4,26]);
// Section C notes are aligned in all three languages, and only restricted / not-applicable are proposed.
for(const r of rows.filter(r=>r.section==='C')){assert(['restricted','not-applicable'].includes(r.state),r.item);assert(r.ja&&r.zh&&r.en,r.item+' notes');}
// Section A shows the corrected forms the engine now gives.
assert(rows[0].proposed.startsWith('いらっしゃいます'));assert(rows[2].proposed.endsWith('ください'));
// The issued sheet is reproducible while nothing is imported.
const store={schema:review.SCHEMA,decisions:[]};
const file=path.join(__dirname,'..','docs','reviews','owner-sheets','V250-CONJUGATION-SHEET-001.csv');
const sheet=review.prepareSheet({number:1,source:store}),csv=ratification.toCsv(sheet,review.COLUMNS);
const issued=fs.readFileSync(file,'utf8');
assert.strictEqual(csv,issued,'V250-CONJUGATION-SHEET-001 matches the module');
assert.strictEqual(review.status(store).open,true);assert.deepStrictEqual(review.acceptedOverrides(store),{});
// Import refusals.
const table=ratification.parseCsv(issued),hdr=table[0],ix=c=>hdr.indexOf(c);
const fill=(f)=>{const t=table.map(r=>r.slice());f(t);return ratification.toCsv({rows:t.slice(1).map(r=>Object.fromEntries(hdr.map((c,j)=>[c,r[j]])))},review.COLUMNS);};
assert.throws(()=>review.importSheet(fill(t=>{t[1][ix('owner_decision')]='yes';}),{reviewDate:'2026-12-12',source:store}),/ambiguous/);
assert.throws(()=>review.importSheet(fill(t=>{t[1][ix('owner_decision')]='REVISE';}),{reviewDate:'2026-12-12',source:store}),/REVISE needs owner_note/);
assert.throws(()=>review.importSheet(fill(t=>{t[1][ix('snapshot')]='sha256:0';t[1][ix('owner_decision')]='ACCEPT';}),{reviewDate:'2026-12-12',source:store}),/changed since export/);
assert.throws(()=>review.importSheet(issued,{reviewDate:'12/12',source:store}),/Review date/);
// A synthetic all-ACCEPT import confirms every row and yields the section C overrides.
const all=review.importSheet(fill(t=>{for(const r of t.slice(1))r[ix('owner_decision')]='ACCEPT';}),{reviewDate:'2026-12-12',source:store});
assert.strictEqual(all.entries.length,34);
const accepted={schema:review.SCHEMA,decisions:all.entries};
assert.strictEqual(review.status(accepted).open,false);
const o=review.acceptedOverrides(accepted);
assert.deepStrictEqual(Object.keys(o).sort(),['いらっしゃる','おっしゃる','くださる','なさる','恋する'].sort());
assert.strictEqual(o['いらっしゃる'].CF011[0],'not-applicable');assert.strictEqual(o['恋する'].CF010[0],'restricted');
// A note holds its row until it is disposed.
const noted=review.importSheet(fill(t=>{t[1][ix('owner_decision')]='ACCEPT';t[1][ix('owner_note')]='Owner: check wording.';}),{reviewDate:'2026-12-12',source:store});
assert.strictEqual(review.status({schema:review.SCHEMA,decisions:noted.entries}).confirmed,0);
// The live store is the issued state until the owner returns the sheet.
assert.deepStrictEqual(JSON.parse(fs.readFileSync(review.STORE,'utf8')).decisions,[]);
console.log('PASS: V250-CONJUGATION-SHEET-001 has 34 rows (A 4, B 4, C 26), is reproducible, refuses unclear imports, and yields overrides only when accepted');
