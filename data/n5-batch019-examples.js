(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports)module.exports=data;
  else root.JapaneseExampleBatch019=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source="Japanese Engine controlled N5 Batch 019 core examples; authored for the Engine and subject to content review.";
  const raw=[
  ["お酒","父は晩ご飯のとき、少しお酒を飲みます。","ちちは ばんごはんの とき、すこし おさけを のみます。","爸爸晚餐時喝一點酒。","My father drinks a little alcohol with dinner."],
  ["おじいさん","おじいさんは七十歳ですが、元気です。","おじいさんは ななじゅっさいですが、げんきです。","爺爺七十歲，但很有精神。","My grandfather is seventy years old and is doing well."],
  ["おじさん","あの人は私のおじさんです。","あの ひとは わたしの おじさんです。","那個人是我的叔叔。","That man is my uncle."],
  ["おばあさん","おばあさんは家にいます。毎週電話します。","おばあさんは いえに います。まいしゅう でんわします。","奶奶在家。我每週打電話給她。","My grandmother is at home. I call her every week."],
  ["おばさん","あの人は私のおばさんです。","あの ひとは わたしの おばさんです。","那個人是我的阿姨。","That woman is my aunt."],
  ["お風呂","毎晩、寝る前にお風呂に入ります。","まいばん、ねる まえに おふろに はいります。","每天晚上睡覺前洗澡。","I take a bath every night before going to bed."],
  ["お弁当","昼休みに公園でお弁当を食べます。","ひるやすみに こうえんで おべんとうを たべます。","午休時在公園吃便當。","I eat my boxed lunch in the park during lunch break."],
  ["覚え","毎日、漢字を五つ覚えます。","まいにち、かんじを いつつ おぼえます。","每天記五個漢字。","I learn five kanji every day."],
  ["かかり","家から駅まで十分かかります。","いえから えきまで じゅっぷん かかります。","從家到車站要十分鐘。","It takes ten minutes from my home to the station."],
  ["かぎ","家のかぎはかばんの中にあります。","いえの かぎは かばんの なかに あります。","家裡的鑰匙在包包裡。","My house key is in my bag."],
  ["かけ","毎晩、家族に電話をかけます。","まいばん、かぞくに でんわを かけます。","每天晚上打電話給家人。","I call my family every evening."]
  ];
  return{
    schemaVersion:'0.1',
    batchId:"N5-B019",
    sentences:raw.map((x,i)=>({
      id:'S'+String(528+i).padStart(6,'0'),
      jlpt:'N5',
      japanese:x[1],
      kana:x[2],
      translations:{'zh-TW':x[3],en:x[4]},
      tags:['n5',"batch019"],
      status:'Reviewed',
      source,
      confidence:'High',
      grammarLinks:[]
    })),
    links:raw.map((x,i)=>({
      sentenceId:'S'+String(528+i).padStart(6,'0'),
      vocabularyId:'V'+String(528+i).padStart(6,'0'),
      role:'primary',
      surfaceForm:x[0]
    }))
  };
});
