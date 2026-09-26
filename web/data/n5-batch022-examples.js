(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports)module.exports=data;
  else root.JapaneseExampleBatch022=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source="Japanese Engine controlled N5 Batch 022 core examples.";
  const raw=[
  ["コピーする","会社でこの紙をコピーする。","かいしゃで この かみを コピーする。","在公司影印這張紙。","I copy this paper at the office."],
  ["これ","これは旅行で使う辞書です。","これは りょこうで つかう じしょです。","這是旅行時使用的字典。","This is a dictionary I use when traveling."],
  ["こんな","こんな小さいかばんを探しています。","こんな ちいさい かばんを さがして います。","我正在找這樣的小包包。","I am looking for a small bag like this."],
  ["さあ","さあ、行きましょう。","さあ、いきましょう。","那麼，走吧。","Well, let us go."],
  ["四","家族は四人です。","かぞくは よにんです。","家裡有四個人。","There are four people in my family."],
  ["しかし","この店は安いです。しかし、駅から遠いです。","この みせは やすいです。しかし、えきから とおいです。","這家店很便宜。但是離車站很遠。","This store is inexpensive. However, it is far from the station."],
  ["辞書","分からない言葉は辞書で調べます。","わからない ことばは じしょで しらべます。","不懂的詞用字典查。","I look up words I do not understand in a dictionary."],
  ["七","一週間は七日です。","いっしゅうかんは なのかです。","一星期有七天。","There are seven days in a week."],
  ["自分","ここに自分の名前と住所を書いてください。","ここに じぶんの なまえと じゅうしょを かいて ください。","請在這裡寫自己的姓名和地址。","Please write your name and address here."],
  ["じゃ","じゃ、また明日。","じゃ、また あした。","那麼，明天見。","Well then, see you tomorrow."],
  ["十","朝ご飯にいちごを十個食べました。","あさごはんに いちごを じゅっこ たべました。","早餐吃了十顆草莓。","I ate ten strawberries for breakfast."],
  ["授業","日本語の授業は九時に始まります。","にほんごの じゅぎょうは くじに はじまります。","日語課九點開始。","Japanese class starts at nine."]
  ];
  return{
    schemaVersion:'0.1',
    batchId:"N5-B022",
    sentences:raw.map((x,i)=>({
      id:'S'+String(561+i).padStart(6,'0'),
      jlpt:'N5',
      japanese:x[1],
      kana:x[2],
      translations:{'zh-TW':x[3],en:x[4]},
      tags:['n5',"batch022"],
      status:'Reviewed',
      source,
      confidence:'High',
      grammarLinks:[]
    })),
    links:raw.map((x,i)=>({
      sentenceId:'S'+String(561+i).padStart(6,'0'),
      vocabularyId:'V'+String(561+i).padStart(6,'0'),
      role:'primary',
      surfaceForm:x[0]
    }))
  };
});
