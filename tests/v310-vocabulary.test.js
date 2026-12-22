'use strict';
// v3.10 F31-005 — news1-only everyday words: candidates, pre-screen and selection (AC-F31-005-01..02).
const assert=require('assert');
const cand=require('../web/data/v310-candidates.js').prepare(),sel=require('../web/data/v310-selection.js').prepare();
const M=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V006557'); // Master before the v3.10 words
// All 3,241 news1-only rows are accounted for: 6 are Master words, 83 are screened by rule, 3,152 are judged.
assert.deepStrictEqual(cand.counts,{group:3241,masterSpelling:2,masterEntry:4,masterKanaWritten:0,numeral:13,function:0,fragment:0,compound:25,news:45,candidates:3152});
assert(cand.candidates.every(c=>c.priority.includes('news1')&&!c.priority.some(p=>/^(spec1|spec2|gai1|news2)$/.test(p))));
// The NEWS rule (～者, ～案, ～化, ～省, ～庁, ～相) only screens: a screened row can be rescued with its code.
assert(cand.prescreened.filter(c=>c.rule==='NEWS').every(c=>/[者案化省庁相]$/.test(c.japanese)));
assert.deepStrictEqual(sel.selected.filter(p=>p.rescuedFrom).map(p=>[p.headword,p.rescuedFrom]),[['人気者','COMPOUND'],['説明書','COMPOUND'],['婚約者','COMPOUND']]);
// Every judged row has a code; every S row is selected; nothing selected is already a Master word.
assert.strictEqual(sel.judgedCount,3152);assert.strictEqual(sel.selectedCount+sel.skipped.length,3152+3);
assert.strictEqual(sel.selectedCount,286);assert(sel.selectedCount>=123&&sel.selectedCount<=288,'within the requirement range');
assert.deepStrictEqual(sel.levels,{N3:284,N4:2});
const spell=new Set(M.flatMap(e=>[e.japanese,...(e.alsoWritten||[]),...(e.searchSpellings||[])]));
for(const p of sel.selected)assert(!spell.has(p.headword)&&!spell.has(p.sourceSpelling),p.headword);
assert(sel.selected.every(p=>!p.searchSpelling)&&sel.selected.filter(p=>p.headwordRule==='KANA_HEADWORD_OD3').every(p=>p.alternateSpelling));
assert(!sel.promotionAllowed&&!sel.learnerFacing&&!sel.reviewPerformed);
// Drafts: one complete entry per selected word, AI-drafted, none blocked by the shared v1.90 checks.
const drafts=require('../web/data/v310-drafts.js'),dp=drafts.prepare(),dc=drafts.checks();
assert.strictEqual(dp.draftedCount,286);assert.strictEqual(dc.blocked,0);
assert.deepStrictEqual(dc.counts,{SAME_KANA_MASTER:6,BASIC_LEVEL_GAP:2,SAME_KANA_NEW:2});
for(const d of dp.drafts){assert(d.aiDrafted&&d.drafter.model==='claude-opus-5-5',d.headword);if(d.pos==='N')assert(d.example.japanese.includes(d.headword),'example uses the headword: '+d.headword);
 assert(!/[぀-ヿ一-鿿]/.test(d.meanings.en),'no Japanese in the English gloss: '+d.headword);}
// 手取り (Source006 row read てとり, a sumo term) is not selected; partner words avoid assuming a gender (婚約者).
assert(!sel.selected.some(p=>p.headword==='手取り'));assert(dp.drafts.find(d=>d.headword==='婚約者').meanings.en.startsWith('fiancé(e)'));
// Review sheets: 8 sheets of 40 (the last holds 6) in selection order; no decisions before the owner returns them.
const fs=require('fs'),path=require('path'),rat=require('../web/data/v170-owner-ratification.js'),sheets=require('../web/data/v310-review-sheets.js');
const ids=[];for(let n=1;n<=8;n++){const t=rat.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs/reviews/owner-sheets/V310-REVIEW-SHEET-00'+n+'.csv'),'utf8'));
 assert.strictEqual(t.length-1,n<8?40:6);const h=t[0].indexOf('headword');for(const c of t.slice(1))ids.push(c[h]);}
