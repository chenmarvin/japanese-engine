'use strict';
// v2.20 F22-001: candidate ordering by the v2.10 study method (AC-F22-001-01 .. 05).
const assert=require('assert'),crypto=require('crypto');
const mod=require('../web/data/v220-candidates.js'),c=mod.prepare(),source=require('../web/data/v190-source-snapshot-006.js');
// AC-01: Source006 unchanged (v1.90 hash).
assert.strictEqual(source.recordsSha256,'ca60f1074294f91dd90cfebba7b799af3db4fbd825a0ee245f6fa0c5036473ea');
assert.strictEqual(crypto.createHash('sha256').update(JSON.stringify(source.rows)).digest('hex'),source.recordsSha256);
assert.strictEqual(c.sourceRecordsSha256,source.recordsSha256);
// AC-02: pool from position 6,110 minus Master words and earlier owner decisions, with counts.
const k=c.counts;
assert.deepStrictEqual([k.ranked,k.fromFirstPosition],[20270,14160]);
assert.strictEqual(k.masterSameSpelling+k.masterSameEntry+k.masterKanaWritten+k.priorRejected+k.priorDeferred+k.priorAcceptedNotInMaster+k.notInOrdering+k.pool,k.fromFirstPosition);
assert.deepStrictEqual([k.masterSameSpelling,k.masterKanaWritten,k.priorAcceptedNotInMaster,k.pool],[2,55,3,4289]);
assert.deepStrictEqual(c.candidates.filter(x=>x.sameKanaMaster).map(x=>x.japanese),['デモ','バレル','同','擦る','暮らす','賭ける','総','添う','入る','亡くす']);
assert(c.excludedMaster.some(x=>x.japanese==='素晴らしい'&&x.masterId==='V000889'),'素晴らしい = すばらしい V000889');
// Homophones are not excluded by the kana rule (射る / いる), only flagged.
// Master writes katakana readings in hiragana (ナイフ / ないふ): readings are compared as hiragana (fix 2026-12-10).
const hira=s=>s.replace(/[ァ-ヶ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-0x60));
const M=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V003750'),mk=new Set(M.map(e=>e.japanese+'|'+hira(e.kana)));
for(const x of c.candidates){assert(!mk.has(x.japanese+'|'+hira(x.kana)),x.japanese);assert(x.position>=6110);}
assert.deepStrictEqual(c.excludedMaster.filter(x=>x.rule==='SAME_SPELLING').map(x=>x.japanese+' '+x.masterId),['ナイフ V000311','パン V000142']);
assert(!c.excludedMaster.some(x=>x.japanese==='射る'));
for(const x of c.excludedMaster.filter(x=>x.rule==='KANA_WRITTEN'))assert.strictEqual(M.find(e=>e.id===x.masterId).kana,x.kana);
assert.deepStrictEqual(c.excludedPrior.map(x=>x.japanese).sort(),['侯','幸','稿'].sort());
// AC-03: OD-2 (a) as amended by the owner (2026-12-09): two ranked ichi1 candidates, then one band-49 candidate
// (all band-49 candidates are ichi1 too), each group in rank order; deterministic.
assert(c.candidates.every(x=>x.priority.includes('ichi1')));
assert.deepStrictEqual([k.ichi1Ranked,k.band49],[2406,1883]);
const groups=c.candidates.map(x=>x.group);
for(let i=0;i<3*900;i++)assert.strictEqual(groups[i],i%3===2?'BAND49':'ICHI1_RANKED',i);
assert(groups.slice(3*1203).every(g=>g==='BAND49'),'band 49 continues after ranked ichi1 runs out');
for(const g of ['ICHI1_RANKED','BAND49']){const xs=c.candidates.filter(x=>x.group===g);for(let i=1;i<xs.length;i++)assert(xs[i].position>xs[i-1].position,g);}
assert(c.candidates.every((x,i)=>x.order===i+1&&(x.group==='BAND49')===(x.band===49)));
assert.deepStrictEqual(c.candidates.slice(0,6).map(x=>x.japanese),['要所','喜ばす','通す','老化','呼びかける','その他']);
delete require.cache[require.resolve('../web/data/v220-candidates.js')];
assert.deepStrictEqual(require('../web/data/v220-candidates.js').prepare().candidates,c.candidates,'reproducible');
// AC-04: study judgements attached as AI drafts only.
assert.strictEqual(k.studyJudged,598);assert(c.candidates.filter(x=>x.study).every(x=>x.study.by==='AI'));
assert.strictEqual(c.learnerFacing,false);assert.strictEqual(c.promotionAllowed,false);
assert.strictEqual(k.usuallyKana,577);
// AC-05: the v2.10 study is unchanged (its own test pins it); its pool size is unchanged.
assert.strictEqual(require('../web/data/v210-selection-study.js').prepare().pool,14106);
console.log('v2.20 candidates: '+k.pool+' interleaved 2:1 ('+k.ichi1Ranked+' ranked ichi1, '+k.band49+' band 49); '+k.masterKanaWritten+' kana-written Master words and '+k.priorAcceptedNotInMaster+' earlier owner replacements excluded');
