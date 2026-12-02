'use strict';
const fs=require('fs');
const packet=require('../web/data/v170-ai-editorial-packet.js');
function exportPacket(outputPath,format='json'){
 if(typeof outputPath!=='string'||!outputPath.trim())throw new TypeError('Output path required');
 if(!['json','markdown'].includes(format))throw new TypeError('Format must be json or markdown');
 const report=packet.prepare();packet.validate(report);
 const content=format==='markdown'?packet.renderMarkdown(report):JSON.stringify(report,null,2)+'\n';
 fs.writeFileSync(outputPath,content,{encoding:'utf8',flag:'wx'});
 return {path:outputPath,format,entries:report.records.length,batches:report.practiceBatchCount,
  proposalRechecks:report.scopedProposalRecheckCount,scopedExampleProposals:report.scopedExampleProposalCount,
  scopedGuUsageScopeAssessments:report.scopedGuUsageScopeAssessmentCount,scopedGuUsageScopeJudgments:report.scopedGuUsageScopeJudgmentCount,
  scopedExamplesOnOriginalProposalEntries:report.scopedExampleProposalsOnOriginalProposalEntries,
  scopedExamplesOutsideOriginalProposalEntries:report.scopedExampleProposalsOutsideOriginalProposalEntries,
  originalFullEntryProposals:report.originalFullEntryProposalBearingEntries,unappliedProposalBearingEntries:report.unappliedProposalBearingEntries,newFullEntryAssessments:0,editorialDecisionsApplied:0,
  currentDraftChanges:0,promotionPerformed:false};
}
if(require.main===module){
 if(![3,4].includes(process.argv.length)){console.error('Usage: node scripts/v170-export-ai-editorial-packet.js OUTPUT [json|markdown]');process.exitCode=2;}
 else try{console.log(JSON.stringify(exportPacket(process.argv[2],process.argv[3])));}
 catch(error){console.error(error.message);process.exitCode=1;}
}
module.exports=Object.freeze({exportPacket});
