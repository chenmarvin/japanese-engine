(function(root,factory){
 const api=factory(typeof module==='object'&&module.exports?require('./data/n5-review-001.js'):root.JapaneseN5Review001); if(typeof module==='object'&&module.exports)module.exports=api; else root.JapaneseN5CandidateReview=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(reviewData){
 const policy=Object.freeze({reviewId:reviewData.reviewId,allowedDecisions:Object.freeze(['accepted','deferred','excluded']),note:'Review decisions are explicit controlled data. Exact-key absence selects the review scope but does not itself determine acceptance.'});
 function reviewMissing(report){
   const missing=new Map(report.mapped.filter(x=>x.coverage==='missing').map(x=>[x.id,x]));
   return Object.freeze(reviewData.decisions.filter(d=>missing.has(d.candidateId)).map(d=>{const x=missing.get(d.candidateId);return Object.freeze({candidateId:d.candidateId,japanese:d.japanese,kana:d.kana,pos:d.pos,decision:d.decision,reason:d.reviewBasis,source:reviewData.sourceEvidence.map(s=>s.name).join('; '),evidenceRefs:d.evidenceRefs,confidence:d.confidence});}));
 }
 function summarize(reviews){const count=d=>reviews.filter(x=>x.decision===d).length;return Object.freeze({total:reviews.length,accepted:count('accepted'),deferred:count('deferred'),excluded:count('excluded')});}
 return Object.freeze({policy,reviewData,reviewMissing,summarize});
});
