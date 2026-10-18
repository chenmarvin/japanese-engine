'use strict';
// Read-only release readiness snapshot: draft coverage is not approval.
const workbook=require('./v170-expansion-review-workbook.js');
const triage=require('./v170-linguistic-risk-triage.js');
const resolution=require('./v170-linguistic-risk-resolution.js');
const review=require('./v170-linguistic-review-manifest.js');
const promotion=require('./v170-controlled-promotion-review.js');
function audit(decisions=[],riskResolutions=[],proposals=[]){
 const source=workbook.prepare();
 const rows=source.batches.flatMap(b=>b.records);
 const manifest=review.manifest(source,decisions);
 const risks=triage.prepare();
 const closed=resolution.assess(riskResolutions);
 const readiness=promotion.assess(source,decisions,proposals,riskResolutions);
 const byReason={};
 for(const risk of risks.records)for(const reason of risk.reasons)byReason[reason]=(byReason[reason]||0)+1;
 const unflagged=rows.length-risks.flaggedCount;
 return Object.freeze({
  target:2000,approvedBaseline:1500,allocated:rows.length,
  provisional:source.provisionalContentCount,editorialAccepted:manifest.counts.ACCEPT,
  riskFlagged:risks.flaggedCount,riskUnflagged:unflagged,
  riskResolved:closed.resolved,riskOutstanding:closed.unresolved,
  riskReasons:Object.freeze(byReason),proposed:readiness.proposed,
  promotionEligible:readiness.eligible,promotionBlocked:readiness.blocked,
  approvedNewEntries:0,approvedTotal:1500,
  promotionPerformed:false,approvalImplied:false,
  readyForRelease:false,
  blockers:Object.freeze([
   ...(source.provisionalContentCount!==500?['INCOMPLETE_DRAFT_COVERAGE']:[]),
   ...(manifest.counts.ACCEPT!==500?['EDITORIAL_REVIEW_INCOMPLETE']:[]),
   ...(closed.unresolved?['LINGUISTIC_RISKS_UNRESOLVED']:[]),
   ...(readiness.eligible!==500?['CONTROLLED_PROMOTION_INCOMPLETE']:[])
  ])
 });
}
module.exports=Object.freeze({audit});
