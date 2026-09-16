(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports) module.exports=data;
  else root.JapaneseExampleBatch004=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source='Japanese Engine controlled N5 Batch 004 core examples; authored for the Engine and subject to content review.';
  const raw=[
    ['S000101','V000101','今日','今日は暑いです。','きょうは あついです。','今天很熱。','It is hot today.',['time','weather']],
    ['S000102','V000102','明日','明日は学校へ行きます。','あしたは がっこうへ いきます。','明天我要去學校。','I will go to school tomorrow.',['time','school']],
    ['S000103','V000103','昨日','昨日は家にいました。','きのうは いえに いました。','昨天我在家。','I was at home yesterday.',['time','home']],
    ['S000104','V000104','朝','朝に水を飲みます。','あさに みずを のみます。','早上我喝水。','I drink water in the morning.',['time','daily-life']],
    ['S000105','V000105','昼','昼にご飯を食べます。','ひるに ごはんを たべます。','中午我吃飯。','I eat a meal at noon.',['time','food']],
    ['S000106','V000106','夜','夜は家で本を読みます。','よるは いえで ほんを よみます。','晚上我在家看書。','At night I read a book at home.',['time','home']],
    ['S000107','V000107','時間','時間があります。','じかんが あります。','我有時間。','I have time.',['time']],
    ['S000108','V000108','友達','友達と学校へ行きます。','ともだちと がっこうへ いきます。','我和朋友去學校。','I go to school with a friend.',['people','social']],
    ['S000109','V000109','男','あの男の人は先生です。','あの おとこの ひとは せんせいです。','那位男士是老師。','That man is a teacher.',['people']],
    ['S000110','V000110','女','あの女の人は先生です。','あの おんなの ひとは せんせいです。','那位女士是老師。','That woman is a teacher.',['people']],
    ['S000111','V000111','子供','子供が公園で遊びます。','こどもが こうえんで あそびます。','孩子在公園玩。','The child plays in the park.',['people','family']],
    ['S000112','V000112','店','この店は安いです。','この みせは やすいです。','這家店很便宜。','This shop is inexpensive.',['place','shopping']],
    ['S000113','V000113','銀行','銀行へ行きます。','ぎんこうへ いきます。','我去銀行。','I go to the bank.',['place']],
    ['S000114','V000114','郵便局','郵便局は駅の近くです。','ゆうびんきょくは えきの ちかくです。','郵局在車站附近。','The post office is near the station.',['place']],
    ['S000115','V000115','図書館','図書館で本を読みます。','としょかんで ほんを よみます。','我在圖書館看書。','I read a book at the library.',['place','study']],
    ['S000116','V000116','電話','母に電話をします。','ははに でんわを します。','我打電話給母親。','I call my mother.',['communication','family']],
    ['S000117','V000117','時計','この時計は新しいです。','この とけいは あたらしいです。','這個手錶是新的。','This watch is new.',['object','time']],
    ['S000118','V000118','傘','傘を持って行きます。','かさを もって いきます。','我帶傘去。','I take an umbrella with me.',['object','weather']],
    ['S000119','V000119','靴','新しい靴を買います。','あたらしい くつを かいます。','我買新鞋。','I buy new shoes.',['clothing','shopping']],
    ['S000120','V000120','服','この服はきれいです。','この ふくは きれいです。','這件衣服很漂亮。','These clothes are beautiful.',['clothing']],
    ['S000121','V000121','会います','明日友達に会います。','あした ともだちに あいます。','明天我要見朋友。','I will meet a friend tomorrow.',['social','action']],
    ['S000122','V000122','歩きます','毎朝駅まで歩きます。','まいあさ えきまで あるきます。','我每天早上走路到車站。','I walk to the station every morning.',['movement','daily-life']],
    ['S000123','V000123','働きます','父は会社で働きます。','ちちは かいしゃで はたらきます。','父親在公司工作。','My father works at a company.',['work','action']],
    ['S000124','V000124','使います','毎日この電話を使います。','まいにち この でんわを つかいます。','我每天使用這支電話。','I use this phone every day.',['action','communication']],
    ['S000125','V000125','開けます','窓を開けます。','まどを あけます。','我打開窗戶。','I open the window.',['action']]
  ];
  const sentences=raw.map(x=>({id:x[0],jlpt:'N5',japanese:x[3],kana:x[4],translations:{'zh-TW':x[5],en:x[6]},tags:x[7],status:'New',source,confidence:'High',grammarLinks:[]}));
  const links=raw.map(x=>({sentenceId:x[0],vocabularyId:x[1],role:'primary',surfaceForm:x[2]}));
  return {schemaVersion:'0.1',batchId:'N5-B004',sentences,links};
});
