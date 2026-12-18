(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports)module.exports=data;
  else root.JapaneseExampleBatch016=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source="Japanese Engine controlled N5 Batch 016 core examples; authored for the Engine and subject to content review.";
  const raw=[
  ["キロ","この荷物は五キロです。","この にもつは ごキロです。","這件行李重五公斤。","This luggage weighs five kilograms."],
  ["コーヒー","コーヒーを飲みます。","コーヒーを のみます。","我喝咖啡。","I drink coffee."],
  ["コート","コートを着ます。","コートを きます。","我穿大衣。","I put on a coat."],
  ["コップ","コップで水を飲みます。","コップで みずを のみます。","我用杯子喝水。","I drink water from a cup."],
  ["クラス","このクラスは二十人です。","この クラスは にじゅうにんです。","這個班有二十人。","This class has twenty people."],
  ["パーティー","明日はパーティーです。","あしたは パーティーです。","明天有派對。","There is a party tomorrow."],
  ["ペン","ペンで名前を書きます。","ペンで なまえを かきます。","我用筆寫名字。","I write my name with a pen."],
  ["ペット","私のペットは犬です。","わたしの ペットは いぬです。","我的寵物是狗。","My pet is a dog."],
  ["ポケット","ポケットに鍵があります。","ポケットに かぎが あります。","口袋裡有鑰匙。","There is a key in the pocket."],
  ["プール","プールで泳ぎます。","プールで およぎます。","我在游泳池游泳。","I swim in the pool."],
  ["セーター","セーターを着ます。","セーターを きます。","我穿毛衣。","I put on a sweater."],
  ["シャワー","毎朝シャワーを浴びます。","まいあさ シャワーを あびます。","我每天早上洗淋浴。","I take a shower every morning."],
  ["シャツ","白いシャツを着ます。","しろい シャツを きます。","我穿白襯衫。","I wear a white shirt."],
  ["スカート","このスカートは長いです。","この スカートは ながいです。","這條裙子很長。","This skirt is long."],
  ["スポーツ","私はスポーツが好きです。","わたしは スポーツが すきです。","我喜歡運動。","I like sports."],
  ["スプーン","スプーンで食べます。","スプーンで たべます。","我用湯匙吃。","I eat with a spoon."],
  ["スリッパ","スリッパをはきます。","スリッパを はきます。","我穿室內拖鞋。","I put on slippers."],
  ["ストーブ","部屋にストーブがあります。","へやに ストーブが あります。","房間裡有暖爐。","There is a heater in the room."],
  ["タクシー","タクシーで駅へ行きます。","タクシーで えきへ いきます。","我搭計程車去車站。","I go to the station by taxi."],
  ["テーブル","テーブルの上に本があります。","テーブルの うえに ほんが あります。","桌上有一本書。","There is a book on the table."],
  ["テープ","テープを使います。","テープを つかいます。","我使用膠帶。","I use tape."],
  ["テープレコーダー","日本語の練習にテープレコーダーを使います。","にほんごの れんしゅうに テープレコーダーを つかいます。","我用錄音機練習日語。","I use a tape recorder to practice Japanese."],
  ["テレビ","晩ご飯の後でテレビを見ます。","ばんごはんの あとで テレビを みます。","晚餐後看電視。","I watch television after dinner."],
  ["テスト","明日は日本語のテストです。今晩勉強します。","あしたは にほんごの テストです。こんばん べんきょうします。","明天有日語考試。今晚要念書。","There is a Japanese test tomorrow. I will study tonight."],
  ["トイレ","トイレはどこですか。","トイレは どこですか。","廁所在哪裡？","Where is the restroom?"],
  ["ゼロ","この計算の答えはゼロです。","この けいさんの こたえは ゼロです。","這個計算的答案是零。","The answer to this calculation is zero."],
  ["ズボン","仕事では黒いズボンをはきます。","しごとでは くろい ズボンを はきます。","工作時穿黑色褲子。","I wear black trousers at work."]
  ];
  return{
    schemaVersion:'0.1',
    batchId:"N5-B016",
    sentences:raw.map((x,i)=>({
      id:'S'+String(480+i).padStart(6,'0'),
      jlpt:'N5',
      japanese:x[1],
      kana:x[2],
      translations:{'zh-TW':x[3],en:x[4]},
      tags:['n5',"batch016"],
      status:'Reviewed',
      source,
      confidence:'High',
      grammarLinks:[]
    })),
    links:raw.map((x,i)=>({
      sentenceId:'S'+String(480+i).padStart(6,'0'),
      vocabularyId:'V'+String(480+i).padStart(6,'0'),
      role:'primary',
      surfaceForm:x[0]
    }))
  };
});
