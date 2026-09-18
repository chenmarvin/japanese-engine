(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseN5Review011=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){const sourceEvidence=Object.freeze([Object.freeze({sourceId:'N5-SRC-002',name:'Tanos N5 vocabulary study list',url:'https://www.tanos.co.uk/jlpt/jlpt5/vocab/VocabList.N5.pdf',status:'public-study-list',evidenceScope:'candidate-item'})]);const raw=[
['N5C000530','いす','いす','N','deferred','orthographic-variant-preferred','V000148'],
['N5C000532','一','いち','N','accepted','distinct-canonical-item',null],
['N5C000533','一日','いちにち','N','accepted','distinct-reading-canonical-item',null],
['N5C000535','いちばん','いちばん','ADV','deferred','orthographic-variant-preferred','V000264'],
['N5C000536','いつ','いつ','PRON','accepted','distinct-canonical-item',null],
['N5C000537','五日','いつか','N','accepted','distinct-canonical-item',null],
['N5C000539','五つ','いつつ','N','accepted','distinct-canonical-item',null],
['N5C000545','嫌','いや','A-na','accepted','distinct-canonical-item',null],
['N5C000547','居る','いる','V2','deferred','orthographic-variant-preferred','V000152'],
['N5C000551','いろいろ','いろいろ','A-na','deferred','orthographic-variant-preferred','V000272'],
['N5C000566','ええ','ええ','EXP','accepted','distinct-canonical-item',null],
['N5C000568','エレベーター','エレベーター','N','accepted','distinct-canonical-item',null],
['N5C000573','大きな','おおきな','DET','accepted','distinct-canonical-item',null],
['N5C000575','お母さん','おかあさん','N','accepted','distinct-canonical-item',null],
['N5C000576','お菓子','おかし','N','accepted','distinct-canonical-item',null]
];const decisions=raw.map(x=>Object.freeze({candidateId:x[0],japanese:x[1],kana:x[2],pos:x[3],decision:x[4],relation:x[5],relatedItem:x[6],reviewBasis:x[4]==='accepted'?'Accepted after canonical, reading, POS and semantic review against the frozen 516-record baseline. Exact-key absence is treated as a candidate signal, not by itself as proof of novelty.':'Deferred because the source spelling/script is duplicate-prone relative to an existing preferred canonical item with the same reading and lexical role.',evidenceRefs:Object.freeze(['N5-SRC-002']),confidence:'High'}));return Object.freeze({reviewId:'N5-REVIEW-011',reviewType:'explicit-lexical-review',scope:'15 exact-key-missing candidates from N5-CAND-011 against immutable v0.9 pre-Batch018 V000001-V000516 corpus',officialListClaim:false,note:'Review011 accepts 11 distinct curriculum items and defers four source spelling/script variants. 居る is reconciled specifically to existing existential いる, not homophonous 要る. 一日|いちにち is retained as a distinct reading from existing 一日|ついたち.',sourceEvidence,decisions:Object.freeze(decisions)});});