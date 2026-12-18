(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports)module.exports=data;
  else root.JapaneseExampleBatch024=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source="Japanese Engine controlled N5 Batch 024 core examples.";
  const raw=[
  ["たて","この紙はたてに置いてください。","この かみは たてに おいて ください。","請把這張紙直放。","Please place this paper vertically."],
  ["誰","あの人は誰ですか。先生ですか。","あの ひとは だれですか。せんせいですか。","那個人是誰？是老師嗎？","Who is that person? Is he or she a teacher?"],
  ["誰か","すみません、誰かいますか。","すみません、だれか いますか。","不好意思，有人在嗎？","Excuse me, is anyone there?"],
  ["だんだん","秋です。だんだん寒くなります。","あきです。だんだん さむく なります。","秋天到了。天氣漸漸變冷。","It is autumn. It is gradually getting colder."],
  ["小さな","公園に小さな犬がいます。","こうえんに ちいさな いぬが います。","公園裡有一隻小狗。","There is a small dog in the park."],
  ["違います","この答えは違います。もう一度考えます。","この こたえは ちがいます。もう いちど かんがえます。","這個答案不對。我再想一次。","This answer is incorrect. I will think again."],
  ["近く","駅の近くに銀行と郵便局があります。","えきの ちかくに ぎんこうと ゆうびんきょくが あります。","車站附近有銀行和郵局。","There is a bank and a post office near the station."],
  ["地図","道が分かりません。地図を見ます。","みちが わかりません。ちずを みます。","我不知道路，所以看地圖。","I do not know the way. I look at a map."],
  ["ちょうど","電車はちょうど九時に来ます。","でんしゃは ちょうど くじに きます。","電車正好九點到。","The train comes at exactly nine."],
  ["ちょっと","ちょっと待ってください。","ちょっと まって ください。","請稍等一下。","Please wait a moment."],
  ["出かける","午後、家族と買い物に出かける。","ごご、かぞくと かいものに でかける。","下午和家人出去買東西。","I go shopping with my family in the afternoon."],
  ["できる","私は簡単な日本料理ができる。","わたしは かんたんな にほんりょうりが できる。","我會做簡單的日本料理。","I can make simple Japanese dishes."]
  ];
  return{
    schemaVersion:'0.1',
    batchId:"N5-B024",
    sentences:raw.map((x,i)=>({
      id:'S'+String(582+i).padStart(6,'0'),
      jlpt:'N5',
      japanese:x[1],
      kana:x[2],
      translations:{'zh-TW':x[3],en:x[4]},
      tags:['n5',"batch024"],
      status:'Reviewed',
      source,
      confidence:'High',
      grammarLinks:[]
    })),
    links:raw.map((x,i)=>({
      sentenceId:'S'+String(582+i).padStart(6,'0'),
      vocabularyId:'V'+String(582+i).padStart(6,'0'),
      role:'primary',
      surfaceForm:x[0]
    }))
  };
});
