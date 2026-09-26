(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseExampleBatch006=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const source='Japanese Engine controlled N5 Batch 006 core examples; authored for the Engine and subject to content review.';
const raw=[
['S000151','V000151','あります','駅の前にコンビニがあります。','えきの まえに こんびにが あります。','車站前面有一家便利商店。','There is a convenience store in front of the station.'],
['S000152','V000152','います','公園に子供がたくさんいます。','こうえんに こどもが たくさん います。','公園裡有很多孩子。','There are many children in the park.'],
['S000153','V000153','言います','分からないときは、「もう一度お願いします」と言います。','わからない ときは、「もう いちど おねがいします」と いいます。','聽不懂時，我會說「請再說一次」。','When I do not understand, I say, "One more time, please."'],
['S000154','V000154','思います','この方法が一番いいと思います。','この ほうほうが いちばん いいと おもいます。','我認為這個方法最好。','I think this method is the best.'],
['S000155','V000155','知っています','駅の近くのおいしい店を知っています。','えきの ちかくの おいしい みせを しっています。','我知道車站附近一家好吃的店。','I know a good restaurant near the station.'],
['S000156','V000156','呼びます','困ったときは、店の人を呼びます。','こまった ときは、みせの ひとを よびます。','遇到困難時，我會叫店員。','When I need help, I call a staff member.'],
['S000157','V000157','住んでいます','私は駅から近い町に住んでいます。','わたしは えきから ちかい まちに すんでいます。','我住在離車站很近的城鎮。','I live in a town near the station.'],
['S000158','V000158','始めます','毎朝九時に仕事を始めます。','まいあさ くじに しごとを はじめます。','我每天早上九點開始工作。','I start work at nine every morning.'],
['S000159','V000159','終わります','仕事は午後五時に終わります。','しごとは ごご ごじに おわります。','工作下午五點結束。','Work ends at five in the afternoon.'],
['S000160','V000160','忘れます','忙しい日は、時々昼ご飯を忘れます。','いそがしい ひは、ときどき ひるごはんを わすれます。','忙碌的日子，我有時會忘記吃午餐。','On busy days, I sometimes forget lunch.'],
['S000161','V000161','天気','今日は天気がいいです。公園を歩きます。','きょうは てんきが いいです。こうえんを あるきます。','今天天氣很好。我去公園走走。','The weather is nice today. I will walk in the park.'],
['S000162','V000162','雨','朝から雨です。傘を持って行きます。','あさから あめです。かさを もって いきます。','從早上開始就在下雨。我會帶傘。','It has been raining since morning. I will take an umbrella.'],
['S000163','V000163','雪','冬は山に雪がたくさんあります。','ふゆは やまに ゆきが たくさん あります。','冬天山上有很多雪。','There is a lot of snow in the mountains in winter.'],
['S000164','V000164','空','今日は空が青くてきれいです。','きょうは そらが あおくて きれいです。','今天的天空又藍又漂亮。','The sky is blue and beautiful today.'],
['S000165','V000165','山','天気のいい日は遠くの山がよく見えます。','てんきの いい ひは とおくの やまが よく みえます。','天氣好的日子，可以清楚看到遠方的山。','On clear days, you can see the distant mountains well.'],
['S000166','V000166','川','この川の水は海へ流れます。','この かわの みずは うみへ ながれます。','這條河的水流向大海。','The water in this river flows to the sea.'],
['S000167','V000167','海','夏休みは家族と海へ行きます。','なつやすみは かぞくと うみへ いきます。','暑假我和家人去海邊。','I go to the seaside with my family during summer vacation.'],
['S000168','V000168','公園','朝、公園を三十分歩きます。','あさ、こうえんを さんじゅっぷん あるきます。','早上我在公園走三十分鐘。','I walk in the park for thirty minutes in the morning.'],
['S000169','V000169','町','この町は静かです。駅も近いです。','この まちは しずかです。えきも ちかいです。','這個城鎮很安靜，離車站也近。','This town is quiet. The station is also nearby.'],
['S000170','V000170','道','駅はこの道の先にあります。まっすぐ行きます。','えきは この みちの さきに あります。まっすぐ いきます。','車站在這條路的前方。沿路直走即可。','The station is farther along this road. Go straight.'],
['S000171','V000171','名前','この紙に名前と電話番号を書いてください。','この かみに なまえと でんわばんごうを かいて ください。','請在這張紙上寫姓名和電話號碼。','Please write your name and phone number on this paper.'],
['S000172','V000172','日本語','毎日三十分、日本語を勉強します。','まいにち さんじゅっぷん、にほんごを べんきょうします。','我每天學三十分鐘日語。','I study Japanese for thirty minutes every day.'],
['S000173','V000173','英語','仕事で時々英語を使います。','しごとで ときどき えいごを つかいます。','工作時我有時會使用英語。','I sometimes use English at work.'],
['S000174','V000174','写真','旅行の写真を家族と一緒に見ます。','りょこうの しゃしんを かぞくと いっしょに みます。','我和家人一起看旅行的照片。','I look at travel photos with my family.'],
['S000175','V000175','映画','土曜日の夜、友達と映画を見ます。','どようびの よる、ともだちと えいがを みます。','星期六晚上我和朋友看電影。','I watch a movie with a friend on Saturday night.']
];return{schemaVersion:'0.1',batchId:'N5-B006',sentences:raw.map(x=>({id:x[0],jlpt:'N5',japanese:x[3],kana:x[4],translations:{'zh-TW':x[5],en:x[6]},tags:['n5','batch006'],status:'Reviewed',source,confidence:'High',grammarLinks:[]})),links:raw.map(x=>({sentenceId:x[0],vocabularyId:x[1],role:'primary',surfaceForm:x[2]}))};});