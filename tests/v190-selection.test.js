'use strict';
// v1.90 F9-002 (selection part) — 1,000 words chosen in ranked order with proposed levels; every skip has a reason.
const assert=require('assert');
const sel=require('../web/data/v190-selection.js').prepare();
const cand=require('../web/data/v190-n3-candidates.js').prepare();
assert.strictEqual(sel.selectedCount,1000);assert.strictEqual(sel.remaining,0);
// OD-5: the 20 accepted v1.70 reserve words come first.
assert.deepStrictEqual(sel.selected.slice(0,20).map(s=>s.entryId),cand.reserve.map(r=>r.entryId));
assert(sel.selected.slice(0,20).every(s=>s.origin==='V170_RESERVE'&&/^V170R\d{3}$/.test(s.replacementId)));
// AC-F9-002-01/07: deterministic, in rank order, contiguous judgements, level on every pick, reason on every skip.
assert.strictEqual(sel.judgedCount,2000);
const picks=sel.selected.slice(20);
for(let i=1;i<picks.length;i++)assert(picks[i-1].rank<picks[i].rank);
assert(sel.selected.every((s,i)=>s.order===i+1&&['N3','N4','N5'].includes(s.proposedLevel)));
assert.deepStrictEqual(sel.levels,{N3:933,N4:40,N5:27});
assert.strictEqual(sel.skipped.length+picks.length+sel.overflow.length,sel.judgedCount);
assert(sel.skipped.every(s=>s.reason&&s.code!=='S'));
assert.deepStrictEqual(sel.skipCounts,{H:535,C:41,J:231,P:53,N:37,D:13,X:50,M:4});
// AC-F9-002-05: no selected word is a Master word (exact pair, or the four same-word cases judged M).
const master=require('../web/data/v180-master-baseline.js').entries,norm=s=>s.normalize('NFKC');
const keys=new Set(master.map(e=>norm(e.japanese)+'|'+norm(e.kana)));
assert(sel.selected.every(s=>!keys.has(norm(s.headword)+'|'+norm(s.kana))));
for(const w of ['値段','是非','熱心','他'])assert(sel.skipped.some(s=>s.headword===w&&s.code==='M'),w+' is the same word as a Master entry');
assert.strictEqual(new Set(sel.selected.map(s=>s.entryId)).size,1000,'one word per JMdict entry');
// OD-6: basic words missing from Master are selected at their real level.
for(const [w,l] of [['右','N5'],['顔','N5'],['問題','N5'],['毎日','N5'],['人間','N4'],['方法','N4']])assert.strictEqual(sel.selected.find(s=>s.headword===w).proposedLevel,l,w);
// Overflow: ranked replacements for owner REJECT/DEFER.
assert.strictEqual(sel.overflow.length,56);assert(sel.overflow.every(o=>o.rank>picks[picks.length-1].rank));
assert.strictEqual(sel.reviewPerformed,false);assert.strictEqual(sel.promotionAllowed,false);
console.log('PASS: v1.90 selection — 1,000 words (20 reserve + 980 ranked; N3 933, N4 40, N5 27) from 2,000 judged candidates; 56 overflow');
