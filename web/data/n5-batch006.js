(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseVocabularyBatch006=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const source='Japanese Engine N5 Batch 006; candidate cross-check: Tanos N5 vocabulary and JapaneseTest4You N5 vocabulary study references; level is an Engine curriculum classification.';
const raw=[
['V000151','ある','ある','aru','V1','有；存在（無生命）','exist; have (inanimate)',['existence']],
['V000152','いる','いる','iru','V2','有；在（有生命）','exist; be (animate)',['existence']],
['V000153','言う','いう','iu','V1','說','say',['communication']],
['V000154','思う','おもう','omou','V1','想；認為','think',['communication','thought']],
['V000155','知る','しる','shiru','V1','知道；認識','know',['learning','communication']],
['V000156','呼ぶ','よぶ','yobu','V1','叫；呼喚','call',['communication']],
['V000157','住む','すむ','sumu','V1','居住','live; reside',['home','daily-life']],
['V000158','始める','はじめる','hajimeru','V2','開始','begin; start',['action']],
['V000159','終わる','おわる','owaru','V1','結束','finish; end',['action']],
['V000160','忘れる','わすれる','wasureru','V2','忘記','forget',['learning','daily-life']],
['V000161','天気','てんき','tenki','N','天氣','weather',['weather']],
['V000162','雨','あめ','ame','N','雨','rain',['weather']],
['V000163','雪','ゆき','yuki','N','雪','snow',['weather']],
['V000164','空','そら','sora','N','天空','sky',['nature']],
['V000165','山','やま','yama','N','山','mountain',['nature','place']],
['V000166','川','かわ','kawa','N','河川','river',['nature','place']],
['V000167','海','うみ','umi','N','海','sea',['nature','place']],
['V000168','公園','こうえん','kouen','N','公園','park',['place']],
['V000169','町','まち','machi','N','城鎮；街區','town',['place']],
['V000170','道','みち','michi','N','道路；路','road; way',['place','movement']],
['V000171','名前','なまえ','namae','N','名字；姓名','name',['people','communication']],
['V000172','日本語','にほんご','nihongo','N','日語','Japanese language',['language','learning']],
['V000173','英語','えいご','eigo','N','英語','English language',['language','learning']],
['V000174','写真','しゃしん','shashin','N','照片','photograph',['object','daily-life']],
['V000175','映画','えいが','eiga','N','電影','movie',['leisure']]
];return{batchId:'N5-B006',entries:raw.map(x=>({id:x[0],jlpt:'N5',japanese:x[1],kana:x[2],romaji:x[3],pos:x[4],meanings:{'zh-TW':x[5],en:x[6]},baseForm:x[1],tags:x[7],status:'New',source,confidence:'High'}))};});