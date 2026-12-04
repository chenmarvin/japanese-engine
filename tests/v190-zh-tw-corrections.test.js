'use strict';
// v1.90 OD-7 / F9-007 — the 170 placeholder zh-TW meanings (V001001–V001170), corrected through owner-ratified sheets.
const assert=require('assert'),fs=require('fs'),path=require('path');
const corr=require('../web/data/v180-master-corrections.js');
const drafts=require('../web/data/v190-zh-tw-drafts.js').DRAFTS;
const overlay=require('../web/data/v190-zh-tw-corrections.js');
const notes=require('../web/data/v190-owner-note-revisions.js');
const master=require('../web/data/master-vocabulary.js').entries;
const reg=[...corr.registry().values()].filter(c=>c.field==='meaningZhTW');
// AC-F9-007-02: the overlay is exactly the ratified corrections; binding notes replace the proposal.
assert.deepStrictEqual(overlay.byId,Object.fromEntries(reg.map(c=>[c.masterId,c.to]).sort()));
assert.strictEqual(reg.length,170);
assert.strictEqual(reg.filter(c=>c.revisedByNote).length,Object.keys(notes.CORRECTION_ZH).length);
for(const c of reg)assert.strictEqual(c.to,notes.CORRECTION_ZH[c.ref]||drafts[c.masterId],c.ref);
assert.strictEqual(corr.registry().get('V001003|meaningZhTW').to,'塗抹；粉刷；抹上（灰泥）','owner wording for 塗る');
// AC-F9-007-03: no Master record shows a placeholder; batch-003 records show their ratified meaning; nothing else changes.
assert.strictEqual(master.filter(e=>/待審/.test(e.meanings['zh-TW'])).length,0);
for(const e of master.filter(e=>e.id>='V001001'&&e.id<='V001170'))assert.strictEqual(e.meanings['zh-TW'],overlay.byId[e.id]);
// The v1.70 review baseline keeps the historical text its recorded assessments saw.
const base=require('../web/data/v170-master-baseline.js').entries.find(e=>e.id==='V001001');
assert.strictEqual(base.meanings['zh-TW'],'待審：doll; figure');
// Validation: a proposal with kana or a placeholder is refused; sheets cannot be imported twice.
const entry=to=>({sheetId:'V190-CORRECTION-SHEET-009',sheetRow:1,masterId:'V001001',field:'meaningZhTW',from:'待審：doll; figure',to,decision:'ACCEPT',
 reviewerType:'OWNER',reviewerId:'PROJECT_OWNER',reviewDate:'2026-12-04',ownerNote:''});
assert.throws(()=>corr.history({schema:corr.SCHEMA,decisions:[entry('にんぎょう')]}),/Invalid owner correction/);
assert.throws(()=>corr.history({schema:corr.SCHEMA,decisions:[entry('待審：人偶')]}),/Invalid owner correction/);
assert.doesNotThrow(()=>corr.history({schema:corr.SCHEMA,decisions:[entry('人偶')]}));
const csv=fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V190-CORRECTION-SHEET-001.csv'),'utf8');
assert.throws(()=>corr.importSheet(csv,{reviewDate:'2026-12-04'}),/already imported/);
// Browser: the overlay loads before the batch that reads it.
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(html.indexOf('data/v190-zh-tw-corrections.js')>0&&html.indexOf('data/v190-zh-tw-corrections.js')<html.indexOf('data/n4-batch003.js'));
// Review-sheet effective entries: accepted words with binding note revisions still pass every blocking check.
const eff=require('../web/data/v190-effective-entries.js').prepare();
assert.strictEqual(eff.accepted,120);assert.strictEqual(eff.checks.blocked,0);
assert.strictEqual(eff.revisedByNote,Object.keys(notes.REVIEW).length);
const iryou=eff.entries.find(e=>e.headword==='医療');assert.strictEqual(iryou.example.japanese,'この町では医療体制が十分に整っていません。');
assert.strictEqual(eff.entries.find(e=>e.headword==='久々').pos,'N');
// Changes Claude interpreted, and the 真中 identity change, wait on V190-CONFIRM-SHEET-001.
const confirm=require('../web/data/v190-confirm-sheets.js');
assert.deepStrictEqual(notes.CONFIRM.map(c=>c.ref),['V190-CORRECTION-SHEET-003#14','V190-REVIEW-SHEET-001#4','V190-REVIEW-SHEET-002#13','V190-REVIEW-SHEET-003#16']);
const confirmCsv=fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V190-CONFIRM-SHEET-001.csv'),'utf8');
assert.throws(()=>confirm.importSheet(confirmCsv.replace('真中 → 真ん中','真中 → まんなか'),{reviewDate:'2026-12-04',store:{schema:confirm.SCHEMA,decisions:[]}}),/edited or is unknown/);
console.log('PASS: v1.90 zh-TW corrections — 170 ratified ('+reg.filter(c=>c.revisedByNote).length+' in owner wording), no placeholders; '+eff.accepted+' accepted words with '+eff.revisedByNote+' note revisions pass checks');
