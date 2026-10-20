'use strict';
// Exhaustive, non-promoting inventory of the 23 Source005 reading conflicts.
// This records editorial routing, not reviewer decisions or corrections.
const triage=require('./v170-linguistic-risk-triage.js');
const amendments=require('./v170-provisional-reading-amendments.js');
const blocked=Object.freeze({
 V170S005D000286:'詞/ことば: 歌詞 is compound-only evidence; verify standalone spelling, reading and example.',
 V170S005D000291:'五/いつ: 五つ/いつつ does not establish standalone 五/いつ as a teachable lexical item.',
 V170S005D000347:'具/つま: spouse meaning conflicts with written headword; investigate Source005 without silently replacing it.',
 V170S005D000376:'児/こ: metalinguistic sentence does not establish ordinary standalone lexical usage.'
});
const verification=Object.freeze({
 V170S005D000396:'事由/じゆう: verify documented grounds/reason sense and example; do not presume a spelling defect.'
});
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
  return Object.freeze({
   selectionId:row.selectionId,sourceHeadword:row.japanese,sourceKana:row.kana,
   proposedKana:amendment?amendment.correctedKana:null,
   disposition,reviewInstruction:instruction||amendment.rationale,
   reviewerApproved:false,eligibleForPromotion:false
  });
 });
 if(records.length!==23||byAmendment.size!==18||records.length!==new Set(records.map(row=>row.selectionId)).size)
  throw new Error('Reading conflict inventory cardinality changed; reassess all entries');
 for(const id of [...Object.keys(blocked),...Object.keys(verification)])
  if(!records.some(row=>row.selectionId===id))throw new Error('Expected source-reading risk missing: '+id);
 return Object.freeze({records:Object.freeze(records),amendedCount:byAmendment.size,
  blockedCount:Object.keys(blocked).length,verificationCount:Object.keys(verification).length,
  approvalImplied:false,promotionPerformed:false});
}
module.exports=Object.freeze({...prepare(),prepare});
