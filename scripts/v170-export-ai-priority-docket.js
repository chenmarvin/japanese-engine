'use strict';
const fs=require('fs');
const docket=require('../web/data/v170-ai-priority-docket.js');
function exportDocket(outputPath,format='json'){
 if(typeof outputPath!=='string'||!outputPath.trim())throw new TypeError('Output path required');
 if(!['json','markdown'].includes(format))throw new TypeError('Format must be json or markdown');
 const report=docket.prepare();
 const content=format==='markdown'?docket.renderMarkdown(report):(docket.validate(report),JSON.stringify(report,null,2)+'\n');
 fs.writeFileSync(outputPath,content,{encoding:'utf8',flag:'wx'});
 return {path:outputPath,format,priorityEntries:report.priorityEntries,fullEntryAssessmentReferences:report.fullEntryAssessmentReferences,
  fullCorpusProvisionalEntries:report.fullCorpus.provisionalEntries,priorityProposalBearingEntries:report.priorityScope.proposalBearingEntries,
  fullCorpusProposalBearingEntries:report.fullCorpus.unappliedProposalBearingEntries,newLinguisticAssessments:0,newFullEntryAssessments:0,
  editorialDecisionsApplied:0,promotionPerformed:false};
}
if(require.main===module){
 if(![3,4].includes(process.argv.length)){console.error('Usage: node scripts/v170-export-ai-priority-docket.js OUTPUT [json|markdown]');process.exitCode=2;}
 else try{console.log(JSON.stringify(exportDocket(process.argv[2],process.argv[3])));}catch(error){console.error(error.message);process.exitCode=1;}
}
module.exports=Object.freeze({exportDocket});
