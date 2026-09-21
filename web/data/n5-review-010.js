(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseN5Review010=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){const sourceEvidence=Object.freeze([Object.freeze({sourceId:'N5-SRC-002',name:'Tanos N5 vocabulary study list',url:'https://www.tanos.co.uk/jlpt/jlpt5/vocab/VocabList.N5.pdf',status:'public-study-list',evidenceScope:'candidate-item'})]);const raw=[
['N5C000479','青','あお','N','accepted','distinct-canonical-item',null],
['N5C000481','赤','あか','N','accepted','distinct-canonical-item',null],
['N5C000483','明い','あかるい','A-i','deferred','orthographic-variant-preferred','V000205'],
['N5C000485','開く','あく','V1','accepted','distinct-canonical-item',null],
['N5C000487','上げる','あげる','V2','deferred','orthographic-variant-preferred','V000203'],
['N5C000489','朝御飯','あさごはん','N','deferred','orthographic-variant-preferred','V000209'],
['N5C000490','あさって','あさって','N','deferred','orthographic-variant-preferred','V000210'],
['N5C000498','あちら','あちら','PRON','accepted','distinct-canonical-item',null],
['N5C000502','あっち','あっち','PRON','accepted','distinct-canonical-item',null],
['N5C000507','あの','あの','DET','accepted','distinct-canonical-item',null],
['N5C000509','あびる','あびる','V2','deferred','orthographic-variant-preferred','V000201'],
['N5C000518','あれ','あれ','PRON','accepted','distinct-canonical-item',null],
['N5C000520','よい','よい','A-i','accepted','distinct-canonical-item',null],
['N5C000521','いいえ','いいえ','EXP','accepted','distinct-canonical-item',null],
['N5C000524','いかが','いかが','ADV','accepted','distinct-canonical-item',null],
['N5C000526','いくつ','いくつ','PRON','deferred','orthographic-variant-preferred','V000269'],
['N5C000527','いくら','いくら','PRON','deferred','orthographic-variant-preferred','V000268']
];const decisions=raw.map(x=>Object.freeze({candidateId:x[0],japanese:x[1],kana:x[2],pos:x[3],decision:x[4],relation:x[5],relatedItem:x[6],reviewBasis:x[4]==='accepted'?'Accepted as a distinct controlled N5 curriculum item after canonical, orthographic, POS and semantic review against the frozen 506-record baseline.':'Deferred as a duplicate-prone orthographic/script variant of the existing canonical item; preserve the source form as alias/reconciliation evidence rather than creating a second Master Vocabulary record.',evidenceRefs:Object.freeze(['N5-SRC-002']),confidence:'High'}));return Object.freeze({reviewId:'N5-REVIEW-010',reviewType:'explicit-lexical-review',scope:'17 exact-key-missing candidates from N5-CAND-010 against immutable v0.9 pre-Batch017 V000001-V000506 corpus',officialListClaim:false,note:'Review010 accepts 10 genuinely distinct canonical items and defers 7 orthographic/script variants to existing canonical records. Same-kana groups already present as exact canonical items remain unchanged and require no promotion decision.',sourceEvidence,decisions:Object.freeze(decisions)});});