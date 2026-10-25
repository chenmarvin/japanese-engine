'use strict';
// Exhaustive, non-promoting inventory of the 23 Source005 reading conflicts.
// This records editorial routing, not reviewer decisions or corrections.
const triage=require('./v170-linguistic-risk-triage.js');
const amendments=require('./v170-provisional-reading-amendments.js');
const routing=require('./v170-priority-review-routing.js');
const blocked=Object.freeze({
 V170S005D000286:'詞/ことば: 歌詞 is compound-only evidence; verify standalone spelling, reading and example.',
 V170S005D000291:'五/いつ: 五つ/いつつ does not establish standalone 五/いつ as a teachable lexical item.',
 V170S005D000347:'具/つま: spouse meaning conflicts with written headword; investigate Source005 without silently replacing it.',
 V170S005D000376:'児/こ: metalinguistic sentence does not establish ordinary standalone lexical usage.'
});
const verification=Object.freeze({
 V170S005D000396:'事由/じゆう: 漢字ペディア confirms the reading and 欠席の事由 usage; editorial register and curriculum review remain pending.'
});
// Proposed review routes are evidence tasks, not applied spelling/reading changes.
const historicalPendingReview=Object.freeze({
 V170S005D000286:Object.freeze({issue:'COMPOUND_ONLY',nextAction:'Check whether standalone 詞/ことば is defensible; otherwise select an independently attested lexical unit and author a matching example.',requires:['dictionary-headword','reading','standalone-example','bilingual-sense']}),
 V170S005D000291:Object.freeze({issue:'MORPHOLOGICAL_BOUNDARY',nextAction:'Distinguish 五/いつ from the attested 五つ/いつつ unit; choose an independently supported lexical entry.',requires:['dictionary-headword','reading','lexical-boundary','example-kana']}),
 V170S005D000347:Object.freeze({issue:'SOURCE_HEADWORD_GLOSS_CONFLICT',nextAction:'Verify Source005 source identity and spouse gloss before proposing any replacement of 具; retain both spellings in the evidence record.',requires:['source-provenance','dictionary-headword','reading','bilingual-sense']}),
 V170S005D000376:Object.freeze({issue:'META_ONLY_EXAMPLE',nextAction:'Establish an attested ordinary lexical usage of 児/こ or reclassify it as a bound form; replace the metalinguistic example only after verification.',requires:['dictionary-headword','morphological-role','ordinary-example','example-kana']}),
 V170S005D000396:Object.freeze({issue:'SENSE_AND_REGISTER_VERIFICATION',nextAction:'Dictionary headword, reading, meaning and 欠席の事由 usage verified; check register, JLPT suitability and bilingual wording before editorial sign-off.',requires:['formal-register','curriculum-suitability','bilingual-sense','example-kana'],dictionaryEvidence:'https://www.kanjipedia.jp/kotoba/0002868600',dictionaryVerified:true})
});
for(const old of Object.values(historicalPendingReview))Object.freeze(old.requires);
const pendingReview=Object.freeze(Object.fromEntries(routing.records.map(route=>[route.selectionId,Object.freeze({
 issue:route.issue,nextAction:route.nextAction,requires:route.requires,
 ...(historicalPendingReview[route.selectionId].dictionaryEvidence?{dictionaryEvidence:historicalPendingReview[route.selectionId].dictionaryEvidence,dictionaryVerified:true}:{})
})])));
function prepare(){
 const flagged=triage.prepare().records.filter(row=>row.reasons.includes('SOURCE_READING_CONFLICT'));
 const byAmendment=new Map(amendments.records.map(row=>[row.selectionId,row]));
 const records=flagged.map(row=>{
  const amendment=byAmendment.get(row.selectionId);
  const instruction=blocked[row.selectionId]||verification[row.selectionId];
  if(Boolean(amendment)===Boolean(instruction))throw new Error('Reading conflict classification overlap or gap: '+row.selectionId);
  const disposition=amendment?'PROVISIONAL_CONTEXTUAL_AMENDMENT':
   blocked[row.selectionId]?'BLOCKED_LEXICAL_EVIDENCE':'VERIFY_LEXICAL_EVIDENCE';
  if(amendment&&(amendment.sourceHeadword!==row.japanese||amendment.sourceKana!==row.kana))
   throw new Error('Reading amendment source mismatch: '+row.selectionId);
  const route=routing.forIdentity(row.selectionId,row.japanese,row.kana);
  if(route)routing.forCurrentExample(row.selectionId,row.coreExampleJapanese,row.coreExampleKana);
  return Object.freeze({
   selectionId:row.selectionId,sourceHeadword:row.japanese,sourceKana:row.kana,
   proposedKana:amendment?amendment.correctedKana:null,
   disposition,reviewInstruction:route?.nextAction||instruction||amendment.rationale,
   ...(route?{recordedAIReviewRoute:route,historicalReviewInstruction:instruction,historicalPendingEvidence:historicalPendingReview[row.selectionId]}:{}),
   pendingEvidence:pendingReview[row.selectionId]||null,
   reviewerApproved:false,eligibleForPromotion:false
  });
 });
 if(records.length!==23||byAmendment.size!==18||records.length!==new Set(records.map(row=>row.selectionId)).size)
  throw new Error('Reading conflict inventory cardinality changed; reassess all entries');
 for(const id of Object.keys(pendingReview))if(!blocked[id]&&!verification[id])throw new Error('Pending review route has no unresolved conflict: '+id);
 for(const id of [...Object.keys(blocked),...Object.keys(verification)])
  if(!records.some(row=>row.selectionId===id))throw new Error('Expected source-reading risk missing: '+id);
 return Object.freeze({records:Object.freeze(records),amendedCount:byAmendment.size,
  blockedCount:Object.keys(blocked).length,verificationCount:Object.keys(verification).length,
  approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({...prepare(),prepare});
