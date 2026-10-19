'use strict';
// Read-only review assessment. Never updates drafts, decisions or Master data.
const fs=require('fs');
const path=require('path');
const valid=value=>typeof value==='string'&&value.trim().length>0;
function readJson(filename,label){
 if(!valid(filename))throw new TypeError(label+' path required');
 try{return JSON.parse(fs.readFileSync(filename,'utf8'));}
 catch(error){throw new Error(label+': '+error.message);}
}
function readArray(filename,label){
 const value=readJson(filename,label);
 if(!Array.isArray(value))throw new TypeError(label+' must contain a JSON array');
 return value;
}
function assessReviewFiles(handoffPath,reviewedPath,outputPath,decisionsPath,proposalsPath){
 if(!valid(outputPath))throw new TypeError('Output path required');
 const exported=readJson(handoffPath,'Handoff');
 if(!exported||exported.schema!=='V170-LINGUISTIC-REVIEW-HANDOFF-2')
  throw new Error('Unsupported handoff schema; export a fresh handoff');
 const reviewed=readArray(reviewedPath,'Reviewed records');
 const decisions=decisionsPath===undefined?[]:readArray(decisionsPath,'Editorial decisions');
 const proposals=proposalsPath===undefined?[]:readArray(proposalsPath,'Lexical proposals');
 const handoff=require('../web/data/v170-linguistic-review-handoff.js');
 const imported=handoff.importReviewed(exported,reviewed);
 const assessment=handoff.assessReviewed(exported,reviewed,decisions,proposals);
 const next=handoff.prepare(25,imported.resolutions,proposals);
 const report={schema:'V170-LINGUISTIC-REVIEW-ASSESSMENT-1',
  mode:'READ_ONLY_ASSESSMENT',assessment,resolutions:imported.resolutions,
  remainingReview:next,approvalImplied:false,promotionPerformed:false};
 // Exclusive creation protects both prior reports and input evidence files.
 fs.writeFileSync(outputPath,JSON.stringify(report,null,2)+'\n',{encoding:'utf8',flag:'wx'});
 return Object.freeze({path:outputPath,importedCount:assessment.importedCount,
  riskOutstanding:assessment.riskOutstanding,promotionPerformed:false});
}
if(require.main===module){
 const args=process.argv.slice(2);
 if(args.length<3||args.length>5){
  console.error('Usage: node scripts/v170-assess-linguistic-review.js HANDOFF.json REVIEWED_RECORDS.json REPORT.json [DECISIONS.json] [PROPOSALS.json]');
  process.exitCode=2;
 }else{
  try{console.log(JSON.stringify(assessReviewFiles(...args.map(value=>path.resolve(value)))));}
  catch(error){console.error(error.message);process.exitCode=1;}
 }
}
module.exports=Object.freeze({assessReviewFiles});
