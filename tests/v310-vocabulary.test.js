'use strict';
// v3.10 F31-005 — news1-only everyday words: candidates, pre-screen and selection (AC-F31-005-01..02).
const assert=require('assert');
const cand=require('../web/data/v310-candidates.js').prepare(),sel=require('../web/data/v310-selection.js').prepare();
const M=require('../web/data/master-vocabulary.js').entries;
// All 3,241 news1-only rows are accounted for: 6 are Master words, 83 are screened by rule, 3,152 are judged.
assert.deepStrictEqual(cand.counts,{group:3241,masterSpelling:2,masterEntry:4,masterKanaWritten:0,numeral:13,function:0,fragment:0,compound:25,news:45,candidates:3152});
assert(cand.candidates.every(c=>c.priority.includes('news1')&&!c.priority.some(p=>/^(spec1|spec2|gai1|news2)$/.test(p))));
// The NEWS rule (～者, ～案, ～化, ～省, ～庁, ～相) only screens: a screened row can be rescued with its code.
assert(cand.prescreened.filter(c=>c.rule==='NEWS').every(c=>/[者案化省庁相]$/.test(c.japanese)));
assert.deepStrictEqual(sel.selected.filter(p=>p.rescuedFrom).map(p=>[p.headword,p.rescuedFrom]),[['人気者','COMPOUND'],['説明書','COMPOUND'],['婚約者','COMPOUND']]);
// Every judged row has a code; every S row is selected; nothing selected is already a Master word.
assert.strictEqual(sel.judgedCount,3152);assert.strictEqual(sel.selectedCount+sel.skipped.length,3152+3);
assert.strictEqual(sel.selectedCount,287);assert(sel.selectedCount>=123&&sel.selectedCount<=288,'within the requirement range');
assert.deepStrictEqual(sel.levels,{N3:285,N4:2});
const spell=new Set(M.flatMap(e=>[e.japanese,...(e.alsoWritten||[]),...(e.searchSpellings||[])]));
for(const p of sel.selected)assert(!spell.has(p.headword)&&!spell.has(p.sourceSpelling),p.headword);
assert(sel.selected.every(p=>!p.searchSpelling)&&sel.selected.filter(p=>p.headwordRule==='KANA_HEADWORD_OD3').every(p=>p.alternateSpelling));
assert(!sel.promotionAllowed&&!sel.learnerFacing&&!sel.reviewPerformed);
console.log('PASS: v3.10 vocabulary: 3,241 news1-only rows, 3,152 judged, 83 screened (45 by the NEWS rule), 287 selected (3 rescued)');
