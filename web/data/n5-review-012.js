(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseN5Review012=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){const sourceEvidence=Object.freeze([Object.freeze({sourceId:'N5-SRC-002',name:'Tanos N5 vocabulary study list',url:'https://www.tanos.co.uk/jlpt/jlpt5/vocab/VocabList.N5.pdf',status:'public-study-list',evidenceScope:'candidate-item'})]);const raw=[
['N5C000581','お酒','おさけ','N','accepted','distinct-canonical-item',null],
['N5C000583','おじいさん','おじいさん','N','accepted','distinct-canonical-item',null],
['N5C000585','おじさん','おじさん','N','accepted','distinct-canonical-item',null],
['N5C000597','おなか','おなか','N','deferred','orthographic-variant-preferred','V000365'],
['N5C000601','おばあさん','おばあさん','N','accepted','distinct-canonical-item',null],
['N5C000602','おばさん','おばさん','N','accepted','distinct-canonical-item',null],
['N5C000603','お風呂','おふろ','N','accepted','distinct-canonical-item',null],
['N5C000604','お弁当','おべんとう','N','accepted','distinct-canonical-item',null],
['N5C000605','覚える','おぼえる','V2','accepted','distinct-canonical-item',null],
['N5C000606','おまわりさん','おまわりさん','N','deferred','orthographic-variant-preferred','V000362'],
['N5C000608','おもしろい','おもしろい','A-i','deferred','orthographic-variant-preferred','V000364'],
['N5C000611','終る','おわる','V1','deferred','orthographic-variant-preferred','V000159'],
['N5C000623','かかる','かかる','V1','accepted','distinct-canonical-item',null],
['N5C000624','かぎ','かぎ','N','accepted','distinct-canonical-item',null],
['N5C000627','かける','かける','V2','accepted','distinct-canonical-item',null]
];const decisions=raw.map(x=>Object.freeze({candidateId:x[0],japanese:x[1],kana:x[2],pos:x[3],decision:x[4],relation:x[5],relatedItem:x[6],reviewBasis:x[4]==='accepted'?'Accepted after canonical, reading, POS and semantic review against the frozen 527-record baseline. Exact-key absence is a review trigger, not proof of novelty.':'Deferred because the source spelling/script is duplicate-prone relative to an existing preferred canonical item with the same reading and lexical role.',evidenceRefs:Object.freeze(['N5-SRC-002']),confidence:'High'}));return Object.freeze({reviewId:'N5-REVIEW-012',reviewType:'explicit-lexical-review',scope:'15 exact-key-missing candidates from N5-CAND-012 against immutable v0.9 pre-Batch019 V000001-V000527 corpus',officialListClaim:false,note:'Review012 accepts 11 distinct curriculum items and defers four orthographic/script variants to existing preferred canonical records.',sourceEvidence,decisions:Object.freeze(decisions)});});
