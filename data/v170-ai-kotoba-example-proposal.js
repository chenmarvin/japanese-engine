'use strict';
// One separately authored GPT-6 AI example proposal; original full-entry evidence and current drafts stay intact.
const plan=require('./v170-ai-full-entry-assessment-data-016.js')[6];
const surface=require('./v170-core-example-surface-evidence.js');
const clone=x=>JSON.parse(JSON.stringify(x));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
function prepare(fullEntry){
 if(fullEntry?.selectionId!=='V170S005D000286'||fullEntry.sourceRef!=='Source005:1264540'||
  fullEntry.assessmentScope!=='FULL_ENTRY_AI_ASSESSMENT'||fullEntry.reviewerType!=='AI'||fullEntry.reviewerId!=='GPT-6'||
  fullEntry.original?.draft?.coreExampleJapanese!=='歌詞をノートに書きました。'||fullEntry.original.draft.coreExampleKana!=='かしを ノートに かきました。'||
  !same(fullEntry.original.draft.linguisticRisks,['SOURCE_READING_CONFLICT','HEADWORD_SURFACE_REQUIRES_INSPECTION'])||
  fullEntry.dimensions?.headwordKana?.lexicalContextEvidence?.contexts?.length!==2||fullEntry.dimensions.headwordKana.lexicalContextEvidence.originalSource005Licensing!=='NOT_RECONSTRUCTED'||
  fullEntry.dimensions.headwordKana.lexicalContextEvidence.generalModernFrequency!=='UNVERIFIED'||fullEntry.dimensions.collisions.relatedMasterSnapshots?.[0]?.id!=='V000355'||
  fullEntry.recommendation!=='DEFER_FOR_EVIDENCE'||fullEntry.reviewerApproved!==false||fullEntry.eligibleForPromotion!==false||
  !same(fullEntry.sourceSnapshot,plan.expectedWorkbookRow)||!same(fullEntry.original,{sourceHeadword:'詞',sourceKana:'ことば',draft:plan.expectedDraft})||
  !same(fullEntry.proposed.changes,{})||fullEntry.proposed.contentChangeApplied!==false||fullEntry.proposed.sourcePreserved!==true||
  !same(fullEntry.dimensions.headwordKana.lexicalContextEvidence,plan.lexicalContextEvidence)||
  !same(fullEntry.dimensions.collisions.evidence,plan.expectedCollision)||!same(fullEntry.dimensions.collisions.relatedMasterSnapshots,plan.relatedMasterSnapshots)||
  !same(fullEntry.citations,plan.citations))throw new Error('Scoped 詞 example source/current/evidence/Master baseline changed; reassess');
 const changes={coreExampleJapanese:'俳句に使う詞を選びました。',coreExampleKana:'はいくに つかう ことばを えらびました。',
  coreExampleTranslations:{en:'I chose words to use in a haiku.','zh-TW':'我選了要用在俳句中的詞語。'}};
 const candidate={...clone(fullEntry.original.draft),...clone(changes)};
 const candidateView={selectionId:fullEntry.selectionId,japanese:'詞',kana:'ことば',review:{coreExampleJapanese:changes.coreExampleJapanese,coreExampleKana:changes.coreExampleKana}};
 const mechanical=surface.evidence(candidateView);
 if(!mechanical.valid||surface.compoundOnly(candidateView))throw new Error('Scoped 詞 candidate still lacks mechanical headword evidence');
 return freeze({schema:'V170-AI-KOTOBA-EXAMPLE-PROPOSAL-1',selectionId:fullEntry.selectionId,sourceRef:fullEntry.sourceRef,
  assessmentScope:'ONE_ENTRY_SCOPED_AI_EXAMPLE_PROPOSAL',assessmentDate:'2026-10-25',assessedAgainstCommit:'18d21d189e9c4a7a30d747e455e8363bd07bf128',
  reviewerType:'AI',reviewerId:'GPT-6',modelProvenance:{family:'GPT-6',agent:'Codex',exactModelId:'NOT_EXPOSED',session:'2026-10-25 scoped 詞 example composition'},
  recommendation:'DEFER_FOR_EVIDENCE',confidence:'MEDIUM',issueCategory:'CURRENT_COMPOUND_EXAMPLE_WITH_AI_PROPOSED_DOMAIN_LEXICAL_CONTEXT',
  editorialDecision:'PENDING',reviewerApproved:false,eligibleForPromotion:false,
  totalAllocated:500,recommendationCount:1,newLinguisticAssessments:1,entriesWithoutThisScopedAssessment:499,newFullEntryAssessments:0,distinctEntryCoverageIncrement:0,newContentProposalBearingEntries:1,
  sourceSnapshot:clone(fullEntry.sourceSnapshot),original:clone(fullEntry.original),originalFullEntryProposal:clone(fullEntry.proposed.changes),
  canonicalSnapshot:clone(fullEntry.dimensions.collisions.evidence),relatedMasterSnapshots:clone(fullEntry.dimensions.collisions.relatedMasterSnapshots),
  proposed:{changes,candidateDraft:candidate,authorship:'GPT6_AI_COMPOSITION_NOT_SOURCE_QUOTATION',
   usageScope:'PROPOSED_LEXICAL_EXAMPLE_IN_HAIKU_WRITING_CONTEXT',displayScope:'LITERARY_DOMAIN_VARIANT_ONLY_PENDING_REVIEW',
   ordinaryEverydaySpellingRecommended:false,sourcePreserved:true,contentChangeApplied:false},
  rationale:'GPT-6 AI recommendation: replace the compound-only current example in an unapplied candidate with selecting words for a haiku. Retained independent 詞/ことば evidence and the haiku-domain context motivate this scoped composition; they do not attest this exact sentence or certify its kana/translations. Keep the unusual spelling qualification, both flags and Master 言葉 review pending.',
  evidenceReuse:'PRIOR_RECORDED_LEXICAL_AND_DOMAIN_EVIDENCE_ONLY_NO_FRESH_LOOKUP',freshLookups:0,
  retainedLexicalContexts:clone(fullEntry.dimensions.headwordKana.lexicalContextEvidence),retainedCitations:clone(fullEntry.citations),
  sourceEvidenceSupports:'LEXEME_AND_DOMAIN_ONLY_NOT_SENTENCE_OR_TRANSLATION_CERTIFICATION',
  mechanicalCandidateCheck:clone(mechanical),
  sentenceAttestedInSources:false,kanaIndependentlyVerified:false,translationsIndependentlyVerified:false,
  linguisticChecks:{headwordKana:'AI composition uses independent 詞/ことば instead of the current 歌詞/かし compound.',
   japanese:'AI-authored haiku-writing context; selecting words is the intended ordinary action within the limited domain.',
   kana:'AI-authored full reading: はいく / つかう / ことば / えらびました. No new source reading or amendment.',
   english:'AI translation preserves choosing words for use in a haiku; source dictionaries do not certify the translation.',
   traditionalChinese:'AI translation uses 詞語 for the selected words, retaining the haiku-writing context; not source-certified.',
   variantMaster:'Master 言葉 V000355 has overlapping generic sense. Domain context does not authorize a new slot, automatic merge or canonical substitution.'},
  remainingEvidence:['Independent review of the proposed Japanese, complete kana and both translations remains pending.',
   'Adjudicate literary/variant display, sense mapping to Master 言葉 and curriculum/slot suitability.',
   'Original Source005 licensing and general modern frequency remain unresolved; two contexts are not a frequency study.',
   'The current compound-only example and both risk flags remain unchanged; applying an example would require a later controlled amendment.'],
  currentDraftChangeApplied:false,originalFullEntryAssessmentPreserved:true,sourceMutations:0,currentDraftChanges:0,
  editorialDecisionsApplied:0,riskClosures:0,approvalImplied:false,promotionPerformed:false});
}
function validate(report,fullEntry){if(!report||!same(report,prepare(fullEntry)))throw new Error('Scoped 詞 example proposal changed or stale; regenerate');
 return Object.freeze({recommendations:1,newFullEntryAssessments:0,newContentProposalBearingEntries:1,editorialDecisions:0,riskClosures:0,promotionPerformed:false});}
module.exports=Object.freeze({prepare,validate});
