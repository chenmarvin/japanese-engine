'use strict';
// Rebuild the browser draft dataset from the complete controlled provisional workbook.
// This generator does not review, approve, or promote vocabulary.
const fs=require('fs');
const path=require('path');
const workbook=require('../web/data/v170-expansion-review-workbook.js');
const triage=require('../web/data/v170-linguistic-risk-triage.js');
const full=require('../web/data/v170-ai-full-entry-assessment.js');
const aiProjection=require('./lib/v170-browser-ai-recommendations.js');
function generate(){
 const rows=workbook.prepare().batches.flatMap(b=>b.records);
 if(rows.length!==500||new Set(rows.map(r=>r.selectionId)).size!==500)
  throw new Error('Expected exactly 500 distinct provisional entries');
 const risks=new Map(triage.prepare().records.map(r=>[r.selectionId,r.reasons]));
 const records=rows.map(r=>{
  if(r.status!=='PROVISIONAL_CONTENT_PENDING_REVIEW')throw new Error('Nonprovisional row');
  const v=r.review;
  for(const value of [r.japanese,r.kana,v.meanings.en,v.meanings['zh-TW'],
   v.coreExampleJapanese,v.coreExampleKana,v.coreExampleTranslations.en,
   v.coreExampleTranslations['zh-TW']]){
   if(typeof value!=='string'||!value.trim())throw new Error('Missing bilingual draft '+r.selectionId);
  }
  return {selectionId:r.selectionId,romaji:v.romaji,baseForm:v.baseForm,
   canonicalHeadword:v.canonicalHeadword||r.japanese,meanings:v.meanings,
   reviewNote:v.draftReviewNote,coreExampleJapanese:v.coreExampleJapanese,
   coreExampleKana:v.coreExampleKana,coreExampleTranslations:v.coreExampleTranslations,
   status:'Draft',eligibleForPromotion:false,linguisticRisks:[...(risks.get(r.selectionId)||[])],correctedKana:v.correctedKana||''};
 });
 // Keep original kana separate from effective draft fields and review snapshots.
 const sourceReadings=Object.fromEntries(rows.map(r=>[r.selectionId,r.kana]));
 const ai=aiProjection.project(rows,Array.from({length:20},(_,i)=>full.prepare(i+1).records).flat());
 const payload=JSON.stringify(records);
 return '// Generated from v170-expansion-review-workbook.js; do not edit independently.\n'+
 '(function(root,factory){const api=factory();if(typeof module===\'object\'&&module.exports)module.exports=api;root.JapaneseV170BrowserDrafts=api;})(typeof globalThis!==\'undefined\'?globalThis:this,function(){\'use strict\';\n'+
 'const records=Object.freeze('+payload+'.map(r=>Object.freeze({...r,meanings:Object.freeze(r.meanings),coreExampleTranslations:Object.freeze(r.coreExampleTranslations),linguisticRisks:Object.freeze(r.linguisticRisks)})));\n'+
 'const sourceReadings=Object.freeze('+JSON.stringify(sourceReadings)+');\n'+
 'const aiRecommendations=Object.freeze('+JSON.stringify(ai.recommendations)+');\n'+
 'const aiRecommendationScope=Object.freeze('+JSON.stringify(ai.scope)+');\n'+
 'return Object.freeze({records,sourceReadings,aiRecommendations,aiRecommendationScope,reviewStatus:\'DRAFT_NOT_APPROVED\'});});\n';
}
function write(file=path.resolve(__dirname,'../web/v170-browser-drafts.js')){
 const content=generate();
 fs.writeFileSync(file,content,'utf8');
 return content.length;
}
if(require.main===module)console.log('Generated browser preview bytes: '+write());
module.exports=Object.freeze({generate,write});
