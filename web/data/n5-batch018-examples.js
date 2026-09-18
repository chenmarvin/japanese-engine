(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseExampleBatch018=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){const source='Japanese Engine controlled N5 Batch 018 core examples; authored for the Engine and subject to content review.';const raw=[
["一","答えは一です。","こたえは いちです。","答案是一。","The answer is one."],
["一日","一日家にいます。","いちにち いえに います。","我一整天都在家。","I stay home all day."],
["いつ","いつ日本へ行きますか。","いつ にほんへ いきますか。","什麼時候去日本？","When will you go to Japan?"],
["五日","五日に学校へ行きます。","いつかに がっこうへ いきます。","五號去學校。","I go to school on the fifth."],
["五つ","りんごが五つあります。","りんごが いつつ あります。","有五個蘋果。","There are five apples."],
["嫌","私は雨が嫌です。","わたしは あめが いやです。","我討厭下雨。","I dislike rain."],
["ええ","ええ、学生です。","ええ、がくせいです。","是的，我是學生。","Yes, I am a student."],
["エレベーター","エレベーターはあそこです。","エレベーターは あそこです。","電梯在那邊。","The elevator is over there."],
["大きな","大きな犬がいます。","おおきな いぬが います。","有一隻大狗。","There is a big dog."],
["お母さん","お母さんは先生です。","おかあさんは せんせいです。","媽媽是老師。","Mother is a teacher."],
["お菓子","お菓子を食べます。","おかしを たべます。","吃點心。","I eat a snack."]
];return{schemaVersion:'0.1',batchId:'N5-B018',sentences:raw.map((x,i)=>({id:`S${String(i+517).padStart(6,'0')}`,jlpt:'N5',japanese:x[1],kana:x[2],translations:{'zh-TW':x[3],en:x[4]},tags:['n5','batch018'],status:'New',source,confidence:'High',grammarLinks:[]})),links:raw.map((x,i)=>({sentenceId:`S${String(i+517).padStart(6,'0')}`,vocabularyId:`V${String(i+517).padStart(6,'0')}`,role:'primary',surfaceForm:x[0]}))};});