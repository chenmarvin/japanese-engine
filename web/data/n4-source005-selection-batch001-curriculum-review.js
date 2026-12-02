'use strict';

const batch=require(
  './n4-source005-selection-batch001.js'
);

const rules=require(
  './n4-source005-selection-batch001-population.js'
);

const evidence=require(
  './n4-source005-reviewable-evidence.js'
);

const pairLayer=require(
  './n4-source005-pair-metadata.js'
);

const master=require(
  './v170-master-baseline.js'
);

if(
  evidence.reviewable.length!==32365
){
  throw new Error(
    'Unexpected Source005 reviewable reservoir size'
  );
}

if(
  pairLayer.reviewableRecords.length!==32365
){
  throw new Error(
    'Unexpected Source005 pair-metadata reviewable size'
  );
}

if(
  master.entries.length<1170 ||
  master.entries[0].id!=='V000001' ||
  master.entries[1169].id!=='V001170'
){
  throw new Error(
    'Unexpected Master Vocabulary boundary'
  );
}

/*
 * This review contract was created while Selection Batch001 was empty.
 * The completed curriculum review later retained 31 records and the
 * downstream selection increment materializes those reviewed records.
 *
 * Preserve the historical review boundary while allowing either the
 * original empty state or the completed reviewed-retained state.
 */
const allowedSelectionState=
  (
    batch.selectedCount===0 &&
    batch.selections.length===0
  ) ||
  (
    batch.selectedCount===31 &&
    batch.selections.length===31 &&
    batch.batchPopulationState===
      'reviewed-retained-materialized'
  );

if(!allowedSelectionState){
  throw new Error(
    `Unexpected Batch001 downstream selection state: ${batch.selectedCount}`
  );
}

if(
  rules.populationPerformed!==false
){
  throw new Error(
    'Batch001 population must remain unperformed'
  );
}

function makeSlot(index){
  return {
    reviewSlotId:
      `N4S005B001R-${String(index+1).padStart(3,'0')}`,
    evidenceKey:null,
    entryId:null,
    japanese:null,
    kana:null,
    pairPos:[],
    misc:[],
    field:[],
    dialect:[],
    gloss:null,
    curriculumRationale:null,
    canonicalSurfaceReview:null,
    controlledPosReview:null,
    lexicalVsConstructionReview:null,
    registerDomainReview:null,
    sameKanaReview:null,
    orthographicReview:null,
    decision:'pending',
    reviewNote:null
  };
}

const slots=Array.from(
  {length:60},
  (_,index)=>makeSlot(index)
);

module.exports={
  reviewId:
    'N4-SRC-005-SELECTION-BATCH-001-CURRICULUM-REVIEW',

  sourceId:
    'N4-SRC-005',

  selectionBatchId:
    batch.batchId,

  populationPolicyId:
    rules.populationPolicyId,

  pairMetadataLayerId:
    pairLayer.layerId,

  role:
    'explicit-manual-curriculum-review',

  level:
    'N4',

  masterBoundary:
    'V001170',

  masterCount:
    1170,

  reviewableReservoirCount:
    32365,

  batchTarget:
    60,

  reviewMode:
    'manual-explicit-record-by-record',

  sourceOrderDeterminesReview:false,
  diagnosticScoreDeterminesReview:false,
  commonEvidenceDeterminesReview:false,
  rawPosDeterminesReview:false,
  mechanicalPosMappingDeterminesReview:false,
  reconciliationCategoryDeterminesReview:false,
  cleanMetadataDeterminesReview:false,
  sameKanaStatusDeterminesReview:false,
  glossKeywordDeterminesReview:false,

  curriculumJudgmentRequired:true,
  canonicalSurfaceReviewRequired:true,
  controlledPosReviewRequired:true,
  lexicalVsConstructionReviewRequired:true,
  registerDomainReviewRequired:true,
  sameKanaReviewRequiredWhereApplicable:true,
  orthographicReviewRequiredWhereApplicable:true,
  pairApplicableMetadataRequired:true,
  sourceGlossEvidenceRequired:true,

  reviewDecisionVocabulary:
    'pending|retain-for-selection|defer|reject',

  selectionImpliesN4Membership:false,
  reviewImpliesAcceptance:false,
  reviewImpliesPromotion:false,

  candidateAssignmentPerformed:false,
  vocabularyIdAssignmentPerformed:false,
  masterMutationPerformed:false,
  promotionPerformed:false,

  reviewPerformed:false,
  reviewedCount:0,

  slots,

  nextStage:
    'populate-explicit-60-record-curriculum-review',

  note:
    'This layer establishes exactly 60 empty slots for manual, explicit, record-by-record N4 curriculum review of Source005 evidence. Future population must preserve pair-applicable JMdict metadata and source gloss evidence while requiring human curriculum judgment plus canonical-surface, controlled-POS, lexical-versus-construction, register/domain, same-kana where applicable, and orthographic review. Diagnostic ranking, source order, common flags, raw or mechanically mapped POS, reconciliation category, clean metadata, same-kana identity, and gloss keywords are review aids only and do not determine N4 membership. Populating or reviewing these 60 slots does not accept vocabulary, does not assign candidate or Vocabulary IDs, does not mutate the Master Vocabulary, and does not promote records.'
};
