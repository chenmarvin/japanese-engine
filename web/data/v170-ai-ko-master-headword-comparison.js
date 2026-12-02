'use strict';
// Separate source-bound scope; does not replace, enlarge or supersede the existing 児 variant/context/register scopes.
const expected=require('./v170-ai-proposal-recheck-data.js').find(p=>p.selectionId==='V170S005D000376').expectedBaseRecord;
const clone=x=>JSON.parse(JSON.stringify(x));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
freeze(expected);
function prepare(fullEntry){
 if(!same(fullEntry,expected))throw new Error('Scoped 児 Master-headword-comparison report source/current/proposal baseline changed; reassess');
 return freeze({schema:'V170-AI-KO-MASTER-HEADWORD-COMPARISON-1',assessmentScope:'ONE_ENTRY_MASTER_HEADWORD_COMPARISON_ONLY',
  selectionId:fullEntry.selectionId,sourceRef:fullEntry.sourceRef,
  reviewerType:'AI',actualModelFamily:'Claude',exactModelVariant:'claude-opus-4-8',assessmentDate:'2026-11-01',
  recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',judgmentCount:11,
  inspectedResources:[
   {url:'https://www.weblio.jp/content/%E3%81%93',inspectedOn:'2026-11-01',
    finding:'Weblio’s main headword for こ is written こ【子／▽児】: 子 and 児 are grouped under ONE headword, sharing the primary sense “親から生まれたもの。こども。” (a being born from parents; a child), with 児 marked ▽ (an alternate, less-common notation) and 子 as the primary character. Sub-distinctions between biological child, adopted child, and young animal are given as sub-senses (㋐–㋒) under that same shared headword, not as separately licensed forms.'}
  ],
  priorNounVariantAssessmentRetained:true,priorKoContextAssessmentRetained:true,priorKoRegisterAssessmentRetained:true,
  crossSourceComparison:{weblioGroupsJiUnderSameHeadwordAsKo:true,weblioSharedSenseWithMaster:'HUMAN_OFFSPRING_RELATION',
   weblioGranularity:'HEADWORD_LEVEL_NOT_SENSE_TABLE',ipalGranularity:'SENSE_TABLE_RESTRICTS_JI_BRACKETED_FORM_TO_SENSE_03_ONLY',
   agreement:'CONSISTENT_BUT_COARSER_NOT_INDEPENDENT_CONFIRMATION_OF_SENSE_RESTRICTION',
   note:'Weblio’s headword-level grouping of 子／▽児 is consistent with (does not contradict) the already-retained IPAL sense table, which more specifically brackets 児 only at sense 03 (young human) while 子 spans senses 01–06. Weblio does not itself establish whether 児 is restricted to one sense of 子 or usable across all of them; it only confirms that at least one major dictionary presents them as variant notations of the same core word rather than as distinct, separately-sensed headwords.'},
  bearingOnChineseTerminologyConcern:'The earlier AI editorial concern about the zh-TW gloss label 異體寫法 (“variant orthography”) questioned whether that label blurs a sense-specific spelling choice with general character-form identity. This new headword-level evidence shows at least one major dictionary DOES treat 児 as a general variant notation of 子 at the headword level — which is more consistent with the 異體寫法 framing than previously documented, though it does not resolve whether that framing is precise enough for Traditional Chinese learners, nor does it override the finer IPAL sense-03-only restriction already on record.',
  boundary:'This narrows, but does not resolve, the already-flagged RELATED_DOMAIN_SENSES comparison against Master 子 V000792. It does not certify the current じ character-practice example, the unapplied bilingual noun example, modern frequency, every sense of 児, or curriculum/slot suitability, and does not reconstruct original Source005 sense licensing.',
  sourceSnapshot:clone(fullEntry.sourceSnapshot),currentDraft:clone(fullEntry.original.draft),originalFullEntryAssessment:clone(fullEntry),
  newScopedRecommendations:1,newFullEntryAssessments:0,candidateVersionAssessments:0,distinctEntryCoverageIncrement:0,newContentProposals:0,currentDraftChanges:0,sourceMutations:0,riskClosures:0,editorialDecisionsApplied:0,editorialDecision:'PENDING',promotionPerformed:false,approvalImplied:false,
  rationale:'Weblio groups 子 and 児 under one こ headword and shared primary sense, which is new evidence that at least one major dictionary treats 児 as a general variant notation of 子 rather than a separately-sensed word — narrowing, but not settling, the existing RELATED_DOMAIN_SENSES comparison against Master 子 V000792. This headword-level grouping is coarser than, and does not contradict, the already-retained IPAL sense table that specifically brackets 児 only at sense 03. Retain DEFER_FOR_EVIDENCE/PENDING; do not merge, reject, or assign a separate slot for 児/こ from this comparison alone, and do not treat it as settling the separate Chinese 異體寫法 terminology concern.'
 });
}
function validate(report,fullEntry){if(!report||!same(report,prepare(fullEntry)))throw new Error('Scoped 児 Master-headword-comparison report changed or stale; regenerate');
 return Object.freeze({reports:1,judgments:11,newFullEntryAssessments:0,editorialDecisions:0,promotionPerformed:false});}
module.exports=Object.freeze({prepare,validate});
