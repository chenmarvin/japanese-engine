(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseExampleBatch005=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const source='Japanese Engine controlled N5 Batch 005 core examples; authored for the Engine and subject to content review.';
const raw=[
['S000126','V000126','入ります','部屋に入ります。','へやに はいります。','我進入房間。','I enter the room.'],
['S000127','V000127','出ます','七時に家を出ます。','しちじに いえを でます。','我七點離開家。','I leave home at seven.'],
['S000128','V000128','立ちます','ここに立ちます。','ここに たちます。','我站在這裡。','I stand here.'],
['S000129','V000129','座ります','椅子に座ります。','いすに すわります。','我坐在椅子上。','I sit on the chair.'],
['S000130','V000130','作ります','母は料理を作ります。','ははは りょうりを つくります。','母親做料理。','My mother cooks food.'],
['S000131','V000131','教えます','先生は日本語を教えます。','せんせいは にほんごを おしえます。','老師教日文。','The teacher teaches Japanese.'],
['S000132','V000132','習います','学校で日本語を習います。','がっこうで にほんごを ならいます。','我在學校學日文。','I learn Japanese at school.'],
['S000133','V000133','分かります','日本語が少し分かります。','にほんごが すこし わかります。','我懂一點日文。','I understand a little Japanese.'],
['S000134','V000134','持ちます','傘を持ちます。','かさを もちます。','我拿著傘。','I carry an umbrella.'],
['S000135','V000135','置きます','本を机の上に置きます。','ほんを つくえの うえに おきます。','我把書放在桌上。','I put the book on the desk.'],
['S000136','V000136','閉めます','窓を閉めます。','まどを しめます。','我關窗戶。','I close the window.'],
['S000137','V000137','洗います','手を洗います。','てを あらいます。','我洗手。','I wash my hands.'],
['S000138','V000138','切ります','野菜を切ります。','やさいを きります。','我切蔬菜。','I cut vegetables.'],
['S000139','V000139','乗ります','駅で電車に乗ります。','えきで でんしゃに のります。','我在車站搭電車。','I get on the train at the station.'],
['S000140','V000140','降ります','次の駅で電車を降ります。','つぎの えきで でんしゃを おります。','我在下一站下車。','I get off the train at the next station.'],
['S000141','V000141','料理','日本の料理が好きです。','にほんの りょうりが すきです。','我喜歡日本料理。','I like Japanese food.'],
['S000142','V000142','パン','朝パンを食べます。','あさ ぱんを たべます。','早上我吃麵包。','I eat bread in the morning.'],
['S000143','V000143','牛乳','毎朝牛乳を飲みます。','まいあさ ぎゅうにゅうを のみます。','我每天早上喝牛奶。','I drink milk every morning.'],
['S000144','V000144','卵','卵を二つ買います。','たまごを ふたつ かいます。','我買兩顆蛋。','I buy two eggs.'],
['S000145','V000145','野菜','野菜をたくさん食べます。','やさいを たくさん たべます。','我吃很多蔬菜。','I eat a lot of vegetables.'],
['S000146','V000146','果物','この果物はおいしいです。','この くだものは おいしいです。','這個水果很好吃。','This fruit is delicious.'],
['S000147','V000147','机','机の上に本があります。','つくえの うえに ほんが あります。','桌上有一本書。','There is a book on the desk.'],
['S000148','V000148','椅子','ここに椅子があります。','ここに いすが あります。','這裡有一張椅子。','There is a chair here.'],
['S000149','V000149','窓','窓を開けます。','まどを あけます。','我打開窗戶。','I open the window.'],
['S000150','V000150','ドア','ドアを閉めます。','どあを しめます。','我把門關上。','I close the door.']
];return{schemaVersion:'0.1',batchId:'N5-B005',sentences:raw.map(x=>({id:x[0],jlpt:'N5',japanese:x[3],kana:x[4],translations:{'zh-TW':x[5],en:x[6]},tags:['n5','batch005'],status:'New',source,confidence:'High',grammarLinks:[]})),links:raw.map(x=>({sentenceId:x[0],vocabularyId:x[1],role:'primary',surfaceForm:x[2]}))};});