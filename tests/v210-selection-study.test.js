'use strict';
// v2.10 F21-006 — selection-yield study (AC-F21-006-01 .. 05).
const assert=require('assert'),fs=require('fs'),path=require('path');
const study=require('../web/data/v210-selection-study.js');
const source=require('../web/data/v190-source-snapshot-006.js');
const p=study.prepare();
// AC-01: Source006 unchanged; the frozen v1.90 and v2.00 selections still build with their recorded results.
assert.strictEqual(p.sourceRecordsSha256,'ca60f1074294f91dd90cfebba7b799af3db4fbd825a0ee245f6fa0c5036473ea');
assert.strictEqual(source.recordsSha256,p.sourceRecordsSha256);
const v200=require('../web/data/v200-selection.js').prepare();
assert.strictEqual(v200.judgedCount,4109);assert.strictEqual(v200.selectedCount,750);
assert.strictEqual(require('../web/data/v190-selection.js').prepare().selected.length,1000);
// Pool: unjudged candidates from position 6,110, minus words now in Master.
assert.strictEqual(p.firstPosition,6110);
assert.strictEqual(p.unjudged,14160);
assert.strictEqual(p.pool+p.inMasterExcluded,p.unjudged);
// AC-02: at least three orderings, including the current one and band 49 first, each with a 300-candidate sample.
assert.deepStrictEqual(Object.keys(p.orderings),['A','B','C']);
assert.strictEqual(p.orderings.A.name,'CONTINUE');assert.strictEqual(p.orderings.B.name,'BAND49');
for(const o of Object.values(p.orderings))assert.strictEqual(o.sampleSize,study.SAMPLE);
assert.strictEqual(p.orderings.A.firstPosition,6110);
assert.strictEqual(p.orderings.B.firstPosition,13453);
// Every sampled candidate is judged exactly once (prepare() refuses gaps, changes and unused judgements).
assert.strictEqual(p.judgedCandidates,897);
// AC-03: rate, level mix, skip mix and remaining estimate per ordering (values pinned to the recorded study).
const got=Object.fromEntries(Object.values(p.orderings).map(o=>[o.id,[o.selected,o.levels.N5,o.levels.N4,o.levels.N3]]));
assert.deepStrictEqual(got,{A:[16,0,0,16],B:[249,5,39,205],C:[166,2,7,157]});
for(const o of Object.values(p.orderings)){
 assert.strictEqual(Object.values(o.codes).reduce((a,b)=>a+b,0),o.sampleSize);
 assert.strictEqual(o.remainingIfRateHeld,Math.round(o.selected/o.sampleSize*o.poolSize));
}
// Known Master words written in kana are not counted as selections.
const all=Object.values(p.orderings).flatMap(o=>o.selectedWords);
for(const w of ['素晴らしい','下さる'])assert(!all.includes(w),w);
// AC-04: evidence only.
assert.strictEqual(p.learnerFacing,false);assert.strictEqual(p.promotionAllowed,false);
assert.strictEqual(p.drafter.model,'claude-opus-5-5');
// AC-05: the report exists and quotes the measured rates.
const report=fs.readFileSync(path.join(__dirname,'..','docs','development','v210-selection-yield-study.md'),'utf8');
for(const o of Object.values(p.orderings))assert(report.includes((o.rate*100).toFixed(1)+'%'),o.id+' rate in report');
assert(/Recommendation/.test(report));
console.log('v2.10 selection study: A '+p.orderings.A.rate+', B '+p.orderings.B.rate+', C '+p.orderings.C.rate);
