'use strict';

// Read-only integration preview. No IDs are allocated to unapproved drafts.
const workflow=require('./v170-lexical-review-workflow.js');
const master=require('./v170-master-baseline.js');
const drafts=require('./v170-source005-lexical-drafts-001.js');
const queue=require('./v170-source005-review-queue.js');
const idNumber = id => Number(id.slice(1));
function preview(proposals) {
  const review=workflow.assess(proposals);
  const ids=master.entries.map(r=>idNumber(r.id));
  const last=Math.max(...ids);
  const nextVocabularyId='V'+String(last+1).padStart(6,'0');
  const allEligible=review.total>0 && review.blockedCount===0;
  // Source selections are review opportunities, not approved vocabulary.
  // Quantify the remaining supply gap without allocating IDs or implying JLPT status.
  const targetVocabularyCount=2000;
  const expansionRequired=Math.max(0,targetVocabularyCount-master.entries.length);
  const distinctReserve=new Set(queue.records.map(r=>r.sourceEntryId));
  const reserveCapacity=distinctReserve.size;
  const beyondReserveRequired=Math.max(0,expansionRequired-reserveCapacity);
  const acceptedInPreview=review.eligibleCount;
  const afterPreviewRequired=Math.max(0,expansionRequired-acceptedInPreview);
  return Object.freeze({
    currentVocabularyCount:master.entries.length,
    targetVocabularyCount,
    expansionRequired,
    reserveSelectionCount:queue.records.length,
    distinctReserveSourceCount:reserveCapacity,
    beyondReserveRequired,
    afterPreviewRequired,
    reviewRequired:true,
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
