'use strict';
// One newly authored scoped AI recommendation; never a replacement for the original full-entry report.
const expected=require('./v170-ai-proposal-recheck-data.js').find(p=>p.selectionId==='V170S005D000376').expectedBaseRecord;
const clone=x=>JSON.parse(JSON.stringify(x));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
freeze(expected);
const entryUrl='https://www2.ninjal.ac.jp/dictionaries/IPALBN/pdf_dir/%E3%81%93.pdf';
const manualUrl='https://www2.ninjal.ac.jp/dictionaries/IPALBN/IPALBN_manual.pdf';
const dictionaryUrl='https://www.kanjipedia.jp/kotoba/0002864800';
function prepare(fullEntry){
 if(!same(fullEntry,expected))throw new Error('Scoped 児 variant assessment source/current/proposal baseline changed; reassess');
 const report={schema:'V170-AI-KO-VARIANT-1',assessmentScope:'ONE_ENTRY_SENSE_SPECIFIC_NOUN_VARIANT_ONLY',
  selectionId:fullEntry.selectionId,sourceRef:fullEntry.sourceRef,
  reviewerType:'AI',reviewerId:'GPT-6',assessmentDate:'2026-10-25',
  modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-25 scoped 児 noun/variant assessment'},
  assessedAgainstCommit:'ed0bb644e42dac79a8d72a8327cf967c6552d18b',
  recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,
  totalAllocated:500,recommendationCount:1,entriesWithoutThisScopedAssessment:499,
  inspectedEvidenceResources:3,newlyInspectedPDFDocuments:2,dictionaryReinspections:1,newFullEntryAssessments:0,distinctEntryCoverageIncrement:0,newContentProposals:0,
  sourceSnapshot:clone(fullEntry.sourceSnapshot),original:clone(fullEntry.original),
  canonicalSnapshot:clone(fullEntry.dimensions.collisions.evidence),
  relatedMasterSnapshots:clone(fullEntry.dimensions.collisions.relatedMasterSnapshots),
  originalUnappliedProposal:clone(fullEntry.proposed.changes),
  lexicalEvidence:{publisher:'国立国語研究所 (host)',dictionary:'IPAL Basic Nouns',headword:'こ',entryCode:'0364',senseCount:6,
   entryUrl,pdfPageNumbersAreOneBased:true,inspectedEntryPdfPages:[1,2,3,4,10,11,12,13],pdfTextInspected:true,
   senseRows:[
    {sense:'01',scope:'HUMAN_OFFSPRING_RELATION',forms:['子'],selectedFormListed:false},
    {sense:'02',scope:'ANIMAL_OFFSPRING_RELATION',forms:['子','仔'],selectedFormListed:false},
    {sense:'03',scope:'YOUNG_HUMAN',forms:['子','児'],selectedFormListed:true,selectedFormBracketed:true,rawOrthography:'子（こ），［児（こ）］'},
    {sense:'04',scope:'YOUNG_ANIMAL',forms:['子','仔'],selectedFormListed:false},
    {sense:'05',scope:'YOUNG_PERSON_RELATIVE_TO_SPEAKER',forms:['子'],selectedFormListed:false},
    {sense:'06',scope:'NON_BANKER_GAME_PARTICIPANT',forms:['子'],selectedFormListed:false}],
   example:{japanese:'一年生の子を集める。',printedHeadword:'子',rewrittenAsSelectedForm:false,scope:'SENSE_03_DICTIONARY_EXAMPLE_NOT_PROJECT_CANDIDATE'},
   morphology:{pdfPageNumbers:[12,13],headwordElementReading:'こ',separateElementReadings:['ご','し','じ'],
    jiElementForm:'児',jiElementSupplement:'#',jiElementIsStandaloneKoEvidence:false},
   unlistedFormsDeclaredInvalid:false,allSensesLicensedForSelectedForm:false,contemporaryFrequencyMeasured:false},
  notationEvidence:{manualUrl,reportedPublicationMonth:'1996-03',inspectedManualPdfPages:[1,75,195,196,197,199,200,201],
   printedPages:[64,184,185,186,188,189,190],pdfPageNumbersAreOneBased:true,pdfTextInspected:true,
   bracketMeaning:'OUT_OF_TABLE_CHARACTER_OR_READING_NOT_LEXICAL_INVALIDITY',
   senseFormOrder:'GENERAL_USAGE_ORDER_AS_DESCRIBED_BY_THIS_DICTIONARY',
   headwordFormOrder:'SCRIPT_ORDER_NOT_A_FREQUENCY_RANKING',
   notationIsExhaustive:false,modernCorpusFrequencyClaimed:false},
  dictionaryComparison:{url:dictionaryUrl,previousInspectionDate:'2026-10-24',reinspectedOn:'2026-10-25',
   independentNounAttested:true,coverage:'CHILD_INFANT_AND_OWN_CHILD',
   differingOwnChildCoveragePreserved:true,ipalOmissionDoesNotRefuteOtherDictionary:true},
  aiRecommendation:{basis:'AI_CROSS_DICTIONARY_AND_MASTER_SYNTHESIS',action:'PROPOSE_SENSE_SPECIFIC_MASTER_VARIANT_LINKAGE_FOR_EDITORIAL_REVIEW',
   relatedMasterId:'V000792',automaticMerge:false,separateSlotApproved:false,jlptLevel:'UNVERIFIED',adjudicated:false,
   rationale:'GPT-6 AI recommendation: compare the young-human noun variant with Master 子 at sense level. Independent こ attestation does not certify the retained じ character example, all senses, modern frequency or a separate curriculum slot.'},
  citations:[{type:'PRIMARY_LEXICOGRAPHIC_ENTRY',publisher:'国立国語研究所 (host)',url:entryUrl,verifiedOn:'2026-10-25',scope:'Six noun sense headings and selected sense-03 noun/morphology fields only'},
   {type:'PRIMARY_LEXICOGRAPHIC_DOCUMENTATION',publisher:'情報処理振興事業協会; 国立国語研究所 (host)',url:manualUrl,verifiedOn:'2026-10-25',scope:'Cover and selected notation/morphology sections, not all 327 pages'},
   {type:'DICTIONARY_REINSPECTION',publisher:'日本漢字能力検定協会',url:dictionaryUrl,verifiedOn:'2026-10-25',scope:'Independent noun and own-child coverage; original full-entry citation/date preserved'}],
  remainingEvidence:['Original Source005 sense licensing is NOT_RECONSTRUCTED; dictionary sense inventories are distinct.',
   'The current じ character-practice example and SOURCE_READING_CONFLICT remain unchanged.',
   'The existing proposed bilingual noun example remains AI-authored and unapplied; sources do not certify its translations.',
   'Variant display, exact sense mapping to Master 子, curriculum slot and editorial adjudication remain pending.'],
  currentExampleCertified:false,proposedExampleCertified:false,sourceMutations:0,currentDraftChanges:0,contentProposalsApplied:0,
  editorialDecisionsApplied:0,riskClosures:0,approvalImplied:false,promotionPerformed:false};
 return freeze(report);
}
function validate(report,fullEntry){if(!report||!same(report,prepare(fullEntry)))throw new Error('Scoped 児 variant report changed or stale; regenerate');
 return Object.freeze({recommendations:1,newFullEntryAssessments:0,editorialDecisions:0,riskClosures:0,promotionPerformed:false});}
module.exports=Object.freeze({prepare,validate});
