'use strict';
// One scoped GPT-6 AI evidence assessment. Component evidence is never an original source/form/sense license.
const plan=require('./v170-ai-full-entry-assessment-data-018.js').find(p=>p.selectionId==='V170S005D000347');
const clone=x=>JSON.parse(JSON.stringify(x));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
function prepare(fullEntry){
 if(fullEntry?.selectionId!=='V170S005D000347'||fullEntry.sourceRef!=='Source005:1294330'||fullEntry.reviewerType!=='AI'||fullEntry.reviewerId!=='GPT-6'||
  fullEntry.assessmentScope!=='FULL_ENTRY_AI_ASSESSMENT'||fullEntry.recommendation!=='DEFER_FOR_EVIDENCE'||fullEntry.reviewerApproved!==false||fullEntry.eligibleForPromotion!==false||
  !same(fullEntry.sourceSnapshot,plan.expectedWorkbookRow)||!same(fullEntry.original,{sourceHeadword:'具',sourceKana:'つま',draft:plan.expectedDraft})||
  fullEntry.original.draft.coreExampleJapanese!=='「具」という字の意味を調べます。'||fullEntry.original.draft.coreExampleKana!=='「ぐ」という じの いみを しらべます。'||
  !same(fullEntry.original.draft.linguisticRisks,['SOURCE_READING_CONFLICT'])||!same(fullEntry.proposed.changes,{})||
  fullEntry.proposed.contentChangeApplied!==false||fullEntry.proposed.sourcePreserved!==true||
  !same(fullEntry.dimensions.collisions.evidence,plan.expectedCollision)||!same(fullEntry.dimensions.collisions.relatedMasterSnapshots,plan.relatedMasterSnapshots)||
  fullEntry.dimensions.collisions.relatedMasterSnapshots?.[0]?.id!=='V000963'||
  !same(fullEntry.dimensions.meanings.sourceSenseRestrictionEvidence,plan.sourceSenseRestrictionEvidence)||
  fullEntry.dimensions.meanings.sourceSenseRestrictionEvidence.originalSource005Restrictions!=='NOT_RECONSTRUCTED'||
  !same(fullEntry.citations,plan.citations))throw new Error('Scoped 具 sense-boundary source/current/restriction/Master baseline changed; reassess');
 return freeze({schema:'V170-AI-GU-SENSE-BOUNDARY-1',assessmentScope:'ONE_ENTRY_FORM_SENSE_EVIDENCE_BOUNDARIES_ONLY',
  selectionId:fullEntry.selectionId,sourceRef:fullEntry.sourceRef,reviewerType:'AI',reviewerId:'GPT-6',assessmentDate:'2026-10-25',
  modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-25 scoped 具 source/sense follow-up'},
  assessedAgainstCommit:'5b3867245eaf72deaf7fabc3a08f3d3777f8d653',recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',
  issueCategory:'CHARACTER_READING_AND_KANA_MEANING_DO_NOT_RECONSTRUCT_ORIGINAL_FORM_SENSE_LICENSE',
  recommendationCount:1,newLinguisticAssessments:1,newFullEntryAssessments:0,distinctEntryCoverageIncrement:0,newContentProposals:0,
  inspectedResourceCount:5,newlyInspectedForThisScope:3,reinspectedForThisScope:2,relatedFailedReferenceCount:2,assessedRetrievalAttempts:7,
  original:clone(fullEntry.original),sourceSnapshot:clone(fullEntry.sourceSnapshot),originalFullEntryProposal:clone(fullEntry.proposed.changes),
  canonicalSnapshot:clone(fullEntry.dimensions.collisions.evidence),relatedMasterSnapshots:clone(fullEntry.dimensions.collisions.relatedMasterSnapshots),
  retainedSourceSenseRestrictionEvidence:clone(fullEntry.dimensions.meanings.sourceSenseRestrictionEvidence),retainedCitations:clone(fullEntry.citations),
  inspectedEvidence:{
   characterReading:{url:'https://www.kanjipedia.jp/kanji/0001673700/',publisher:'日本漢字能力検定協会',headword:'具',listedReading:'つま',
    scope:'CHARACTER_READING_ONLY',wifeSenseLicensed:false,originalInspectionDate:'2026-10-24',reinspectedOn:'2026-10-25'},
   currentMirror:{url:'https://takoboto.jp/?w=1294330',dictionary:'JMdict-derived Takoboto mirror',entryId:'1294330',reading:'つま',
    displayedForms:['妻','具'],guFormLabel:'rarely-used kanji form',wifeSenseRestrictedTo:['妻'],garnishSenseDisplayed:true,
    garnishRestrictionDisplayed:false,scope:'CURRENT_MIRROR_DISPLAY_NOT_FROZEN_SOURCE',originalInspectionDate:'2026-10-24',reinspectedOn:'2026-10-25'},
   culinaryKanaEntry:{url:'https://kotobank.jp/word/%E3%81%A4%E3%81%BE-1186653',dictionary:'改訂新版 世界大百科事典',publisher:'平凡社',
    displayedAuthor:'鈴木 晋一',headword:'つま',semanticDomain:'CULINARY_GARNISH',scope:'KANA_HEADWORD_AND_SELECTED_CULINARY_PARAGRAPH',
    explicitGuMappingInInspectedDefinition:false,inspectedOn:'2026-10-25'},
   wifeAndCulinaryEntry:{url:'https://kotobank.jp/word/%E5%A6%BB-99456',dictionaries:['デジタル大辞泉','精選版 日本国語大辞典'],publisher:'小学館',
    displayedHeadword:'妻',reading:'つま',culinarySensePresent:true,printedCulinaryExample:'刺身の妻',
    scope:'DAIJISEN_SENSES_1_2_AND_SHINSEN_CULINARY_GROUP_ONLY',explicitGuMappingInInspectedDefinitions:false,inspectedOn:'2026-10-25'},
   ipalHeadwordBoundary:{url:'https://www2.ninjal.ac.jp/dictionaries/IPALBN/pdf_dir/%E3%81%A4%E3%81%BE.pdf',dictionary:'IPAL Basic Nouns',host:'国立国語研究所',
    headword:'つま',entryCode:'0681',listedForm:'妻',senseCount:1,separateHeadwordUses:['さしみのつま','話のつま','切り妻'],
    sameHeadwordIncludesGarnish:false,universalSegmentationClaimed:false,guCulinaryMappingSupplied:false,scope:'HEADER_AND_EXPLICIT_SEPARATE_HEADWORD_NOTE_ONLY',
    inspectedPdfPages:[1],pdfPageNumbersAreOneBased:true,pdfTextInspected:true,printedEditionInspected:false,inspectedOn:'2026-10-25'}},
  failedReferences:[{url:'https://www.edrdg.org/jmwsgi/entr.py?q=1294330&sid=&svc=jmdict',attemptedOn:'2026-10-25',verifiedOn:null,
   status:'TOOL_INACCESSIBLE',fullDocumentInspected:false,searchSnippetUsedAsVerifiedEvidence:false},
   {url:'https://ritsumei.repo.nii.ac.jp/record/15300/files/ir_34_2_ka.pdf',attemptedOn:'2026-10-25',verifiedOn:null,
    status:'HTTP_429_UNVERIFIED',fullDocumentInspected:false,searchSnippetUsedAsVerifiedEvidence:false}],
  evidenceBoundary:{characterReadingSupported:true,culinaryKanaMeaningSupported:true,currentMirrorWifeRestrictionSupported:true,
   exactPrimaryWordFormSenseMappingInspected:false,originalSource005Licensing:'NOT_RECONSTRUCTED',originalSourceVersion:'UNVERIFIED',
   currentGlossProvenance:'RETAINED_UNVERIFIED_DRAFT_CLAIM_NOT_RECONSTRUCTED_ORIGINAL_SENSE_PAYLOAD',
   combinedComponentsCertifySourceFormSense:false,printedDictionaryEditionInspected:false,academicPdfInspected:false,
   wifeCorrectionApproved:false,garnishCorrectionApproved:false,canonicalSubstitutionApproved:false,jlptLevel:'UNVERIFIED',slotAllocationApproved:false},
  proposed:{changes:{},action:'RETAIN_BLOCKED_SOURCE_IDENTITY_PENDING_EXACT_FORM_SENSE_AND_SOURCE_REVIEW',contentChangeApplied:false,sourcePreserved:true},
  rationale:'GPT-6 AI recommendation: culinary つま is independently documented, but these inspected Japanese definitions do not explicitly map the 具 spelling to that sense. The current mirror restricts wife to 妻; IPAL separately scopes its wife headword from culinary/accompaniment/roof uses. Preserve these dictionary-specific scopes. Combining a character reading with a kana-only meaning must not become an original Source005 license. Keep the retained spouse-labelled draft blocked; propose neither 妻 substitution nor a garnish amendment from this partial evidence.',
  remainingEvidence:['Recover the original Source005 spelling-reading-sense restrictions and source version; direct JMdict remains uninspected.',
   'Obtain an inspected primary lexical source explicitly connecting 具/つま to the selected sense before proposing content.',
   'Review a matching full-kana bilingual lexical example only after sense/identity adjudication; current ぐ character practice remains unchanged.',
   'Retain Master 妻 V000963, existing source flag, failed lookups and pending curriculum/slot/editorial decisions.'],
  editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,currentExampleCertified:false,currentDraftChanges:0,sourceMutations:0,
  editorialDecisionsApplied:0,riskClosures:0,approvalImplied:false,promotionPerformed:false});
}
function validate(report,fullEntry){if(!report||!same(report,prepare(fullEntry)))throw new Error('Scoped 具 sense-boundary report changed or stale; regenerate');
 return Object.freeze({recommendations:1,newFullEntryAssessments:0,newContentProposals:0,editorialDecisions:0,riskClosures:0,promotionPerformed:false});}
module.exports=Object.freeze({prepare,validate});
