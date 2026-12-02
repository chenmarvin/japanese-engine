'use strict';
// CLI: node scripts/v170-export-linguistic-review.js [output.json]
// Export is a review request, never evidence of approval.
const fs=require('fs');
const path=require('path');
const handoff=require('../web/data/v170-linguistic-review-handoff.js');
function exportReview(outputPath){
 if(typeof outputPath!=='string'||!outputPath.trim())throw new TypeError('Output path required');
 const review=handoff.prepare();
 const output=JSON.stringify({schema:'V170-LINGUISTIC-REVIEW-HANDOFF-3',
  generatedFrom:'feature/v1.70-integrated-learning',reviewStatus:'PENDING',
  approvedVocabularyBaseline:1500,...review},null,2)+'\n';
 fs.writeFileSync(outputPath,output,{encoding:'utf8',flag:'wx'});
 return {path:outputPath,records:review.outstanding,batches:review.batchCount};
}
if(require.main===module){
 const output=process.argv[2];
 if(!output){console.error('Usage: node scripts/v170-export-linguistic-review.js OUTPUT.json');process.exitCode=2;}
 else{try{console.log(JSON.stringify(exportReview(path.resolve(output))));}
 catch(err){console.error(err.message);process.exitCode=1;}}
}
module.exports=Object.freeze({exportReview});
