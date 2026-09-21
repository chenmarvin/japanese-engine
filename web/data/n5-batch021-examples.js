(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseExampleBatch021=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){const source='Japanese Engine controlled N5 Batch 021 core examples; authored for the Engine and subject to content review.';const raw=[
['キログラム','この荷物は二キログラムです。','この にもつは にキログラムです。','這件行李是兩公斤。','This luggage weighs two kilograms.'],
['キロメートル','駅まで三キロメートルです。','えきまで さんキロメートルです。','到車站三公里。','It is three kilometers to the station.'],
['薬','薬を飲みます。','くすりを のみます。','吃藥。','I take medicine.'],
['ください','水をください。','みずを ください。','請給我水。','Please give me water.'],
['国','日本は島の国です。','にほんは しまの くにです。','日本是島國。','Japan is an island country.'],
['曇り','今日は曇りです。','きょうは くもりです。','今天是陰天。','It is cloudy today.'],
['曇り','明日は曇ります。','あしたは くもります。','明天會轉陰。','It will become cloudy tomorrow.'],
['暗い','この部屋は暗いです。','この へやは くらいです。','這個房間很暗。','This room is dark.'],
['黒','これは黒です。','これは くろです。','這是黑色。','This is black.'],
['黒い','この靴は黒いです。','この くつは くろいです。','這雙鞋是黑色的。','These shoes are black.'],
['五','答えは五です。','こたえは ごです。','答案是五。','The answer is five.'],
['九つ','りんごが九つあります。','りんごが ここのつ あります。','有九個蘋果。','There are nine apples.'],
['こちら','こちらは田中さんです。','こちらは たなかさんです。','這位是田中先生／小姐。','This is Mr./Ms. Tanaka.'],
['こっち','駅はこっちです。','えきは こっちです。','車站在這邊。','The station is this way.'],
['この','この本は面白いです。','この ほんは おもしろいです。','這本書很有趣。','This book is interesting.']
];return{schemaVersion:'0.1',batchId:'N5-B021',sentences:raw.map((x,i)=>({id:`S${String(546+i).padStart(6,'0')}`,jlpt:'N5',japanese:x[1],kana:x[2],translations:{'zh-TW':x[3],en:x[4]},tags:['n5','batch021'],status:'New',source,confidence:'High',grammarLinks:[]})),links:raw.map((x,i)=>({sentenceId:`S${String(546+i).padStart(6,'0')}`,vocabularyId:`V${String(546+i).padStart(6,'0')}`,role:'primary',surfaceForm:x[0]}))};});
