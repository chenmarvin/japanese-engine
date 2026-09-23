(function(root,factory){const d=factory(typeof module==='object'&&module.exports?require('./n4-review-003.js'):root.JapaneseN4Review003,typeof module==='object'&&module.exports?require('./n4-candidates-003.js'):root.JapaneseN4Candidates003);if(typeof module==='object'&&module.exports)module.exports=d;else root.JapaneseN4LexicalReview003=d;})(typeof globalThis!=='undefined'?globalThis:this,function(r,c){
const decisions=Object.freeze([
Object.freeze({candidateId:'N4E000015',japanese:'葉',kana:'は',decision:'accept-distinct-homophone',existingIds:Object.freeze(['V000225']),reason:'葉 (leaf) is lexically distinct from the existing は reading.'}),
Object.freeze({candidateId:'N4E000077',japanese:'変',kana:'へん',decision:'accept-distinct-homophone',existingIds:Object.freeze(['V000251']),reason:'変 (strange; na-adjective) is lexically distinct from the existing へん reading.'}),
Object.freeze({candidateId:'N4E000150',japanese:'寄る',kana:'よる',decision:'accept-distinct-homophone',existingIds:Object.freeze(['V000106']),reason:'寄る (visit; stop by) is a verb distinct from 夜 (night).'})
]);
const byId=new Map(c.candidates.map(x=>[x.id,x]));const accepted=[...r.accepted];for(const d of decisions)accepted.push(byId.get(d.candidateId));
return Object.freeze({reviewId:'N4-LEXICAL-REVIEW-003',decisions,accepted:Object.freeze(accepted),acceptedCount:accepted.length});
});