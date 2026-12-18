(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseN5Candidates003=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const evidence=Object.freeze([
 Object.freeze({id:'N5-SRC-002',name:'Tanos N5 vocabulary study list',url:'https://www.tanos.co.uk/jlpt/skills/vocab/',role:'public-study-list',official:false}),
 Object.freeze({id:'N5-SRC-003',name:'JapaneseTest4You N5 vocabulary study list',url:'https://japanesetest4you.com/jlpt-n5-vocabulary-list/',role:'public-study-list',official:false})
]);
const source='Japanese Engine N5 candidate reconciliation batch 003; candidates selected from public N5 study-list coverage evidence; membership remains an Engine curriculum decision and is not an official JLPT vocabulary specification.';
const raw=[
['N5C000151','一昨日','おととい','N'],['N5C000152','一昨年','おととし','N'],['N5C000153','まっすぐ','まっすぐ','ADV'],['N5C000154','きっと','きっと','ADV'],['N5C000155','今年','ことし','N'],['N5C000156','警察官','けいさつかん','N'],['N5C000157','可愛い','かわいい','A-i'],['N5C000158','今月','こんげつ','N'],['N5C000159','先月','せんげつ','N'],['N5C000160','来月','らいげつ','N'],
['N5C000161','飴','あめ','N'],['N5C000162','上着','うわぎ','N'],['N5C000163','大勢','おおぜい','N'],['N5C000164','家庭','かてい','N'],['N5C000165','花瓶','かびん','N'],['N5C000166','消える','きえる','V2'],['N5C000167','喫茶店','きっさてん','N'],['N5C000168','靴下','くつした','N'],['N5C000169','交番','こうばん','N'],['N5C000170','咲く','さく','V1'],
['N5C000171','差す','さす','V1'],['N5C000172','自動車','じどうしゃ','N'],['N5C000173','字引','じびき','N'],['N5C000174','丈夫','じょうぶ','A-na'],['N5C000175','新聞','しんぶん','N'],['N5C000176','洗濯','せんたく','N'],['N5C000177','掃除','そうじ','N'],['N5C000178','大使館','たいしかん','N'],['N5C000179','台所','だいどころ','N'],['N5C000180','出口','でぐち','N'],
['N5C000181','電気','でんき','N'],['N5C000182','電話','でんわ','N'],['N5C000183','動物','どうぶつ','N'],['N5C000184','土曜日','どようび','N'],['N5C000185','鳥','とり','N'],['N5C000186','ナイフ','ないふ','N'],['N5C000187','夏','なつ','N'],['N5C000188','七つ','ななつ','Q'],['N5C000189','二十歳','はたち','N'],['N5C000190','庭','にわ','N'],
['N5C000191','脱ぐ','ぬぐ','V1'],['N5C000192','登る','のぼる','V1'],['N5C000193','飲み物','のみもの','N'],['N5C000194','乗る','のる','V1'],['N5C000195','歯医者','はいしゃ','N'],['N5C000196','箱','はこ','N'],['N5C000197','八つ','やっつ','Q'],['N5C000198','二人','ふたり','N'],['N5C000199','風呂','ふろ','N'],['N5C000200','部屋','へや','N']
];
const candidates=raw.map(x=>Object.freeze({id:x[0],japanese:x[1],kana:x[2],pos:x[3],status:'candidate',source,evidenceRefs:Object.freeze(evidence.map(e=>e.id)),confidence:'High'}));
return Object.freeze({batchId:'N5-CAND-003',source,officialListClaim:false,evidence,candidates:Object.freeze(candidates)});
});