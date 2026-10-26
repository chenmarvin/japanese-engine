'use strict';
// One authored GPT-6 AI historical noun-context assessment, not a full-entry review.
const previousVariant=require('./v170-ai-ko-variant-assessment.js');
const clone=x=>JSON.parse(JSON.stringify(x));
const expected=clone(require('./v170-ai-proposal-recheck-data.js').find(p=>p.selectionId==='V170S005D000376').expectedBaseRecord);
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
freeze(expected);
function prepare(fullEntry){
 if(!same(fullEntry,expected))throw new Error('Scoped 児 context assessment baseline changed; reassess');
 return freeze({schema:'V170-AI-KO-CONTEXT-1',assessmentScope:'ONE_ENTRY_TWO_HISTORICAL_EXPLICIT_READING_NOUN_CONTEXTS_ONLY',
  selectionId:fullEntry.selectionId,sourceRef:fullEntry.sourceRef,reviewerType:'AI',reviewerId:'GPT-6',
  assessmentDate:'2026-10-26',assessedAgainstCommit:'375d7e08f315c1106356b1fbe8f84cd86b7d57ea',
  modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-26 scoped 児 historical noun contexts'},
  recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,
  newScopedAIRecommendations:1,newLinguisticAssessments:1,newFullEntryAssessments:0,distinctEntryCoverageIncrement:0,newContentProposals:0,
  inspectedEvidenceResources:2,newlyInspectedTextDocuments:2,assessedContexts:2,
  originalFullEntryAssessment:clone(fullEntry),previousVariantAssessment:clone(previousVariant.prepare(fullEntry)),
  sourceSnapshot:clone(fullEntry.sourceSnapshot),currentDraft:clone(fullEntry.original.draft),
  originalUnappliedProposal:clone(fullEntry.proposed.changes),
  contexts:[
   {id:'WAKAMATSU_OGONKIKAI_PARENT_REFERENCE',kind:'HISTORICAL_LITERARY_CHILD_REFERENCE',
    sourceUrl:'https://www.aozora.gr.jp/cards/000163/files/47137_42190.html',host:'青空文庫',author:'若松賤子',title:'黄金機会',
    quoteWithReading:'この児（こ）は今（いま）拵（こし）らへて居る',targetWrittenForm:'児',explicitReading:'こ',
    quotationRepresentation:'BROWSING_TOOL_RENDERING_OF_AOZORA_RUBY',excerptIsCompleteSentence:false,
    inspectedSections:['Father-to-mother speech about the child staying home to finish the shelter, with surrounding narrative','Bibliographic footer'],
    reportedFirstPublication:{periodical:'女学雑誌',issues:['342','344','345','348'],
     dates:['1893-04-29','1893-05-13','1893-05-27','1893-07-28'],exactOccurrenceIssueDate:'NOT_DETERMINED'},
    reportedBaseEdition:{title:'日本児童文学大系 第二巻',publisher:'ほるぷ出版',firstPrinting:'1977-11-20',fifthPrinting:'1983-12-20'},
    transcriptionCreated:'2011-01-27',textInspected:true,printEditionInspected:false,inspectedOn:'2026-10-26',
    aiContextAnalysis:{basis:'GPT6_AI_SYNTAX_AND_NARRATIVE_INTERPRETATION',
     finding:'DEMONSTRATIVE_PLUS_INDEPENDENT_NOUN_AS_TOPIC',
     rationale:'この modifies 児 and は marks the noun phrase as topic in the father’s speech. The surrounding narrative concerns the child narrator remaining at home. This is a lexical child reference, not a suffix or discussion of the character name じ.',
     contextDoesNotLicenseEveryDictionarySense:true}},
   {id:'TAKAMURA_KOUN_CHILDHOOD_PARENT_REFERENCE',kind:'HISTORICAL_MEMOIR_CHILD_REFERENCE',
    sourceUrl:'https://www.aozora.gr.jp/cards/000270/files/1547_21470.html',host:'青空文庫',author:'高村光雲',
    title:'幕末維新懐古談 私の子供の時のはなし',quoteWithReading:'この児（こ）は大工にするがよろしかろう',
    targetWrittenForm:'児',explicitReading:'こ',quotationRepresentation:'BROWSING_TOOL_RENDERING_OF_AOZORA_RUBY',excerptIsCompleteSentence:false,
    inspectedSections:['Narrator’s age-twelve apprenticeship discussion and parents’ choice of carpentry','Bibliographic footer'],
    reportedParentEdition:{title:'光雲懐古談',publisher:'万里閣書房',publicationMonth:'1929-01'},
    reportedBaseEdition:{title:'幕末維新懐古談',series:'岩波文庫',publisher:'岩波書店',firstPrinting:'1995-01-17',sixthPrinting:'1997-05-15'},
    transcriptionCreated:'2006-01-15',textInspected:true,printEditionInspected:false,inspectedOn:'2026-10-26',
    aiContextAnalysis:{basis:'GPT6_AI_SYNTAX_AND_NARRATIVE_INTERPRETATION',
     finding:'DEMONSTRATIVE_PLUS_INDEPENDENT_NOUN_AS_TOPIC',
     rationale:'この児は refers to the narrator as a child in the parents’ apprenticeship deliberation. Ruby explicitly gives こ; the quoted noun phrase is not an on-reading compound. The recalled life period is not the text’s publication date.',
     contextDoesNotLicenseEveryDictionarySense:true}}
  ],
  aiRecommendation:{basis:'GPT6_AI_CONTEXT_AND_RECORDED_DICTIONARY_COMPARISON',
   action:'RETAIN_INDEPENDENT_NOUN_EVIDENCE_WITH_HISTORICAL_CONTEXT_LIMIT',
   rationale:'Two separately inspected historical texts explicitly read 児 as こ in child-reference noun phrases. This supplements the recorded dictionary noun/variant evidence. It does not establish contemporary spelling preference, general frequency, original Source005 restrictions, a separate vocabulary slot or the exact proposed project sentence.',
   priorDictionaryScopePreserved:true,allSensesLicensed:false,modernFrequencyMeasured:false,modernNeutralSpellingCertified:false,
   automaticMasterMerge:false,separateSlotApproved:false,jlptLevel:'UNVERIFIED',adjudicated:false},
  proposed:{changes:{},newContentProposal:false,contentChangeApplied:false,sourcePreserved:true},
  currentExampleCertified:false,proposedSentenceAttested:false,fullKanaIndependentlyVerified:false,
  translationsIndependentlyVerified:false,originalSource005LicensingReconstructed:false,
  remainingEvidence:['All Source005 identity/POS/current-reading-conflict evidence and prior dates remain unchanged; original sense restrictions are NOT_RECONSTRUCTED.',
   'Historical noun contexts do not independently certify modern register/frequency or the exact proposed この児は元気です, complete kana or bilingual translations.',
   'IPAL sense-specific form lists and 漢字ペディア own-child coverage retain their separate inventories; these two narrative references do not adjudicate every sense.',
   'Master 子 V000792 linkage, variant display, curriculum/slot allocation and independent editorial decisions remain pending.'],
  currentDraftChanges:0,sourceMutations:0,contentProposalsApplied:0,editorialDecisionsApplied:0,riskClosures:0,
  approvalImplied:false,promotionPerformed:false});
}
function validate(report,fullEntry){if(!report||!same(report,prepare(fullEntry)))throw new Error('Scoped 児 context report changed or stale');
 return Object.freeze({scopedAIRecommendations:1,inspectedEvidenceResources:2,newFullEntryAssessments:0,newContentProposals:0,editorialDecisions:0,promotionPerformed:false});}
module.exports=Object.freeze({prepare,validate});
