'use strict';
// v2.50 F25-005: complete-entry drafts and V250 review sheets (AC-F25-005-03).
const assert=require('assert');
const sel=require('../web/data/v250-selection.js').prepare();
const draftsMod=require('../web/data/v250-drafts.js'),drafts=draftsMod.prepare(),checks=draftsMod.checks();
const master=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V005250');
const hira=s=>String(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));

// Every selected word is drafted once, in selection order, and passes the shared blocking checks against Master
// V000001–V005250 (the F25-002 verb classes included).
assert.strictEqual(draftsMod.LAST_MASTER,'V005250');
assert.strictEqual(drafts.draftedCount,sel.selectedCount);assert.strictEqual(drafts.draftedCount,490);
assert.deepStrictEqual(drafts.drafts.map(d=>d.entryId),sel.selected.map(s=>s.entryId));
assert.strictEqual(checks.blocked,0,JSON.stringify(checks.results.filter(x=>x.blocked)));
assert.deepStrictEqual(checks.counts,{BASIC_LEVEL_GAP:54,SAME_KANA_MASTER:39,SAME_KANA_NEW:4});
for(const d of drafts.drafts){
 assert(/^[a-z' -]+$/.test(d.romaji),d.headword);assert.strictEqual(d.romaji,draftsMod.romaji(d.kana));
 const k=hira(d.kana);assert(!master.some(e=>e.japanese===d.headword&&hira(e.kana)===k),'not a Master word: '+d.headword);
 assert(!/ として/.test(d.example.japanese),'として without a space: '+d.headword);
 assert(d.aiDrafted&&d.drafter.model==='claude-opus-5-5'&&d.draftSource==='V250_CLAUDE_DRAFT');
}
const by=h=>drafts.drafts.find(d=>d.headword===h);
assert.deepStrictEqual(['連れて行く','連れてくる','やってくる','なさる','恋する'].map(h=>[by(h).pos,by(h).recordedFromV240]),
 [['V1',true],['V3',true],['V3',true],['V1',true],['V3',true]]);
assert.strictEqual(drafts.drafts.filter(d=>d.carriedFromV240).length,84);
assert.strictEqual(drafts.learnerFacing,false);

// Sheets: the shared pipeline with the v2.20/v2.40 extra columns; 13 sheets, the last with 10 rows.
const sheets=require('../web/data/v250-review-sheets.js');
assert.strictEqual(sheets.MAX_SHEETS,13);
assert.deepStrictEqual(sheets.COLUMNS.slice(14,17),['alternate_spelling','headword_note','level_reason']);
assert.strictEqual(sheets.buildSheet(13).rows.length,10);
// Issued sheets are never rewritten: each still matches the current drafts.
const fs=require('fs'),path=require('path'),parse=require('../web/data/v170-owner-ratification.js').parseCsv;
const dir=path.join(__dirname,'..','docs','reviews','owner-sheets');let issued=0;
for(const f of fs.readdirSync(dir).filter(f=>/^V250-REVIEW-SHEET-\d{3}\.csv$/.test(f))){
 const n=Number(f.slice(-7,-4)),t=parse(fs.readFileSync(path.join(dir,f),'utf8')),col=t[0].indexOf('snapshot');
 assert.deepStrictEqual(sheets.buildSheet(n).rows.map(x=>x.snapshot),t.slice(1).filter(x=>x.length>1).map(x=>x[col]),f);issued++;
}
assert.strictEqual(issued,13);
// Nothing is accepted yet: the effective entries are empty and promotion is not possible.
const eff=require('../web/data/v250-effective-entries.js').prepare();
assert.strictEqual(eff.accepted,0);
console.log('v2.50 drafts: '+drafts.draftedCount+' drafted, '+checks.blocked+' blocked; '+issued+' sheets issued');
