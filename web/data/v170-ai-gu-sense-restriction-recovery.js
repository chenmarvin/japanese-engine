'use strict';
// Separate source-bound scope; does not replace, enlarge or supersede the two existing 具 scoped reports.
const clone=x=>JSON.parse(JSON.stringify(x));
const source005=require('./n4-source-snapshot-005.js');
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
function prepare(fullEntry){
 if(fullEntry?.selectionId!=='V170S005D000347'||fullEntry.sourceRef!=='Source005:1294330'||fullEntry.recommendation!=='DEFER_FOR_EVIDENCE'||fullEntry.reviewerApproved!==false||fullEntry.eligibleForPromotion!==false||fullEntry.original?.sourceHeadword!=='具'||fullEntry.original?.sourceKana!=='つま'||fullEntry.sourceSnapshot?.selectionId!==fullEntry.selectionId||!same(fullEntry.proposed?.changes,{}))throw new Error('具 sense-restriction-recovery report Source005 binding changed; reassess');
 const sourceForms=source005.records.filter(r=>r.entryId==='1294330');
 const expectedForms=[
  {entryId:'1294330',japanese:'妻',kana:'つま',commonEvidence:['spelling-common','reading-common'],pos:['n'],misc:['uk'],field:[],dialect:[]},
  {entryId:'1294330',japanese:'具',kana:'つま',commonEvidence:['reading-common'],pos:['n'],misc:['uk'],field:[],dialect:[]}
 ];
 if(!same(sourceForms,expectedForms)||source005.snapshotId!=='N4-SRC-005-SNAPSHOT'||source005.capturedOn!=='2026-10-01')throw new Error('具 Source005 raw form snapshot changed; reassess source payload scope');
 return freeze({schema:'V170-AI-GU-SENSE-RESTRICTION-RECOVERY-1',assessmentScope:'ONE_ENTRY_SENSE_RESTRICTION_MIRROR_CROSSCHECK_ONLY',
  selectionId:fullEntry.selectionId,sourceRef:fullEntry.sourceRef,
  reviewerType:'AI',actualModelFamily:'Claude',exactModelVariant:'claude-opus-4-8',assessmentDate:'2026-11-01',
  recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',judgmentCount:11,
  inspectedResources:[
   {url:'https://jisho.org/search/%E3%81%A4%E3%81%BE',inspectedOn:'2026-11-01',
    finding:'JMdict-derived mirror lists 妻 as the primary headword for つま with senses wife/garnish/accompaniment, and lists 具 as an "Other form" explicitly annotated "Rarely-used kanji form" attached to the garnish/accompaniment sense specifically, not the wife sense.'},
   {url:'https://www.weblio.jp/content/%E3%81%A4%E3%81%BE',inspectedOn:'2026-11-01',
    finding:'Separate dictionary-aggregation mirror lists 夫/妻 (spouse), 妻 (garnish), 端/妻 (edge), 妻 (gable wall), 褄 (kimono hem), 爪 (nail) for つま. 具 does not appear as a kanji form under any listed sense.'}
  ],
  priorGuSenseBoundaryAssessmentRetained:true,priorGuUsageScopeAssessmentRetained:true,
  sourcePayloadAvailability:{snapshotId:source005.snapshotId,capturedOn:source005.capturedOn,generatorPackage:'jmdict-eng-common 3.6.2',formRows:clone(sourceForms),sensePayloadPresent:false,formReadingOrSenseRestrictionsPresent:false,
   limitation:'The local Source005 snapshot still carries no sense body or restriction fields; this report’s sense-restriction evidence comes from independently inspected live JMdict-derived mirrors, not from the frozen local snapshot or a reconstructed original entry.'},
  crossMirrorComparison:{jishoAttachesGuToSense:'GARNISH_ACCOMPANIMENT',jishoAttachesGuToWifeSense:false,
   weblioListsGuAtAll:false,agreement:'PARTIAL_CORROBORATION_NOT_CONTRADICTION',
   note:'Jisho explicitly scoping 具 to the garnish sense and Weblio omitting 具 entirely are consistent with each other (neither licenses a spouse reading for 具) but are not independent confirmations of the same positive fact; Weblio’s silence is an absence of evidence, not a denial.'},
  boundary:'Two newly inspected current JMdict-derived mirrors converge on 具 being, at most, a rare/search-only spelling tied to the culinary garnish sense of つま, and neither supports a spouse sense for 具. This is current-mirror sense-restriction evidence, not a reconstruction of the frozen historical Source005:1294330 entry body, and current JMdict content may differ from the 2026-10-01 jmdict-eng-common 3.6.2 snapshot actually bound to Source005.',
  originalSource005Restrictions:'NOT_RECONSTRUCTED',
  sourceSnapshot:clone(fullEntry.sourceSnapshot),currentDraft:clone(fullEntry.original.draft),originalFullEntryAssessment:clone(fullEntry),
  newScopedRecommendations:1,newFullEntryAssessments:0,candidateVersionAssessments:0,distinctEntryCoverageIncrement:0,newContentProposals:0,currentDraftChanges:0,sourceMutations:0,riskClosures:0,editorialDecisionsApplied:0,editorialDecision:'PENDING',promotionPerformed:false,approvalImplied:false,
  rationale:'Two independently inspected JMdict-derived mirrors now converge: Jisho explicitly restricts its rare 具 kanji form to the garnish/accompaniment sense of つま (not wife), and Weblio’s separate dictionary compilation omits 具 entirely across all listed senses including wife. Neither mirror reconstructs the frozen original Source005:1294330 entry, and neither is the direct JMdictDB record (which remains access-blocked per the 2026-10-27 diagnostic). Do not substitute 妻, rewrite the gloss, or change the current ぐ-character example from this finding alone; the original source-sense restriction remains formally NOT_RECONSTRUCTED even though the live evidentiary balance has shifted toward the culinary sense.'
 });
}
function validate(report,fullEntry){if(!report||!same(report,prepare(fullEntry)))throw new Error('具 sense-restriction-recovery report changed or stale; regenerate');
 return Object.freeze({reports:1,judgments:11,newFullEntryAssessments:0,editorialDecisions:0,promotionPerformed:false});}
module.exports=Object.freeze({prepare,validate});
