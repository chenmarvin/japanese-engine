(function(root,factory){
 const api=factory(); if(typeof module==='object'&&module.exports)module.exports=api; else root.JapaneseN5CandidateReview=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 const policy=Object.freeze({reviewId:'N5-REVIEW-001',allowedDecisions:Object.freeze(['accepted','deferred','excluded']),note:'Review only candidates proven missing from released Master Vocabulary. Acceptance records curriculum intent; it does not itself create a V-record.'});
 function reviewMissing(report){
   return Object.freeze(report.mapped.filter(x=>x.coverage==='missing').map(x=>Object.freeze({candidateId:x.id,japanese:x.japanese,kana:x.kana,pos:x.pos,decision:'accepted',reason:'Canonical lexical item retained for controlled N5 curriculum expansion; not present under the same japanese|kana key in released Master Vocabulary.',source:x.source,confidence:x.confidence})));
 }
 function summarize(reviews){
   const count=d=>reviews.filter(x=>x.decision===d).length;
   return Object.freeze({total:reviews.length,accepted:count('accepted'),deferred:count('deferred'),excluded:count('excluded')});
 }
 return Object.freeze({policy,reviewMissing,summarize});
});
