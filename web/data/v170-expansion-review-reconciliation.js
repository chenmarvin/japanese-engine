'use strict';
// Reconcile human-edited review submissions with the 500-slot milestone workbook.
// This module only reports evidence and blockers. It never approves or promotes.
const workbook=require('./v170-expansion-review-workbook.js');
const {evidence:coreExampleEvidence}=require('./v170-core-example-surface-evidence.js');
const valid=s=>typeof s==='string'&&s.trim().length>0;
const date=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&
 !Number.isNaN(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;
const allowedPos=new Set(['N','V1','V2','V3','A-i','A-na','ADV','CONJ','EXP']);
function reconcile(submissions=[],batchSize=100){
 if(!Array.isArray(submissions))throw new TypeError('submissions must be an array');
 const source=workbook.prepare(batchSize),expected=source.batches.flatMap(b=>b.records);
 const byId=new Map(expected.map(r=>[r.selectionId,r]));
 const grouped=new Map(),unknown=[];
 for(const [index,r] of submissions.entries()){
  if(!r||!byId.has(r.selectionId)){unknown.push(Object.freeze({index,selectionId:r&&r.selectionId||null,code:'UNKNOWN_SELECTION'}));continue;}
  const items=grouped.get(r.selectionId)||[];items.push(r);grouped.set(r.selectionId,items);
 }
 const rows=expected.map(base=>{
  const items=grouped.get(base.selectionId)||[],r=items[0],blockers=[];
  if(!r)blockers.push('MISSING_SUBMISSION');
  if(items.length>1)blockers.push('DUPLICATE_SUBMISSION');
  if(r){
   if(r.sourceEntryId!==base.sourceEntryId||r.japanese!==base.japanese||r.kana!==base.kana||
      r.sourceRef!==base.sourceRef)blockers.push('SOURCE_IDENTITY_MISMATCH');
   if(!allowedPos.has(r.controlledPos))blockers.push('CONTROLLED_POS_REVIEW_REQUIRED');
   if(r.curriculumDecision!=='ACCEPT')blockers.push('CURRICULUM_ACCEPTANCE_REQUIRED');
   if(r.canonicalHeadword!==base.japanese||r.orthographicDecision!=='REVIEWED_CANONICAL')blockers.push('ORTHOGRAPHIC_REVIEW_REQUIRED');
   if(r.registerDecision!=='REVIEWED_APPROPRIATE')blockers.push('REGISTER_REVIEW_REQUIRED');
   if(!['NOT_APPLICABLE','REVIEWED_DISTINCT'].includes(r.sameKanaDecision))blockers.push('SAME_KANA_REVIEW_REQUIRED');
   if(!valid(r.romaji)||r.romajiValidated!==true||!valid(r.baseForm))blockers.push('ROMAJI_BASE_FORM_REVIEW_REQUIRED');
   if(!r.meanings||!valid(r.meanings.en)||!valid(r.meanings['zh-TW'])||r.bilingualReviewed!==true)blockers.push('BILINGUAL_REVIEW_REQUIRED');
   if(!coreExampleEvidence({...base,review:{coreExampleJapanese:r.coreExampleJapanese}}).valid||!valid(r.coreExampleKana)||
      !r.coreExampleTranslations||!valid(r.coreExampleTranslations.en)||!valid(r.coreExampleTranslations['zh-TW'])||
      r.coreExampleReviewed!==true)blockers.push('CORE_EXAMPLE_REVIEW_REQUIRED');
   if(!valid(r.reviewerId)||!date(r.reviewDate)||!valid(r.reviewerEvidence)||!valid(r.reviewNote)||
      !valid(r.exampleReviewEvidence)||r.reviewerApproved!==true)blockers.push('REVIEW_SIGNOFF_REQUIRED');
  }
  return Object.freeze({selectionId:base.selectionId,slot:base.slot,submitted:items.length>0,
   readyForControlledPromotion:blockers.length===0,blockers:Object.freeze(blockers)});
 });
 const counts={};for(const row of rows)for(const code of row.blockers)counts[code]=(counts[code]||0)+1;
 const ready=rows.filter(r=>r.readyForControlledPromotion).length;
 return Object.freeze({target:500,submittedCount:submissions.length,recognizedCount:rows.filter(r=>r.submitted).length,
  unknownCount:unknown.length,readyCount:ready,blockedCount:rows.length-ready,
  complete:ready===500&&unknown.length===0&&submissions.length===500,
  blockerCounts:Object.freeze(counts),unknown:Object.freeze(unknown),
  rows:Object.freeze(rows),promotionPerformed:false});
}
module.exports=Object.freeze({reconcile});
