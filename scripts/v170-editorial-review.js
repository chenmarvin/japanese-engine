'use strict';
const fs=require('fs');
const path=require('path');
function readJson(filename){return JSON.parse(fs.readFileSync(filename,'utf8'));}
function exportReview(outputPath){
 if(typeof outputPath!=='string'||!outputPath.trim())throw new TypeError('Output path required');
 const review=require('../web/data/v170-editorial-review-dossier.js').prepare();
 fs.writeFileSync(outputPath,JSON.stringify(review,null,2)+'\n',{encoding:'utf8',flag:'wx'});
 return {path:outputPath,records:review.recordCount,batches:review.batchCount,promotionPerformed:false};
}
function assessReviewFiles(dossierPath,reviewedPath,outputPath){
 for(const value of [dossierPath,reviewedPath,outputPath])if(typeof value!=='string'||!value.trim())throw new TypeError('Dossier, reviewed records and output paths required');
 const dossier=readJson(dossierPath),reviewed=readJson(reviewedPath);
 const result=require('../web/data/v170-editorial-review-dossier.js').importReviewed(dossier,reviewed);
 // Array output is directly consumable by v170-assess-linguistic-review.
 fs.writeFileSync(outputPath,JSON.stringify(result.decisions,null,2)+'\n',{encoding:'utf8',flag:'wx'});
 return {path:outputPath,decisions:result.decisions.length,counts:result.counts,
  reviewCoverage:result.reviewCoverage,approvalImplied:false,promotionPerformed:false};
}
if(require.main===module){
 const [action,...args]=process.argv.slice(2);
 if(!((action==='export'&&args.length===1)||(action==='assess'&&args.length===3))){
  console.error('Usage: node scripts/v170-editorial-review.js export DOSSIER.json | assess DOSSIER.json REVIEWED_RECORDS.json DECISIONS.json');
  process.exitCode=2;
 }else try{
  const paths=args.map(value=>path.resolve(value));
  console.log(JSON.stringify(action==='export'?exportReview(...paths):assessReviewFiles(...paths)));
 }catch(error){console.error(error.message);process.exitCode=1;}
}
module.exports=Object.freeze({exportReview,assessReviewFiles});
