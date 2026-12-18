'use strict';

const master=require(
  './v170-master-baseline.js'
);

const snapshot=require(
  './n4-source-snapshot-005.js'
);

const source004=require(
  './n4-source004-reconciliation.js'
);

const reconciliation=require(
  './n4-source005-reconciliation.js'
);

const normalize=value=>
  String(value)
    .trim()
    .normalize('NFKC');

const lexicalKey=(japanese,kana)=>
  normalize(japanese) +
  '|' +
  normalize(kana);

/*
 * Source005 reconciliation was established against the
 * pre-promotion Master boundary V000001-V001170.
 *
 * Keep that historical evidence boundary stable after the
 * reviewed Source005 candidates are promoted into later
 * Master Vocabulary IDs.
 */
const reconciliationMasterEntries=
  master.entries.slice(0,1170);

if(
  reconciliationMasterEntries.length !== 1170 ||
  reconciliationMasterEntries[0].id !== 'V000001' ||
  reconciliationMasterEntries[1169].id !== 'V001170'
){
  throw new Error(
    'Source005 historical Master reconciliation boundary drift'
  );
}

const masterExactKeys=new Set(
  reconciliationMasterEntries.map(
    x=>lexicalKey(
      x.japanese,
      x.kana
    )
  )
);

const masterKanaKeys=new Set(
  reconciliationMasterEntries.map(
    x=>normalize(x.kana)
  )
);

const existingReviewable=[
  ...source004.source004Reviewable,
  ...source004.historicalAdded
];

const existingExactKeys=new Set(
  existingReviewable.map(
    x=>lexicalKey(
      x.japanese,
      x.kana
    )
  )
);

const existingKanaKeys=new Set(
  existingReviewable.map(
    x=>normalize(x.kana)
  )
);

const copyRecord=(
  source,
  reconciliationCategory
)=>({
  entryId:source.entryId,
  japanese:source.japanese,
  kana:source.kana,
  commonEvidence:[
    ...source.commonEvidence
  ],
  pos:[
    ...source.pos
  ],
  misc:[
    ...source.misc
  ],
  field:[
    ...source.field
  ],
  dialect:[
    ...source.dialect
  ],
  reconciliationCategory
});

const sameKanaMasterReview=[];
const sameKanaExistingReviewable=[];
const additionalExactNew=[];

let exactMasterExcludedCount=0;
let exactExistingReviewableExcludedCount=0;

for(const source of snapshot.records){
  const exactKey=lexicalKey(
    source.japanese,
    source.kana
  );

  const kanaKey=normalize(
    source.kana
  );

  /*
   * Precedence is intentionally identical to the locked
   * Source005 reconciliation contract:
   *
   * 1. exact Master
   * 2. exact existing 113-record reviewable reservoir
   * 3. same-kana Master review
   * 4. same-kana existing-reservoir review
   * 5. additional exact-new evidence
   *
   * These categories are reconciliation evidence only.
   * They are not N4 curriculum decisions.
   */

  if(masterExactKeys.has(exactKey)){
    exactMasterExcludedCount++;
    continue;
  }

  if(existingExactKeys.has(exactKey)){
    exactExistingReviewableExcludedCount++;
    continue;
  }

  if(masterKanaKeys.has(kanaKey)){
    sameKanaMasterReview.push(
      copyRecord(
        source,
        'same-kana-master-review'
      )
    );
    continue;
  }

  if(existingKanaKeys.has(kanaKey)){
    sameKanaExistingReviewable.push(
      copyRecord(
        source,
        'same-kana-existing-review'
      )
    );
    continue;
  }

  additionalExactNew.push(
    copyRecord(
      source,
      'additional-exact-new'
    )
  );
}

const reviewable=[
  ...sameKanaMasterReview,
  ...sameKanaExistingReviewable,
  ...additionalExactNew
];

if(
  exactMasterExcludedCount !==
  reconciliation.exactMasterCount
){
  throw new Error(
    'Source005 exact-Master materialization count drift'
  );
}

if(
  exactExistingReviewableExcludedCount !==
  reconciliation.exactExistingReviewableCount
){
  throw new Error(
    'Source005 exact-existing-reviewable materialization count drift'
  );
}

if(
  sameKanaMasterReview.length !==
  reconciliation.sameKanaMasterReviewCount
){
  throw new Error(
    'Source005 same-kana-Master materialization count drift'
  );
}

if(
  sameKanaExistingReviewable.length !==
  reconciliation.sameKanaExistingReviewableCount
){
  throw new Error(
    'Source005 same-kana-existing materialization count drift'
  );
}

if(
  additionalExactNew.length !==
  reconciliation.additionalExactNewCount
){
  throw new Error(
    'Source005 additional-exact-new materialization count drift'
  );
}

if(
  reviewable.length !==
  reconciliation.source005AdditionalReviewableCount
){
  throw new Error(
    'Source005 reviewable materialization count drift'
  );
}

module.exports={
  materializationId:
    'N4-SRC-005-REVIEWABLE-EVIDENCE',

  sourceId:
    'N4-SRC-005',

  snapshotId:
    'N4-SRC-005-SNAPSHOT',

  reconciliationId:
    'N4-SRC-005-RECONCILIATION',

  role:
    'materialized-reviewable-source-evidence',

  masterBoundary:
    'V001170',

  masterCount:
    1170,

  sourceRecordCount:
    snapshot.records.length,

  exactMasterExcludedCount,

  exactExistingReviewableExcludedCount,

  sameKanaMasterReviewCount:
    sameKanaMasterReview.length,

  sameKanaExistingReviewableCount:
    sameKanaExistingReviewable.length,

  additionalExactNewCount:
    additionalExactNew.length,

  reviewableCount:
    reviewable.length,

  normalization:
    'NFKC-trimmed-japanese-kana',

  preserveSourceSurface:
    true,

  rewriteSourceSurface:
    false,

  reconciliationOnly:
    true,

  commonMetadataImpliesN4:
    false,

  candidateIdsAssigned:
    false,

  controlledPosMappingPerformed:
    false,

  canonicalHeadwordSelectionPerformed:
    false,

  sameKanaDecisionsPerformed:
    false,

  orthographicVariantDecisionsPerformed:
    false,

  registerDomainReviewPerformed:
    false,

  bilingualReviewPerformed:
    false,

  romajiValidationPerformed:
    false,

  lexicalAcceptancePerformed:
    false,

  masterMutationAllowed:
    false,

  promotionAllowed:
    false,

  nextStage:
    'create-reviewed-candidate-selection-batches',

  sameKanaMasterReview,
  sameKanaExistingReviewable,
  additionalExactNew,
  reviewable
};
