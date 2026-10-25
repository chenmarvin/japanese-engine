'use strict';
// Editorial proposals only. Never rewrite Source005 or approve/publish a candidate.
const packet=require('./v170-pending-lexical-review-packet.js');
// Prior suggestions retained verbatim for traceability; never active replacements.
const historicalProposals=Object.freeze({
 V170S005D000286:Object.freeze({decision:'REPLACE_COMPOUND_ONLY_EXAMPLE_OR_RECLASSIFY',candidateHeadword:null,candidateKana:null,reason:'歌詞/かし is evidence for the compound, not independent 詞/ことば.',nextEvidence:'Independent dictionary citation for standalone 詞/ことば and a sentence using that exact reading; otherwise select a different independently attested entry.'}),
 V170S005D000291:Object.freeze({decision:'SEPARATE_BOUND_FORM_FROM_WORD',candidateHeadword:'五つ',candidateKana:'いつつ',reason:'五つ/いつつ is a count expression; its example does not establish 五/いつ as a standalone word.',nextEvidence:'Check 五つ/いつつ against approved Master for duplicates and validate its lexical classification and bilingual example before any proposed substitution.'}),
 V170S005D000347:Object.freeze({decision:'SOURCE_IDENTITY_CONFLICT',candidateHeadword:'妻',candidateKana:'つま',reason:'Spouse gloss and tsuma reading suggest 妻/つま, while the original source is 具; a suggestion is not a correction.',nextEvidence:'Inspect the original Source005 row and independent dictionary records for both 具 and 妻, documenting a source correction decision.'}),
 V170S005D000376:Object.freeze({decision:'BOUND_MORPHEME_OR_REPLACE',candidateHeadword:null,candidateKana:null,reason:'The metalinguistic 児/じ sentence cannot validate the source 児/こ as an independent lexical word.',nextEvidence:'Dictionary evidence for morphological status and reading; either provide an ordinary usage example or mark as bound-form-only and choose a different word.'})
});
function prepare(){
 const source=packet.prepare().records.filter(r=>Object.hasOwn(historicalProposals,r.selectionId));
 if(source.length!==4)throw new Error('Blocked lexical inventory changed; re-review required');
 const records=source.map(r=>{
  const proposal=r.recordedAIReviewRoute;
  if(!proposal||proposal.recommendation!=='DEFER_FOR_EVIDENCE'||proposal.reviewerType!=='AI'||proposal.reviewerApproved!==false)
   throw new Error('Missing pending AI remediation route: '+r.selectionId);
  if(r.disposition!=='BLOCKED_LEXICAL_EVIDENCE'||r.dictionaryVerified||r.eligibleForPromotion)
   throw new Error('Blocked review invariant violated: '+r.selectionId);
  return Object.freeze({selectionId:r.selectionId,sourceHeadword:r.sourceHeadword,sourceKana:r.sourceKana,
   exampleJapanese:r.exampleJapanese,exampleKana:r.exampleKana,reason:proposal.reason,
   proposedDecision:proposal.proposedDecision,candidateHeadword:proposal.candidateHeadword,
   candidateKana:proposal.candidateKana,nextEvidence:proposal.nextAction,
   recordedAIReviewRoute:proposal,historicalProposal:historicalProposals[r.selectionId],
   historicalProposalStatus:'HISTORICAL_UNAPPLIED_ROUTING_SUGGESTION',
   sourcePreserved:true,candidateVerified:false,reviewerApproved:false,eligibleForPromotion:false});
 });
 return Object.freeze({records:Object.freeze(records),count:records.length,sourceMutated:false,
  promotionPerformed:false,approvalImplied:false});
}
module.exports=Object.freeze({...prepare(),prepare});
