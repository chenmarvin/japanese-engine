'use strict';

const evidence=require(
  './n4-source005-reviewable-evidence.js'
);

/*
 * These lexical identities are the exact 31 records already established
 * by the completed explicit curriculum review as retain-for-selection.
 *
 * They are intentionally materialized here as stable reviewed identities
 * rather than importing the retained artifact. Importing that artifact
 * from this module would create a circular dependency because the earlier
 * curriculum-review chain itself references Selection Batch001.
 *
 * This list therefore advances the reviewed result into the existing
 * selection batch while the retained artifact remains an independent
 * verification/provenance artifact.
 */
const reviewedRetainedKeys=Object.freeze([
  'ずっと|ずっと',
  'ぶつかる|ぶつかる',
  'ぶら下がる|ぶらさがる',
  'ぶら下げる|ぶらさげる',
  'もっと|もっと',
  'やり方|やりかた',
  'アイデア|アイデア',
  'アルバム|アルバム',
  'ウイルス|ウイルス',
  'リットル|リットル',
  '一口|ひとくち',
  '園内|えんない',
  '学習|がくしゅう',
  '宮殿|きゅうでん',
  '恐ろしい|おそろしい',
  '勤め先|つとめさき',
  '交代|こうだい',
  '更衣室|こういしつ',
  '合言葉|あいことば',
  '作者|さくしゃ',
  '子守唄|こもりうた',
  '時代劇|じだいげき',
  '書き直す|かきなおす',
  '商社|しょうしゃ',
  '真夜中|まよなか',
  '図書室|としょしつ',
  '大雨|おおあめ',
  '日本人|にほんじん',
  '不十分|ふじゅうぶん',
  'やり直す|やりなおす',
  '見つめる|みつめる'
]);

function normalizedKey(japanese,kana){
  return [
    String(japanese).normalize('NFKC').trim(),
    String(kana).normalize('NFKC').trim()
  ].join('|');
}

const evidenceByKey=new Map();

for(const record of evidence.reviewable){
  const key=normalizedKey(
    record.japanese,
    record.kana
  );

  if(reviewedRetainedKeys.includes(key)){
    if(evidenceByKey.has(key)){
      throw new Error(
        `Ambiguous Source005 reviewed identity: ${key}`
      );
    }

    evidenceByKey.set(key,record);
  }
}

const selections=reviewedRetainedKeys.map(
  (key,index)=>{
    const source=evidenceByKey.get(key);

    if(!source){
      throw new Error(
        `Missing Source005 reviewed evidence: ${key}`
      );
    }

    return Object.freeze({
      selectionId:
        `N4S005B001-${String(index+1).padStart(3,'0')}`,

      entryId:source.entryId,
      japanese:source.japanese,
      kana:source.kana,

      commonEvidence:Object.freeze(
        [...source.commonEvidence]
      ),

      rawPos:Object.freeze(
        [...source.pos]
      ),

      misc:Object.freeze(
        [...source.misc]
      ),

      field:Object.freeze(
        [...source.field]
      ),

      dialect:Object.freeze(
        [...source.dialect]
      ),

      reconciliationCategory:
        source.reconciliationCategory,

      selectionRationale:
        `Explicit curriculum review retained ${key} for controlled downstream selection review; this selection preserves evidence identity and does not itself assign N4 membership or lexical acceptance.`,

      evidenceRefs:Object.freeze([
        'N4-SRC-005',
        'N4-SRC-005-REVIEWABLE-EVIDENCE',
        'N4-SRC-005-SELECTION-BATCH-001-RETAINED'
      ])
    });
  }
);

if(selections.length!==31){
  throw new Error(
    `Expected 31 direct selections, got ${selections.length}`
  );
}

/*
 * Source005 Selection Batch001 policy artifact.
 *
 * This artifact defines the first finite review workload for Source005.
 * It deliberately contains no selected records yet.
 *
 * Selection into Batch001 will mean only that a frozen JMdict evidence
 * record has been chosen for explicit Japanese Engine curriculum review.
 * Selection does not mean that the lexical item is N4, accepted, suitable
 * for promotion, or assigned a Master Vocabulary ID.
 *
 * JMdict common metadata, source order, reconciliation category, absence
 * of misc/field/dialect metadata, mechanically unique POS mapping,
 * same-kana status, orthographic form, and multiword-expression status
 * are evidence for review rather than automatic inclusion or exclusion.
 *
 * Later population must preserve source evidence exactly enough to trace
 * each selection back to the materialized Source005 reviewable reservoir.
 * Controlled POS, canonical headword, same-kana and orthographic
 * decisions, register/domain review, bilingual lexical review, romaji,
 * Reviewed/High quality, candidate IDs, acceptance, V-IDs, Master
 * mutation, and promotion remain downstream review responsibilities.
 */

