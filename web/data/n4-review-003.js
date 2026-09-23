(function(root,factory){const d=factory(typeof module==='object'&&module.exports?require('./n4-candidates-003.js'):root.JapaneseN4Candidates003,typeof module==='object'&&module.exports?require('./master-vocabulary.js'):root.JapaneseMasterVocabulary);if(typeof module==='object'&&module.exports)module.exports=d;else root.JapaneseN4Review003=d;})(typeof globalThis!=='undefined'?globalThis:this,function(c,b){
const exact=new Map(b.entries.map(v=>[v.japanese+'|'+v.kana,v]));
const byKana=new Map();for(const v of b.entries){if(!byKana.has(v.kana))byKana.set(v.kana,[]);byKana.get(v.kana).push(v)}
const accepted=[],decisions=[];
for(const x of c.candidates){const key=x.japanese+'|'+x.kana;
 if(exact.has(key)){decisions.push(Object.freeze({candidateId:x.id,decision:'exclude-exact-existing',existingId:exact.get(key).id}));continue}
 const same=byKana.get(x.kana)||[];
 if(same.length){decisions.push(Object.freeze({candidateId:x.id,decision:'review-same-kana',existingIds:Object.freeze(same.map(v=>v.id))}));continue}
 accepted.push(x);decisions.push(Object.freeze({candidateId:x.id,decision:'accepted-new'}));
}
return Object.freeze({reviewId:'N4-REVIEW-003',baselineCount:b.entries.length,candidateCount:c.candidates.length,accepted:Object.freeze(accepted),decisions:Object.freeze(decisions)});
});