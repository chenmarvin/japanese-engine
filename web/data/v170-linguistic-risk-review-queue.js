'use strict';
// Editorial work queue. Classification is triage, not linguistic certification.
const workbook=require('./v170-expansion-review-workbook.js');
const triage=require('./v170-linguistic-risk-triage.js');
const resolution=require('./v170-linguistic-risk-resolution.js');
const canonical=require('./v170-canonical-collision-gate.js');
const priority=Object.freeze({MEANING_REQUIRES_REVIEW:0,EXAMPLE_READING_REQUIRES_REVIEW:0,SOURCE_READING_CONFLICT:0,NONSTANDARD_ORTHOGRAPHY:1,HEADWORD_SURFACE_REQUIRES_INSPECTION:2});
const actions=Object.freeze({
 MEANING_REQUIRES_REVIEW:'Verify the selected lexical sense and both meanings/translations against cited dictionary evidence; preserve documented alternative senses and independently review any provisional repair.',
 EXAMPLE_READING_REQUIRES_REVIEW:'Verify the complete example kana against the Japanese sentence and controlled conjugation evidence; a provisional repair is not independent review.',
 SOURCE_READING_CONFLICT:'Verify the source reading against a cited authoritative Japanese dictionary and correct the draft if needed.',
 NONSTANDARD_ORTHOGRAPHY:'Confirm contemporary orthography and record whether the historical or variant spelling is retained.',
 HEADWORD_SURFACE_REQUIRES_INSPECTION:'Check the example for an appropriate inflected or alternate headword surface and validate its kana and translations.'
});
function prepare(resolutions=[],batchSize=25,proposals=[]){
 if(!Array.isArray(proposals))throw new TypeError('Promotion proposals must be an array');
 if(!Number.isInteger(batchSize)||batchSize<1||batchSize>500)throw new RangeError('Batch size must be 1..500');
 const rows=workbook.prepare().batches.flatMap(b=>b.records);
 const byId=new Map(rows.map(r=>[r.selectionId,r]));
 const proposed=new Map();
 for(const proposal of proposals){
  if(!proposal||!byId.has(proposal.selectionId))throw new Error('Proposal outside review workbook');
  if(proposed.has(proposal.selectionId))throw new Error('Duplicate correction proposal');
  proposed.set(proposal.selectionId,proposal);
 }
 const validated=new Set(resolution.assess(resolutions).resolvedIds);
 const byResolution=new Map(resolutions.map(item=>[item.selectionId,item]));
 const closed=new Set([...validated].filter(id=>{
  const item=byResolution.get(id);
  const proposal=proposed.get(id);
  if(proposal&&(proposal.sourceEntryId!==byId.get(id).sourceEntryId||
   proposal.japanese!==byId.get(id).japanese||proposal.kana!==byId.get(id).kana||
   proposal.reviewSourceRef!==byId.get(id).sourceRef))return false;
  if(proposal&&((item.sourceMeanings!==undefined&&['en','zh-TW'].some(locale=>proposal.meanings?.[locale]!==item.sourceMeanings?.[locale]))||
   (item.sourceExampleTranslations!==undefined&&['en','zh-TW'].some(locale=>proposal.coreExampleTranslations?.[locale]!==item.sourceExampleTranslations?.[locale]))))return false;
  if(item.disposition!=='CORRECTED')return !proposal||
   ((item.sourceExample===undefined||proposal.coreExampleJapanese===item.sourceExample)&&
    (item.sourceExampleKana===undefined||proposal.coreExampleKana===item.sourceExampleKana));
  return proposal && proposal.sourceEntryId===byId.get(id).sourceEntryId && proposal.japanese===byId.get(id).japanese && proposal.kana===byId.get(id).kana && proposal.reviewSourceRef===byId.get(id).sourceRef && proposal.canonicalHeadword===item.correctedHeadword &&
   (item.correctedExampleKana===undefined || proposal.coreExampleKana===item.correctedExampleKana) && proposal.coreExampleJapanese===item.correctedExample && proposal.correctedKana===item.correctedKana;
 }));
 const records=triage.prepare().records.filter(r=>!closed.has(r.selectionId)).map(r=>{
  const source=byId.get(r.selectionId);
  if(!source)throw new Error('Risk not in controlled workbook');
  const draftHeadword=source.review.canonicalHeadword||source.japanese;
  const draftKana=source.review.correctedKana||source.kana;
  const collision=canonical.inspect({canonicalHeadword:draftHeadword,kana:draftKana});
  const reasons=Object.freeze([...r.reasons].sort((a,b)=>(priority[a]??99)-(priority[b]??99)));
  return Object.freeze({selectionId:r.selectionId,sourceRef:source.sourceRef,
   japanese:r.japanese,kana:r.kana,compoundOnlyExample:r.compoundOnlyExample,
   draftHeadword,draftKana,draftRomaji:source.review.romaji||'',
   sourcePosEvidence:Object.freeze([...(source.sourcePosEvidence||[])]),
   sourceSameKanaMasterIds:Object.freeze([...(source.sameKanaMasterIds||[])]),
   canonicalMasterIds:collision.exactMasterIds,canonicalSameKanaMasterIds:collision.sameKanaMasterIds,
   coreExampleJapanese:source.review.coreExampleJapanese,
   coreExampleKana:source.review.coreExampleKana,
   draftReviewNote:source.review.draftReviewNote,
   meanings:source.review.meanings,
   coreExampleTranslations:source.review.coreExampleTranslations,
   reasons,priority:Math.min(...reasons.map(reason=>priority[reason]??99)),
   reviewActions:Object.freeze(reasons.map(reason=>actions[reason]||'Review flagged linguistic evidence.')),
   status:'REQUIRES_LINGUISTIC_REVIEW',eligibleForPromotion:false});
 }).sort((a,b)=>a.priority-b.priority||a.selectionId.localeCompare(b.selectionId));
 const batches=[];
 for(let i=0;i<records.length;i+=batchSize){
  const items=Object.freeze(records.slice(i,i+batchSize));
  batches.push(Object.freeze({batchId:'V170-LINGUISTIC-RISK-'+String(batches.length+1).padStart(3,'0'),count:items.length,records:items}));
 }
 return Object.freeze({totalFlagged:triage.prepare().flaggedCount,resolved:closed.size,
  outstanding:records.length,unappliedCorrections:validated.size-closed.size,
  batchSize,batchCount:batches.length,batches:Object.freeze(batches),
  approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({prepare,priority,actions});
