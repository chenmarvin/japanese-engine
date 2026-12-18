(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseN5Candidates004=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const evidence=Object.freeze([
 Object.freeze({id:'N5-SRC-002',name:'Tanos N5 vocabulary study list',url:'https://www.tanos.co.uk/jlpt/skills/vocab/',role:'public-study-list',official:false}),
 Object.freeze({id:'N5-SRC-003',name:'JapaneseTest4You N5 vocabulary study list',url:'https://japanesetest4you.com/jlpt-n5-vocabulary-list/',role:'public-study-list',official:false})
]);
const source='Japanese Engine N5 candidate reconciliation batch 004; candidates individually evidenced by the JapaneseTest4You public N5 study list; Tanos is retained only as batch-level cross-check context; membership remains an Engine curriculum decision and is not an official JLPT vocabulary specification.';
const raw=[
['N5C000201','絵','え','N'],['N5C000202','映画','えいが','N'],['N5C000203','映画館','えいがかん','N'],['N5C000204','英語','えいご','N'],['N5C000205','鉛筆','えんぴつ','N'],['N5C000206','服','ふく','N'],['N5C000207','吹く','ふく','V1'],['N5C000208','二日','ふつか','N'],['N5C000209','降る','ふる','V1'],['N5C000210','階段','かいだん','N'],
['N5C000211','買物','かいもの','N'],['N5C000212','紙','かみ','N'],['N5C000213','漢字','かんじ','N'],['N5C000214','体','からだ','N'],['N5C000215','辛い','からい','A-i'],['N5C000216','借りる','かりる','V2'],['N5C000217','軽い','かるい','A-i'],['N5C000218','傘','かさ','N'],['N5C000219','貸す','かす','V1'],['N5C000220','方','かた','N'],
['N5C000221','風','かぜ','N'],['N5C000222','風邪','かぜ','N'],['N5C000223','川','かわ','N'],['N5C000224','警官','けいかん','N'],['N5C000225','結婚','けっこん','N'],['N5C000226','結構','けっこう','A-na'],['N5C000227','今朝','けさ','N'],['N5C000228','消す','けす','V1'],['N5C000229','木','き','N'],['N5C000230','黄色い','きいろい','A-i'],
['N5C000231','昨日','きのう','N'],['N5C000232','金曜日','きんようび','N'],['N5C000233','切符','きっぷ','N'],['N5C000234','嫌い','きらい','A-na'],['N5C000235','切る','きる','V1'],['N5C000236','着る','きる','V2'],['N5C000237','北','きた','N'],['N5C000238','汚い','きたない','A-i'],['N5C000239','切手','きって','N'],['N5C000240','九','きゅう','N'],
['N5C000241','声','こえ','N'],['N5C000242','ここ','ここ','N'],['N5C000243','九日','ここのか','N'],['N5C000244','困る','こまる','V1'],['N5C000245','今晩','こんばん','N'],['N5C000246','今週','こんしゅう','N'],['N5C000247','紅茶','こうちゃ','N'],['N5C000248','公園','こうえん','N'],['N5C000249','子供','こども','N'],['N5C000250','答える','こたえる','V2']
];
const candidates=raw.map(x=>Object.freeze({id:x[0],japanese:x[1],kana:x[2],pos:x[3],status:'candidate',source,evidenceRefs:Object.freeze(['N5-SRC-003']),confidence:'High'}));
return Object.freeze({batchId:'N5-CAND-004',source,officialListClaim:false,evidence,candidates:Object.freeze(candidates)});
});
