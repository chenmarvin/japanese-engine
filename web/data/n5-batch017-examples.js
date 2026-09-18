(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseExampleBatch017=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){const source='Japanese Engine controlled N5 Batch 017 core examples; authored for the Engine and subject to content review.';const raw=[
["青","空は青です。","そらは あおです。","天空是藍色的。","The sky is blue."],
["赤","この花は赤です。","この はなは あかです。","這朵花是紅色的。","This flower is red."],
["開きます","ドアが開きます。","ドアが あきます。","門打開了。","The door opens."],
["あちら","駅はあちらです。","えきは あちらです。","車站在那邊。","The station is over there."],
["あっち","学校はあっちです。","がっこうは あっちです。","學校在那邊。","The school is over there."],
["あの","あの人は先生です。","あの ひとは せんせいです。","那個人是老師。","That person is a teacher."],
["あれ","あれは私の本です。","あれは わたしの ほんです。","那是我的書。","That is my book."],
["よい","今日は天気がよいです。","きょうは てんきが よいです。","今天天氣很好。","The weather is good today."],
["いいえ","いいえ、学生ではありません。","いいえ、がくせいでは ありません。","不，我不是學生。","No, I am not a student."],
["いかが","コーヒーはいかがですか。","コーヒーは いかがですか。","咖啡如何？","How about coffee?"]
];return{schemaVersion:'0.1',batchId:'N5-B017',sentences:raw.map((x,i)=>({id:`S${String(i+507).padStart(6,'0')}`,jlpt:'N5',japanese:x[1],kana:x[2],translations:{'zh-TW':x[3],en:x[4]},tags:['n5','batch017'],status:'New',source,confidence:'High',grammarLinks:[]})),links:raw.map((x,i)=>({sentenceId:`S${String(i+507).padStart(6,'0')}`,vocabularyId:`V${String(i+507).padStart(6,'0')}`,role:'primary',surfaceForm:x[0]}))};});