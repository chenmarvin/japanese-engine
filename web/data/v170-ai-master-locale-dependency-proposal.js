'use strict';
// A scoped GPT-6 AI gloss proposal; never edits Master or adjudicates 事由.
const plan=JSON.parse(JSON.stringify(require('./v170-ai-full-entry-assessment-data-020.js').find(p=>p.selectionId==='V170S005D000396')));
const clone=x=>JSON.parse(JSON.stringify(x));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
freeze(plan);
const expectedMaster=freeze({id:'V001148',jlpt:'N4',japanese:'理由',kana:'りゆう',romaji:'riyuu',pos:'N',
 meanings:{'zh-TW':'待審：reason',en:'reason'},baseForm:'理由',tags:['n4','expansion003'],status:'Draft',
 source:'Japanese Engine N4 Expansion 003; promoted from N4-LEXICAL-REVIEW-003 with N4-SRC-003 candidate evidence.',
 confidence:'Medium',candidateRef:'N4E000153',reviewRef:'N4-LEXICAL-REVIEW-003'});
function prepare(masterEntry,sourceRow){
 if(!same(masterEntry,expectedMaster)||!same(sourceRow,plan.expectedWorkbookRow))
  throw new Error('Master locale dependency source/current baseline changed; reassess');
 return freeze({schema:'V170-AI-MASTER-LOCALE-DEPENDENCY-1',
  assessmentScope:'ONE_RELATED_MASTER_TRADITIONAL_CHINESE_GLOSS_ONLY',selectionId:plan.selectionId,sourceRef:sourceRow.sourceRef,
  targetMasterId:'V001148',reviewerType:'AI',reviewerId:'GPT-6',assessmentDate:'2026-10-26',
  modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-26 scoped 理由 Master locale dependency'},
  assessedAgainstCommit:'9a626ef6d14353a49a2c7133750055d4d08fec5f',recommendation:'AI_RECOMMEND_CORRECT',confidence:'MEDIUM',
  issueCategory:'RELATED_MASTER_LOCALE_PLACEHOLDER',editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,
  sourceSnapshot:clone(sourceRow),masterRecordSnapshot:clone(masterEntry),
  priorCurriculumEvidence:clone(plan.curriculumRegisterEvidence),
  proposed:{target:'RELATED_MASTER_ONLY',field:'meanings.zh-TW',original:'待審：reason',candidate:'理由',
   originalEnglish:'reason',englishChangeProposed:false,contentChangeApplied:false},
  rationale:'GPT-6 AI recommendation: replace the related Master general-reason Chinese placeholder with 理由. The Japanese–English dictionary distinguishes reason, grounds and excuse; the Chinese dictionary supports the proposed word for an explanatory reason. This cross-dictionary alignment is an AI synthesis, not an independently certified bilingual translation, a complete Master-entry assessment or a decision on 事由.',
  citations:[
   {type:'PUBLISHED_DICTIONARY_ENTRY',publisher:'小学館; コトバンク (host)',dictionary:'プログレッシブ和英中辞典(第4版)',
    url:'https://kotobank.jp/jeword/%E7%90%86%E7%94%B1',verifiedOn:'2026-10-26',headword:'理由',reading:'りゆう',
    scope:'Japanese–English headword and sense distinctions only; not a Japanese–Chinese translation source.',
    shortEvidence:'reason; grounds; excuse',audioInspected:false},
   {type:'PRIMARY_CHINESE_DICTIONARY_ENTRY',publisher:'中華民國教育部',dictionary:'國語辭典簡編本',
    url:'https://dict.concised.moe.edu.tw/dictView.jsp?ID=14059&la=0&powerMode=0',verifiedOn:'2026-10-26',headword:'理由',
    scope:'Traditional Chinese general-reason lexical sense only; not Japanese register or universal legal equivalence.',
    shortEvidence:'事情的道理、原因。',audioInspected:false}],
  failedReferences:[{url:'https://dictionary.cambridge.org/ja/dictionary/japanese-english/%E7%90%86%E7%94%B1',
   attemptedOn:'2026-10-26',verifiedOn:null,status:'HTTP_403_UNVERIFIED',fullDocumentInspected:false,snippetUsedAsVerifiedEvidence:false}],
  inspectedEvidenceResources:2,failedEvidenceResources:1,newScopedAIRecommendations:1,newMasterGlossProposals:1,
  newProvisionalContentProposals:0,newFullEntryAssessments:0,distinctEntryCoverageIncrement:0,
  priorityFullEntryRecommendation:'DEFER_FOR_EVIDENCE',priorityEditorialDecision:'PENDING',
  independentBilingualCertification:false,fullMasterEntryAssessed:false,masterCorrectionApplied:false,
  currentExampleCertified:false,originalSource005Licensing:'NOT_RECONSTRUCTED',
  remainingEvidence:['Review the proposed Master gloss and its sense coverage independently before applying any change.',
   'Master examples, full bilingual entry content, register and curriculum were not reassessed by this scoped proposal.',
   'The earlier 事由 report, its Master placeholder limitation, original citation dates and failed reference remain historical evidence.',
   '事由 current example/kana/translations, original Source005 licensing, formal register, curriculum and separate-slot decisions remain pending.',
   'This is one proposal on a related Master record, not a 48th provisional proposal-bearing entry or a new full-entry assessment.'],
  masterChanges:0,currentDraftChanges:0,sourceMutations:0,riskClosures:0,editorialDecisionsApplied:0,approvalImplied:false,promotionPerformed:false});
}
function validate(report,masterEntry,sourceRow){
 if(!report||!same(report,prepare(masterEntry,sourceRow)))throw new Error('Master locale dependency proposal changed or stale; regenerate');
 return Object.freeze({scopedAIRecommendations:1,masterGlossProposals:1,newProvisionalContentProposals:0,newFullEntryAssessments:0,masterChanges:0,editorialDecisions:0,promotionPerformed:false});
}
module.exports=Object.freeze({prepare,validate});
