'use strict';
// Additional GPT-6 AI composition on an existing proposal-bearing entry; never applied to drafts.
const boundary=require('./v170-ai-itsu-learning-boundary-assessment.js');
const surface=require('./v170-core-example-surface-evidence.js');
const clone=x=>JSON.parse(JSON.stringify(x));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
function prepare(fullEntry){
 const retainedBoundary=boundary.prepare(fullEntry);
 const changes={coreExampleJapanese:'「五、む、なな、や」と声に出して数えました。',
  coreExampleKana:'「いつ、む、なな、や」と こえに だして かぞえました。',
  coreExampleTranslations:{en:'I counted aloud, “five, six, seven, eight.”','zh-TW':'我出聲數了「五、六、七、八」。'}};
 const candidate={...clone(fullEntry.proposed.draft),...clone(changes)};
 if(!same(fullEntry.proposed.draft,{...clone(fullEntry.original.draft),...clone(fullEntry.proposed.changes)}))
  throw new Error('Scoped 五 example prior proposal baseline changed; reassess');
 const mechanical=surface.evidence({selectionId:fullEntry.selectionId,japanese:'五',kana:'いつ',review:{
  coreExampleJapanese:changes.coreExampleJapanese,coreExampleKana:changes.coreExampleKana}});
 if(!mechanical.valid)throw new Error('Scoped 五 example lacks mechanical headword evidence');
 return freeze({schema:'V170-AI-ITSU-EXAMPLE-PROPOSAL-1',assessmentScope:'ONE_ENTRY_ADDITIONAL_SCOPED_AI_EXAMPLE_PROPOSAL',
  selectionId:fullEntry.selectionId,sourceRef:fullEntry.sourceRef,assessmentDate:'2026-10-25',
  assessedAgainstCommit:'a15673961ca8951f4cc91cae3a9db2637ebbfec7',reviewerType:'AI',reviewerId:'GPT-6',
  modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-25 scoped 五 spoken-counting example composition'},
  recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',issueCategory:'CURRENT_WHOLE_LEXEME_EXAMPLE_WITH_AI_PROPOSED_COUNTING_UTTERANCE',
  recommendationCount:1,newLinguisticAssessments:1,newFullEntryAssessments:0,distinctEntryCoverageIncrement:0,
  newContentProposals:1,newContentProposalBearingEntries:0,augmentsExistingProposalBearingEntry:true,
  sourceSnapshot:clone(fullEntry.sourceSnapshot),original:clone(fullEntry.original),
  originalFullEntryProposal:clone(fullEntry.proposed.changes),priorCandidateDraft:clone(fullEntry.proposed.draft),
  retainedLearningBoundary:retainedBoundary,retainedCitations:clone(fullEntry.citations),
  evidenceReuse:'PRIOR_RECORDED_COUNTING_ATTESTATION_AND_LEARNING_BOUNDARIES_ONLY_NO_FRESH_LOOKUP',freshLookups:0,
  countingFragmentProvenance:{dictionary:'デジタル大辞泉 via コトバンク',url:retainedBoundary.inspectedEvidence.itsuDictionary.url,
   fragment:'五、む、なな、や',scope:'RETAINED_SHORT_COUNTING_SEQUENCE_ONLY_NOT_FULL_SENTENCE',
   originalFullEntryInspectionDate:'2026-10-24',retainedReinspectionDate:'2026-10-25',newInspectionPerformed:false},
  proposed:{changes,candidateDraft:candidate,authorship:'GPT6_AI_COMPOSITION_WITH_RETAINED_DICTIONARY_COUNTING_FRAGMENT',
   usageScope:'PROPOSED_NATIVE_SPOKEN_COUNTING_UTTERANCE_IN_QUOTATION',
   ordinaryItemCountingExampleClaimed:false,sourcePreserved:true,contentChangeApplied:false,
   priorGlossProposalRetained:true,priorProposalRecheckRewritten:false},
  rationale:'GPT-6 AI recommendation: the current apple example demonstrates the complete 五つ/いつつ lexeme. This separate AI-authored candidate places 五/いつ inside an aloud native counting sequence, using the retained dictionary fragment and an AI-composed reporting clause. It is a quoted counting utterance, not a claim about ordinary productive item counting, modern frequency or an attested full sentence. Preserve the prior context-qualified gloss proposal and all source/register/curriculum flags; no source replacement or new slot follows.',
  linguisticChecks:{headwordKana:'AI maps numeral 五 to source いつ within the retained counting sequence; む/なな/や correspond to six/seven/eight.',
   japanese:'AI-authored reporting clause describes counting aloud. The whole sentence is not a dictionary quotation or an inspected corpus occurrence.',
   kana:'Complete candidate reading is AI-authored, including こえに / だして / かぞえました. Quoted sequence is not 五つ/いつつ.',
   english:'AI translation retains first-person past counting aloud and the ordered values five, six, seven, eight; not source-certified.',
   traditionalChinese:'AI translation retains the reporting action and the ordered numbers 五、六、七、八; not source-certified.',
   curriculum:'Limited counting-recognition context; existing Master 五/ご and 五つ/いつつ productive-practice priorities and all slot decisions remain pending.'},
  mechanicalCandidateCheck:clone(mechanical),sentenceAttestedInSources:false,kanaIndependentlyVerified:false,
  translationsIndependentlyVerified:false,originalSource005LicensingVerified:false,currentExampleCertified:false,
  remainingEvidence:['Independently assess the full Japanese counting utterance, kana and both translations before any controlled amendment.',
   'Decide whether this limited native-counting recognition example is appropriate for the curriculum; it does not establish modern frequency or JLPT membership.',
   'Retain original Source005 sense licensing/version, Master/peer linkage and all editorial/variant/slot decisions pending.',
   'The actual apple example and SOURCE_READING_CONFLICT remain unchanged; the old gloss proposal and its recheck are preserved separately.'],
  editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,originalFullEntryAssessmentPreserved:true,
  currentDraftChangeApplied:false,currentDraftChanges:0,sourceMutations:0,editorialDecisionsApplied:0,riskClosures:0,approvalImplied:false,promotionPerformed:false});
}
function validate(report,fullEntry){if(!report||!same(report,prepare(fullEntry)))throw new Error('Scoped 五 example proposal changed or stale; regenerate');
 return Object.freeze({recommendations:1,newFullEntryAssessments:0,newContentProposals:1,newContentProposalBearingEntries:0,editorialDecisions:0,riskClosures:0,promotionPerformed:false});}
module.exports=Object.freeze({prepare,validate});
