'use strict';
// Scoped GPT-6 AI recommendation; character instruction is not lexical or slot approval.
const plan=require('./v170-ai-full-entry-assessment-data-016.js').find(p=>p.selectionId==='V170S005D000291');
const clone=x=>JSON.parse(JSON.stringify(x));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
function prepare(fullEntry){
 if(fullEntry?.selectionId!=='V170S005D000291'||fullEntry.sourceRef!=='Source005:1268060'||
  fullEntry.reviewerType!=='AI'||fullEntry.reviewerId!=='GPT-6'||fullEntry.assessmentScope!=='FULL_ENTRY_AI_ASSESSMENT'||
  fullEntry.recommendation!=='DEFER_FOR_EVIDENCE'||fullEntry.reviewerApproved!==false||fullEntry.eligibleForPromotion!==false||
  !same(fullEntry.sourceSnapshot,plan.expectedWorkbookRow)||!same(fullEntry.original,{sourceHeadword:'五',sourceKana:'いつ',draft:plan.expectedDraft})||
  !same(fullEntry.proposed.changes,plan.proposedChanges)||fullEntry.proposed.contentChangeApplied!==false||fullEntry.proposed.sourcePreserved!==true||
  !same(fullEntry.dimensions.collisions.evidence,plan.expectedCollision)||
  !same(fullEntry.dimensions.collisions.relatedMasterSnapshots,plan.relatedMasterSnapshots)||
  !same(fullEntry.dimensions.collisions.additionalMasterComparisons,plan.additionalMasterComparisons)||
  !same(fullEntry.dimensions.collisions.relatedProvisionalComparisons,plan.provisionalPeerComparisons)||
  !same(fullEntry.dimensions.exampleKana.numeralLexemeEvidence,plan.numeralLexemeEvidence)||!same(fullEntry.citations,plan.citations))
  throw new Error('Scoped 五 learning-boundary source/current/proposal/Master/peer baseline changed; reassess');
 return freeze({schema:'V170-AI-ITSU-LEARNING-BOUNDARY-1',assessmentScope:'ONE_ENTRY_NUMERAL_LEXEME_AND_LEARNING_ROLE_ONLY',
  selectionId:fullEntry.selectionId,sourceRef:fullEntry.sourceRef,reviewerType:'AI',reviewerId:'GPT-6',assessmentDate:'2026-10-25',
  modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-25 scoped 五 numeral/learning-boundary follow-up'},
  assessedAgainstCommit:'16dc623e1c3d92dd98622407228de10fd94001f2',recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',
  issueCategory:'CHARACTER_READING_COUNTING_USAGE_AND_WHOLE_LEXEME_REQUIRE_SEPARATE_LEARNING_DECISIONS',
  recommendationCount:1,newLinguisticAssessments:1,newFullEntryAssessments:0,distinctEntryCoverageIncrement:0,newContentProposals:0,
  inspectedResourceCount:4,newlyInspectedForThisScope:2,reinspectedForThisScope:2,relatedFailedReferenceCount:1,assessedReferenceCount:5,
  original:clone(fullEntry.original),sourceSnapshot:clone(fullEntry.sourceSnapshot),originalFullEntryProposal:clone(fullEntry.proposed.changes),
  canonicalSnapshot:clone(fullEntry.dimensions.collisions.evidence),relatedMasterSnapshots:clone(fullEntry.dimensions.collisions.relatedMasterSnapshots),
  additionalMasterComparisons:clone(fullEntry.dimensions.collisions.additionalMasterComparisons),
  relatedProvisionalComparisons:clone(fullEntry.dimensions.collisions.relatedProvisionalComparisons),
  retainedNumeralLexemeEvidence:clone(fullEntry.dimensions.exampleKana.numeralLexemeEvidence),retainedCitations:clone(fullEntry.citations),
  inspectedEvidence:{
   itsuDictionary:{url:'https://kotobank.jp/word/%E4%BA%94-429841',publisher:'小学館 via コトバンク',
    dictionaries:['デジタル大辞泉','精選版 日本国語大辞典'],headword:'五',reading:'いつ',scope:'ITSU_SUBENTRIES_ONLY',
    spokenCountingAttested:true,preNounUseAttested:true,boundOnlyClaimSupported:false,modernFrequencyMeasured:false,
    originalFullEntryInspectionDate:'2026-10-24',reinspectedOn:'2026-10-25'},
   itsutsuDictionary:{url:'https://kotobank.jp/word/%E4%BA%94%E3%81%A4-434405',publisher:'小学館 via コトバンク',
    dictionary:'デジタル大辞泉',headword:'五つ',reading:'いつつ',scope:'DAIJISEN_HEADWORD_AND_SENSES_ONLY',
    contexts:['FIVE_ITEMS','AGE_FIVE','HISTORICAL_TIME'],wholeLexemeDistinctFromItsu:true,
    originalFullEntryInspectionDate:'2026-10-24',reinspectedOn:'2026-10-25'},
   universityReadingLesson:{url:'https://www.samidori.k.kyoto-u.ac.jp/study/exam?id=253',
    publisher:'京都大学 国際高等教育院 附属 日本語・日本文化教育センター',lesson:'第1課（5）数字〔五〕',
    scope:'PUBLIC_TEXT_READING_AND_LESSON_LINK_LIST_ONLY',characterReadingItsuListed:true,
    wordReadingGoListed:true,wordReadingItsutsuListed:true,goReferencedLesson:'数・時1課',itsutsuReferencedLesson:'数・時7課(その2)',
    audioInspected:false,exerciseAttempted:false,standaloneCountingSentenceInspected:false,jlptAssignmentInspected:false,inspectedOn:'2026-10-25'},
   ninjalItsutsuEntry:{url:'https://mmsrv.ninjal.ac.jp/kamus/data/item1171.html',host:'国立国語研究所',
    headword:'五つ・いつつ',reading:'いつつ',rawPosLabel:'名',scope:'JAPANESE_HEADWORD_AND_TWO_EXAMPLE_CONTEXTS_ONLY',
    japaneseContexts:['FIFTH_BIRTHDAY','FIVE_BUTTONS_ON_UNIFORM'],exampleFuriganaCoversItsuWithinItsutsu:true,
    independentItsuUsageCertified:false,indonesianTranslationAssessed:false,englishTranslationAssessed:false,
    traditionalChineseTranslationAssessed:false,inspectedOn:'2026-10-25'}},
  failedReferences:[{url:'https://www.bunka.go.jp/seisaku/kokugo_nihongo/kyoiku/seikatsusha/h25_nihongo_program_a/pdf/a_8.pdf',
   attemptedOn:'2026-10-25',verifiedOn:null,status:'TOOL_CONTENT_LENGTH_LIMIT_UNVERIFIED',reportedBytes:13847729,
   fullDocumentInspected:false,searchSnippetUsedAsVerifiedEvidence:false}],
  aiLearningRoleRecommendation:{adjudicated:false,basis:'GPT6_SYNTHESIS_OF_DICTIONARY_AND_SEPARATELY_SCOPED_LEARNING_EVIDENCE',
   objective:{en:'Prioritize existing Master 五/ご and 五つ/いつつ for ordinary number and item-count practice; treat 五/いつ as a separately explained counting/reading recognition target pending curriculum review.',
    'zh-TW':'一般數字與物件計數練習優先使用既有 Master「五／ご」與「五つ／いつつ」；「五／いつ」另作數數用法及讀音辨識目標，仍待課程審議。'},
   relatedMasterIds:['V000556','V000521'],homophoneMasterId:'V000519',relatedProvisionalSelectionId:'V170S005D000292',
   roleAssignedBySources:false,modernStandaloneFrequency:'UNVERIFIED',separateSlotApproved:false,canonicalReplacementApproved:false},
  evidenceBoundary:{sourceReadingUnattested:false,sourceReadingNecessarilyBoundOnly:false,archaicOnlyGlossCertified:false,
   currentExampleWholeLexeme:'五つ/いつつ',currentExampleStandaloneItsuCertified:false,
   furiganaSubstringCertifiesIndependentLexeme:false,characterLessonCertifiesStandaloneUsage:false,
   originalSource005SenseLicensing:'UNVERIFIED',sourceVersion:'UNVERIFIED',jlptLevel:'UNVERIFIED',
   universalSuffixRuleInferred:false,masterBilingualRevalidationPerformed:false,peerPromotionApproved:false},
  proposed:{changes:{},action:'RETAIN_SOURCE_AND_EXISTING_UNAPPLIED_GLOSS_PROPOSAL_PENDING_LEXICAL_EXAMPLE_AND_CURRICULUM_REVIEW',
   contentChangeApplied:false,sourcePreserved:true},
  rationale:'GPT-6 AI recommendation: dictionaries attest 五/いつ in spoken counting and before nouns, so neither unattested nor necessarily bound-only is justified. Kyoto teaches its character reading separately from linked ご/いつつ word lessons; that is reading instruction, not an independently spoken sentence or measured frequency. NINJAL examples belong to the complete 五つ lexeme even though ruby marks いつ under 五. Prioritize existing Master ご and いつつ for ordinary productive practice as an unadjudicated AI learning-role recommendation; preserve the source いつ, current apple example, existing gloss proposal and all pending flags. Do not replace the source with 五つ or infer a new slot.',
  remainingEvidence:['Assess a source-matching spoken-counting example with full kana and both translations before proposing an example amendment.',
   'Decide register and learning scope without inferring archaic-only or modern standalone frequency from these limited sources.',
   'Retain original source POS num, homophone いつ/when, related Master 五/ご and 五つ/いつつ, and provisional ５つ/いつつ as distinct comparisons.',
   'Recover original Source005 sense licensing/version and retain all editorial, variant and slot decisions pending.'],
  editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,currentExampleCertified:false,currentDraftChanges:0,sourceMutations:0,
  editorialDecisionsApplied:0,riskClosures:0,approvalImplied:false,promotionPerformed:false});
}
function validate(report,fullEntry){if(!report||!same(report,prepare(fullEntry)))throw new Error('Scoped 五 learning-boundary report changed or stale; regenerate');
 return Object.freeze({recommendations:1,newFullEntryAssessments:0,newContentProposals:0,editorialDecisions:0,riskClosures:0,promotionPerformed:false});}
module.exports=Object.freeze({prepare,validate});
