'use strict';
// Separate source-bound scope; does not replace, enlarge or supersede the existing 詞 context-evidence or example-proposal scopes.
const plan=require('./v170-ai-full-entry-assessment-data-016.js')[6];
const clone=x=>JSON.parse(JSON.stringify(x));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
function prepare(fullEntry){
 if(fullEntry?.selectionId!=='V170S005D000286'||fullEntry.sourceRef!=='Source005:1264540'||
  fullEntry.original?.draft?.coreExampleJapanese!=='歌詞をノートに書きました。'||fullEntry.original.draft.coreExampleKana!=='かしを ノートに かきました。'||
  fullEntry.dimensions?.collisions?.relatedMasterSnapshots?.[0]?.id!=='V000355'||
  fullEntry.recommendation!=='DEFER_FOR_EVIDENCE'||fullEntry.reviewerApproved!==false||fullEntry.eligibleForPromotion!==false||
  !same(fullEntry.sourceSnapshot,plan.expectedWorkbookRow)||!same(fullEntry.original,{sourceHeadword:'詞',sourceKana:'ことば',draft:plan.expectedDraft})||
  !same(fullEntry.proposed?.changes,{})||!same(fullEntry.dimensions.collisions.relatedMasterSnapshots,plan.relatedMasterSnapshots))
  throw new Error('Scoped 詞 Master-register-comparison report Source005/current/Master baseline changed; reassess');
 return freeze({schema:'V170-AI-KOTOBA-MASTER-REGISTER-COMPARISON-1',assessmentScope:'ONE_ENTRY_MASTER_REGISTER_COMPARISON_ONLY',
  selectionId:fullEntry.selectionId,sourceRef:fullEntry.sourceRef,
  reviewerType:'AI',actualModelFamily:'Claude',exactModelVariant:'claude-opus-4-8',assessmentDate:'2026-11-01',
  recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',judgmentCount:11,
  inspectedResources:[
   {url:'https://www.weblio.jp/content/%E8%A9%9E',inspectedOn:'2026-11-01',
    finding:'Weblio’s main headword for ことば is written こと‐ば【言葉／▽詞／▽辞】: 言葉, 詞 and 辞 are presented as alternate kanji notations of the SAME headword entry, sharing one core sense (“meaningful expression conveyed through speech or writing”). The character 詞 separately has its own standalone kanji-dictionary entry under the on-reading し with senses: (1) words/phrases as in 賀詞/祝詞, (2) grammatical word class as in 動詞/副詞/名詞, (3) poetry/verse as in 詞章/歌詞/作詞, (4) a Chinese verse form (宋詞). Those four senses are explicitly filed under し, not ことば.'},
   {url:'https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q1064724650',inspectedOn:'2026-11-01',
    finding:'A community Q&A directly asking the difference between 言葉 and 詞(ことば) answers that 言葉 is the broad category and 詞 narrows it to specific uses: grammatical-class terms (動詞/名詞), “song/chant” compounds (祝詞, 作詞), and the 作詞-vs-作詩 convention. This is an unverified crowd-sourced answer, not a dictionary citation, and its three listed uses read as the し-reading senses rather than senses specific to the ことば reading — it may be conflating the two readings.'}
  ],
  priorLexicalContextEvidenceRetained:true,priorKotobaExampleProposalRetained:true,
  crossSourceComparison:{weblioGroupsGuToSameHeadwordAsKotoba:true,weblioSharedSenseWithMaster:'MEANINGFUL_EXPRESSION_VIA_SPEECH_OR_WRITING',
   shiReadingSensesAreSeparateFromKotobaReading:true,communityAnswerReliability:'UNVERIFIED_CROWD_SOURCED_POSSIBLE_READING_CONFLATION',
   note:'The structured dictionary mirror (Weblio) treats 言葉/詞/辞 as alternate notations of one ことば headword and sense, which leans toward 詞/ことば being an orthographic variant of the same word as Master 言葉 rather than a distinct literary sense. The community answer’s narrower を／詞-specific domains (grammar terms, song/chant) describe the character’s し-reading senses and should not be read as settling the ことば-reading scope without further verification.'},
  boundary:'This narrows, but does not resolve, the already-flagged AMBIGUOUS_SOURCE_SENSE / CANONICAL_SAME_KANA_REVIEW_REQUIRED finding against Master 言葉 V000355. It does not reconstruct original Source005 licensing, does not repair the current compound-only 歌詞 example, and does not certify general modern frequency, literary/variant display scope, or curriculum/slot suitability.',
  sourceSnapshot:clone(fullEntry.sourceSnapshot),currentDraft:clone(fullEntry.original.draft),originalFullEntryAssessment:clone(fullEntry),
  newScopedRecommendations:1,newFullEntryAssessments:0,candidateVersionAssessments:0,distinctEntryCoverageIncrement:0,newContentProposals:0,currentDraftChanges:0,sourceMutations:0,riskClosures:0,editorialDecisionsApplied:0,editorialDecision:'PENDING',promotionPerformed:false,approvalImplied:false,
  rationale:'Weblio’s dictionary structure groups 言葉, 詞 and 辞 as alternate notations of a single ことば headword and sense, which is new evidence leaning toward 詞/ことば being a variant spelling of the same word as Master 言葉 V000355 rather than a separately licensed literary sense. A community Q&A offers a narrower description of 詞’s distinct uses, but those uses correspond to the character’s し-reading senses (動詞/名詞, 祝詞/作詞) documented separately in the same dictionary, so that answer should not be treated as authoritative for the ことば reading without independent confirmation. Retain DEFER_FOR_EVIDENCE/PENDING; do not merge, reject, or assign a separate slot for 詞/ことば from this comparison alone.'
 });
}
function validate(report,fullEntry){if(!report||!same(report,prepare(fullEntry)))throw new Error('Scoped 詞 Master-register-comparison report changed or stale; regenerate');
 return Object.freeze({reports:1,judgments:11,newFullEntryAssessments:0,editorialDecisions:0,promotionPerformed:false});}
module.exports=Object.freeze({prepare,validate});
