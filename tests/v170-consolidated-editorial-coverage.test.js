'use strict';
const assert=require('node:assert/strict');
const workbook=require('../web/data/v170-expansion-review-workbook.js');
const risk=require('../web/data/v170-linguistic-risk-triage.js');
const register=require('../web/data/v170-editorial-issue-register.js');
const handoff=require('../web/data/v170-editorial-review-handoff.js');
const readiness=require('../web/data/v170-release-readiness-audit.js');

const rows=workbook.prepare().batches.flatMap(b=>b.records);
assert.equal(rows.length,500,'Exactly 500 allocated entries');
assert.equal(new Set(rows.map(r=>r.selectionId)).size,500,'Unique selections');
assert(rows.every(r=>r.status==='PROVISIONAL_CONTENT_PENDING_REVIEW'));
assert(rows.every(r=>!r.eligibleForPromotion && !r.review.reviewerApproved));
assert(rows.every(r=>r.review.meanings.en.trim() && r.review.meanings['zh-TW'].trim()
  && r.review.coreExampleJapanese.trim() && r.review.coreExampleKana.trim()
  && r.review.coreExampleTranslations.en.trim()
  && r.review.coreExampleTranslations['zh-TW'].trim()),
  'Every provisional draft requires bilingual meaning and example content');

const triage=risk.prepare();
assert.equal(triage.totalAllocated,500);
assert.equal(triage.provisional,500);
assert.equal(triage.flaggedCount,triage.records.length);
assert.equal(new Set(triage.records.map(r=>r.selectionId)).size,triage.flaggedCount);
const ids=new Set(rows.map(r=>r.selectionId));
assert(triage.records.every(r=>ids.has(r.selectionId)&&!r.reviewerApproved&&!r.eligibleForPromotion));

const full=register.fullReviewQueue(500);
assert.equal(full.total,500);
assert.equal(full.records.length,500);
assert.deepEqual(new Set(full.records.map(r=>r.selectionId)),ids);
assert.equal(full.flagged+full.unflagged,500);
assert(full.records.every(r=>r.draft.meanings.en && r.draft.meanings['zh-TW']));
for(let offset=0;offset<500;offset+=100){
  assert.deepEqual(register.fullReviewQueue(100,offset).records,
    full.records.slice(offset,offset+100),'Stable paginated handoff');
  const packet=handoff.prepare(100,offset);
  assert.deepEqual(packet.records.map(r=>r.selectionId),
    full.records.slice(offset,offset+100).map(r=>r.selectionId));
  assert(packet.records.every(r=>r.reviewDecision.decision==='PENDING'));
}
const pending=handoff.evaluate();
assert.equal(pending.reviewCoverage.pending,500);
assert.equal(pending.reviewCoverage.accepted,0);
assert.equal(pending.promotionPerformed,false);
assert.equal(triage.approvalImplied,false);
assert.equal(full.promotionPerformed,false);
console.log('PASS: 500 bilingual provisional drafts, risk traceability, five review batches and no implicit approval');
console.log('RISK_FLAGS='+triage.flaggedCount);
