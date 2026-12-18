(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseN5Review014=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){const raw=[
['N5C000678','キログラム','キログラム','N','accepted',null],
['N5C000679','キロメートル','キロメートル','N','accepted',null],
['N5C000682','薬','くすり','N','accepted',null],
['N5C000683','ください','ください','Expression','accepted',null],
['N5C000688','国','くに','N','accepted',null],
['N5C000689','曇り','くもり','N','accepted',null],
['N5C000690','曇る','くもる','V1','accepted',null],
['N5C000691','暗い','くらい','A-i','accepted',null],
['N5C000696','黒','くろ','N','accepted',null],
['N5C000697','黒い','くろい','A-i','accepted',null],
['N5C000706','五','ご','N','accepted',null],
['N5C000717','九つ','ここのつ','N','accepted',null],
['N5C000720','こちら','こちら','N','accepted',null],
['N5C000721','こっち','こっち','N','accepted',null],
['N5C000726','この','この','Prenoun','accepted',null],
['N5C000727','御飯','ごはん','N','deferred','V000044']
];const decisions=raw.map(x=>Object.freeze({candidateId:x[0],japanese:x[1],kana:x[2],pos:x[3],decision:x[4],relation:x[4]==='accepted'?'distinct-canonical-item':'orthographic-variant-preferred',relatedItem:x[5],reviewBasis:x[4]==='accepted'?'Accepted as a distinct canonical curriculum item after exact-key and same-reading reconciliation against the frozen 545-record baseline.':'Deferred because the existing ご飯|ごはん record is the preferred canonical orthography.',evidenceRefs:Object.freeze(['N5-SRC-002']),confidence:'High'}));return Object.freeze({reviewId:'N5-REVIEW-014',reviewType:'explicit-lexical-review',scope:'16 exact-key-missing candidates from N5-CAND-014 against immutable pre-Batch021 V000001-V000545 corpus',officialListClaim:false,note:'Review014 accepts fifteen distinct curriculum items and defers 御飯 as an orthographic variant of existing ご飯.',decisions:Object.freeze(decisions)});});
