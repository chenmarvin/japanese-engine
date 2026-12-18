(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports) module.exports=data;
  else root.JapaneseExampleBatch004=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source='Japanese Engine controlled N5 Batch 004 core examples; authored for the Engine and subject to content review.';
  const raw=[
    ['S000101','V000101','今日','今日は暑いです。水をたくさん飲みます。','きょうは あついです。みずを たくさん のみます。','今天很熱。我會多喝水。','It is hot today. I drink plenty of water.',['time','weather']],
    ['S000102','V000102','明日','明日は八時に学校へ行きます。','あしたは はちじに がっこうへ いきます。','明天八點我要去學校。','I will go to school at eight tomorrow.',['time','school']],
    ['S000103','V000103','昨日','昨日は雨でした。家にいました。','きのうは あめでした。いえに いました。','昨天下雨了。我待在家裡。','It rained yesterday. I stayed home.',['time','home']],
    ['S000104','V000104','朝','朝は水を飲んで、朝ご飯を食べます。','あさは みずを のんで、あさごはんを たべます。','早上我喝水，然後吃早餐。','In the morning, I drink water and eat breakfast.',['time','daily-life']],
    ['S000105','V000105','昼','昼は会社で同僚とご飯を食べます。','ひるは かいしゃで どうりょうと ごはんを たべます。','中午我在公司和同事一起吃飯。','At noon, I eat lunch with coworkers at the office.',['time','food']],
    ['S000106','V000106','夜','夜は家で本を読んで、十一時ごろ寝ます。','よるは いえで ほんを よんで、じゅういちじごろ ねます。','晚上我在家看書，十一點左右睡覺。','At night, I read at home and go to bed around eleven.',['time','home']],
    ['S000107','V000107','時間','昼休みは一時間あります。','ひるやすみは いちじかん あります。','午休有一個小時。','The lunch break is one hour.',['time']],
    ['S000108','V000108','友達','週末は友達と一緒にご飯を食べます。','しゅうまつは ともだちと いっしょに ごはんを たべます。','週末我和朋友一起吃飯。','I eat with friends on weekends.',['people','social']],
    ['S000109','V000109','男','駅で男の人に道を聞きます。','えきで おとこの ひとに みちを ききます。','我在車站向一位男士問路。','I ask a man for directions at the station.',['people']],
    ['S000110','V000110','女','あの女の人は日本語の先生です。','あの おんなの ひとは にほんごの せんせいです。','那位女士是日語老師。','That woman is a Japanese teacher.',['people']],
    ['S000111','V000111','子供','放課後、子供たちは公園で遊びます。','ほうかご、こどもたちは こうえんで あそびます。','放學後，孩子們在公園玩。','After school, the children play in the park.',['people','family']],
    ['S000112','V000112','店','駅の近くに安い店があります。','えきの ちかくに やすい みせが あります。','車站附近有一家便宜的店。','There is an inexpensive shop near the station.',['place','shopping']],
    ['S000113','V000113','銀行','銀行でお金を出します。','ぎんこうで おかねを だします。','我在銀行領錢。','I withdraw money at the bank.',['place']],
    ['S000114','V000114','郵便局','郵便局は駅の前にあります。','ゆうびんきょくは えきの まえに あります。','郵局在車站前面。','The post office is in front of the station.',['place']],
    ['S000115','V000115','図書館','図書館で日本語の本を借ります。','としょかんで にほんごの ほんを かります。','我在圖書館借日文書。','I borrow Japanese books at the library.',['place','study']],
    ['S000116','V000116','電話','家に着きます。それから、母に電話をします。','いえに つきます。それから、ははに でんわを します。','我到家後，再打電話給母親。','I arrive home. Then I call my mother.',['communication','family']],
    ['S000117','V000117','時計','この時計は毎日仕事で使います。','この とけいは まいにち しごとで つかいます。','這支手錶我每天工作時都會用。','I use this watch at work every day.',['object','time']],
    ['S000118','V000118','傘','今日は雨です。傘を持って行きます。','きょうは あめです。かさを もって いきます。','今天下雨。我會帶傘出門。','It is raining today. I will take an umbrella.',['object','weather']],
    ['S000119','V000119','靴','毎日よく歩きます。新しい靴を買います。','まいにち よく あるきます。あたらしい くつを かいます。','我每天常走路，所以買新鞋。','I walk a lot every day. I buy new shoes.',['clothing','shopping']],
    ['S000120','V000120','服','明日は仕事です。きれいな服を着ます。','あしたは しごとです。きれいな ふくを きます。','明天要上班。我會穿整齊漂亮的衣服。','I work tomorrow. I will wear nice clothes.',['clothing']],
    ['S000121','V000121','会います','明日の昼、駅で友達に会います。','あしたの ひる、えきで ともだちに あいます。','明天中午我在車站和朋友見面。','I will meet a friend at the station tomorrow afternoon.',['social','action']],
    ['S000122','V000122','歩きます','健康が大切です。毎朝駅まで歩きます。','けんこうが たいせつです。まいあさ えきまで あるきます。','健康很重要。我每天早上走路到車站。','Health is important. I walk to the station every morning.',['movement','daily-life']],
    ['S000123','V000123','働きます','父は駅の近くの会社で働きます。','ちちは えきの ちかくの かいしゃで はたらきます。','父親在車站附近的公司工作。','My father works at a company near the station.',['work','action']],
    ['S000124','V000124','使います','仕事では毎日パソコンと電話を使います。','しごとでは まいにち ぱそこんと でんわを つかいます。','工作時我每天都使用電腦和電話。','I use a computer and phone every day at work.',['action','communication']],
    ['S000125','V000125','開けます','部屋が暑いです。窓を開けます。','へやが あついです。まどを あけます。','房間很熱。我把窗戶打開。','The room is hot. I open the window.',['action']]
  ];
  const sentences=raw.map(x=>({id:x[0],jlpt:'N5',japanese:x[3],kana:x[4],translations:{'zh-TW':x[5],en:x[6]},tags:x[7],status:'Reviewed',source,confidence:'High',grammarLinks:[]}));
  const links=raw.map(x=>({sentenceId:x[0],vocabularyId:x[1],role:'primary',surfaceForm:x[2]}));
  return {schemaVersion:'0.1',batchId:'N5-B004',sentences,links};
});
