(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseExampleBatch007=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const source='Japanese Engine controlled N5 Batch 007 core examples; authored for the Engine and subject to content review.';
const raw=[
['S000176','V000176','貸します','友達に日本語の本を一週間貸します。','ともだちに にほんごの ほんを いっしゅうかん かします。','我把日文書借給朋友一個星期。','I lend a Japanese book to a friend for one week.'],
['S000177','V000177','借ります','図書館で本を二冊借ります。','としょかんで ほんを にさつ かります。','我在圖書館借兩本書。','I borrow two books from the library.'],
['S000178','V000178','返します','借りた本は金曜日に図書館へ返します。','かりた ほんは きんようびに としょかんへ かえします。','借來的書星期五還給圖書館。','I return the borrowed book to the library on Friday.'],
['S000179','V000179','入れます','暑い日は水を冷蔵庫に入れます。','あつい ひは みずを れいぞうこに いれます。','天氣熱時，我把水放進冰箱。','On hot days, I put water in the refrigerator.'],
['S000180','V000180','出します','駅で、かばんから切符を出します。','えきで、かばんから きっぷを だします。','在車站，我從包包裡拿出票。','At the station, I take the ticket out of my bag.'],
['S000181','V000181','付けます','部屋が暗いです。電気を付けます。','へやが くらいです。でんきを つけます。','房間很暗。我把燈打開。','The room is dark. I turn on the light.'],
['S000182','V000182','消します','部屋を出る前に、電気を消します。','へやを でる まえに、でんきを けします。','離開房間前，我會關燈。','I turn off the light before leaving the room.'],
['S000183','V000183','買い物','土曜日は家族とスーパーへ買い物に行きます。','どようびは かぞくと すーぱーへ かいものに いきます。','星期六我和家人去超市買東西。','On Saturdays, I go shopping at the supermarket with my family.'],
['S000184','V000184','食べ物','旅行では、その町の食べ物を食べたいです。','りょこうでは、その まちの たべものを たべたいです。','旅行時，我想吃當地的食物。','When traveling, I want to try the local food.'],
['S000185','V000185','飲み物','暑い日は冷たい飲み物をよく買います。','あつい ひは つめたい のみものを よく かいます。','天氣熱時，我常買冷飲。','On hot days, I often buy cold drinks.'],
['S000186','V000186','お金','財布にお金が少しあります。','さいふに おかねが すこし あります。','錢包裡有一些錢。','There is some money in my wallet.'],
['S000187','V000187','円','この切符は五百円です。','この きっぷは ごひゃくえんです。','這張票五百日圓。','This ticket costs 500 yen.'],
['S000188','V000188','切符','駅で東京までの切符を買います。','えきで とうきょうまでの きっぷを かいます。','我在車站買到東京的車票。','I buy a ticket to Tokyo at the station.'],
['S000189','V000189','飛行機','台湾から日本まで飛行機で行きます。','たいわんから にほんまで ひこうきで いきます。','從台灣到日本我搭飛機。','I travel from Taiwan to Japan by plane.'],
['S000190','V000190','バス','雨の日は駅までバスで行きます。','あめの ひは えきまで ばすで いきます。','下雨天我搭公車到車站。','On rainy days, I take the bus to the station.'],
['S000191','V000191','地下鉄','東京では地下鉄をよく使います。','とうきょうでは ちかてつを よく つかいます。','在東京我常搭地下鐵。','I often use the subway in Tokyo.'],
['S000192','V000192','春','春は暖かいです。公園をよく歩きます。','はるは あたたかいです。こうえんを よく あるきます。','春天天氣溫暖。我常去公園散步。','Spring is warm. I often walk in the park.'],
['S000193','V000193','夏','日本の夏は暑いです。水をたくさん飲みます。','にほんの なつは あついです。みずを たくさん のみます。','日本的夏天很熱。我會多喝水。','Summer in Japan is hot. I drink plenty of water.'],
['S000194','V000194','秋','秋は山の木がきれいです。','あきは やまの きが きれいです。','秋天山上的樹木很漂亮。','The trees in the mountains are beautiful in autumn.'],
['S000195','V000195','冬','冬は日が短いです。朝と夜は寒いです。','ふゆは ひが みじかいです。あさと よるは さむいです。','冬天白晝較短。早上和晚上都很冷。','Days are short in winter. Mornings and nights are cold.'],
['S000196','V000196','月曜日','月曜日は朝九時から仕事です。','げつようびは あさ くじから しごとです。','星期一早上九點開始上班。','I start work at nine on Monday morning.'],
['S000197','V000197','火曜日','火曜日の夜は日本語を勉強します。','かようびの よるは にほんごを べんきょうします。','星期二晚上我學日語。','I study Japanese on Tuesday evenings.'],
['S000198','V000198','水曜日','水曜日の昼に友達と会います。','すいようびの ひるに ともだちと あいます。','星期三中午我和朋友見面。','I meet a friend at noon on Wednesday.'],
['S000199','V000199','木曜日','木曜日は仕事の後で図書館へ行きます。','もくようびは しごとの あとで としょかんへ いきます。','星期四下班後我去圖書館。','I go to the library after work on Thursday.'],
['S000200','V000200','金曜日','金曜日の夜は家族と映画を見ます。','きんようびの よるは かぞくと えいがを みます。','星期五晚上我和家人看電影。','I watch a movie with my family on Friday evening.']
];return{schemaVersion:'0.1',batchId:'N5-B007',sentences:raw.map(x=>({id:x[0],jlpt:'N5',japanese:x[3],kana:x[4],translations:{'zh-TW':x[5],en:x[6]},tags:['n5','batch007'],status:'Reviewed',source,confidence:'High',grammarLinks:[]})),links:raw.map(x=>({sentenceId:x[0],vocabularyId:x[1],role:'primary',surfaceForm:x[2]}))};});