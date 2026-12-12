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
// The issued sheet (owner decisions blanked) matches the module, apart from the two rows the owner corrected (恋する).
const blank=t=>{const x=ratification.parseCsv(t),h=x[0];return x.map((r,i)=>i?r.map((c,j)=>['owner_decision','owner_note'].includes(h[j])?'':c):r);};
const corrected=new Set(['恋する:paradigm','恋する:CF010']);
const ours=blank(csv),theirs=blank(issued);assert.strictEqual(ours.length,theirs.length);
ours.forEach((r,i)=>{if(i&&corrected.has(r[3]))return;assert.deepStrictEqual(r,theirs[i],'sheet row '+i);});
assert.strictEqual(review.status(store).open,true);assert.deepStrictEqual(review.acceptedOverrides(store),{});
// Import refusals.
// Refusals and synthetic imports use a fresh export as sheet 002, so the owner's sheet-001 dispositions do not apply.
const fresh=ratification.toCsv(review.prepareSheet({number:2,source:store}),review.COLUMNS);
const table=ratification.parseCsv(fresh),hdr=table[0],ix=c=>hdr.indexOf(c);
const fill=(f)=>{const t=table.map(r=>r.slice());f(t);return ratification.toCsv({rows:t.slice(1).map(r=>Object.fromEntries(hdr.map((c,j)=>[c,r[j]])))},review.COLUMNS);};
assert.throws(()=>review.importSheet(fill(t=>{t[1][ix('owner_decision')]='yes';}),{reviewDate:'2026-12-12',source:store}),/ambiguous/);
assert.throws(()=>review.importSheet(fill(t=>{t[1][ix('owner_decision')]='REVISE';}),{reviewDate:'2026-12-12',source:store}),/REVISE needs owner_note/);
assert.throws(()=>review.importSheet(fill(t=>{t[1][ix('snapshot')]='sha256:0';t[1][ix('owner_decision')]='ACCEPT';}),{reviewDate:'2026-12-12',source:store}),/changed since export/);
assert.throws(()=>review.importSheet(fresh,{reviewDate:'12/12',source:store}),/Review date/);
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
// Returned 2026-12-12: 34 ACCEPT, every note disposed; all rows confirmed; the applicability block matches the decisions.
const live=JSON.parse(fs.readFileSync(review.STORE,'utf8'));
assert.strictEqual(live.decisions.length,34);assert(live.decisions.every(e=>e.decision==='ACCEPT'&&e.ownerNote));
assert.deepStrictEqual(review.status(live),{listed:34,confirmed:34,pending:0,open:false});
for(const e of live.decisions)assert(review.NOTE_DISPOSITIONS.has(e.sheetId+':'+e.item),e.item+' disposed');
const lo=review.acceptedOverrides(live);
assert.deepStrictEqual(lo['恋する'].CF010.slice(0,1),['applicable']);assert(/恋できる/.test(lo['恋する'].CF010[3]));
assert(/お越しになれる/.test(lo['いらっしゃる'].CF010[1]));
const block=require('../scripts/v250-conjugation-sheet.js').renderOverrides(lo);
assert(fs.readFileSync(path.join(__dirname,'..','web','conjugation-applicability.js'),'utf8').includes(block),'run node scripts/v250-conjugation-sheet.js apply');
console.log('PASS: V250-CONJUGATION-SHEET-001 (34 rows) imported: 34 ACCEPT, notes disposed, 恋できる corrected, 26 owner-confirmed applicability overrides applied');
