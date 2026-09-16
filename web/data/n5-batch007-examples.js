(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseExampleBatch007=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const source='Japanese Engine controlled N5 Batch 007 core examples; authored for the Engine and subject to content review.';
const raw=[
['S000176','V000176','貸します','友達に本を貸します。','ともだちに ほんを かします。','我把書借給朋友。','I lend a book to a friend.'],
['S000177','V000177','借ります','図書館で本を借ります。','としょかんで ほんを かります。','我在圖書館借書。','I borrow a book at the library.'],
['S000178','V000178','返します','明日本を返します。','あした ほんを かえします。','明天我還書。','I will return the book tomorrow.'],
['S000179','V000179','入れます','水をコップに入れます。','みずを こっぷに いれます。','我把水倒進杯子裡。','I put water into a glass.'],
['S000180','V000180','出します','かばんから本を出します。','かばんから ほんを だします。','我從包包裡拿出書。','I take a book out of my bag.'],
['S000181','V000181','付けます','部屋の電気を付けます。','へやの でんきを つけます。','我打開房間的燈。','I turn on the room light.'],
['S000182','V000182','消します','部屋の電気を消します。','へやの でんきを けします。','我關掉房間的燈。','I turn off the room light.'],
['S000183','V000183','買い物','母と買い物に行きます。','ははと かいものに いきます。','我和母親去購物。','I go shopping with my mother.'],
['S000184','V000184','食べ物','この食べ物はおいしいです。','この たべものは おいしいです。','這個食物很好吃。','This food is delicious.'],
['S000185','V000185','飲み物','冷たい飲み物を買います。','つめたい のみものを かいます。','我買冷飲。','I buy a cold drink.'],
['S000186','V000186','お金','お金があります。','おかねが あります。','我有錢。','I have money.'],
['S000187','V000187','円','これは五百円です。','これは ごひゃくえんです。','這個是五百日圓。','This is 500 yen.'],
['S000188','V000188','切符','駅で切符を買います。','えきで きっぷを かいます。','我在車站買票。','I buy a ticket at the station.'],
['S000189','V000189','飛行機','飛行機で日本へ行きます。','ひこうきで にほんへ いきます。','我搭飛機去日本。','I go to Japan by airplane.'],
['S000190','V000190','バス','バスで学校へ行きます。','ばすで がっこうへ いきます。','我搭公車去學校。','I go to school by bus.'],
['S000191','V000191','地下鉄','地下鉄で会社へ行きます。','ちかてつで かいしゃへ いきます。','我搭地下鐵去公司。','I go to the company by subway.'],
['S000192','V000192','春','春は暖かいです。','はるは あたたかいです。','春天很溫暖。','Spring is warm.'],
['S000193','V000193','夏','夏は暑いです。','なつは あついです。','夏天很熱。','Summer is hot.'],
['S000194','V000194','秋','秋に山へ行きます。','あきに やまへ いきます。','秋天我去山上。','I go to the mountains in autumn.'],
['S000195','V000195','冬','冬は寒いです。','ふゆは さむいです。','冬天很冷。','Winter is cold.'],
['S000196','V000196','月曜日','月曜日に学校へ行きます。','げつようびに がっこうへ いきます。','星期一我去學校。','I go to school on Monday.'],
['S000197','V000197','火曜日','火曜日に日本語を勉強します。','かようびに にほんごを べんきょうします。','星期二我學日文。','I study Japanese on Tuesday.'],
['S000198','V000198','水曜日','水曜日に友達に会います。','すいようびに ともだちに あいます。','星期三我見朋友。','I meet a friend on Wednesday.'],
['S000199','V000199','木曜日','木曜日に図書館へ行きます。','もくようびに としょかんへ いきます。','星期四我去圖書館。','I go to the library on Thursday.'],
['S000200','V000200','金曜日','金曜日に映画を見ます。','きんようびに えいがを みます。','星期五我看電影。','I watch a movie on Friday.']
];return{schemaVersion:'0.1',batchId:'N5-B007',sentences:raw.map(x=>({id:x[0],jlpt:'N5',japanese:x[3],kana:x[4],translations:{'zh-TW':x[5],en:x[6]},tags:['n5','batch007'],status:'New',source,confidence:'High',grammarLinks:[]})),links:raw.map(x=>({sentenceId:x[0],vocabularyId:x[1],role:'primary',surfaceForm:x[2]}))};});