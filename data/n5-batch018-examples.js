(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports)module.exports=data;
  else root.JapaneseExampleBatch018=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source="Japanese Engine controlled N5 Batch 018 core examples; authored for the Engine and subject to content review.";
  const raw=[
  ["痛い","朝から足が痛いです。午後、病院へ行きます。","あさから あしが いたいです。ごご、びょういんへ いきます。","從早上開始腳就痛。下午要去醫院。","My leg has hurt since this morning. I am going to the hospital this afternoon."],
  ["一","りんごを一つください。","りんごを ひとつ ください。","請給我一個蘋果。","One apple, please."],
  ["いつ","いつ日本へ行きますか。来月ですか。","いつ にほんへ いきますか。らいげつですか。","什麼時候去日本？下個月嗎？","When are you going to Japan? Next month?"],
  ["五日","五日に病院へ行きます。予約は十時です。","いつかに びょういんへ いきます。よやくは じゅうじです。","五號要去醫院。預約是十點。","I am going to the hospital on the fifth. My appointment is at ten."],
  ["五つ","りんごを五つ買います。家族で食べます。","りんごを いつつ かいます。かぞくで たべます。","買五個蘋果。全家一起吃。","I buy five apples. My family will eat them together."],
  ["嫌","私は雨の日が嫌です。家にいます。","わたしは あめの ひが いやです。いえに います。","我討厭下雨天。我會待在家裡。","I dislike rainy days. I stay home."],
  ["ええ","ええ、学生です。","ええ、がくせいです。","是的，我是學生。","Yes, I am a student."],
  ["エレベーター","エレベーターはあそこです。三階へ行きます。","エレベーターは あそこです。さんがいへ いきます。","電梯在那裡。我要去三樓。","The elevator is over there. I am going to the third floor."],
  ["大きな","公園に大きな犬がいます。","こうえんに おおきな いぬが います。","公園裡有一隻大狗。","There is a big dog in the park."],
  ["お母さん","お母さんは毎朝六時に起きます。","おかあさんは まいあさ ろくじに おきます。","媽媽每天早上六點起床。","My mother gets up at six every morning."],
  ["お菓子","午後三時ごろ、お菓子を食べます。","ごご さんじごろ、おかしを たべます。","下午三點左右吃點心。","I eat a snack around three in the afternoon."]
  ];
  return{
    schemaVersion:'0.1',
    batchId:"N5-B018",
    sentences:raw.map((x,i)=>({
      id:'S'+String(517+i).padStart(6,'0'),
      jlpt:'N5',
      japanese:x[1],
      kana:x[2],
      translations:{'zh-TW':x[3],en:x[4]},
      tags:['n5',"batch018"],
      status:'Reviewed',
      source,
      confidence:'High',
      grammarLinks:[]
    })),
    links:raw.map((x,i)=>({
      sentenceId:'S'+String(517+i).padStart(6,'0'),
      vocabularyId:'V'+String(517+i).padStart(6,'0'),
      role:'primary',
      surfaceForm:x[0]
    }))
  };
});
