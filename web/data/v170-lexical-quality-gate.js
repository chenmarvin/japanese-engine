'use strict';

// Pure lexical-quality gate for the v1.70 review queue.
// A selected source record is never accepted merely by appearing here.
const queue = require('./v170-source005-review-queue.js');
const canonical = require('./v170-canonical-collision-gate.js');
const {compoundOnly}=require('./v170-core-example-surface-evidence.js');
const allowedPos = new Set(['N','V1','V2','V3','A-i','A-na','ADV','CONJ','EXP']);
const byId = new Map(queue.records.map(r => [r.selectionId,r]));
const valid = s => typeof s === 'string' && s.trim().length > 0;
const validIsoDate = value => {
  if(typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year,month,day]=value.split('-').map(Number);
  if(year<1 || month<1 || month>12 || day<1) return false;
  const leap=year%4===0 && (year%100!==0 || year%400===0);
  const days=[31,leap?29:28,31,30,31,30,31,31,30,31,30,31];
  return day<=days[month-1];
};

function evaluate(record,correction=null) {
  const blockers = [];
  if(!record || !valid(record.selectionId) || !byId.has(record.selectionId)) {
    return Object.freeze({eligible:false,blockers:Object.freeze(['UNKNOWN_SELECTION'])});
  }
  const source = byId.get(record.selectionId);
  blockers.push(...canonical.inspect(record).blockers);
  if(record.sourceEntryId !== source.sourceEntryId ||
     record.japanese !== source.japanese ||
     record.kana !== source.kana ||
     record.controlledPos !== source.controlledPos) {
    blockers.push('SOURCE_IDENTITY_MISMATCH');
  }
  if(record.reviewSourceRef !== 'Source005:' + source.sourceEntryId) {
    blockers.push('REVIEW_SOURCE_REFERENCE_MISMATCH');
  }
  if(source.exactMasterCollision) blockers.push('EXACT_MASTER_COLLISION');
  if(source.sameKanaMasterIds.length && record.sameKanaDecision !== 'DISTINCT_LEXEME_REVIEWED') {
    blockers.push('SAME_KANA_REVIEW_REQUIRED');
  }
  if(!allowedPos.has(source.controlledPos)) blockers.push('UNSUPPORTED_CONTROLLED_POS');
  if(record.curriculumDecision !== 'ACCEPT') blockers.push('CURRICULUM_ACCEPTANCE_REQUIRED');
  const corrected=correction&&correction.disposition==='CORRECTED'&&correction.selectionId===record.selectionId;
  const expectedHeadword=corrected?correction.correctedHeadword:source.japanese;
  if(compoundOnly({japanese:expectedHeadword,kana:corrected?correction.correctedKana:source.kana,
   review:record}))blockers.push('CORE_EXAMPLE_LEXEME_MISMATCH');
  if(record.canonicalHeadword !== expectedHeadword) blockers.push('CANONICAL_HEADWORD_REVIEW_REQUIRED');
  if(!corrected && valid(record.correctedKana) && record.correctedKana!==source.kana) blockers.push('UNDOCUMENTED_READING_CHANGE');
  if(correction&&correction.selectionId===record.selectionId&&
   ((correction.sourceMeanings!==undefined&&['en','zh-TW'].some(locale=>record.meanings?.[locale]!==correction.sourceMeanings?.[locale]))||
    (correction.sourceExampleTranslations!==undefined&&['en','zh-TW'].some(locale=>record.coreExampleTranslations?.[locale]!==correction.sourceExampleTranslations?.[locale]))))
   blockers.push('LINGUISTIC_REVIEW_CONTENT_MISMATCH');
  if(correction&&correction.selectionId===record.selectionId&&correction.disposition==='VERIFIED_AS_IS'&&
     ((correction.sourceExample!==undefined&&record.coreExampleJapanese!==correction.sourceExample)||
      (correction.sourceExampleKana!==undefined&&record.coreExampleKana!==correction.sourceExampleKana)))
    blockers.push('LINGUISTIC_REVIEW_CONTENT_MISMATCH');
  if(corrected && (record.correctedKana!==correction.correctedKana || record.coreExampleJapanese!==correction.correctedExample || (correction.correctedExampleKana!==undefined && record.coreExampleKana!==correction.correctedExampleKana))) blockers.push('LINGUISTIC_CORRECTION_NOT_APPLIED');
  if(record.orthographicDecision !== 'REVIEWED_CANONICAL') blockers.push('ORTHOGRAPHIC_REVIEW_REQUIRED');
  if(record.registerDecision !== 'REVIEWED_APPROPRIATE') blockers.push('REGISTER_REVIEW_REQUIRED');
  if(record.status !== 'Reviewed' || record.confidence !== 'High') blockers.push('QUALITY_REVIEW_REQUIRED');
  if(!valid(record.romaji) || record.romajiValidated !== true) blockers.push('ROMAJI_VALIDATION_REQUIRED');
  if(!valid(record.baseForm)) blockers.push('BASE_FORM_REQUIRED');
  if(!record.meanings || !valid(record.meanings.en) || !valid(record.meanings['zh-TW']) ||
     record.bilingualReviewed !== true) blockers.push('BILINGUAL_REVIEW_REQUIRED');
  if(!valid(record.reviewNote) || !valid(record.reviewerEvidence)) blockers.push('REVIEW_EVIDENCE_REQUIRED');
  if(!valid(record.reviewerId) || !valid(record.reviewDate) ||
     !validIsoDate(record.reviewDate) ||
     !valid(record.reviewSourceRef) || !valid(record.exampleReviewEvidence)) {
    blockers.push('REVIEW_PROVENANCE_REQUIRED');
  }
  if(!valid(record.coreExampleJapanese) || !record.coreExampleJapanese.includes(expectedHeadword)) {
    blockers.push('CORE_EXAMPLE_TARGET_MISSING');
  }
  if(!valid(record.coreExampleJapanese) || !valid(record.coreExampleKana) ||
     !record.coreExampleTranslations ||
     !valid(record.coreExampleTranslations.en) ||
     !valid(record.coreExampleTranslations['zh-TW']) ||
     record.coreExampleReviewed !== true) blockers.push('CORE_EXAMPLE_REVIEW_REQUIRED');
  // Review decisions cannot be made on the immutable queue record itself.
  // The proposed record is independent, preserving an auditable boundary.
  return Object.freeze({eligible:blockers.length===0,blockers:Object.freeze(blockers)});
}
module.exports = Object.freeze({queueId:queue.queueId,evaluate});
