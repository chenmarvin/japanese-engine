'use strict';
const fs=require('fs');
function exportAssessment(outputPath,batch='duplicates'){
 if(typeof outputPath!=='string'||!outputPath.trim())throw new TypeError('Output path required');
 if(!['duplicates','reading','priority','priority-orthography','proposal-recheck','full-entry','full-entry-2','full-entry-3','full-entry-4','full-entry-5','full-entry-6','full-entry-7','full-entry-8','full-entry-9','full-entry-10','full-entry-11','full-entry-12','full-entry-13','full-entry-14','full-entry-15','full-entry-16','full-entry-17','full-entry-18','full-entry-19','full-entry-20','full-entry-coverage'].includes(batch))throw new TypeError('Unsupported AI assessment batch');
 const assessment=require('../web/data/v170-ai-editorial-assessment.js');
 const report=batch==='priority-orthography'?assessment.preparePriorityOrthography():batch==='proposal-recheck'?assessment.prepareProposalRecheck():batch==='full-entry-coverage'?assessment.fullEntryCoverage():batch==='full-entry-20'?assessment.prepareFullEntry(20):batch==='full-entry-19'?assessment.prepareFullEntry(19):batch==='full-entry-18'?assessment.prepareFullEntry(18):batch==='full-entry-17'?assessment.prepareFullEntry(17):batch==='full-entry-16'?assessment.prepareFullEntry(16):batch==='full-entry-15'?assessment.prepareFullEntry(15):batch==='full-entry-14'?assessment.prepareFullEntry(14):batch==='full-entry-13'?assessment.prepareFullEntry(13):batch==='full-entry-12'?assessment.prepareFullEntry(12):batch==='full-entry-11'?assessment.prepareFullEntry(11):batch==='full-entry-10'?assessment.prepareFullEntry(10):batch==='full-entry-9'?assessment.prepareFullEntry(9):batch==='full-entry-8'?assessment.prepareFullEntry(8):batch==='full-entry-7'?assessment.prepareFullEntry(7):batch==='full-entry-6'?assessment.prepareFullEntry(6):batch==='full-entry-5'?assessment.prepareFullEntry(5):batch==='full-entry-4'?assessment.prepareFullEntry(4):batch==='full-entry-3'?assessment.prepareFullEntry(3):batch==='full-entry-2'?assessment.prepareFullEntry(2):batch==='full-entry'?assessment.prepareFullEntry():batch==='priority'?assessment.preparePriority():batch==='reading'?assessment.prepareReading():assessment.prepare();assessment.validate(report);
 fs.writeFileSync(outputPath,JSON.stringify(report,null,2)+'\n',{encoding:'utf8',flag:'wx'});
 return {path:outputPath,recommendations:report.recommendationCount,editorialDecisions:0,promotionPerformed:false};
}
if(require.main===module){
 if(![3,4].includes(process.argv.length)){console.error('Usage: node scripts/v170-export-ai-assessment.js OUTPUT.json [duplicates|reading|priority|priority-orthography|proposal-recheck|full-entry|full-entry-2|full-entry-3|full-entry-4|full-entry-5|full-entry-6|full-entry-7|full-entry-8|full-entry-9|full-entry-10|full-entry-11|full-entry-12|full-entry-13|full-entry-14|full-entry-15|full-entry-16|full-entry-17|full-entry-18|full-entry-19|full-entry-20|full-entry-coverage]');process.exitCode=2;}
 else try{console.log(JSON.stringify(exportAssessment(process.argv[2],process.argv[3])));}
 catch(error){console.error(error.message);process.exitCode=1;}
}
module.exports=Object.freeze({exportAssessment});
