'use strict';
// Auditable staged-candidate decisions. No reviewer claims or promotion are inferred.
const staging=require('./v170-source005-review-staging.js');
const quality=require('./v170-lexical-quality-gate.js');
const canonical=require('./v170-canonical-collision-gate.js');
const {compoundOnly}=require('./v170-core-example-surface-evidence.js');
const valid=s=>typeof s==='string'&&s.trim().length>0;
const iso=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&
 !Number.isNaN(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
const pos=new Set(['N','V1','V2','V3','A-i','A-na','ADV','CONJ','EXP']);
function assess(proposals,limit=500,correction=null){
 if(!Array.isArray(proposals))throw new TypeError('proposals must be an array');
 const staged=staging.stage(limit),byId=new Map(staged.records.map(r=>[r.selectionId,r]));
 const duplicateCanonical=new Set(canonical.duplicateIndices(proposals));
 const counts=new Map();
 for(const r of proposals)if(r&&valid(r.selectionId))counts.set(r.selectionId,(counts.get(r.selectionId)||0)+1);
 const results=proposals.map((r,index)=>{
   const source=r&&byId.get(r.selectionId),blockers=[];
   if(!source){blockers.push('UNKNOWN_STAGED_SELECTION');}
   else{
     blockers.push(...canonical.inspect(r,'REVIEWED_DISTINCT').blockers);
     if(duplicateCanonical.has(index))blockers.push('DUPLICATE_CANONICAL_PROPOSAL');
     if(counts.get(r.selectionId)>1)blockers.push('DUPLICATE_STAGED_DECISION');
     if(r.sourceEntryId!==source.sourceEntryId||r.japanese!==source.japanese||r.kana!==source.kana)
       blockers.push('SOURCE_IDENTITY_MISMATCH');
     if(r.reviewSourceRef!=='Source005:'+source.sourceEntryId)blockers.push('SOURCE_REFERENCE_REQUIRED');
     if(r.curriculumDecision!=='ACCEPT')blockers.push('CURRICULUM_ACCEPTANCE_REQUIRED');
     if(!pos.has(r.controlledPos))blockers.push('CONTROLLED_POS_REVIEW_REQUIRED');
     const corrected=correction&&correction.disposition==='CORRECTED'&&correction.selectionId===r.selectionId;
     const expectedHeadword=corrected?correction.correctedHeadword:source.japanese;
  if(compoundOnly({japanese:expectedHeadword,kana:corrected?correction.correctedKana:source.kana,
   review:r}))blockers.push('CORE_EXAMPLE_LEXEME_MISMATCH');
     if(r.canonicalHeadword!==expectedHeadword||r.orthographicDecision!=='REVIEWED_CANONICAL')
       blockers.push('ORTHOGRAPHIC_REVIEW_REQUIRED');
     if(r.registerDecision!=='REVIEWED_APPROPRIATE')blockers.push('REGISTER_REVIEW_REQUIRED');
     if(r.status!=='Reviewed'||r.confidence!=='High')blockers.push('QUALITY_REVIEW_REQUIRED');
     if(!valid(r.romaji)||r.romajiValidated!==true)blockers.push('ROMAJI_VALIDATION_REQUIRED');
     if(!valid(r.baseForm))blockers.push('BASE_FORM_REQUIRED');
     if(!r.meanings||!valid(r.meanings.en)||!valid(r.meanings['zh-TW'])||r.bilingualReviewed!==true)
       blockers.push('BILINGUAL_REVIEW_REQUIRED');
     if(!valid(r.reviewerId)||!iso(r.reviewDate)||!valid(r.reviewerEvidence)||!valid(r.reviewNote)||
        !valid(r.exampleReviewEvidence))blockers.push('REVIEW_PROVENANCE_REQUIRED');
     if(!corrected&&valid(r.correctedKana)&&r.correctedKana!==source.kana) blockers.push('UNDOCUMENTED_READING_CHANGE');
  if(correction&&correction.selectionId===r.selectionId&&
   ((correction.sourceMeanings!==undefined&&['en','zh-TW'].some(locale=>r.meanings?.[locale]!==correction.sourceMeanings?.[locale]))||
    (correction.sourceExampleTranslations!==undefined&&['en','zh-TW'].some(locale=>r.coreExampleTranslations?.[locale]!==correction.sourceExampleTranslations?.[locale]))))
   blockers.push('LINGUISTIC_REVIEW_CONTENT_MISMATCH');
  if(correction&&correction.selectionId===r.selectionId&&correction.disposition==='VERIFIED_AS_IS'&&
     ((correction.sourceExample!==undefined&&r.coreExampleJapanese!==correction.sourceExample)||
      (correction.sourceExampleKana!==undefined&&r.coreExampleKana!==correction.sourceExampleKana)))
    blockers.push('LINGUISTIC_REVIEW_CONTENT_MISMATCH');
     if(corrected&&(r.correctedKana!==correction.correctedKana||r.coreExampleJapanese!==correction.correctedExample || (correction.correctedExampleKana!==undefined && r.coreExampleKana!==correction.correctedExampleKana))) blockers.push('LINGUISTIC_CORRECTION_NOT_APPLIED');
     if(!valid(r.coreExampleJapanese)||!r.coreExampleJapanese.includes(expectedHeadword)||
        !valid(r.coreExampleKana)||!r.coreExampleTranslations||
        !valid(r.coreExampleTranslations.en)||!valid(r.coreExampleTranslations['zh-TW'])||
        r.coreExampleReviewed!==true)blockers.push('CORE_EXAMPLE_REVIEW_REQUIRED');
     if(r.sameKanaDecision!=='REVIEWED_DISTINCT'&&r.sameKanaDecision!=='NOT_APPLICABLE')
       blockers.push('SAME_KANA_DECISION_REQUIRED');
     // Existing approved-queue quality gate cannot be bypassed by staged IDs.
     if(quality.evaluate(r).eligible)blockers.push('STAGING_BOUNDARY_VIOLATION');
   }
   return Object.freeze({index,selectionId:r&&valid(r.selectionId)?r.selectionId:null,
     readyForManualPromotionReview:blockers.length===0,blockers:Object.freeze(blockers)});
 });
 const blockerCounts={};
 for(const r of results)for(const b of r.blockers)blockerCounts[b]=(blockerCounts[b]||0)+1;
 return Object.freeze({total:results.length,readyCount:results.filter(r=>r.readyForManualPromotionReview).length,
  blockedCount:results.filter(r=>!r.readyForManualPromotionReview).length,
  blockerCounts:Object.freeze(blockerCounts),results:Object.freeze(results),
  vocabularyIdsAssigned:false,coreExampleIdsAssigned:false,promotionPerformed:false});
}
module.exports=Object.freeze({assess});
