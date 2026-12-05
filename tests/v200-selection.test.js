'use strict';
// v2.00 F20-001 candidate continuation (AC-F20-001-01 .. 04) and F20-002 selection (AC-F20-002-01, 05, 06).
const assert=require('assert');
const source=require('../web/data/v190-source-snapshot-006.js');
const cand=require('../web/data/v200-candidates.js').prepare();
const sel=require('../web/data/v200-selection.js').prepare();
const v190=require('../web/data/v190-selection.js').prepare();
// AC-F20-001-01: Source006 unchanged; same ranking as v1.90.
assert.strictEqual(cand.sourceRecordsSha256,source.recordsSha256);
assert.strictEqual(cand.sourceSnapshotId,source.snapshotId);
// AC-F20-001-04: the v1.90 selection is unchanged.
assert.strictEqual(v190.judgedCount,2000);
assert.strictEqual(v190.selectedCount,1000);
assert.strictEqual(v190.overflow.length,56);
// AC-F20-001-02/03: overflow first, then ranked candidates after the 2,000 judged in v1.90; Master words excluded.
assert.strictEqual(cand.firstIndex,2000);
assert.strictEqual(cand.counts.overflow,56);
assert(cand.ranked.every(r=>r.index>=2000));
const norm=s=>String(s).normalize('NFKC').trim();
const master=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V003000');
assert.strictEqual(master.length,3000);
const keys=new Set(master.map(e=>norm(e.japanese)+'|'+norm(e.kana)));
// AC-F20-002-01/06: deterministic, contiguous judgements; OD-1 target and OD-6 order.
assert.strictEqual(sel.target,750);
assert.strictEqual(sel.selectedCount,750);
assert.strictEqual(sel.remaining,0);
assert.deepStrictEqual(sel.selected.slice(0,56).map(s=>s.entryId),v190.overflow.map(o=>o.entryId),'v1.90 overflow words come first, in order');
assert(sel.selected.slice(56).every(s=>s.origin==='SOURCE006_RANKED'));
assert.deepStrictEqual(sel.selected.map(s=>s.order),Array.from({length:750},(_,i)=>i+1));
assert(sel.overflow.length>=50,'ranked spares for owner REJECT/DEFER (AC-F20-003-04)');
assert.strictEqual(sel.judgedCount,4109);
assert.strictEqual(sel.lastJudgedRank,6109);
assert(sel.skipped.every(s=>sel.selected.every(x=>x.entryId!==s.entryId)));
assert(Object.values(sel.skipCounts).reduce((a,b)=>a+b,0)+sel.selected.length-56+sel.overflow.length===sel.judgedCount);
// AC-F20-002-05: no selected word or spare is already in Master; known same-word spellings are coded M.
for(const s of [...sel.selected,...sel.overflow])assert(!keys.has(norm(s.headword)+'|'+norm(s.kana)),s.headword+' already in Master');
const mCoded=sel.skipped.filter(s=>s.code==='M').map(s=>s.headword).sort();
assert.deepStrictEqual(mCoded,['又は','大分','背','縦','良い','菓子','祭り','弁当','祝い','皿','土産','見舞い','小遣い'].sort());
// A word whose お/ご/御 form is in Master (お弁当, お土産) is the same word: it must be coded M. Pairs that are
// different words are listed with the reason.
const DIFFERENT=Object.freeze({'礼':'bow, etiquette (お礼 = thanks)','飯':'casual めし (ご飯 = ごはん)','袋':'bag (お袋 = mum)',
 '釣り':'fishing (お釣り = change)','得':'profit, gain (お得 = good deal)'});
const heads=new Set(master.map(e=>norm(e.japanese)));
for(const s of [...sel.selected,...sel.overflow])for(const p of ['お','ご','御'])
 if(heads.has(p+s.headword))assert(DIFFERENT[s.headword],s.headword+': '+p+s.headword+' is in Master; code it M or list why it differs');
assert(sel.selected.every(s=>['N3','N4','N5'].includes(s.proposedLevel)));
assert.strictEqual(new Set([...sel.selected,...sel.overflow].map(s=>s.entryId)).size,sel.selected.length+sel.overflow.length);
assert.strictEqual(sel.reviewPerformed,false);
assert.strictEqual(sel.promotionAllowed,false);
console.log('v2.00 selection: '+sel.selectedCount+' selected ('+JSON.stringify(sel.levels)+'), '+sel.overflow.length+' spares, '+sel.judgedCount+' judged to rank '+sel.lastJudgedRank);
