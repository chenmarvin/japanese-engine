(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseN5Review013=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){const sourceEvidence=Object.freeze([Object.freeze({sourceId:'N5-SRC-002',name:'Tanos N5 vocabulary study list',url:'https://www.tanos.co.uk/jlpt/jlpt5/vocab/VocabList.N5.pdf',status:'public-study-list',evidenceScope:'candidate-item'})]);const raw=[
['N5C000635','カップ','カップ','N','accepted','distinct-canonical-item',null],
['N5C000637','角','かど','N','accepted','distinct-canonical-item',null],
['N5C000638','かばん','かばん','N','accepted','distinct-canonical-item',null],
['N5C000640','かぶる','かぶる','V1','accepted','distinct-canonical-item',null],
['N5C000648','カレー','カレー','N','accepted','distinct-canonical-item',null],
['N5C000649','カレンダー','カレンダー','N','accepted','distinct-canonical-item',null],
['N5C000651','河','かわ','N','deferred','orthographic-variant-preferred','V000166'],
['N5C000652','かわいい','かわいい','A-i','deferred','orthographic-variant-preferred','V000283'],
['N5C000655','黄色','きいろ','N','accepted','distinct-canonical-item',null]
];const decisions=raw.map(x=>Object.freeze({candidateId:x[0],japanese:x[1],kana:x[2],pos:x[3],decision:x[4],relation:x[5],relatedItem:x[6],reviewBasis:x[4]==='accepted'?'Accepted after canonical, reading, POS and semantic review against the frozen 538-record baseline.':'Deferred because an existing same-reading canonical record is the preferred curriculum representation for this lexical item.',evidenceRefs:Object.freeze(['N5-SRC-002']),confidence:'High'}));return Object.freeze({reviewId:'N5-REVIEW-013',reviewType:'explicit-lexical-review',scope:'9 exact-key-missing candidates from N5-CAND-013 against immutable v0.9 pre-Batch020 V000001-V000538 corpus',officialListClaim:false,note:'Review013 accepts seven distinct curriculum items and defers two orthographic/script variants.',sourceEvidence,decisions:Object.freeze(decisions)});});
