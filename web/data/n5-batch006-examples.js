(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseExampleBatch006=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const source='Japanese Engine controlled N5 Batch 006 core examples; authored for the Engine and subject to content review.';
const raw=[
['S000151','V000151','あります','机の上に本があります。','つくえの うえに ほんが あります。','桌上有一本書。','There is a book on the desk.'],
['S000152','V000152','います','部屋に猫がいます。','へやに ねこが います。','房間裡有一隻貓。','There is a cat in the room.'],
['S000153','V000153','言います','先生は「おはよう」と言います。','せんせいは「おはよう」と いいます。','老師說「早安」。','The teacher says, "Good morning."'],
['S000154','V000154','思います','これはいいと思います。','これは いいと おもいます。','我覺得這很好。','I think this is good.'],
['S000155','V000155','知っています','その人を知っています。','その ひとを しっています。','我認識那個人。','I know that person.'],
['S000156','V000156','呼びます','友達の名前を呼びます。','ともだちの なまえを よびます。','我叫朋友的名字。','I call my friend’s name.'],
['S000157','V000157','住んでいます','私はこの町に住んでいます。','わたしは この まちに すんでいます。','我住在這個城鎮。','I live in this town.'],
['S000158','V000158','始めます','九時に仕事を始めます。','くじに しごとを はじめます。','我九點開始工作。','I start work at nine.'],
['S000159','V000159','終わります','仕事は五時に終わります。','しごとは ごじに おわります。','工作五點結束。','Work ends at five.'],
['S000160','V000160','忘れます','時々名前を忘れます。','ときどき なまえを わすれます。','我有時會忘記名字。','I sometimes forget names.'],
['S000161','V000161','天気','今日はいい天気です。','きょうは いい てんきです。','今天天氣很好。','The weather is nice today.'],
['S000162','V000162','雨','今日は雨です。','きょうは あめです。','今天下雨。','It is rainy today.'],
['S000163','V000163','雪','山に雪があります。','やまに ゆきが あります。','山上有雪。','There is snow on the mountain.'],
['S000164','V000164','空','空がきれいです。','そらが きれいです。','天空很美。','The sky is beautiful.'],
['S000165','V000165','山','あの山は高いです。','あの やまは たかいです。','那座山很高。','That mountain is high.'],
['S000166','V000166','川','この川は長いです。','この かわは ながいです。','這條河很長。','This river is long.'],
['S000167','V000167','海','夏に海へ行きます。','なつに うみへ いきます。','夏天我去海邊。','I go to the sea in summer.'],
['S000168','V000168','公園','子供が公園で遊びます。','こどもが こうえんで あそびます。','孩子在公園玩。','The child plays in the park.'],
['S000169','V000169','町','この町は静かです。','この まちは しずかです。','這個城鎮很安靜。','This town is quiet.'],
['S000170','V000170','道','この道は長いです。','この みちは ながいです。','這條路很長。','This road is long.'],
['S000171','V000171','名前','名前を書いてください。','なまえを かいて ください。','請寫下姓名。','Please write your name.'],
['S000172','V000172','日本語','日本語を勉強します。','にほんごを べんきょうします。','我學日文。','I study Japanese.'],
['S000173','V000173','英語','姉は英語を話します。','あねは えいごを はなします。','姊姊說英語。','My older sister speaks English.'],
['S000174','V000174','写真','写真を見ます。','しゃしんを みます。','我看照片。','I look at a photograph.'],
['S000175','V000175','映画','友達と映画を見ます。','ともだちと えいがを みます。','我和朋友看電影。','I watch a movie with a friend.']
];return{schemaVersion:'0.1',batchId:'N5-B006',sentences:raw.map(x=>({id:x[0],jlpt:'N5',japanese:x[3],kana:x[4],translations:{'zh-TW':x[5],en:x[6]},tags:['n5','batch006'],status:'New',source,confidence:'High',grammarLinks:[]})),links:raw.map(x=>({sentenceId:x[0],vocabularyId:x[1],role:'primary',surfaceForm:x[2]}))};});