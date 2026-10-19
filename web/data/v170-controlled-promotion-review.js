'use strict';
// Read-only promotion readiness: editorial acceptance AND existing lexical gate.
const gate=require('./v170-lexical-quality-gate.js');
const canonical=require('./v170-canonical-collision-gate.js');
const triage=require('./v170-linguistic-risk-triage.js');
const riskResolution=require('./v170-linguistic-risk-resolution.js');
const queue=require('./v170-source005-review-queue.js');
const staged=require('./v170-staged-review-workflow.js');
const staging=require('./v170-source005-review-staging.js');
const reserveIds=new Set(queue.records.map(r=>r.selectionId));
const stagedIds=new Set(staging.stage(500).records.map(r=>r.selectionId));
function assess(workbook,decisions=[],proposals=[],riskResolutions=[]){
 const {manifest}=require('./v170-linguistic-review-manifest.js');
 if(!Array.isArray(proposals))throw new TypeError('Proposals must be an array');
 const review=manifest(workbook,decisions);
 const byId=new Map(review.records.map(r=>[r.selectionId,r]));
 const riskById=new Map(triage.prepare().records.map(r=>[r.selectionId,r]));
 riskResolution.assess(riskResolutions);
 const resolvedRiskById=new Map(riskResolutions.map(r=>[r.selectionId,r]));
 const rowsById=new Map(workbook.batches.flatMap(b=>b.records||[]).map(r=>[r.selectionId,r]));
 const seen=new Set();
 const duplicateCanonical=new Set(canonical.duplicateIndices(proposals));
 const results=proposals.map((proposal,index)=>{
  const id=proposal&&proposal.selectionId;
  if(!byId.has(id))throw new Error('Proposal outside review workbook');
  if(seen.has(id))throw new Error('Duplicate promotion proposal');
  seen.add(id);
  const editorial=byId.get(id);
  const blockers=[];
  if(duplicateCanonical.has(index))blockers.push('DUPLICATE_CANONICAL_PROPOSAL');
  if(editorial.decision!=='ACCEPT')blockers.push('EDITORIAL_ACCEPTANCE_REQUIRED');
  if(riskById.has(id)){
   const resolution=resolvedRiskById.get(id);
   if(!resolution)blockers.push('LINGUISTIC_RISK_REQUIRES_RESOLUTION');
   else if(
    ((resolution.sourceMeanings!==undefined&&['en','zh-TW'].some(locale=>proposal.meanings?.[locale]!==resolution.sourceMeanings?.[locale]))||
     (resolution.sourceExampleTranslations!==undefined&&['en','zh-TW'].some(locale=>proposal.coreExampleTranslations?.[locale]!==resolution.sourceExampleTranslations?.[locale]))))
    blockers.push('LINGUISTIC_REVIEW_CONTENT_MISMATCH');
   else if(resolution.disposition==='VERIFIED_AS_IS'&&
    ((resolution.sourceExample!==undefined&&proposal.coreExampleJapanese!==resolution.sourceExample)||
     (resolution.sourceExampleKana!==undefined&&proposal.coreExampleKana!==resolution.sourceExampleKana)))
    blockers.push('LINGUISTIC_REVIEW_CONTENT_MISMATCH');
   else if(resolution.disposition==='CORRECTED' &&
    (proposal.canonicalHeadword!==resolution.correctedHeadword ||
     proposal.correctedKana!==resolution.correctedKana ||
     proposal.coreExampleJapanese!==resolution.correctedExample || (resolution.correctedExampleKana!==undefined && proposal.coreExampleKana!==resolution.correctedExampleKana)))
    blockers.push('LINGUISTIC_CORRECTION_NOT_APPLIED');
  }
  if(!reserveIds.has(id)){
   if(!stagedIds.has(id)) blockers.push('UNKNOWN_STAGED_SELECTION');
   else {
    const stagedResult=staged.assess([proposal],500,resolvedRiskById.get(id)||null).results[0];
    blockers.push(...stagedResult.blockers);
   }
  }else blockers.push(...gate.evaluate(proposal,resolvedRiskById.get(id)||null).blockers);
  // Do not infer review provenance from the lexical proposal; both gates are independent.
  return Object.freeze({selectionId:id,eligible:blockers.length===0,blockers:Object.freeze([...new Set(blockers)])});
 });
 return Object.freeze({reviewCoverage:review.reviewCoverage,proposed:results.length,
  eligible:results.filter(r=>r.eligible).length,blocked:results.filter(r=>!r.eligible).length,
  results:Object.freeze(results),promotionPerformed:false,vocabularyIdsAssigned:false,coreExampleIdsAssigned:false});
}
module.exports=Object.freeze({assess});
