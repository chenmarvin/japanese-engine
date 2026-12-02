'use strict';
// Read-only release readiness snapshot: draft coverage is not approval.
const workbook=require('./v170-expansion-review-workbook.js');
const triage=require('./v170-linguistic-risk-triage.js');
const resolution=require('./v170-linguistic-risk-resolution.js');
const review=require('./v170-linguistic-review-manifest.js');
const promotion=require('./v170-controlled-promotion-review.js');
const riskQueue=require('./v170-linguistic-risk-review-queue.js');
const ownerDecisions=require('./v170-owner-editorial-decisions.js');
const alternateSpellings=require('./v170-alternate-spellings.js');
const ownerNotes=require('./v170-owner-note-changes.js');
// Controlled promotion is complete only when the live Master holds exactly the 500 planned entries
// (same IDs, headwords and readings as the gated promotion package).
function promotionStatus(){
 const plan=require('./v170-promotion.js').prepare();
 const live=new Map(require('./master-vocabulary.js').entries.map(e=>[e.id,e]));
 const promoted=plan.records.filter(r=>{const m=live.get(r.entry.id);return m&&m.japanese===r.entry.japanese&&m.kana===r.entry.kana&&m.pos===r.entry.pos;}).length;
 return {planned:plan.planned,ready:plan.ready,promoted,complete:plan.planned===500&&promoted===500,liveTotal:live.size};
}
// Default decisions are the owner's recorded ratifications; staleness is enforced by tests/v170-owner-ratification.test.js.
function audit(decisions=ownerDecisions.manifestDecisions(),riskResolutions=[],proposals=[],noteChanges=ownerNotes.prepare(),slots=require('./v170-effective-entries.js').prepare().slots,riskClosure=require('./v170-risk-closure.js').status(),promotionState=promotionStatus()){
 const source=workbook.prepare();
 const rows=source.batches.flatMap(b=>b.records);
 const manifest=review.manifest(source,decisions);
 const risks=triage.prepare();
 const closed=resolution.assess(riskResolutions);
 const outstandingQueue=riskQueue.prepare(riskResolutions,25,proposals);
 const readiness=promotion.assess(source,decisions,proposals,riskResolutions);
 const byReason={};
 for(const risk of risks.records)for(const reason of risk.reasons)byReason[reason]=(byReason[reason]||0)+1;
 const unflagged=rows.length-risks.flaggedCount;
 const promotionBlockerCounts={};
 for(const result of readiness.results)for(const blocker of result.blockers)
  promotionBlockerCounts[blocker]=(promotionBlockerCounts[blocker]||0)+1;
 const reviewDecisionCounts=Object.freeze({...manifest.counts});
 const result={
  target:2000,approvedBaseline:1500,allocated:rows.length,
  provisional:source.provisionalContentCount,editorialAccepted:manifest.counts.ACCEPT,
  // Accepted duplicates attach to approved words as alternate spellings; they never add vocabulary.
  acceptedAsAlternateSpelling:Object.values(alternateSpellings.byMaster).reduce((n,list)=>n+list.length,0),
  riskFlagged:risks.flaggedCount,riskUnflagged:unflagged,
  riskResolved:outstandingQueue.resolved,riskOutstanding:outstandingQueue.outstanding,
  riskResolutionsUnapplied:outstandingQueue.unappliedCorrections,
  riskReasons:Object.freeze(byReason),reviewDecisionCounts,
  promotionBlockerCounts:Object.freeze(promotionBlockerCounts),proposed:readiness.proposed,
  promotionEligible:readiness.eligible,promotionBlocked:readiness.blocked,
  approvedNewEntries:promotionState.promoted,approvedTotal:promotionState.liveTotal,promotionReady:promotionState.ready,
  ownerNotes:noteChanges.notes,ownerNoteChangesPending:noteChanges.pending,
  // Slot ledger: surviving main words plus accepted replacements in rank order (not yet promoted).
  // Risk closure (owner choice 2026-12-02): NOT_APPLICABLE for non-new entries, owner-ratified JMdict evidence for live ones.
  riskClosed:riskClosure.closed,riskNotApplicable:riskClosure.notApplicable,riskClosurePending:riskClosure.pending,
  newWordsPlanned:slots.newWordsTotal,replacementsAssigned:slots.replacementsAssigned,replacementShortfall:slots.shortfall,
  promotionPerformed:promotionState.complete,approvalImplied:false,
  readyForRelease:null,
  blockers:Object.freeze([
   ...(source.provisionalContentCount!==500?['INCOMPLETE_DRAFT_COVERAGE']:[]),
   ...(manifest.counts.ACCEPT!==500?['EDITORIAL_REVIEW_INCOMPLETE']:[]),
   // Owner notes are binding: an ACCEPT with an unexecuted note or an unconfirmed identity change is not done.
   ...(noteChanges.pending?['OWNER_NOTE_CHANGES_PENDING']:[]),
   ...(slots.shortfall?['REPLACEMENT_SLOTS_UNFILLED']:[]),
   ...(riskClosure.pending?['LINGUISTIC_RISKS_UNRESOLVED']:[]),
   ...(outstandingQueue.unappliedCorrections?['LINGUISTIC_CORRECTIONS_UNAPPLIED']:[]),
   ...(promotionState.complete?[]:['CONTROLLED_PROMOTION_INCOMPLETE'])
  ])
 };
 // Release readiness is the absence of blockers; merge/tag/release still need explicit owner approval.
 result.readyForRelease=result.blockers.length===0;
 return Object.freeze(result);
}
module.exports=Object.freeze({audit});
