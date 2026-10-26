'use strict';
// A separately authored full-entry AI assessment of one unselected alternative.
const previous=require('./v170-ai-candidate-full-entry-reassessment.js');
const clone=x=>JSON.parse(JSON.stringify(x));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
const fields=Object.freeze(['coreExampleJapanese','coreExampleKana','coreExampleTranslations.en','coreExampleTranslations.zh-TW']);
const value=(x,key)=>key.split('.').reduce((o,k)=>o?.[k],x);
const judgments=freeze({
 headwordKana:['AI_READING_RETAINED','Retain 笠/かさ and the recorded dictionary evidence. The alternative changes no headword or source reading; same kana as 傘 does not establish lexical identity.'],
 romaji:['AI_ROMAJI_CONSIDERED','kasa aligns with the retained かさ. No romanization change, fresh pronunciation lookup or audio verification is introduced.'],
 orthographyPos:['AI_NOUN_ORTHOGRAPHY_CONSIDERED','笠 remains a head-worn noun used as the object of かぶる, rather than the handheld 傘. Raw source noun evidence and the unadjudicated controlled POS remain untouched.'],
 meanings:['AI_RETAINED_GLOSS_CONSIDERED','Keep the broader sun/rain/snow-protection meanings in the preceding candidate. The example adds no explicit bamboo or conical-shape description. The precise cultural qualifier and lexical range of traditional hat remain pending.'],
 japaneseExample:['AI_COMPOSED_LEXICAL_EXAMPLE','あの人は笠をかぶっています is an AI-composed ordinary wearing scene. Replacing 農家の人 with a deictic person removes the farming-household versus occupation interpretation from this alternative. It is not a dictionary quotation or a newly inspected corpus occurrence.'],
 exampleKana:['AI_COMPOSED_FULL_READING','あの / ひとは / かさを / かぶって / います follows the complete proposed sentence, including the topic particle and the かぶる progressive. This transcription is an AI judgment, without independent full-sentence or audio certification.'],
 english:['AI_TRANSLATION_AGENT_NARROWING_AVOIDED','That person preserves the deictic subject without inferring an occupation, sex or farming-household membership. Is wearing matches the proposed present progressive; traditional hat retains the preceding candidate terminology, whose exact range remains unadjudicated. The complete translation is AI composition.'],
 traditionalChinese:['AI_TRANSLATION_AGENT_NARROWING_AVOIDED','那個人戴著笠 preserves the deictic person and wearing state without the former 務農的人 occupation inference. It retains the preceding 笠 wording, whose lexical and material range still require bilingual review. The sentence and cross-language alignment remain AI composition, not independently certified bilingual evidence.'],
 curriculumRegister:['DEFER_FOR_EVIDENCE','The shorter neutral scene avoids the agent ambiguity and can illustrate the head-worn versus handheld distinction. This is an AI pedagogical judgment, not measured teaching effectiveness, a frequency claim, JLPT assignment or approval of a distinct curriculum slot.'],
 collisions:['UNADJUDICATED_MASTER_COMPARISON','Retain Master 傘 V000118 and its source-bound snapshot in the preceding report. It is the same-kana handheld-umbrella comparison; the alternative does not resolve variant, synonym, separate-slot or Master reuse adjudication.'],
 sourceTraceability:['SOURCE_AND_PRIOR_VERSIONS_PRESERVED','Retain exact Source005 identity, raw noun evidence, current bamboo wording/example, original full-entry report and the preceding broader candidate/reassessment. All dictionary citation dates are reused unchanged; no original upstream sense licensing is reconstructed.']
});
function prepare(row){
 if(row?.selectionId!=='V170S005D000173')throw new Error('笠 alternative requires the recorded D173 candidate');
 const prior=previous.forRecord(row);
 if(!prior||!same(Object.keys(judgments).sort(),[...previous.requiredDimensions].sort()))throw new Error('笠 alternative dimension or prior baseline changed');
 const candidate=clone(row.candidateDraft);
 candidate.coreExampleJapanese='あの人は笠をかぶっています。';
 candidate.coreExampleKana='あの ひとは かさを かぶって います。';
 candidate.coreExampleTranslations={en:'That person is wearing a traditional hat.','zh-TW':'那個人戴著笠。'};
 return freeze({schema:'V170-AI-KASA-ALTERNATIVE-1',assessmentScope:'FULL_ENTRY_AI_ASSESSMENT_OF_UNSELECTED_ALTERNATIVE',
  selectionId:row.selectionId,sourceRef:row.sourceRef,reviewerType:'AI',reviewerId:'GPT-6',assessmentDate:'2026-10-26',
  assessedAgainstCommit:'d3337601fd23982789caf64a28ab45748dec2918',
  modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-26 笠 alternative full-entry AI assessment'},
  recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',issueCategory:'ALTERNATIVE_EXAMPLE_FOR_TRANSLATION_AGENT_NARROWING',editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,
  alternativeStatus:'UNSELECTED_NOT_THE_COMBINED_PACKET_CANDIDATE',
  sourceSnapshot:clone(prior.sourceSnapshot),currentDraft:clone(row.currentDraft),priorCandidateDraft:clone(row.candidateDraft),
  previousCandidateFullEntryAssessment:clone(prior),retainedCitations:clone(prior.retainedCitations),
  proposed:{candidateDraft:candidate,fieldChanges:fields.map(field=>({field,priorCandidate:value(row.candidateDraft,field),alternative:value(candidate,field)})),
   authorship:'GPT6_AI_COMPOSITION_NOT_SOURCE_QUOTATION',newContentProposal:true,contentChangeApplied:false,sourcePreserved:true,selectedAsCombinedCandidate:false},
  dimensionsConsidered:11,dimensions:Object.fromEntries(Object.entries(judgments).map(([key,[finding,rationale]])=>[key,{finding,
   basis:'GPT6_AI_ASSESSMENT_USING_RECORDED_EVIDENCE_NO_FRESH_LOOKUP',rationale}])),
  rationale:'GPT-6 AI recommendation: consider this neutral-person example as an alternative to avoid the recorded farming-agent translation narrowing. Every dimension was considered, but the alternative is unselected, unapplied and DEFER; it does not replace the current combined candidate or any earlier assessment.',
  newFullEntryAssessments:1,newLinguisticAssessments:1,newScopedOnlyAssessments:0,newContentProposals:1,newAlternativeContentProposals:1,newProvisionalProposalBearingEntries:0,
  originalCorpusAssessmentIncrement:0,distinctEntryCoverageIncrement:0,freshLookups:0,
  candidateSentenceNewlyAttested:false,kanaIndependentlyVerified:false,translationsIndependentlyVerified:false,
  originalSource005LicensingReconstructed:false,
  remainingEvidence:['Independent review of the AI-composed full sentence, kana and both translations remains pending.',
   'The broader meanings, original Source005 form/sense licensing, Master relationship, register, curriculum and slot decisions remain pending.',
   'This is one additional alternative-version full-entry AI report on an already assessed entry, not a 501st original entry or a seventh selected candidate-version report.',
   'Preserve the older candidate and its full-entry assessment verbatim. No alternative has been selected or applied; no human review or editorial ACCEPT is claimed.'],
  currentDraftChanges:0,sourceMutations:0,contentProposalsApplied:0,editorialDecisionsApplied:0,riskClosures:0,approvalImplied:false,promotionPerformed:false});
}
function validate(report,row){if(!report||!same(report,prepare(row)))throw new Error('笠 alternative full-entry report changed or stale');
 return Object.freeze({alternativeCandidateFullEntryAssessments:1,dimensionJudgments:11,alternativeContentProposals:1,
  distinctEntryCoverageIncrement:0,newProvisionalProposalBearingEntries:0,editorialDecisionsApplied:0,promotionPerformed:false});}
module.exports=Object.freeze({prepare,validate});
