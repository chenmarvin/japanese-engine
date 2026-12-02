'use strict';
const assert=require('assert');
const queue=require('../web/data/v170-linguistic-risk-review-queue.js');
const triage=require('../web/data/v170-linguistic-risk-triage.js');
const canonical=require('../web/data/v170-canonical-collision-gate.js');
const result=queue.prepare();
assert.strictEqual(result.totalFlagged,triage.prepare().flaggedCount);
assert.strictEqual(result.outstanding,result.totalFlagged);
assert.strictEqual(result.resolved,0);
assert.strictEqual(result.unappliedCorrections,0);

assert.strictEqual(result.batchCount,Math.ceil(result.outstanding/25));
const rows=result.batches.flatMap(b=>b.records);
assert.strictEqual(rows.length,result.outstanding);
assert.strictEqual(new Set(rows.map(r=>r.selectionId)).size,rows.length);
assert(rows.every(r=>r.sourceRef&&r.coreExampleJapanese&&r.reviewActions.length===r.reasons.length));
const workbookRows=new Map(require('../web/data/v170-expansion-review-workbook.js').prepare().batches.flatMap(b=>b.records).map(r=>[r.selectionId,r]));
for(const item of rows){
 const original=workbookRows.get(item.selectionId);
 assert(original,'risk must belong to review workbook');
 assert.strictEqual(item.draftReviewNote,original.review.draftReviewNote);
 assert.strictEqual(typeof item.compoundOnlyExample,'boolean');
 assert.strictEqual(item.compoundOnlyExample,triage.prepare().records.find(r=>r.selectionId===item.selectionId).compoundOnlyExample);
 assert.strictEqual(item.draftHeadword,original.review.canonicalHeadword||original.japanese);
 assert.strictEqual(item.draftKana,original.review.correctedKana||original.kana);
 assert.strictEqual(item.draftRomaji,original.review.romaji);
 assert.deepStrictEqual(item.sourcePosEvidence,original.sourcePosEvidence);
 assert.deepStrictEqual(item.sourceSameKanaMasterIds,original.sameKanaMasterIds);
 const collision=canonical.inspect({canonicalHeadword:item.draftHeadword,kana:item.draftKana});
 assert.deepStrictEqual(item.canonicalMasterIds,collision.exactMasterIds);
 assert.deepStrictEqual(item.canonicalSameKanaMasterIds,collision.sameKanaMasterIds);
 for(const field of ['sourcePosEvidence','sourceSameKanaMasterIds','canonicalMasterIds','canonicalSameKanaMasterIds'])assert(Object.isFrozen(item[field]));
 assert.deepStrictEqual(item.meanings,original.review.meanings);
 assert.deepStrictEqual(item.coreExampleTranslations,original.review.coreExampleTranslations);
 assert(Object.isFrozen(item.meanings)&&Object.isFrozen(item.coreExampleTranslations));
}
assert(rows.every(r=>r.eligibleForPromotion===false));
assert(rows.every(r=>new Set(r.reasons).size===r.reasons.length),'queue must not duplicate linguistic reasons');
assert(rows.every(r=>r.reasons.every(reason=>Object.hasOwn(queue.actions,reason))),'all queued risks require explicit review instructions');
assert(rows.every((r,i)=>!i||rows[i-1].priority<=r.priority));
assert.deepStrictEqual(result,queue.prepare());
assert.throws(()=>queue.prepare([],0),/Batch size/);
assert.throws(()=>queue.prepare([],501),/Batch size/);
const first=triage.prepare().records[0];
const fixture={selectionId:first.selectionId,sourceHeadword:first.japanese,sourceKana:first.kana,
 disposition:'VERIFIED_AS_IS',reviewerId:'test-reviewer',reviewDate:'2026-10-18',
 sourceCitation:'Fixture reference only',evidence:'Fixture evidence only',resolvedReasons:[...first.reasons]};
const after=queue.prepare([fixture],25);
assert.strictEqual(after.outstanding,result.outstanding-1);
assert(!after.batches.flatMap(b=>b.records).some(r=>r.selectionId===first.selectionId));
assert.strictEqual(after.promotionPerformed,false);
const corrected={...fixture,disposition:'CORRECTED',correctedHeadword:'revised',correctedKana:'revised',correctedExample:'revised example'};
const pendingCorrection=queue.prepare([corrected],25);
assert.strictEqual(pendingCorrection.unappliedCorrections,1);
assert.strictEqual(pendingCorrection.resolved,0);
assert.strictEqual(pendingCorrection.outstanding,result.outstanding);
assert(pendingCorrection.batches.flatMap(b=>b.records).some(r=>r.selectionId===first.selectionId));

const sourceRow=require('../web/data/v170-expansion-review-workbook.js').prepare().batches.flatMap(b=>b.records).find(r=>r.selectionId===first.selectionId);
const proposal={selectionId:first.selectionId,sourceEntryId:sourceRow.sourceEntryId,japanese:sourceRow.japanese,kana:sourceRow.kana,reviewSourceRef:sourceRow.sourceRef,canonicalHeadword:corrected.correctedHeadword,correctedKana:corrected.correctedKana,coreExampleJapanese:corrected.correctedExample};
const reconciled=queue.prepare([corrected],25,[proposal]);
assert.strictEqual(reconciled.unappliedCorrections,0);
assert.strictEqual(reconciled.resolved,1);
assert.strictEqual(reconciled.outstanding,result.outstanding-1);
assert.strictEqual(reconciled.promotionPerformed,false);
assert.strictEqual(queue.prepare([corrected],25,[{...proposal,kana:'forged'}]).unappliedCorrections,1);
assert.throws(()=>queue.prepare([],25,[proposal,proposal]),/Duplicate correction proposal/);
console.log('V170_RISK_REVIEW_QUEUE='+JSON.stringify({totalFlagged:result.totalFlagged,batches:result.batchCount,firstBatch:result.batches[0].records.map(r=>r.selectionId)}));
console.log('PASS: deterministic priority risk review batches preserve source evidence and never promote');
