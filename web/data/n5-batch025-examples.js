(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports)module.exports=data;
  else root.JapaneseExampleBatch025=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source="Japanese Engine controlled N5 Batch 025 core examples.";
  const raw=[
  ["では","では、今日の授業を始めます。","では、きょうの じゅぎょうを はじめます。","那麼，開始今天的課程。","Well then, let's begin today's lesson."],
  ["どう","この料理はどうですか。辛いですか。","この りょうりは どうですか。からいですか。","這道料理怎麼樣？辣嗎？","How is this dish? Is it spicy?"],
  ["どうして","どうして今日は学校を休みますか。","どうして きょうは がっこうを やすみますか。","今天為什麼不上學？","Why are you absent from school today?"],
  ["どうぞ","どうぞ、入ってください。","どうぞ、はいって ください。","請進。","Please come in."],
  ["どうも","どうもありがとうございます。","どうも ありがとうございます。","非常感謝。","Thank you very much."],
  ["どこ","すみません、駅はどこですか。","すみません、えきは どこですか。","不好意思，車站在哪裡？","Excuse me, where is the station?"],
  ["どちら","すみません、駅はどちらですか。","すみません、えきは どちらですか。","不好意思，請問車站在哪個方向？","Excuse me, which way is the station?"]
  ];
  return{
    schemaVersion:'0.1',
    batchId:"N5-B025",
    sentences:raw.map((x,i)=>({
      id:'S'+String(594+i).padStart(6,'0'),
      jlpt:'N5',
      japanese:x[1],
      kana:x[2],
      translations:{'zh-TW':x[3],en:x[4]},
      tags:['n5',"batch025",'n5-cutoff'],
      status:'Reviewed',
      source,
      confidence:'High',
      grammarLinks:[]
    })),
    links:raw.map((x,i)=>({
      sentenceId:'S'+String(594+i).padStart(6,'0'),
      vocabularyId:'V'+String(594+i).padStart(6,'0'),
      role:'primary',
      surfaceForm:x[0]
    }))
  };
});
