(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseExampleBatch005=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const source='Japanese Engine controlled N5 Batch 005 core examples; authored for the Engine and subject to content review.';
const raw=[
['S000126','V000126','入ります','部屋に入ります。その前に、靴を脱ぎます。','へやに はいります。その まえに、くつを ぬぎます。','我要進房間。在那之前先脫鞋。','I enter the room. Before that, I take off my shoes.'],
['S000127','V000127','出ます','毎朝七時半に家を出ます。','まいあさ しちじはんに いえを でます。','我每天早上七點半出門。','I leave home at 7:30 every morning.'],
['S000128','V000128','立ちます','電車が来ました。黄色い線の後ろに立ちます。','でんしゃが きました。きいろい せんの うしろに たちます。','電車來了。我站在黃色線後方。','The train has arrived. I stand behind the yellow line.'],
['S000129','V000129','座ります','電車では空いている席に座ります。','でんしゃでは あいている せきに すわります。','在電車上，我坐在空位上。','On the train, I sit in an empty seat.'],
['S000130','V000130','作ります','週末は家で家族の晩ご飯を作ります。','しゅうまつは いえで かぞくの ばんごはんを つくります。','週末我在家做家人的晚餐。','On weekends, I make dinner for my family.'],
['S000131','V000131','教えます','先生は学生に日本語を教えます。','せんせいは がくせいに にほんごを おしえます。','老師教學生日語。','The teacher teaches Japanese to the students.'],
['S000132','V000132','習います','週に二回、学校で日本語を習います。','しゅうに にかい、がっこうで にほんごを ならいます。','我每週兩次在學校學日語。','I learn Japanese at school twice a week.'],
['S000133','V000133','分かります','ゆっくり話してください。日本語が少し分かります。','ゆっくり はなして ください。にほんごが すこし わかります。','請慢慢說。我懂一點日語。','Please speak slowly. I understand a little Japanese.'],
['S000134','V000134','持ちます','今日は雨です。傘を持ちます。','きょうは あめです。かさを もちます。','今天下雨。我帶傘。','It is raining today. I take an umbrella.'],
['S000135','V000135','置きます','家では、かぎをいつも机の上に置きます。','いえでは、かぎを いつも つくえの うえに おきます。','在家裡，我總是把鑰匙放在桌上。','At home, I always put my keys on the desk.'],
['S000136','V000136','閉めます','夜は窓を閉めます。それから寝ます。','よるは まどを しめます。それから ねます。','晚上我關窗，然後睡覺。','At night, I close the window and then go to bed.'],
['S000137','V000137','洗います','食事の前に、石けんで手を洗います。','しょくじの まえに、せっけんで てを あらいます。','吃飯前，我用肥皂洗手。','I wash my hands with soap before eating.'],
['S000138','V000138','切ります','晩ご飯を作るとき、野菜を切ります。','ばんごはんを つくる とき、やさいを きります。','做晚餐時，我會切蔬菜。','I cut vegetables when making dinner.'],
['S000139','V000139','乗ります','毎朝八時ごろ駅で電車に乗ります。','まいあさ はちじごろ えきで でんしゃに のります。','我每天早上八點左右在車站搭電車。','I get on the train at the station around eight every morning.'],
['S000140','V000140','降ります','会社へ行くとき、次の駅で電車を降ります。','かいしゃへ いく とき、つぎの えきで でんしゃを おります。','去公司時，我在下一站下車。','When I go to work, I get off the train at the next station.'],
['S000141','V000141','料理','日本料理が好きです。日本でいろいろな料理を食べたいです。','にほんりょうりが すきです。にほんで いろいろな りょうりを たべたいです。','我喜歡日本料理。我想在日本吃各種不同的料理。','I like Japanese food. I want to try different dishes in Japan.'],
['S000142','V000142','パン','朝はパンと卵を食べます。','あさは ぱんと たまごを たべます。','早餐我吃麵包和蛋。','I eat bread and eggs for breakfast.'],
['S000143','V000143','牛乳','朝ご飯に牛乳を一杯飲みます。','あさごはんに ぎゅうにゅうを いっぱい のみます。','早餐我喝一杯牛奶。','I drink a glass of milk with breakfast.'],
['S000144','V000144','卵','スーパーで卵を十個買います。','すーぱーで たまごを じゅっこ かいます。','我在超市買十顆蛋。','I buy ten eggs at the supermarket.'],
['S000145','V000145','野菜','毎日の食事で野菜をたくさん食べます。','まいにちの しょくじで やさいを たくさん たべます。','我每天吃飯時都會吃很多蔬菜。','I eat plenty of vegetables every day.'],
['S000146','V000146','果物','朝ご飯に果物をよく食べます。','あさごはんに くだものを よく たべます。','早餐我常吃水果。','I often eat fruit for breakfast.'],
['S000147','V000147','机','仕事の後、机の上をきれいにします。','しごとの あと、つくえの うえを きれいに します。','工作後，我會整理桌面。','After work, I tidy my desk.'],
['S000148','V000148','椅子','この椅子に座って、少し休んでください。','この いすに すわって、すこし やすんで ください。','請坐這張椅子休息一下。','Please sit in this chair and rest for a while.'],
['S000149','V000149','窓','朝、窓を開けて新しい空気を入れます。','あさ、まどを あけて あたらしい くうきを いれます。','早上我打開窗戶，讓新鮮空氣進來。','In the morning, I open the window to let in fresh air.'],
['S000150','V000150','ドア','部屋を出ます。そのとき、ドアを閉めます。','へやを でます。その とき、どあを しめます。','我要離開房間。這時會把門關上。','I leave the room. When I do, I close the door.']
];return{schemaVersion:'0.1',batchId:'N5-B005',sentences:raw.map(x=>({id:x[0],jlpt:'N5',japanese:x[3],kana:x[4],translations:{'zh-TW':x[5],en:x[6]},tags:['n5','batch005'],status:'Reviewed',source,confidence:'High',grammarLinks:[]})),links:raw.map(x=>({sentenceId:x[0],vocabularyId:x[1],role:'primary',surfaceForm:x[2]}))};});