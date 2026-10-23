'use strict';
const fs=require('fs');
function exportAssessment(outputPath){
 if(typeof outputPath!=='string'||!outputPath.trim())throw new TypeError('Output path required');
 const assessment=require('../web/data/v170-ai-editorial-assessment.js');
 const report=assessment.prepare();assessment.validate(report);
 fs.writeFileSync(outputPath,JSON.stringify(report,null,2)+'\n',{encoding:'utf8',flag:'wx'});
 return {path:outputPath,recommendations:report.recommendationCount,editorialDecisions:0,promotionPerformed:false};
}
if(require.main===module){
 if(process.argv.length!==3){console.error('Usage: node scripts/v170-export-ai-assessment.js OUTPUT.json');process.exitCode=2;}
 else try{console.log(JSON.stringify(exportAssessment(process.argv[2])));}
 catch(error){console.error(error.message);process.exitCode=1;}
}
module.exports=Object.freeze({exportAssessment});
