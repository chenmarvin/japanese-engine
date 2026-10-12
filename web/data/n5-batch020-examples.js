(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports)module.exports=data;
  else root.JapaneseExampleBatch020=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source="Japanese Engine controlled N5 Batch 020 core examples; authored for the Engine and subject to content review.";
  const raw=[
  ["カップ","朝、カップでコーヒーを飲みます。","あさ、カップで コーヒーを のみます。","早上用杯子喝咖啡。","I drink coffee from a cup in the morning."],
  ["角","次の角を右に曲がってください。","つぎの かどを みぎに まがって ください。","請在下一個轉角右轉。","Please turn right at the next corner."],
  ["かばん","旅行のかばんはベッドの下にあります。","りょこうの かばんは ベッドの したに あります。","旅行用的包包在床下。","The travel bag is under the bed."],
  ["かぶり","今日は帽子をかぶります。外は暑いです。","きょうは ぼうしを かぶります。そとは あついです。","今天戴帽子。外面很熱。","I am wearing a hat today. It is hot outside."],
  ["カレー","この店のカレーは少し辛いです。","この みせの カレーは すこし からいです。","這家店的咖哩有點辣。","The curry at this restaurant is a little spicy."],
  ["カレンダー","カレンダーを見ます。会議は十日です。","カレンダーを みます。かいぎは とおかです。","我看月曆。會議是十號。","I check the calendar. The meeting is on the tenth."],
  ["黄色","黄色の線まで下がってください。","きいろの せんまで さがって ください。","請退到黃色線的位置。","Please step back to the yellow line."]
  ];
  return{
    schemaVersion:'0.1',
    batchId:"N5-B020",
    sentences:raw.map((x,i)=>({
      id:'S'+String(539+i).padStart(6,'0'),
      jlpt:'N5',
      japanese:x[1],
      kana:x[2],
      translations:{'zh-TW':x[3],en:x[4]},
      tags:['n5',"batch020"],
      status:'Reviewed',
      source,
      confidence:'High',
      grammarLinks:[]
    })),
    links:raw.map((x,i)=>({
      sentenceId:'S'+String(539+i).padStart(6,'0'),
      vocabularyId:'V'+String(539+i).padStart(6,'0'),
      role:'primary',
      surfaceForm:x[0]
    }))
  };
});
