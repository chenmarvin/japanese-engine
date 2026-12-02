'use strict';
const C=require('./helpers/current-corpus.js'); // live corpus: 1,500 before v1.70 promotion, 2,000 after
const assert=require('assert');
const {audit}=require('../web/data/v170-release-readiness-audit.js');
const owner=require('../web/data/v170-owner-editorial-decisions.js').latest();
const ownerCount=d=>owner.filter(e=>e.decision===d).length;
// AI-only baseline: no decisions are inferred without owner ratification.
const aiOnly=audit([]);
assert.strictEqual(aiOnly.reviewDecisionCounts.PENDING,500);assert.strictEqual(aiOnly.editorialAccepted,0);
const a=audit();
assert.strictEqual(a.target,2000);
assert.strictEqual(a.approvedBaseline,1500);
assert.strictEqual(a.allocated,500);
assert.strictEqual(a.provisional,500);
assert.strictEqual(a.editorialAccepted,ownerCount('ACCEPT'));
assert.strictEqual(a.reviewDecisionCounts.PENDING,500-owner.length);
for(const d of ['REVISE','REJECT','DEFER'])assert.strictEqual(a.reviewDecisionCounts[d],ownerCount(d));
assert.strictEqual(a.reviewDecisionCounts.ACCEPT,ownerCount('ACCEPT'));
assert.deepStrictEqual(a.promotionBlockerCounts,{});
assert(Object.isFrozen(a.reviewDecisionCounts)&&Object.isFrozen(a.promotionBlockerCounts));
assert(a.riskFlagged>=10);
assert.strictEqual(a.riskFlagged+a.riskUnflagged,500);
assert.strictEqual(a.riskOutstanding,a.riskFlagged);
assert.strictEqual(a.riskResolved,0);
assert.strictEqual(a.riskResolutionsUnapplied,0);
assert(!a.blockers.includes('LINGUISTIC_CORRECTIONS_UNAPPLIED'));
assert.strictEqual(a.approvedNewEntries,C.promoted?500:0);
assert.strictEqual(a.approvedTotal,C.count);
assert.strictEqual(a.readyForRelease,a.blockers.length===0);
assert.strictEqual(a.promotionPerformed,C.promoted);assert.strictEqual(a.blockers.includes('CONTROLLED_PROMOTION_INCOMPLETE'),!C.promoted);
assert.strictEqual(a.blockers.includes('EDITORIAL_REVIEW_INCOMPLETE'),ownerCount('ACCEPT')!==500);
// Owner notes are binding: unexecuted notes or unconfirmed identity changes block release.
const noteChanges=require('../web/data/v170-owner-note-changes.js').prepare();
assert.strictEqual(a.ownerNoteChangesPending,noteChanges.pending);
assert.strictEqual(a.blockers.includes('OWNER_NOTE_CHANGES_PENDING'),noteChanges.pending>0);
assert.strictEqual(audit(undefined,[],[],{notes:1,pending:1}).blockers.includes('OWNER_NOTE_CHANGES_PENDING'),true);
assert.strictEqual(audit(undefined,[],[],{notes:1,pending:0}).blockers.includes('OWNER_NOTE_CHANGES_PENDING'),false);
// Risks close via NOT_APPLICABLE or owner risk sheets (owner choice 2026-12-02).
assert.strictEqual(a.blockers.includes('LINGUISTIC_RISKS_UNRESOLVED'),require('../web/data/v170-risk-closure.js').status().pending>0);
assert.strictEqual(a.blockers.includes('CONTROLLED_PROMOTION_INCOMPLETE'),!C.promoted);
assert.deepStrictEqual(a,audit());
assert(Object.isFrozen(a)&&Object.isFrozen(a.blockers)&&Object.isFrozen(a.riskReasons));
const risk=require('../web/data/v170-linguistic-risk-triage.js');
const firstRisk=risk.prepare().records[0];
const resolution={selectionId:firstRisk.selectionId,disposition:'CORRECTED',
 sourceHeadword:firstRisk.japanese,sourceKana:firstRisk.kana,
 correctedHeadword:'改訂',correctedKana:'かいてい',correctedExample:'改訂します',
 reviewerId:'fixture',reviewDate:'2026-10-18',evidence:'Test fixture only',
 sourceCitation:'Test fixture only',resolvedReasons:[...firstRisk.reasons]};
const unresolvedAudit=audit([], [resolution]);
assert.strictEqual(unresolvedAudit.riskResolutionsUnapplied,1);
assert.strictEqual(unresolvedAudit.riskOutstanding,a.riskOutstanding);
assert(unresolvedAudit.blockers.includes('LINGUISTIC_CORRECTIONS_UNAPPLIED'));
const sourceRow=require('../web/data/v170-expansion-review-workbook.js').prepare().batches.flatMap(b=>b.records).find(r=>r.selectionId===firstRisk.selectionId);
const matchingProposal={selectionId:firstRisk.selectionId,sourceEntryId:sourceRow.sourceEntryId,japanese:sourceRow.japanese,kana:sourceRow.kana,reviewSourceRef:sourceRow.sourceRef,
 canonicalHeadword:'改訂',correctedKana:'かいてい',coreExampleJapanese:'改訂します'};
const matchedAudit=audit([], [resolution], [matchingProposal]);
assert.strictEqual(matchedAudit.riskResolutionsUnapplied,0);
assert.strictEqual(matchedAudit.riskOutstanding,a.riskOutstanding-1);
assert.strictEqual(matchedAudit.promotionPerformed,C.promoted);
assert.strictEqual(matchedAudit.approvedTotal,C.count);
assert.strictEqual(matchedAudit.promotionBlockerCounts.EDITORIAL_ACCEPTANCE_REQUIRED,1);
assert.strictEqual(Object.values(matchedAudit.promotionBlockerCounts).every(Number.isInteger),true);
console.log('V170_RELEASE_READINESS='+JSON.stringify(a));
console.log('PASS: release readiness reports draft, review and risk coverage without inferring approval');
