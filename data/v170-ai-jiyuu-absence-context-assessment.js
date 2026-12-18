'use strict';
// One scoped GPT-6 AI collocation/register recommendation; no sentence certification.
const clone=x=>JSON.parse(JSON.stringify(x));
const plan=clone(require('./v170-ai-full-entry-assessment-data-020.js').find(p=>p.selectionId==='V170S005D000396'));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
freeze(plan);
function prepare(sourceRow){
 if(!same(sourceRow,plan.expectedWorkbookRow))throw new Error('Scoped 事由 absence context baseline changed; reassess');
 return freeze({schema:'V170-AI-JIYUU-ABSENCE-CONTEXT-1',
  assessmentScope:'ONE_ENTRY_TWO_FORMAL_ABSENCE_COLLOCATION_CONTEXTS_ONLY',
  selectionId:plan.selectionId,sourceRef:sourceRow.sourceRef,reviewerType:'AI',reviewerId:'GPT-6',
  assessmentDate:'2026-10-27',assessedAgainstCommit:'609b79e8adcf79dd15f3ef3ada0619a9f23838cf',
  modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-27 scoped 事由 absence contexts'},
  recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',issueCategory:'FORMAL_ABSENCE_COLLOCATION_AND_ENGLISH_PHRASE_ALIGNMENT',
  editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,
  newScopedAIRecommendations:1,newLinguisticAssessments:1,newFullEntryAssessments:0,distinctEntryCoverageIncrement:0,newContentProposals:0,
  inspectedEvidenceResources:2,newlyInspectedEvidenceDocuments:2,assessedContexts:2,navigationPagesInspected:1,
  sourceSnapshot:clone(sourceRow),currentDraft:clone(plan.expectedDraft),originalUnappliedProposal:clone(plan.proposedChanges),
  priorAssessmentPlanSnapshot:clone(plan),priorCurriculumEvidence:clone(plan.curriculumRegisterEvidence),
  contexts:[
   {id:'NAGAOKA_ABSENCE_GROUNDS_EXPLANATION',kind:'PRIMARY_UNIVERSITY_STUDENT_REGULATION',
    sourceUrl:'https://www.nagaoka-id.ac.jp/kitei/reiki_honbun/u391RG00000123.html',
    publisher:'長岡造形大学',title:'長岡造形大学学生規程',section:'第3章 欠席届 第5条第2項から第4項',
    shortExcerpt:'欠席事由を説明するものとする。',excerptIsCompleteProjectSentence:false,
    scope:'Selected absence provisions only: article 5(3) requires explaining absence grounds to the instructor; 5(2) also uses 欠席の事由. Other provisions and the current legal effect of the regulation are outside this linguistic assessment.',
    reportedEffectiveDate:'2014-04-01',effectiveDateIsInspectionDate:false,
    textInspected:true,visualPDFInspected:false,explicitKanaSupplied:false,inspectedOn:'2026-10-27'},
   {id:'KYUSHU_BILINGUAL_ABSENCE_FORM_HEADER',kind:'PRIMARY_UNIVERSITY_BILINGUAL_FORM',
    sourceUrl:'https://www.eng.kyushu-u.ac.jp/_cms_dir/uploads/2026/04/3340cd124344b05baf3c992a9c62cf0c.pdf',
    navigationUrl:'https://www.eng.kyushu-u.ac.jp/en/student-supports/authorized-absence/',
    publisher:'九州大学工学部・大学院工学府 (host)',title:'欠席届 / Report of Absence',page:1,totalPages:1,
    shortJapaneseExcerpt:'欠席の事由',shortEnglishExcerpt:'Reason for Absence',
    inspectedSections:['Top report title and bilingual reporting clause','Left table header pairing 欠席の事由 with Reason for Absence'],
    textInspected:true,visualPDFInspected:true,explicitKanaSupplied:false,traditionalChineseSupplied:false,
    inspectedOn:'2026-10-27',publicationDate:'NOT_DETERMINED',uploadPathIsPublicationDate:false,
    scope:'The selected Japanese–English form heading supports this phrase alignment in an administrative absence context. The form does not contain the project sentence, its full kana or a Traditional Chinese translation.'}
  ],
  retrievalDiagnostics:[{url:'https://www.eng.kyushu-u.ac.jp/script/wordpress/wp-content/uploads/ac840475181134ed012f6812e6d8d2e0.pdf',
   textExtractionReturned:true,visualRetrieval:'HTTP_404',attemptedOn:'2026-10-27',usedAsLexicalEvidence:false,
   limitation:'An older indexed PDF returned extracted text but screenshot retrieval failed. The separately navigated current PDF above, not this old URL or a search snippet, supplies the assessed form evidence.'}],
  aiRecommendation:{basis:'GPT6_AI_CONTEXT_AND_RECORDED_EVIDENCE_COMPARISON',
   action:'RETAIN_FORMAL_ABSENCE_CONTEXT_SUPPORT_WITH_SENTENCE_AND_CURRICULUM_LIMITS',
   rationale:'The regulation independently attests explaining absence grounds using 事由; the bilingual form independently pairs 欠席の事由 with Reason for Absence. These narrow gaps in collocation and English phrase evidence for the existing absence example. The project’s past-tense full sentence and all kana/translations remain AI judgments, not attested or independently certified full wording. Formal instructional/administrative use does not determine ordinary spoken frequency or a separate vocabulary slot.',
   collocationContextSupported:true,englishPhraseAlignmentAttested:true,currentFullSentenceAttested:false,
   fullKanaIndependentlyVerified:false,fullEnglishTranslationIndependentlyVerified:false,traditionalChineseIndependentlyVerified:false,
   modernFrequencyMeasured:false,universalLegalEquivalence:false,automaticMasterMerge:false,separateSlotApproved:false,
   jlptLevel:'UNVERIFIED',adjudicated:false},
  proposed:{changes:{},newContentProposal:false,contentChangeApplied:false,sourcePreserved:true},
  originalSource005LicensingReconstructed:false,
  remainingEvidence:['Original Source005 spelling–reading–sense restrictions/version remain unreconstructed; the original source and SOURCE_READING_CONFLICT flag are preserved.',
   'Neither new context supplies 欠席の事由を説明しました, its full kana or complete English/Traditional Chinese translations. No current sentence or bilingual certification is inferred.',
   'The prior four-document curriculum-role assessment, its separate failed reference and Master 理由 Chinese limitation remain unchanged. The new sources do not select a curriculum role, change Master content or adjudicate homophone 自由.',
   'Curriculum allocation, sense range, Master linkage, pending editorial decisions and all other dimensions remain outside this scoped supplement.'],
  currentDraftChanges:0,sourceMutations:0,contentProposalsApplied:0,editorialDecisionsApplied:0,riskClosures:0,
  approvalImplied:false,promotionPerformed:false});
}
function validate(report,sourceRow){if(!report||!same(report,prepare(sourceRow)))throw new Error('Scoped 事由 absence context report changed or stale');
 return Object.freeze({scopedAIRecommendations:1,inspectedEvidenceResources:2,assessedContexts:2,newFullEntryAssessments:0,newContentProposals:0,editorialDecisions:0,promotionPerformed:false});}
module.exports=Object.freeze({prepare,validate});
