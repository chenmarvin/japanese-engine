(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseVocabularyBatch005=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const source='Japanese Engine N5 Batch 005; candidate cross-check: Tanos N5 vocabulary and JapaneseTest4You N5 vocabulary study references; level is an Engine curriculum classification.';
const raw=[
['V000126','入る','はいる','hairu','V1','進入；進去','enter',['movement','daily-life']],
['V000127','出る','でる','deru','V2','出去；離開','leave; go out',['movement','daily-life']],
['V000128','立つ','たつ','tatsu','V1','站立','stand',['action']],
['V000129','座る','すわる','suwaru','V1','坐','sit',['action']],
['V000130','作る','つくる','tsukuru','V1','製作；做','make',['action']],
['V000131','教える','おしえる','oshieru','V2','教；告訴','teach; tell',['communication','school']],
['V000132','習う','ならう','narau','V1','學習；跟著學','learn',['school','action']],
['V000133','分かる','わかる','wakaru','V1','明白；了解','understand',['communication','learning']],
['V000134','持つ','もつ','motsu','V1','拿；持有','hold; have',['action']],
['V000135','置く','おく','oku','V1','放置','put; place',['action']],
['V000136','閉める','しめる','shimeru','V2','關閉','close',['action']],
['V000137','洗う','あらう','arau','V1','洗','wash',['daily-life','action']],
['V000138','切る','きる','kiru','V1','切','cut',['action']],
['V000139','乗る','のる','noru','V1','搭乘','ride; get on',['transport','movement']],
['V000140','降りる','おりる','oriru','V2','下車；下來','get off; descend',['transport','movement']],
['V000141','料理','りょうり','ryouri','N','料理；烹飪','cooking; cuisine',['food','daily-life']],
['V000142','パン','ぱん','pan','N','麵包','bread',['food']],
['V000143','牛乳','ぎゅうにゅう','gyuunyuu','N','牛奶','milk',['food','drink']],
['V000144','卵','たまご','tamago','N','蛋','egg',['food']],
['V000145','野菜','やさい','yasai','N','蔬菜','vegetables',['food']],
['V000146','果物','くだもの','kudamono','N','水果','fruit',['food']],
['V000147','机','つくえ','tsukue','N','桌子；書桌','desk',['object','school']],
['V000148','椅子','いす','isu','N','椅子','chair',['object']],
['V000149','窓','まど','mado','N','窗戶','window',['home','object']],
['V000150','ドア','どあ','doa','N','門','door',['home','object']]
];return{batchId:'N5-B005',entries:raw.map(x=>({id:x[0],jlpt:'N5',japanese:x[1],kana:x[2],romaji:x[3],pos:x[4],meanings:{'zh-TW':x[5],en:x[6]},baseForm:x[1],tags:x[7],status:'New',source,confidence:'High'}))};});