module.exports={
  batchId:
    'N4-SRC-005-SELECTION-BATCH-001',

  sourceId:
    'N4-SRC-005',

  reviewableEvidenceId:
    'N4-SRC-005-REVIEWABLE-EVIDENCE',

  selectionPolicyId:
    'N4-SRC-005-CANDIDATE-SELECTION',

  role:
    'finite-curriculum-review-selection-batch',

  level:
    'N4',

  masterBoundary:
    'V001170',

  masterCount:
    1170,

  sourceReviewableCount:
    32365,

  targetAcceptedCount:
    330,

  batchTargetCount:
    60,

  selectionStrategy:
    'explicit-reviewed-evidence-selection',

  selectionUnit:
    'source-evidence-record',

  selectionImpliesN4:
    false,

  selectionImpliesAcceptance:
    false,

  sourceOrderDeterminesSelection:
    false,

  commonFlagDeterminesSelection:
    false,

  reconciliationCategoryDeterminesSelection:
    false,

  cleanMetadataDeterminesSelection:
    false,

  uniquePosMappingDeterminesSelection:
    false,

  sameKanaAutomaticallyExcluded:
    false,

  sameKanaAutomaticallyIncluded:
    false,

  specializedMetadataAutomaticallyExcluded:
    false,

  specializedMetadataAutomaticallyIncluded:
    false,

  multiwordExpressionAutomaticallyExcluded:
    false,

  multiwordExpressionAutomaticallyIncluded:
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

  vocabularyIdsAssigned:
    false,

  masterMutationAllowed:
    false,

  promotionAllowed:
    false,

  diagnosticContext:{
    reviewableEvidenceCount:
      32365,

    uniquelyMappableCount:
      23947,

    ambiguousMappingCount:
      7745,

    unmappedCount:
      673,

    additionalExactNewCount:
      30668,

    cleanAdditionalExactNewCount:
      23451,

    sameKanaMasterReviewCount:
      1618,

    sameKanaExistingReviewCount:
      79
  },

  rawPosPolicy:
    'evidence-only-requires-explicit-controlled-pos-review',

  multiPosPolicy:
    'review-primary-curriculum-use',

  multiwordExpressionPolicy:
    'review-as-explicit-expression-not-forced-simple-word',

  sameKanaPolicy:
    'explicit-distinct-homophone-or-variant-review',

  orthographicVariantPolicy:
    'explicit-canonical-surface-review',

  registerDomainPolicy:
    'evidence-for-review-not-automatic-membership',

  selections:Object.freeze(selections),

  selectedCount:
    selections.length,

  acceptedCount:
    0,

  rejectedCount:
    0,

  deferredCount:
    0,

  selectionIdsAssigned:
    true,

  candidateIdsAssigned:
    false,

  nextSelectionId:
    'N4S005B001-032',

  selectionIdFormat:
    'N4S005B001-NNN',

  candidateIdPolicy:
    'assign-only-after-selection-record-is-created',

  masterIdPolicy:
    'do-not-assign-V-ids-before-promotion',

  futureSelectionRecordSchema:[
    'selectionId',
    'entryId',
    'japanese',
    'kana',
    'commonEvidence',
    'rawPos',
    'misc',
    'field',
    'dialect',
    'reconciliationCategory',
    'selectionRationale',
    'evidenceRefs'
  ],

  forbiddenFutureSelectionFields:[
    'candidateId',
    'controlledPos',
    'canonicalHeadword',
    'meaningEn',
    'meaningZhTW',
    'romaji',
    'decision',
    'status',
    'confidence',
    'jlpt',
    'vocabularyId'
  ],

  requireExplicitSelectionRationale:
    true,

  requireEntryIdTraceability:
    true,

  requireSource005EvidenceRef:
    true,

  requireReviewableEvidenceRef:
    true,

  requireUniqueSelectionId:
    true,

  requireUniqueNormalizedLexicalKeyWithinBatch:
    true,

  requireEvidenceRecordMatch:
    true,

  batchPopulationState:
    'reviewed-retained-materialized',

  nextStage:
    'perform-downstream-lexical-quality-review',

  note:
    'Source005 Selection Batch001 now materializes exactly the 31 JMdict evidence records explicitly retained after the completed sixty-record curriculum review. Each selection receives a stable Batch001 selection ID and preserves exact Source005 reviewable-evidence identity, source surface, metadata, reconciliation category, explicit selection rationale, and traceability to the reviewed retained set. The other 29 reviewed workload records are not selected because 23 were deferred and 6 rejected during the explicit curriculum review. Selection of these 31 records is still not N4 membership and is not final lexical acceptance. Candidate IDs and Vocabulary IDs are not assigned, bilingual lexical review and romaji validation are not performed here, Master Vocabulary remains unchanged at V001170, and no vocabulary record is promoted. The next increment performs the downstream lexical-quality work required before any accepted candidate can advance toward promotion.'
};
