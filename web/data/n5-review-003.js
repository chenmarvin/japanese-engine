(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseN5Review003=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const sourceEvidence=Object.freeze([
 Object.freeze({sourceId:'N5-EVIDENCE-TANOS',name:'Tanos JLPT N5 vocabulary study list',url:'https://www.tanos.co.uk/jlpt/skills/vocab/',status:'public-study-list'}),
 Object.freeze({sourceId:'N5-EVIDENCE-JT4U',name:'JapaneseTest4You JLPT N5 vocabulary study list',url:'https://japanesetest4you.com/jlpt-n5-vocabulary-list/',status:'public-study-list'})
]);
const raw=[
['N5C000151','一昨日','おととい','N'],['N5C000152','一昨年','おととし','N'],['N5C000153','まっすぐ','まっすぐ','ADV'],['N5C000154','きっと','きっと','ADV'],['N5C000155','今年','ことし','N'],['N5C000156','警察官','けいさつかん','N'],['N5C000157','可愛い','かわいい','A-i'],['N5C000158','今月','こんげつ','N'],['N5C000159','先月','せんげつ','N'],['N5C000160','来月','らいげつ','N'],
['N5C000161','飴','あめ','N','homophone-current','V000162 雨|あめ'],['N5C000162','上着','うわぎ','N'],['N5C000163','大勢','おおぜい','N'],['N5C000164','家庭','かてい','N'],['N5C000165','花瓶','かびん','N'],['N5C000166','消える','きえる','V2'],['N5C000167','喫茶店','きっさてん','N'],['N5C000168','靴下','くつした','N'],['N5C000169','交番','こうばん','N'],['N5C000170','咲く','さく','V1'],
['N5C000171','差す','さす','V1'],['N5C000172','自動車','じどうしゃ','N'],['N5C000173','字引','じびき','N','lexical-register','辞書 is the more common modern general term; 字引 remains a distinct teachable lexical item represented in N5 study-list evidence.'],['N5C000174','丈夫','じょうぶ','A-na'],['N5C000175','新聞','しんぶん','N'],['N5C000176','洗濯','せんたく','N'],['N5C000177','掃除','そうじ','N'],['N5C000178','大使館','たいしかん','N'],['N5C000179','台所','だいどころ','N'],['N5C000180','出口','でぐち','N'],
['N5C000181','電気','でんき','N'],['N5C000183','動物','どうぶつ','N'],['N5C000184','土曜日','どようび','N'],['N5C000185','鳥','とり','N'],['N5C000186','ナイフ','ないふ','N'],['N5C000188','七つ','ななつ','Q'],['N5C000189','二十歳','はたち','N','special-reading','二十歳 has the conventional reading はたち; preserve it as lexical reading rather than deriving it compositionally.'],['N5C000190','庭','にわ','N'],['N5C000191','脱ぐ','ぬぐ','V1'],['N5C000192','登る','のぼる','V1'],
['N5C000195','歯医者','はいしゃ','N'],['N5C000197','八つ','やっつ','Q'],['N5C000198','二人','ふたり','N','special-reading','二人 uses the lexicalized counter reading ふたり; preserve it explicitly.'],['N5C000199','風呂','ふろ','N']
];
function basis(kind,note){
 if(kind==='homophone-current')return 'Accepted as distinct from the cited current-corpus homophone: orthography and meaning differ, so shared kana is not alias equivalence.';
 if(kind==='lexical-register')return 'Accepted after lexical/register review. '+note;
 if(kind==='special-reading')return 'Accepted with explicit reading review. '+note;
 return 'Accepted as a distinct controlled N5 curriculum item after canonical, orthographic, POS and semantic review.';
}
const decisions=raw.map(x=>Object.freeze({candidateId:x[0],japanese:x[1],kana:x[2],pos:x[3],decision:'accepted',relation:x[4]||'distinct-canonical-item',relatedItem:x[4]==='homophone-current'?x[5]:null,reviewBasis:basis(x[4],x[5]),evidenceRefs:Object.freeze(sourceEvidence.map(s=>s.sourceId)),confidence:'High'}));
return Object.freeze({reviewId:'N5-REVIEW-003',reviewType:'explicit-lexical-review',scope:'44 exact-key-missing candidates from N5-CAND-003 against the verified v0.8 276-record current corpus; homophone, lexical-register and special-reading cases explicitly reviewed',officialListClaim:false,note:'Public study lists are corroborating curriculum evidence only. Review decisions are explicit Japanese Engine curriculum decisions; same-reading matches are signals, not automatic aliases.',sourceEvidence,decisions:Object.freeze(decisions)});
});