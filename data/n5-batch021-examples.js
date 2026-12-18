(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports)module.exports=data;
  else root.JapaneseExampleBatch021=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source="Japanese Engine controlled N5 Batch 021 core examples; authored for the Engine and subject to content review.";
  const raw=[
  ["キログラム","この荷物は二キログラムです。","この にもつは にキログラムです。","這件行李是兩公斤。","This luggage weighs two kilograms."],
  ["キロメートル","家から駅まで三キロメートルです。","いえから えきまで さんキロメートルです。","從家到車站是三公里。","It is three kilometers from my home to the station."],
  ["薬","この薬は朝と晩に飲みます。","この くすりは あさと ばんに のみます。","這個藥早晚服用。","I take this medicine in the morning and evening."],
  ["ください","すみません、水をください。","すみません、みずを ください。","不好意思，請給我水。","Excuse me, may I have some water?"],
  ["国","日本はアジアの国です。","にほんは アジアの くにです。","日本是亞洲的國家。","Japan is a country in Asia."],
  ["曇り","今日は曇りです。傘を持って行きます。","きょうは くもりです。かさを もって いきます。","今天是陰天。我會帶傘出門。","It is cloudy today. I will take an umbrella."],
  ["曇り","明日の朝は曇りです。","あしたの あさは くもりです。","明天早上是陰天。","Tomorrow morning will be cloudy."],
  ["暗い","この部屋は暗いです。電気をつけます。","この へやは くらいです。でんきを つけます。","這個房間很暗。我要開燈。","This room is dark. I will turn on the light."],
  ["黒","仕事では黒の靴をはきます。","しごとでは くろの くつを はきます。","工作時穿黑色鞋子。","I wear black shoes at work."],
  ["黒い","この黒い靴は仕事で使います。","この くろい くつは しごとで つかいます。","這雙黑鞋工作時穿。","I use these black shoes for work."],
  ["五","家族は五人です。父と母と子どもが三人います。","かぞくは ごにんです。ちちと ははと こどもが さんにん います。","家裡有五個人。爸爸、媽媽和三個孩子。","There are five people in the family: a father, a mother, and three children."],
  ["九つ","箱の中にみかんが九つあります。","はこの なかに みかんが ここのつ あります。","箱子裡有九個橘子。","There are nine mandarins in the box."],
  ["こちら","こちらは田中さんです。日本語の先生です。","こちらは たなかさんです。にほんごの せんせいです。","這位是田中先生。他是日語老師。","This is Mr. Tanaka. He is a Japanese teacher."],
  ["こっち","駅はこっちです。一緒に行きましょう。","えきは こっちです。いっしょに いきましょう。","車站在這邊。我們一起去吧。","The station is this way. Let's go together."],
  ["この","この本は面白いです。毎晩少し読みます。","この ほんは おもしろいです。まいばん すこし よみます。","這本書很有趣。我每天晚上讀一點。","This book is interesting. I read a little every night."]
  ];
  return{
    schemaVersion:'0.1',
    batchId:"N5-B021",
    sentences:raw.map((x,i)=>({
      id:'S'+String(546+i).padStart(6,'0'),
      jlpt:'N5',
      japanese:x[1],
      kana:x[2],
      translations:{'zh-TW':x[3],en:x[4]},
      tags:['n5',"batch021"],
      status:'Reviewed',
      source,
      confidence:'High',
      grammarLinks:[]
    })),
    links:raw.map((x,i)=>({
      sentenceId:'S'+String(546+i).padStart(6,'0'),
      vocabularyId:'V'+String(546+i).padStart(6,'0'),
      role:'primary',
      surfaceForm:x[0]
    }))
  };
});
