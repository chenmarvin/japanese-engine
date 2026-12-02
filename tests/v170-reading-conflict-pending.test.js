'use strict';
const assert=require('node:assert/strict');
const adjudication=require('../web/data/v170-reading-conflict-adjudication.js');
const browser=require('../web/v170-browser-drafts.js');
const expected=[
 ['000286','詞','BLOCKED_LEXICAL_EVIDENCE'],
 ['000291','五','BLOCKED_LEXICAL_EVIDENCE'],
 ['000347','具','BLOCKED_LEXICAL_EVIDENCE'],
 ['000376','児','BLOCKED_LEXICAL_EVIDENCE'],
 ['000396','事由','VERIFY_LEXICAL_EVIDENCE']
];
for(const [suffix,headword,disposition] of expected){
 const selectionId='V170S005D'+suffix;
 const decision=adjudication.records.find(row=>row.selectionId===selectionId);
 const preview=browser.records.find(row=>row.selectionId===selectionId);
 assert(decision&&preview,'Missing record '+selectionId);
 assert.equal(decision.sourceHeadword,headword);
 assert.equal(decision.disposition,disposition);
 assert.equal(decision.proposedKana,null);
 assert(decision.pendingEvidence,'Missing actionable evidence checklist: '+selectionId);
 assert(decision.pendingEvidence.issue);
 assert.equal(decision.recordedAIReviewRoute.newLinguisticAssessments,0);
 assert.equal(decision.recordedAIReviewRoute.recommendation,'DEFER_FOR_EVIDENCE');
 assert.equal(decision.reviewInstruction,decision.recordedAIReviewRoute.nextAction);
 assert(decision.historicalPendingEvidence&&decision.historicalReviewInstruction);
 assert(decision.pendingEvidence.nextAction.length>30);
 assert(decision.pendingEvidence.requires.length>=4);
 assert.equal(new Set(decision.pendingEvidence.requires).size,decision.pendingEvidence.requires.length);

 assert.equal(preview.canonicalHeadword,headword);
 assert(preview.linguisticRisks.includes('SOURCE_READING_CONFLICT'));
 assert.equal(preview.eligibleForPromotion,false);
 assert.equal(preview.status,'Draft');
}
assert(browser.records.find(row=>row.selectionId==='V170S005D000286')
 .linguisticRisks.includes('HEADWORD_SURFACE_REQUIRES_INSPECTION'));
const verified=adjudication.records.find(row=>row.selectionId==='V170S005D000396');
assert.equal(verified.pendingEvidence.dictionaryVerified,true);
assert.equal(verified.pendingEvidence.dictionaryEvidence,'https://www.kanjipedia.jp/kotoba/0002868600');
assert(verified.pendingEvidence.requires.includes('formal-register'));
assert(verified.pendingEvidence.requires.includes('curriculum-suitability'));
assert.equal(verified.reviewerApproved,false);
assert.equal(verified.eligibleForPromotion,false);
assert.deepEqual(adjudication.prepare().records,adjudication.records);
assert.equal(adjudication.records.filter(row=>row.pendingEvidence).length,5);
assert(adjudication.records.filter(row=>row.pendingEvidence).every(row=>row.reviewerApproved===false&&row.eligibleForPromotion===false));
assert.equal(adjudication.approvalImplied,false);
assert.equal(adjudication.promotionPerformed,false);
console.log('PASS: five unresolved Source005 reading conflicts preserve identity and pending evidence gates');
