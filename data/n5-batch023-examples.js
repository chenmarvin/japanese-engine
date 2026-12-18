(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports)module.exports=data;
  else root.JapaneseExampleBatch023=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source="Japanese Engine controlled N5 Batch 023 core examples.";
  const raw=[
  ["白","日本の国旗は赤と白です。","にほんの こっきは あかと しろです。","日本國旗是紅色和白色。","Japan's flag is red and white."],
  ["すぐに","電車が来ます。すぐに乗りましょう。","でんしゃが きます。すぐに のりましょう。","電車來了。我們馬上上車吧。","The train is coming. Let's get on right away."],
  ["そこ","受付はそこです。名前を書いてください。","うけつけは そこです。なまえを かいて ください。","服務台在那裡。請寫下姓名。","The reception desk is there. Please write your name."],
  ["そちら","出口はそちらです。右へ行ってください。","でぐちは そちらです。みぎへ いって ください。","出口在那邊。請往右走。","The exit is that way. Please go right."],
  ["そっち","駅はそっちです。ここから五分です。","えきは そっちです。ここから ごふんです。","車站在那邊。從這裡走五分鐘。","The station is that way. It is five minutes from here."],
  ["その","その本は私のです。机の上に置いてください。","その ほんは わたしのです。つくえの うえに おいて ください。","那本書是我的。請放在桌上。","That book is mine. Please put it on the desk."],
  ["それ","それは私のかばんです。中に財布があります。","それは わたしの かばんです。なかに さいふが あります。","那是我的包包。裡面有錢包。","That is my bag. My wallet is inside."],
  ["それでは","それでは、また明日。","それでは、また あした。","那麼，明天見。","Well then, see you tomorrow."],
  ["大好き","私は音楽が大好きです。毎日聞きます。","わたしは おんがくが だいすきです。まいにち ききます。","我非常喜歡音樂。每天都聽。","I love music. I listen to it every day."]
  ];
  return{
    schemaVersion:'0.1',
    batchId:"N5-B023",
    sentences:raw.map((x,i)=>({
      id:'S'+String(573+i).padStart(6,'0'),
      jlpt:'N5',
      japanese:x[1],
      kana:x[2],
      translations:{'zh-TW':x[3],en:x[4]},
      tags:['n5',"batch023"],
      status:'Reviewed',
      source,
      confidence:'High',
      grammarLinks:[]
    })),
    links:raw.map((x,i)=>({
      sentenceId:'S'+String(573+i).padStart(6,'0'),
      vocabularyId:'V'+String(573+i).padStart(6,'0'),
      role:'primary',
      surfaceForm:x[0]
    }))
  };
});
