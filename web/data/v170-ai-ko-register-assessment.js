'use strict';
// One scoped GPT-6 AI register/notation recommendation, not a full-entry review.
const historical=require('./v170-ai-ko-context-assessment.js');
const clone=x=>JSON.parse(JSON.stringify(x));
const expected=clone(require('./v170-ai-proposal-recheck-data.js').find(p=>p.selectionId==='V170S005D000376').expectedBaseRecord);
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
freeze(expected);
function prepare(fullEntry){
 if(!same(fullEntry,expected))throw new Error('Scoped 児 register assessment baseline changed; reassess');
 return freeze({schema:'V170-AI-KO-REGISTER-1',assessmentScope:'ONE_ENTRY_CONTEXTUAL_KO_REGISTER_AND_SENSE_SPECIFIC_VARIANT_NOTATION_ONLY',
  selectionId:fullEntry.selectionId,sourceRef:fullEntry.sourceRef,reviewerType:'AI',reviewerId:'GPT-6',
  assessmentDate:'2026-10-28',assessedAgainstCommit:'08eeefd4d799dc782a09f9c5802b7cfde63c6d1b',
  modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-28 scoped 児 contextual register and notation'},
  issueCategory:'CONTEXTUAL_NOUN_REGISTER_VERSUS_ORTHOGRAPHIC_VARIANT',recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',
  newScopedAIRecommendations:1,newLinguisticAssessments:1,newFullEntryAssessments:0,distinctEntryCoverageIncrement:0,newContentProposals:0,
  inspectedEvidenceResources:3,newlyInspectedEvidenceDocuments:2,reinspectedDictionaryResources:1,corpusOccurrencesAdded:0,
  originalFullEntryAssessment:clone(fullEntry),previousHistoricalContextAssessment:clone(historical.prepare(fullEntry)),
  sourceSnapshot:clone(fullEntry.sourceSnapshot),currentDraft:clone(fullEntry.original.draft),originalUnappliedProposal:clone(fullEntry.proposed.changes),
  evidence:[
   {id:'NINJAL_KAMUS_KO_USAGE',kind:'INSTITUTION_HOSTED_LEARNER_DICTIONARY',
    sourceUrl:'https://mmsrv.ninjal.ac.jp/kamus/data/item1712.html',host:'国立国語研究所',title:'KO こ ： 子 《児・仔》 （名・接尾）',
    inspectedOn:'2026-10-28',inspection:'NEW_TEXT_INSPECTION',publicationDate:'NOT_DETERMINED',
    inspectedSections:['Headword, noun category, PENULISAN spelling note','First PEMAKAIAN standalone-noun note','Selected child/young-person examples and their written forms'],
    textInspected:true,printEditionInspected:false,languageOfUsageNotes:'Indonesian',
    aiParaphrase:'The spelling note assigns 児 to human children and 仔 to animal young. The usage note describes standalone noun こ as somewhat literary and says こども is more usual in everyday language. The displayed Japanese examples use 子; they do not attest substitution with 児.',
    interpretationBasis:'GPT6_AI_INTERPRETATION_OF_INDONESIAN_NOTES_AND_JAPANESE_EXAMPLES',
    independentIndonesianTranslationVerified:false,sourceAssertsUniversalSenseLicense:false,examplesAttestProjectSpelling:false},
   {id:'NIER_2011_DICTIONARY_COMPARISON',kind:'PRIMARY_EDUCATIONAL_SURVEY_REPRODUCING_DICTIONARY_EXCERPTS',
    sourceUrl:'https://www.nier.go.jp/kaihatsu/tokutei_ronri/pdf/2_tyousa.pdf',host:'国立教育政策研究所',
    title:'平成23年度 高等学校 第2学年 調査Ⅰ 内容B 調査票',reportedSurveyYear:2011,exactPublicationDate:'NOT_DETERMINED',
    inspectedOn:'2026-10-28',inspection:'NEW_DOCUMENT_INSPECTION',totalPDFPages:9,
    textInspectedSections:['Cover metadata','Section 4 国語辞典, dictionary A and B on PDF page 8 and comparison questions on PDF page 9'],
    visuallyInspectedPDFPages:[8],printEditionInspected:false,underlyingDictionaryTitles:'NOT_IDENTIFIED_IN_INSPECTED_EXCERPTS',
    sourceRole:'EDUCATIONAL_REPRODUCTION_NOT_DIRECT_INSPECTION_OF_THE_UNIDENTIFIED_DICTIONARY_EDITIONS',
    shortModifiedNounExample:'あの―',shortNotationAnchor:'二③',
    aiParaphrase:'Dictionary B distinguishes unmodified standalone 子 from noun phrases with attributive modification, which it does not describe as particularly old-fashioned. Dictionary A lists 児 for specified senses and constructions. Its final past/rare clause names the location/era-born suffix sense 二③; do not generalize that clause to every independent-noun 児 use.',
    extractionOrderReliableWithoutVisualCheck:false,rareClauseUniversalizedToNoun:false,sourceMeasuresModernFrequency:false,
    projectSentencePresent:false,projectKanaPresent:false,englishOrTraditionalChinesePresent:false},
   {id:'KANJIPEDIA_KO_REINSPECTION',kind:'PUBLISHER_WORD_DICTIONARY',
    sourceUrl:'https://www.kanjipedia.jp/kotoba/0002864800',publisher:'公益財団法人 日本漢字能力検定協会',title:'児 / こ',
    inspectedOn:'2026-10-28',inspection:'DICTIONARY_REINSPECTION_WITH_NEW_DATE_ONLY',
    inspectedSections:['Word headword and reading','Two child/own-child sense descriptions'],textInspected:true,printEditionInspected:false,
    aiParaphrase:'The word entry explicitly reads 児 as こ and includes child and own-child senses. This preserves the earlier noun attestation; it supplies no frequency measurement or complete project sentence.',
    priorCitationDateRewritten:false,sourceMeasuresModernFrequency:false}
  ],
  aiRecommendation:{basis:'GPT6_AI_CONTEXTUAL_REGISTER_AND_SOURCE_NOTATION_COMPARISON',
   action:'ASSESS_MODIFIED_KO_NOUN_REGISTER_SEPARATELY_FROM_CHOOSING_THE_KO_SPELLING_VARIANT',
   rationale:'The recorded historical この児は contexts and independent-noun definitions remain intact. The learner and educational materials support evaluating context and sense rather than treating all noun こ as equally archaic. AI analysis places この児 in the attributively modified noun-phrase class, but that structural match does not certify contemporary neutrality of the 児 glyph or the complete candidate sentence. The survey’s final rare-suffix note cannot be expanded into a universal noun ban. Retain sense-specific Master 子 linkage for editorial review without selecting a new slot, rewriting the candidate or applying a merge.',
   demonstrativePhraseClassification:'AI_ANALYSIS_NOT_SOURCE_CERTIFICATION',
   candidateSyntaxConsideredOnly:true,allNounKoArchaic:false,allJiSpellingInvalid:false,allSensesLicensed:false,
   modernFrequencyMeasured:false,modernNeutralSpellingCertified:false,automaticMasterMerge:false,separateSlotApproved:false,
   jlptLevel:'UNVERIFIED',adjudicated:false},
  currentExampleCertified:false,proposedSentenceAttested:false,fullKanaIndependentlyVerified:false,
  translationsIndependentlyVerified:false,originalSource005LicensingReconstructed:false,
  proposed:{changes:{},newContentProposal:false,contentChangeApplied:false,sourcePreserved:true},
  remainingEvidence:['The 2011 survey reproduces unnamed dictionary excerpts; no underlying print editions or contemporary corpus frequencies were inspected. Qualitative register notes are not measured spelling prevalence.',
   'NINJAL usage-note interpretation is GPT-6 AI interpretation of Indonesian, not independently certified translation. Its printed examples use 子, not the proposed 児 sentence.',
   'The exact proposed この児は元気です, complete kana and English/Traditional Chinese remain AI-authored, unapplied and unattested by these resources.',
   'Original Source005 restrictions/version, current じ character-practice gap and SOURCE_READING_CONFLICT remain unresolved; all older reports, evidence dates and flags are preserved.',
   'Master 子 V000792 linkage, variant display/register, curriculum and slot allocation require editorial adjudication.'],
  editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,approvalImplied:false,
  currentDraftChanges:0,sourceMutations:0,contentProposalsApplied:0,editorialDecisionsApplied:0,riskClosures:0,promotionPerformed:false});
}
function validate(report,fullEntry){if(!report||!same(report,prepare(fullEntry)))throw new Error('Scoped 児 register report changed or stale');
 return Object.freeze({scopedAIRecommendations:1,inspectedEvidenceResources:3,newFullEntryAssessments:0,newContentProposals:0,editorialDecisions:0,promotionPerformed:false});}
module.exports=Object.freeze({prepare,validate});
