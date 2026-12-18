(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseN5Candidates002=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const evidence=Object.freeze([
 Object.freeze({id:'N5-SRC-002',name:'Tanos N5 vocabulary study list',url:'https://www.tanos.co.uk/jlpt/skills/vocab/',role:'public-study-list',official:false}),
 Object.freeze({id:'N5-SRC-003',name:'JapaneseTest4You N5 vocabulary study list',url:'https://japanesetest4you.com/jlpt-n5-vocabulary-list/',role:'public-study-list',official:false})
]);
const source='Japanese Engine N5 candidate reconciliation batch 002; candidates selected from overlap/coverage evidence in public N5 study lists; membership remains an Engine curriculum decision and is not an official JLPT vocabulary specification.';
const raw=[
['N5C000101','遊ぶ','あそぶ','V1'],['N5C000102','熱い','あつい','A-i'],['N5C000103','豚肉','ぶたにく','N'],['N5C000104','茶色','ちゃいろ','N'],['N5C000105','茶碗','ちゃわん','N'],['N5C000106','封筒','ふうとう','N'],['N5C000107','冬','ふゆ','N'],['N5C000108','元気','げんき','A-na'],['N5C000109','玄関','げんかん','N'],['N5C000110','月曜日','げつようび','N'],
['N5C000111','牛肉','ぎゅうにく','N'],['N5C000112','葉書','はがき','N'],['N5C000113','灰皿','はいざら','N'],['N5C000114','初めて','はじめて','ADV'],['N5C000115','半分','はんぶん','N'],['N5C000116','鼻','はな','N'],['N5C000117','話','はなし','N'],['N5C000118','晴れる','はれる','V2'],['N5C000119','貼る','はる','V1'],['N5C000120','箸','はし','N'],
['N5C000121','橋','はし','N'],['N5C000122','速い','はやい','A-i'],['N5C000123','辺','へん','N'],['N5C000124','下手','へた','A-na'],['N5C000125','東','ひがし','N'],['N5C000126','弾く','ひく','V1'],['N5C000127','引く','ひく','V1'],['N5C000128','低い','ひくい','A-i'],['N5C000129','暇','ひま','A-na'],['N5C000130','昼ご飯','ひるごはん','N'],
['N5C000131','一人','ひとり','N'],['N5C000132','一つ','ひとつ','N'],['N5C000133','本棚','ほんだな','N'],['N5C000134','本当','ほんとう','N'],['N5C000135','他','ほか','N'],['N5C000136','百','ひゃく','N'],['N5C000137','一番','いちばん','ADV'],['N5C000138','一日','いちにち','N'],['N5C000139','いい','いい','A-i'],['N5C000140','池','いけ','N'],
['N5C000141','幾ら','いくら','Q'],['N5C000142','幾つ','いくつ','Q'],['N5C000143','入れる','いれる','V2'],['N5C000144','入口','いりぐち','N'],['N5C000145','色','いろ','N'],['N5C000146','色々','いろいろ','A-na'],['N5C000147','要る','いる','V1'],['N5C000148','医者','いしゃ','N'],['N5C000149','忙しい','いそがしい','A-i'],['N5C000150','一緒','いっしょ','N']
];
const candidates=raw.map(x=>Object.freeze({id:x[0],japanese:x[1],kana:x[2],pos:x[3],status:'candidate',source,evidenceRefs:Object.freeze(evidence.map(e=>e.id)),confidence:'High'}));
return Object.freeze({batchId:'N5-CAND-002',source,officialListClaim:false,evidence,candidates:Object.freeze(candidates)});
});
