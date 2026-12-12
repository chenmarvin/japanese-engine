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
// V250-REVIEW-SHEET-001–013 imported 2026-12-12: 490 ACCEPT, each with a note. 47 notes give wording applied as given,
// 18 changes wait for V250-CONFIRM-SHEET-001, and 7 notes are guidance. Until that sheet returns, 仕方がない stays
// blocked (its example check waiver is one of the 18).
const eff=require('../web/data/v250-effective-entries.js').prepare(),notes=require('../web/data/v250-owner-note-revisions.js');
assert.strictEqual(eff.accepted,490);assert.strictEqual(eff.revisedByNote,47);assert.strictEqual(eff.guidance.length,7);
assert.strictEqual(notes.CONFIRM.length,18);assert.strictEqual(new Set(notes.CONFIRM.map(c=>c.ref)).size,18);
const confirmed=require('../web/data/v250-confirm-sheets.js').readStore().decisions.length;
if(!confirmed){assert.deepStrictEqual(eff.checks.results.filter(r=>r.blocked).map(r=>r.headword),['仕方がない']);
 assert.strictEqual(eff.entries.find(e=>e.order===373).headword,'溜める');}
const R=o=>'V250-REVIEW-SHEET-'+String(Math.ceil(o/40)).padStart(3,'0')+'#'+((o-1)%40+1);
// V250-CONFIRM-SHEET-001 imported 2026-12-12: 18 ACCEPT. Every confirmed change applies; nothing is blocked or pending.
assert.strictEqual(confirmed,18);assert.strictEqual(eff.checks.blocked,0);assert(eff.entries.every(e=>!e.pendingConfirmation.length));
const H=h=>eff.entries.find(e=>e.headword===h);
assert.deepStrictEqual([H('もてる').alternateSpelling,H('ためる').alternateSpelling,H('におう').alternateSpelling],['持てる',['貯める','溜める'],['匂う','臭う']]);
assert.deepStrictEqual(['一人一人','すべて','あちこち'].map(h=>H(h).pos),['N','ADV','ADV']);
assert.deepStrictEqual([H('りんご').alternateSpelling,H('りんご').searchSpelling],[null,'林檎']);
assert(!eff.entries.some(e=>['持てる','溜める','匂う'].includes(e.headword)));
// The 仕方がない waiver is narrow (owner note, row 17): only the two named checks, and only for the confirmed example.
const sk=eff.checks.results.find(r=>r.headword==='仕方がない');
assert.deepStrictEqual([...sk.waived],['EXAMPLE_MISSING_WORD','EXAMPLE_READING_MISSING']);assert(sk.flags.includes('BASIC_LEVEL_GAP'));
{const key=require.resolve('../web/data/v250-owner-note-revisions.js'),real=require.cache[key].exports;
 require.cache[key].exports={...real,CONFIRM_REPLY:{[R(183)]:{exJa:'雨なので、仕方がありません。'}}};
 const effKey=require.resolve('../web/data/v250-effective-entries.js');delete require.cache[effKey];
 const r=require('../web/data/v250-effective-entries.js').prepare().checks.results.find(r=>r.headword==='仕方がない');
 assert(r.blocked&&r.flags.includes('EXAMPLE_MISSING_WORD')&&!r.waived,'the waiver does not survive a changed example');
 require.cache[key].exports=real;delete require.cache[effKey];}
// Every owner wording is applied as given.
assert.strictEqual(eff.entries.find(e=>e.order===7).meanings.en,notes.REVIEW[R(7)].en);
assert.strictEqual(eff.entries.find(e=>e.order===239).example.japanese,'玄関で靴を脱いだら、きちんと揃えましょう。');
console.log('v2.50 drafts: '+drafts.draftedCount+' drafted, '+checks.blocked+' blocked; '+issued+' sheets issued');
