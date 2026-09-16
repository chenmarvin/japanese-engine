(function(root,factory){
  const batch=factory();
  if(typeof module==='object'&&module.exports) module.exports=batch;
  else root.JapaneseVocabularyBatch002=batch;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source='Japanese Engine N5 Batch 002; curriculum candidate cross-check against established N5 study references; level is an Engine classification.';
  const raw=[
    ['V000051','大きい','おおきい','ookii','A-i','大的','big; large',['size']],
    ['V000052','小さい','ちいさい','chiisai','A-i','小的','small; little',['size']],
    ['V000053','新しい','あたらしい','atarashii','A-i','新的','new',['quality']],
    ['V000054','古い','ふるい','furui','A-i','舊的；老的','old',['quality']],
    ['V000055','高い','たかい','takai','A-i','高的；昂貴的','high; tall; expensive',['size','price']],
    ['V000056','安い','やすい','yasui','A-i','便宜的','cheap; inexpensive',['price']],
    ['V000057','暑い','あつい','atsui','A-i','炎熱的（天氣）','hot (weather)',['weather']],
    ['V000058','寒い','さむい','samui','A-i','寒冷的','cold (weather)',['weather']],
    ['V000059','熱い','あつい','atsui','A-i','熱的（物體）','hot (object)',['temperature']],
    ['V000060','冷たい','つめたい','tsumetai','A-i','冰冷的','cold; chilly (to touch)',['temperature']],
    ['V000061','近い','ちかい','chikai','A-i','近的','near; close',['distance']],
    ['V000062','遠い','とおい','tooi','A-i','遠的','far; distant',['distance']],
    ['V000063','長い','ながい','nagai','A-i','長的','long',['size']],
    ['V000064','短い','みじかい','mijikai','A-i','短的','short',['size']],
    ['V000065','おいしい','おいしい','oishii','A-i','好吃的；美味的','delicious; tasty',['food','quality']],
    ['V000066','静か','しずか','shizuka','A-na','安靜的','quiet',['quality']],
    ['V000067','元気','げんき','genki','A-na','有精神的；健康的','healthy; energetic; well',['condition']],
    ['V000068','好き','すき','suki','A-na','喜歡的','liked; fond of',['preference']],
    ['V000069','嫌い','きらい','kirai','A-na','討厭的；不喜歡的','disliked; not fond of',['preference']],
    ['V000070','上手','じょうず','jouzu','A-na','擅長的','skillful; good at',['ability']],
    ['V000071','下手','へた','heta','A-na','不擅長的','unskillful; poor at',['ability']],
    ['V000072','便利','べんり','benri','A-na','方便的','convenient',['quality']],
    ['V000073','有名','ゆうめい','yuumei','A-na','有名的','famous',['quality']],
    ['V000074','きれい','きれい','kirei','A-na','漂亮的；乾淨的','beautiful; clean',['quality']],
    ['V000075','大丈夫','だいじょうぶ','daijoubu','A-na','沒問題的；不要緊的','all right; okay',['condition']]
  ];
  const entries=raw.map(x=>({id:x[0],jlpt:'N5',japanese:x[1],kana:x[2],romaji:x[3],pos:x[4],meanings:{'zh-TW':x[5],en:x[6]},baseForm:x[1],tags:x[7],status:'New',source,confidence:'High'}));
  return {batchId:'N5-B002',entries};
});
