'use strict';
// Evidence-based screening: spelling variants and same-reading words require
// human sense review. Never equate a kana match with lexical identity.
const inventory=require('./v170-expansion-inventory.js');
const master=require('./v170-master-baseline.js');
const triage=require('./v170-discovery-orthography-triage-001.js');
const norm=s=>String(s).normalize('NFKC').trim();
const byKana=new Map(),byJapanese=new Map();
for(const m of master.entries){for(const [map,key] of [[byKana,norm(m.kana)],[byJapanese,norm(m.japanese)]]){
 if(!map.has(key))map.set(key,[]);map.get(key).push(m.id);
}}
const suggestions=new Map(triage.records.map(r=>[r.selectionId,r]));
function screen(){
 const candidates=inventory.plan().records.filter(r=>r.origin==='SOURCE005_DISCOVERY');
 const rows=candidates.map(r=>{
  const t=suggestions.get(r.selectionId);
  const sameKana=byKana.get(norm(r.kana))||[];
  const sameHeadword=byJapanese.get(norm(r.japanese))||[];
  const spellingVariant=t&&t.orthographyDiffers;
  const requiresReview=!!(sameKana.length||sameHeadword.length||spellingVariant);
  const contemporaryMatch=t&&norm(t.proposedContemporarySpelling)!==norm(r.japanese);
  const category=sameHeadword.length?'EXACT_HEADWORD_COLLISION':contemporaryMatch?'ORTHOGRAPHY_VARIANT_REVIEW':sameKana.length?'SAME_READING_SENSE_REVIEW':'NO_MASTER_MATCH';
  return Object.freeze({selectionId:r.selectionId,sourceEntryId:r.sourceEntryId,
   japanese:r.japanese,kana:r.kana,
   proposedContemporarySpelling:t?.proposedContemporarySpelling||null,
   sameKanaMasterIds:Object.freeze([...sameKana]),
   sameHeadwordMasterIds:Object.freeze([...sameHeadword]),
   screeningStatus:requiresReview?'LEXICAL_IDENTITY_REVIEW_REQUIRED':'NO_MASTER_SURFACE_OR_KANA_MATCH',
   reviewCategory:category,
   lexicalDistinctnessApproved:false,curriculumApproved:false,eligibleForPromotion:false});
 });
 return Object.freeze({screenedCount:rows.length,identityReviewCount:rows.filter(r=>r.screeningStatus==='LEXICAL_IDENTITY_REVIEW_REQUIRED').length,
  noMatchCount:rows.filter(r=>r.screeningStatus==='NO_MASTER_SURFACE_OR_KANA_MATCH').length,
  categoryCounts:Object.freeze(Object.fromEntries(['EXACT_HEADWORD_COLLISION','ORTHOGRAPHY_VARIANT_REVIEW','SAME_READING_SENSE_REVIEW','NO_MASTER_MATCH'].map(c=>[c,rows.filter(r=>r.reviewCategory===c).length]))),
  records:Object.freeze(rows),promotionPerformed:false});
}
module.exports=Object.freeze({screen});
