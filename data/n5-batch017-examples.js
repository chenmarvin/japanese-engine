(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports)module.exports=data;
  else root.JapaneseExampleBatch017=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source="Japanese Engine controlled N5 Batch 017 core examples; authored for the Engine and subject to content review.";
  const raw=[
  ["青","今日の空はきれいな青です。","きょうの そらは きれいな あおです。","今天的天空是漂亮的藍色。","The sky is a beautiful blue today."],
  ["赤","この信号は赤です。止まります。","この しんごうは あかです。とまります。","這個號誌是紅燈。我要停下來。","This traffic light is red. I stop."],
  ["開きます","この店は朝九時に開きます。","この みせは あさ くじに あきます。","這家店早上九點開門。","This store opens at nine in the morning."],
  ["あちら","駅はあちらです。まっすぐ行ってください。","えきは あちらです。まっすぐ いって ください。","車站在那邊。請直走。","The station is over there. Please go straight."],
  ["あっち","学校はあっちです。一緒に行きましょう。","がっこうは あっちです。いっしょに いきましょう。","學校在那邊。我們一起去吧。","The school is that way. Let's go together."],
  ["あの","あの人は日本語の先生です。","あの ひとは にほんごの せんせいです。","那個人是日語老師。","That person is a Japanese teacher."],
  ["あれ","あれは私の傘です。ここに持って来てください。","あれは わたしの かさです。ここに もって きて ください。","那是我的傘。請拿到這裡來。","That is my umbrella. Please bring it here."],
  ["よい","今日は天気がよいです。公園へ行きます。","きょうは てんきが よいです。こうえんへ いきます。","今天天氣很好。我要去公園。","The weather is good today. I am going to the park."],
  ["いいえ","いいえ、学生ではありません。","いいえ、がくせいでは ありません。","不，我不是學生。","No, I am not a student."],
  ["いかが","コーヒーはいかがですか。砂糖もあります。","コーヒーは いかがですか。さとうも あります。","咖啡如何？也有糖。","Would you like coffee? There is sugar too."]
  ];
  return{
    schemaVersion:'0.1',
    batchId:"N5-B017",
    sentences:raw.map((x,i)=>({
      id:'S'+String(507+i).padStart(6,'0'),
      jlpt:'N5',
      japanese:x[1],
      kana:x[2],
      translations:{'zh-TW':x[3],en:x[4]},
      tags:['n5',"batch017"],
      status:'Reviewed',
      source,
      confidence:'High',
      grammarLinks:[]
    })),
    links:raw.map((x,i)=>({
      sentenceId:'S'+String(507+i).padStart(6,'0'),
      vocabularyId:'V'+String(507+i).padStart(6,'0'),
      role:'primary',
      surfaceForm:x[0]
    }))
  };
});
