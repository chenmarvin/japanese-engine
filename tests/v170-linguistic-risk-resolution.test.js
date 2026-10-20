'use strict';
const assert=require('assert');
const risk=require('../web/data/v170-linguistic-risk-triage.js');
const resolution=require('../web/data/v170-linguistic-risk-resolution.js');
const promotion=require('../web/data/v170-controlled-promotion-review.js');
const workbook=require('../web/data/v170-expansion-review-workbook.js');
const source=workbook.prepare();
const flagged=risk.prepare().records[0];
assert(flagged);
const row=source.batches.flatMap(b=>b.records).find(r=>r.selectionId===flagged.selectionId);
assert(row);
const base={selectionId:flagged.selectionId,disposition:'VERIFIED_AS_IS',reviewerId:'fixture-reviewer',
 reviewDate:'2026-10-18',evidence:'Fixture evidence only',sourceCitation:'Fixture source only',sourceHeadword:flagged.japanese,sourceKana:flagged.kana,resolvedReasons:[...flagged.reasons]};
assert.strictEqual(resolution.assess([]).resolved,0);
assert.throws(()=>resolution.assess([{...base,resolvedReasons:[]}]),/All flagged/);
assert.throws(()=>resolution.assess([{...base,resolvedReasons:[...base.resolvedReasons,...base.resolvedReasons]}]),/All flagged/);
assert.throws(()=>resolution.assess([{...base,evidence:''}]),/evidence/);
for(const field of ['reviewerId','evidence','sourceCitation']){
 assert.throws(()=>resolution.assess([{...base,[field]:{untrusted:true}}]),/evidence/,'non-text provenance '+field);
 assert.throws(()=>resolution.assess([{...base,[field]:42}]),/evidence/,'numeric provenance '+field);
}
assert.throws(()=>resolution.assess([base,base]),/Duplicate/);
assert.strictEqual(resolution.assess([base]).resolved,1);
assert.throws(()=>resolution.assess([{...base,sourceKana:'WRONG'}]),/snapshot mismatch/);
assert.throws(()=>resolution.assess([{...base,disposition:'CORRECTED'}]),/Corrected headword/);
for(const field of ['correctedHeadword','correctedKana','correctedExample']){
 const corrected={...base,disposition:'CORRECTED',correctedHeadword:'改訂',correctedKana:'かいてい',correctedExample:'改訂します'};
 assert.throws(()=>resolution.assess([{...corrected,[field]:{untrusted:true}}]),/Corrected headword/,'non-text correction '+field);
 assert.throws(()=>resolution.assess([{...corrected,[field]:42}]),/Corrected headword/,'numeric correction '+field);
}
assert.throws(()=>resolution.assess([{...base,disposition:'CORRECTED',correctedHeadword:'改訂',correctedKana:'かいてい',correctedExample:'違う例文'}]),/must contain corrected headword/);
assert.throws(()=>resolution.assess([{...base,disposition:'CORRECTED',correctedHeadword:flagged.japanese,correctedKana:flagged.kana,correctedExample:flagged.japanese+'です'}]),/must change/);
assert.strictEqual(resolution.assess([{...base,disposition:'CORRECTED',correctedHeadword:'改訂',correctedKana:'かいてい',correctedExample:'改訂します'}]).resolved,1);
const decisions=[{selectionId:row.selectionId,sourceRef:row.sourceRef,decision:'ACCEPT',reviewerId:'fixture-reviewer',reviewDate:'2026-10-18',evidence:'Fixture only'}];
const proposal={selectionId:row.selectionId,sourceEntryId:row.sourceEntryId,sourceRef:row.sourceRef,reviewSourceRef:row.sourceRef};
assert(promotion.assess(source,decisions,[proposal]).results[0].blockers.includes('LINGUISTIC_RISK_REQUIRES_RESOLUTION'));
assert(!promotion.assess(source,decisions,[proposal],[base]).results[0].blockers.includes('LINGUISTIC_RISK_REQUIRES_RESOLUTION'));
assert.strictEqual(promotion.assess(source,decisions,[proposal],[base]).promotionPerformed,false);
const correction={...base,disposition:'CORRECTED',correctedHeadword:'改訂',correctedKana:'かいてい',correctedExample:'改訂します'};
const correctedAssessment=promotion.assess(source,decisions,[proposal],[correction]);
assert(correctedAssessment.results[0].blockers.includes('LINGUISTIC_CORRECTION_NOT_APPLIED'));
assert(!correctedAssessment.results[0].blockers.includes('LINGUISTIC_RISK_REQUIRES_RESOLUTION'));
assert.strictEqual(correctedAssessment.eligible,0);
const corrected={...base,disposition:'CORRECTED',correctedHeadword:'改訂',correctedKana:'かいてい',correctedExample:'改訂します'};
const unapplied=promotion.assess(source,decisions,[proposal],[corrected]);
assert(unapplied.results[0].blockers.includes('LINGUISTIC_CORRECTION_NOT_APPLIED'));
const applied={...proposal,canonicalHeadword:'改訂',correctedKana:'かいてい',coreExampleJapanese:'改訂します'};
const appliedResult=promotion.assess(source,decisions,[applied],[corrected]);
assert(!appliedResult.results[0].blockers.includes('LINGUISTIC_CORRECTION_NOT_APPLIED'));
assert.strictEqual(appliedResult.promotionPerformed,false);
const forged={...applied,japanese:'改訂',kana:'かいてい'};
const forgedResult=promotion.assess(source,decisions,[forged],[corrected]);
assert(forgedResult.results[0].blockers.includes('SOURCE_IDENTITY_MISMATCH'));
assert.strictEqual(forgedResult.eligible,0);
assert.strictEqual(forgedResult.promotionPerformed,false);
// Compound-only cases must remain open even with otherwise complete metadata.
for(const id of ['V170S005D000256','V170S005D000261','V170S005D000286']){
 const flaggedCompound=risk.prepare().records.find(r=>r.selectionId===id);
 assert(flaggedCompound,'Missing compound-only risk '+id);
 const attempted={selectionId:id,disposition:'VERIFIED_AS_IS',reviewerId:'fixture-reviewer',
  reviewDate:'2026-10-18',evidence:'Fixture evidence only',sourceCitation:'Fixture source only',
  sourceHeadword:flaggedCompound.japanese,sourceKana:flaggedCompound.kana,
  resolvedReasons:[...flaggedCompound.reasons]};
 assert.throws(()=>resolution.assess([attempted]),/Compound-only example requires correction or deferral/);
}
console.log('PASS: documented per-reason risk closure is independently gated and never promotes vocabulary');
