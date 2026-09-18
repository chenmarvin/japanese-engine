(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseN5Review007=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const sourceEvidence=Object.freeze([Object.freeze({sourceId:'N5-SRC-003',name:'JapaneseTest4You JLPT N5 vocabulary study list',url:'https://japanesetest4you.com/jlpt-n5-vocabulary-list/',status:'public-study-list',evidenceScope:'candidate-item'})]);
const raw=[
['N5C000351','少し','すこし','ADV','accepted','distinct-canonical-item',null],
['N5C000352','少ない','すくない','A-i','accepted','distinct-canonical-item',null],
['N5C000355','吸う','すう','V1','accepted','distinct-canonical-item',null],
['N5C000357','涼しい','すずしい','A-i','accepted','distinct-canonical-item',null],
['N5C000358','煙草','たばこ','N','accepted','distinct-canonical-item',null],
['N5C000361','多分','たぶん','ADV','accepted','distinct-canonical-item',null],
['N5C000362','大変','たいへん','A-na','accepted','distinct-canonical-item',null],
['N5C000363','大切','たいせつ','A-na','accepted','distinct-canonical-item',null],
['N5C000366','沢山','たくさん','ADV','deferred','orthographic-variant-current','V000085 たくさん|たくさん'],
['N5C000368','誕生日','たんじょうび','N','accepted','distinct-canonical-item',null],
['N5C000369','楽しい','たのしい','A-i','accepted','distinct-canonical-item',null],
['N5C000370','頼む','たのむ','V1','accepted','distinct-canonical-item',null],
['N5C000371','建物','たてもの','N','accepted','distinct-canonical-item',null],
['N5C000374','手紙','てがみ','N','accepted','distinct-canonical-item',null],
['N5C000376','戸','と','N','accepted','distinct-canonical-item',null],
['N5C000377','飛ぶ','とぶ','V1','accepted','distinct-canonical-item',null],
['N5C000379','止まる','とまる','V1','accepted','distinct-canonical-item',null],
['N5C000380','隣','となり','N','accepted','distinct-canonical-item',null],
['N5C000381','十日','とおか','N','accepted','distinct-canonical-item',null],
['N5C000384','年','とし','N','accepted','distinct-canonical-item',null],
['N5C000388','所','ところ','N','accepted','distinct-canonical-item',null],
['N5C000390','撮る','とる','V1','accepted','same-kana-distinct-lexeme','V000012 取る|とる'],
['N5C000391','とても','とても','ADV','accepted','distinct-canonical-item',null],
['N5C000392','疲れる','つかれる','V2','accepted','distinct-canonical-item',null],
['N5C000393','次','つぎ','N','accepted','distinct-canonical-item',null],
['N5C000395','一日','ついたち','N','accepted','reading-specific-calendar-lexeme',null],
['N5C000396','着く','つく','V1','accepted','distinct-canonical-item',null],
['N5C000399','詰まらない','つまらない','A-i','accepted','distinct-canonical-item',null]];
function basis(x){if(x[4]==='deferred')return 'Deferred as an orthographic variant of the existing canonical item '+x[6]+'; the kanji spelling does not justify a second Master Vocabulary record.';if(x[5]==='same-kana-distinct-lexeme')return 'Accepted as a distinct controlled lexeme from '+x[6]+': 撮る means to take a photograph/film, whereas 取る has broader take/get/remove senses. Same kana does not imply lexical duplication.';if(x[5]==='reading-specific-calendar-lexeme')return 'Accepted with reading ついたち for the calendar meaning first day of the month; this reading-specific lexical item must remain distinct from duration/day readings of 一日.';return 'Accepted as a distinct controlled N5 curriculum item after canonical, orthographic, POS and semantic review.';}
const decisions=raw.map(x=>Object.freeze({candidateId:x[0],japanese:x[1],kana:x[2],pos:x[3],decision:x[4],relation:x[5],relatedItem:x[6],reviewBasis:basis(x),evidenceRefs:Object.freeze(['N5-SRC-003']),confidence:'High'}));
return Object.freeze({reviewId:'N5-REVIEW-007',reviewType:'explicit-lexical-review',scope:'28 exact-key-missing candidates from N5-CAND-007 against immutable v0.9 pre-Batch014 V000001-V000416 corpus',officialListClaim:false,note:'27 missing candidates are accepted. N5C000366 沢山|たくさん is deferred as an orthographic variant of V000085 たくさん. N5C000390 撮る|とる is retained as a same-reading but semantically distinct lexeme from V000012 取る|とる. N5C000395 一日|ついたち is explicitly retained as the calendar first-day reading.',sourceEvidence,decisions:Object.freeze(decisions)});});