'use strict';

// Read-only integration preview. No IDs are allocated to unapproved drafts.
const workflow=require('./v170-lexical-review-workflow.js');
const master=require('./master-vocabulary.js');
const drafts=require('./v170-source005-lexical-drafts-001.js');
const idNumber = id => Number(id.slice(1));
function preview(proposals) {
  const review=workflow.assess(proposals);
  const ids=master.entries.map(r=>idNumber(r.id));
  const last=Math.max(...ids);
  const nextVocabularyId='V'+String(last+1).padStart(6,'0');
  const allEligible=review.total>0 && review.blockedCount===0;
  return Object.freeze({
    currentVocabularyCount:master.entries.length,
    nextVocabularyId,
    reviewedCandidateCount:review.eligibleCount,
    blockedCandidateCount:review.blockedCount,
    canPrepareBatch:allEligible,
    // A preview cannot assign sentence IDs or change published data.
    vocabularyIdsAssigned:false,
    coreExampleIdsAssigned:false,
    promotionPerformed:false,
    review
  });
}
module.exports=Object.freeze({preview,firstDraftPreview:preview(drafts.records)});
