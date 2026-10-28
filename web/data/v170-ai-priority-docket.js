'use strict';
// Read-only compilation of recorded AI evidence. No new assessment or decision import.
const owner=require('./v170-ai-editorial-packet.js');
const routing=require('./v170-priority-review-routing.js');
const clone=x=>JSON.parse(JSON.stringify(x));
function stable(x){return Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;}
const same=(a,b)=>JSON.stringify(stable(a))===JSON.stringify(stable(b));
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x);}return x;}
function links(value,path='',found=new Map()){
 if(!value||typeof value!=='object')return found;
 for(const [key,item] of Object.entries(value)){
  const here=path?path+'.'+key:key;
  if(typeof item==='string'&&/^https?:\/\//.test(item))found.set(item,[...(found.get(item)||[]),here]);
  else if(item&&typeof item==='object')links(item,here,found);
 }
 return found;
}
function prepare(){
 const packet=owner.prepare();owner.validate(packet);
 const ids=routing.records.map(r=>r.selectionId),records=ids.map(id=>packet.records.find(r=>r.selectionId===id));
 if(ids.length!==5||new Set(ids).size!==5||packet.records.length!==500||packet.fullEntryAssessmentCount!==500||
  packet.approvedMasterCount!==1500||packet.pendingEditorialDecisions!==500||packet.unappliedProposalBearingEntries!==47||
  packet.currentDraftChanges!==0||packet.sourceMutations!==0||packet.riskClosures!==0||packet.promotionPerformed!==false||
  records.some(r=>!r||r.primaryAIRecommendation!=='DEFER_FOR_EVIDENCE'||r.editorialDecision!=='PENDING'||
   r.reviewerApproved!==false||r.eligibleForPromotion!==false||!r.recordedAIReviewRoute||
   !r.linguisticRisks.includes('SOURCE_READING_CONFLICT')))throw new Error('Priority docket corpus/status/route changed; regenerate');
 return freeze({schema:'V170-AI-PRIORITY-DOCKET-1',purpose:'READ_ONLY_FIVE_PRIORITY_EDITORIAL_HANDOFF',
  selectionIds:ids,priorityEntries:records.length,fullEntryAssessmentReferences:records.length,
  newLinguisticAssessments:0,newFullEntryAssessments:0,freshLookups:0,editorialDecisionsApplied:0,
  sourcePacketSchema:packet.schema,sourceEvidenceBaselineCommit:packet.sourceEvidenceBaselineCommit,
  fullCorpus:{provisionalEntries:packet.totalAllocated,practiceBatches:packet.practiceBatchCount,
   fullEntryAIRecommendations:packet.fullEntryAssessmentCount,primaryAIRecommendationCounts:clone(packet.primaryAIRecommendationCounts),
   approvedMaster:packet.approvedMasterCount,pendingEditorialDecisions:packet.pendingEditorialDecisions,
   unappliedProposalBearingEntries:packet.unappliedProposalBearingEntries,originalProposalRechecks:packet.scopedProposalRecheckCount,
   olderRevisedProposalEntries:packet.revisedAIProposalSelectionIds.length,
   scopedExampleProposals:packet.scopedExampleProposalCount,flaggedEntries:packet.flaggedEntryCount,riskAssignments:packet.riskAssignmentCount},
  candidateVersionReassessmentScope:{fullCorpus:packet.candidateFullEntryReassessmentSummary.candidateVersionFullEntryAssessments,
   prioritySubset:records.filter(r=>r.candidateFullEntryReassessment).length,newDistinctVocabularyEntries:0},
  koCandidateReassessmentScope:{fullCorpus:packet.koCandidateFullEntryReassessmentSummary.fullEntryCandidateVersionReassessments,prioritySubset:records.filter(r=>r.koCandidateFullEntryReassessment).length,dimensionJudgments:11,newDistinctVocabularyEntries:0},
  bilingualCandidateReassessmentScope:{fullCorpus:packet.bilingualCandidateFullEntryReassessmentSummary.fullEntryCandidateVersionReassessments,
   prioritySubset:records.filter(r=>r.bilingualCandidateFullEntryReassessment).length,dimensionJudgments:packet.bilingualCandidateFullEntryReassessmentSummary.dimensionJudgments,newDistinctVocabularyEntries:0},
  alternativeCandidateAssessmentScope:{fullCorpus:packet.alternativeCandidateFullEntryAssessmentCount,
   prioritySubset:records.filter(r=>r.alternativeCandidateFullEntryAssessment).length,newDistinctVocabularyEntries:0},
  jiyuuAbsenceContextAssessmentScope:{fullCorpus:packet.scopedJiyuuAbsenceContextAssessmentCount,prioritySubset:records.filter(r=>r.scopedJiyuuAbsenceContextAssessment).length,newFullEntryAssessments:0},
  koRegisterAssessmentScope:{fullCorpus:packet.scopedKoRegisterAssessmentCount,prioritySubset:records.filter(r=>r.scopedKoRegisterAssessment).length,newFullEntryAssessments:0},
  koContextAssessmentScope:{fullCorpus:packet.scopedKoContextAssessmentCount,prioritySubset:records.filter(r=>r.scopedKoContextAssessment).length,newFullEntryAssessments:0},
  priorityScope:{pendingEditorialDecisions:records.length,flaggedEntries:records.filter(r=>r.linguisticRisks.length).length,
   riskAssignments:records.reduce((n,r)=>n+r.linguisticRisks.length,0),
   proposalBearingEntries:records.filter(r=>r.scopedProposalRecheck||r.scopedExampleProposal).length,
   scopedExampleProposals:records.filter(r=>r.scopedExampleProposal).length},
  records:clone(records),
  evidenceLinkInventory:records.map(r=>({selectionId:r.selectionId,links:[...links(r)].map(([url,paths])=>({url,paths})),
   urlPresenceImpliesInspection:false})),
  limitations:['Five references to existing full-entry AI assessments, not five new full-entry assessments.',
   'Current examples, old AI candidates/rechecks and new scoped candidates retain their separate evidence scopes and dates.',
   'URL inventory is navigation only; failed/unverified references and source-object limitations remain unchanged.',
   'This read-only docket has no editorial decision import or promotion implementation. All five cases remain deferred.'],
  currentDraftChanges:0,sourceMutations:0,riskClosures:0,approvalImplied:false,promotionPerformed:false});
}
function validate(report){if(!report||!same(report,prepare()))throw new Error('Priority docket changed or stale; regenerate');
 return Object.freeze({priorityEntries:5,fullEntryAssessmentReferences:5,newLinguisticAssessments:0,newFullEntryAssessments:0,editorialDecisionsApplied:0,promotionPerformed:false});}
const cell=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\|/g,'\\|').replace(/`/g,'\\`').replace(/\r?\n/g,' / ');
function renderMarkdown(report){
 validate(report);
 const out=['# Japanese Engine v1.70 — five-priority review docket','',
  '**Existing GPT-6 AI recommendations only. All five remain DEFER; every editorial decision is PENDING.**','',
  'Scope: five references to existing full-entry assessments; zero new assessments or lookups. The full corpus remains 500 provisional entries / 20 batches / 500 full-entry AI recommendations / 1,500 approved Master entries.','',
  'Priority subset: '+report.priorityScope.proposalBearingEntries+' unapplied proposal-bearing entries, '+report.priorityScope.scopedExampleProposals+' scoped example proposals, '+report.priorityScope.flaggedEntries+' flagged entries / '+report.priorityScope.riskAssignments+' assignments. Full-corpus unapplied union: '+report.fullCorpus.unappliedProposalBearingEntries+' entries. Subset counts do not replace full-corpus counts.',''];
 out.push('Separate candidate-version full-entry AI reassessments: '+report.candidateVersionReassessmentScope.fullCorpus+' across the full corpus, '+report.candidateVersionReassessmentScope.prioritySubset+' in this priority subset; all remain DEFER. No additional vocabulary entries or approvals.','');
 out.push('Separate original bilingual-correction candidate cohort: '+report.bilingualCandidateReassessmentScope.fullCorpus+' full-entry GPT-6 AI reassessments / '+report.bilingualCandidateReassessmentScope.dimensionJudgments+' judgments across the full corpus; '+report.bilingualCandidateReassessmentScope.prioritySubset+' in this five-case subset. This compilation authors no new assessments or decisions.','');
 out.push('Separate unselected-alternative full-entry AI assessments: '+report.alternativeCandidateAssessmentScope.fullCorpus+' across the corpus, '+report.alternativeCandidateAssessmentScope.prioritySubset+' in this subset. The 笠 alternative does not change these five priority records or the six later-updated candidate reports.','');
 out.push('Separate unchanged 児 noun-candidate cohort: '+report.koCandidateReassessmentScope.fullCorpus+' full-entry GPT-6 AI report / '+report.koCandidateReassessmentScope.dimensionJudgments+' judgments; '+report.koCandidateReassessmentScope.prioritySubset+' in this subset. Together the three combined-candidate cohorts have 13 reports / 143 judgments, separate from the alternative / 11. These overlap the original 500 entries and remain deferred.','');
 for(const row of report.records){
  const route=row.recordedAIReviewRoute;
  out.push('## '+cell(row.identity.sourceHeadword)+' / '+cell(row.identity.sourceKana)+' — '+row.selectionId,'',
   'Source: '+cell(row.sourceRef)+'. Raw POS: '+cell(row.identity.rawSourcePos.join('/'))+'. Current draft reading: '+cell(row.identity.currentKana)+'.',
   'Primary GPT-6 AI recommendation: **'+row.primaryAIRecommendation+'**. Editorial decision: **'+row.editorialDecision+'**. Proposal version: '+row.proposalVersion+'.',
   'Pending flags: '+row.linguisticRisks.map(cell).join(', ')+'.',
   'Actual current-example scope: '+row.currentExampleScope.scope+'. Candidate evidence scope: '+row.exampleEvidenceScope+'.','',
   '| Field | Current draft | Earlier full-entry AI candidate | Combined unapplied candidate |',
   '| --- | --- | --- | --- |',...row.fieldComparisons.map(f=>'| '+cell(f.field)+' | '+cell(f.current)+' | '+cell(f.originalAICandidate)+' | '+cell(f.candidate)+' |'),'','Recorded next action: '+cell(route.nextAction),'',
   'Pending review requirements: '+route.requires.map(cell).join(', ')+'.','',
   'Original full-entry remaining evidence: '+row.fullEntryAssessment.remainingEvidence.map(cell).join(' '),'');
  if(row.candidateVersionLineage.updatedCandidateFullEntryReassessmentNotRecorded)out.push('**Updated candidate: scoped evidence only; no new full-entry reassessment recorded.** Changes since the original AI proposal: '+row.candidateVersionLineage.changedFieldsSinceFullEntryProposal.map(cell).join(', ')+'.','');
  if(row.candidateFullEntryReassessment)out.push('**Updated candidate: full-entry GPT-6 AI reassessment recorded; DEFER; editorial PENDING.** All eleven dimensions considered with retained evidence; no new lookup, applied correction or approval.','',
   ...Object.entries(row.candidateFullEntryReassessment.dimensions).map(([key,d])=>'- '+cell(key)+': '+cell(d.finding)+' — '+cell(d.rationale)),'');
  if(row.scopedExampleProposal)out.push('Additional scoped example: **AI composition, unapplied, DEFER**. Exact sentence, complete kana and translations are not independently certified.',
   'Authorship: '+cell(row.scopedExampleProposal.proposed.authorship)+'. Fresh lookups: '+row.scopedExampleProposal.freshLookups+'.',
   row.scopedExampleProposal.remainingEvidence.map(cell).join(' '),'');
  if(row.scopedJiyuuAbsenceContextAssessment)out.push('Scoped GPT-6 AI absence-context supplement: two primary university contexts support formal absence collocation and an English phrase pairing; MEDIUM/DEFER, no full-entry assessment or content proposal.',
   ...row.scopedJiyuuAbsenceContextAssessment.contexts.map(c=>cell(c.sourceUrl)+' — '+cell(c.shortExcerpt||c.shortJapaneseExcerpt+' / '+c.shortEnglishExcerpt)),
   'Exact project sentence, full kana and complete translations remain uncertified; prior evidence/flags/Master/curriculum decisions are unchanged.','');
  if(row.koCandidateFullEntryReassessment)out.push('Separate full-entry GPT-6 AI assessment of the unchanged 児 noun candidate: eleven judgments, MEDIUM/DEFER; no fresh lookup, content proposal or approval.',
   ...Object.entries(row.koCandidateFullEntryReassessment.dimensions).map(([key,d])=>'- '+cell(key)+': '+cell(d.finding)+' — '+cell(d.rationale)),'');
  if(row.scopedKoRegisterAssessment)out.push('Scoped GPT-6 AI contextual こ register / 児 notation supplement: three resources (two new, one reinspection), MEDIUM/DEFER, no new full-entry assessment or content proposal.',
   ...row.scopedKoRegisterAssessment.evidence.map(e=>cell(e.sourceUrl)+' — '+cell(e.aiParaphrase)),
   'Do not generalize unmodified-noun register to every modified noun phrase or a suffix-specific rare-notation clause to all 児 nouns. Exact spelling neutrality, candidate/kana/translations, original Source005 and editorial decisions remain pending.','');
  if(row.scopedKoContextAssessment)out.push('Scoped GPT-6 AI historical noun-context supplement: two Aozora texts explicitly read independent 児 as こ; MEDIUM/DEFER, no new full-entry assessment or content proposal.',
   'Historical transcription evidence does not establish modern frequency/register, printed-edition inspection, the exact candidate sentence or its kana/translations, original Source005 restrictions or editorial approval. Earlier dictionary/variant reports remain unchanged.','');
  if(row.scopedMasterLocaleDependencyProposal){const proposal=row.scopedMasterLocaleDependencyProposal;
   out.push('Related Master-only scoped GPT-6 AI gloss proposal: **'+proposal.recommendation+'; editorial PENDING; unapplied**.','',
    cell(proposal.targetMasterId)+' 理由: '+cell(proposal.proposed.original)+' → '+cell(proposal.proposed.candidate)+'.',
    'One related Master gloss proposal, zero new provisional-entry proposals or full-entry assessments. Existing Master and original evidence remain unchanged; 事由 remains DEFER. Cross-dictionary alignment is an AI synthesis, not independent bilingual certification.',
    proposal.remainingEvidence.map(cell).join(' '),'');
  }
  out.push('### Evidence navigation — URL presence does not establish inspection','',
   'Original source objects, citation dates, failed-reference statuses and all scoped supplements are preserved verbatim in the matching JSON docket and full packet. No new verification date is assigned here.','',
   ...report.evidenceLinkInventory.find(r=>r.selectionId===row.selectionId).links.map(link=>'- '+cell(link.url)),'');
 }
 out.push('## Boundaries','',...report.limitations.map(x=>'- '+cell(x)),
  '- No source/draft amendment, risk closure, editorial ACCEPT, merge, tag, release, version change or promotion.','');
 return out.join('\n');
}
module.exports=Object.freeze({prepare,validate,renderMarkdown});
