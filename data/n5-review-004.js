(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseN5Review004=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const sourceEvidence=Object.freeze([
 Object.freeze({sourceId:'N5-SRC-003',name:'JapaneseTest4You JLPT N5 vocabulary study list',url:'https://japanesetest4you.com/jlpt-n5-vocabulary-list/',status:'public-study-list',evidenceScope:'candidate-item'}),
 Object.freeze({sourceId:'N5-SRC-002',name:'Tanos N5 vocabulary study list',url:'https://www.tanos.co.uk/jlpt/skills/vocab/',status:'public-study-list',evidenceScope:'batch-context-only'})
]);
const raw=[
['N5C000201','絵','え','N'],['N5C000203','映画館','えいがかん','N'],['N5C000205','鉛筆','えんぴつ','N'],
['N5C000207','吹く','ふく','V1','homophone-current','V000120 服|ふく'],
['N5C000208','二日','ふつか','N'],['N5C000209','降る','ふる','V1'],['N5C000210','階段','かいだん','N'],
['N5C000211','買物','かいもの','N','orthographic-variant-current','V000183 買い物|かいもの','deferred'],
['N5C000212','紙','かみ','N'],['N5C000213','漢字','かんじ','N'],['N5C000214','体','からだ','N'],['N5C000215','辛い','からい','A-i'],['N5C000217','軽い','かるい','A-i'],['N5C000220','方','かた','N'],['N5C000221','風','かぜ','N'],
['N5C000222','風邪','かぜ','N','homophone-batch','N5C000221 風|かぜ'],
['N5C000224','警官','けいかん','N','semantic-related-current','V000282 警察官|けいさつかん'],
['N5C000225','結婚','けっこん','N'],['N5C000226','結構','けっこう','A-na'],['N5C000227','今朝','けさ','N'],['N5C000229','木','き','N'],['N5C000230','黄色い','きいろい','A-i'],
['N5C000236','着る','きる','V2','homophone-current','V000138 切る|きる'],
['N5C000237','北','きた','N'],['N5C000238','汚い','きたない','A-i'],['N5C000239','切手','きって','N'],['N5C000240','九','きゅう','N'],['N5C000241','声','こえ','N'],['N5C000242','ここ','ここ','N'],['N5C000243','九日','ここのか','N'],['N5C000244','困る','こまる','V1'],['N5C000245','今晩','こんばん','N'],['N5C000246','今週','こんしゅう','N'],['N5C000247','紅茶','こうちゃ','N'],['N5C000250','答える','こたえる','V2']
];
function basis(kind,related,decision){
 if(kind==='homophone-current')return 'Accepted as a distinct lexical item from '+related+'; identical kana represents homophony, while orthography, meaning and lexical identity differ.';
 if(kind==='homophone-batch')return 'Accepted as distinct from '+related+'; the two candidates share a reading but have different kanji and meanings.';
 if(kind==='orthographic-variant-current')return 'Deferred from promotion because 買物 is an orthographic variant of the already controlled V000183 買い物|かいもの. Preserve the existing canonical vocabulary record and handle alternate spelling through alias/orthography policy rather than duplicate vocabulary.';
 if(kind==='semantic-related-current')return 'Accepted as a separately teachable lexical item related to '+related+'; 警官 and 警察官 overlap semantically but are distinct lexical forms, so the relationship is recorded rather than collapsed by exact-key matching.';
 return 'Accepted as a distinct controlled N5 curriculum item after canonical, orthographic, POS and semantic review.';
}
const decisions=raw.map(x=>Object.freeze({candidateId:x[0],japanese:x[1],kana:x[2],pos:x[3],decision:x[6]||'accepted',relation:x[4]||'distinct-canonical-item',relatedItem:x[5]||null,reviewBasis:basis(x[4],x[5],x[6]),evidenceRefs:Object.freeze(['N5-SRC-003']),confidence:'High'}));
return Object.freeze({reviewId:'N5-REVIEW-004',reviewType:'explicit-lexical-review',scope:'35 exact-key-missing candidates from N5-CAND-004 against immutable released-v0.8 V000001-V000320 corpus',officialListClaim:false,note:'Candidate-level evidence is limited to N5-SRC-003. N5-SRC-002 is retained as batch context only and is not asserted as per-item evidence. Exact-key missing does not imply a new canonical item: orthographic variants may be deferred from promotion.',sourceEvidence,decisions:Object.freeze(decisions)});
});