assert.deepStrictEqual(ids,dp.drafts.map(d=>d.headword));
// 2026-12-22: all 8 sheets returned, 286 ACCEPT with notes. The 81 field corrections in REVIEW are the owner's text as given.
const store=sheets.readStore();assert.strictEqual(store.decisions.length,286);assert(store.decisions.every(e=>e.decision==='ACCEPT'&&e.ownerNote));
const notes=require('../web/data/v310-owner-note-revisions.js'),byRef=new Map(store.decisions.map(e=>[e.sheetId+'#'+e.sheetRow,e.ownerNote]));
assert.strictEqual(Object.keys(notes.REVIEW).length,81);
for(const [ref,f] of Object.entries(notes.REVIEW))for(const v of Object.values(f))assert(byRef.get(ref).includes(v),'owner wording as given: '+ref);
const eff=require('../web/data/v310-effective-entries.js').prepare();
assert.deepStrictEqual([eff.accepted,eff.revisedByNote,eff.checks.blocked],[286,81,0]);
for(const [ref,f] of Object.entries(notes.REVIEW)){const d=eff.entries.find(x=>'V310-REVIEW-SHEET-00'+Math.ceil(x.order/40)+'#'+((x.order-1)%40+1)===ref);
 if(f.exZh)assert.strictEqual(d.example['zh-TW'],f.exZh,ref);if(f.en)assert.strictEqual(d.meanings.en,f.en,ref);}
// Changes Claude interpreted, and the 一覧 waiver, wait for V310-VOCAB-CONFIRM-SHEET-001 (5 rows).
assert.deepStrictEqual(notes.CONFIRM.map(c=>c.ref.replace('V310-REVIEW-SHEET-','')),['005#1','006#12','002#39','007#19','008#3']);
const cs=require('../web/data/v310-confirm-sheets.js');
// 2026-12-22: V310-VOCAB-CONFIRM-SHEET-001 returned, all 5 ACCEPT; every change applies.
assert.deepStrictEqual(cs.readStore().decisions.map(e=>e.sheetId+' '+e.decision),Array(5).fill('V310-VOCAB-CONFIRM-SHEET-001 ACCEPT'));{const done=new Set(cs.readStore().decisions.map(e=>e.sourceRef));assert(eff.confirmPending.every(r=>done.has(r)),'nothing awaits confirmation');}
// The vocabulary confirmations have their own store; v310-owner-confirm-decisions.json keeps the 5 generator rows (V310-CONFIRM-SHEET-001).
assert(cs.storePath().endsWith('v310-owner-vocab-confirm-decisions.json'));
assert.deepStrictEqual([...new Set(require('../web/data/v310-owner-confirm-decisions.json').decisions.map(e=>e.sheetId))],['V310-CONFIRM-SHEET-001']);
{const k=x=>eff.entries.find(e=>e.kana===x);
 assert.deepStrictEqual([k('わりこみ').headword,k('わりこみ').alternateSpelling,k('わりこみ').example.japanese],['割り込み','わりこみ','列に割り込みをしないでください。']);
 assert.deepStrictEqual([k('てごろ').headword,k('てごろ').searchSpelling,k('てごわい').headword,k('てごわい').searchSpelling],['手ごろ','手頃','手ごわい','手強い']);
 assert(k('いちらん').meanings.en.includes('(一覧する)')&&k('にいちゃん').meanings.en.includes('not a polite way to address strangers'));}

console.log('PASS: v3.10 vocabulary: 3,241 news1-only rows, 3,152 judged, 83 screened (45 by the NEWS rule), 286 selected (3 rescued), 286 drafts (0 blocked), 8 review sheets returned (286 ACCEPT, 81 owner corrections), V310-VOCAB-CONFIRM-SHEET-001 accepted (5 changes)');
