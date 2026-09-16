(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports) module.exports=data;
  else root.JapaneseVocabularyBatch003=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source='Japanese Engine N5 Batch 003; controlled curriculum candidate set; level is an Engine classification.';
  const raw=[
    ['V000076','N5','いつも','いつも','itsumo','ADV','總是；平常','always; usually','いつも',['frequency'],source],
    ['V000077','N5','よく','よく','yoku','ADV','常常；很好地','often; well','よく',['frequency','degree'],source],
    ['V000078','N5','時々','ときどき','tokidoki','ADV','有時','sometimes','時々',['frequency'],source],
    ['V000079','N5','あまり','あまり','amari','ADV','不太；不怎麼（常與否定搭配）','not very; not much (often with negative)','あまり',['degree'],source],
    ['V000080','N5','全然','ぜんぜん','zenzen','ADV','完全不；一點也不（初級常與否定搭配）','not at all (elementary use with negative)','全然',['degree'],source],
    ['V000081','N5','もう','もう','mou','ADV','已經；再','already; anymore','もう',['time'],source],
    ['V000082','N5','まだ','まだ','mada','ADV','還；尚未','still; not yet','まだ',['time'],source],
    ['V000083','N5','すぐ','すぐ','sugu','ADV','馬上；立刻','immediately; soon','すぐ',['time'],source],
    ['V000084','N5','一緒に','いっしょに','issho ni','ADV','一起','together','一緒に',['social'],source],
    ['V000085','N5','たくさん','たくさん','takusan','ADV','很多；大量','a lot; many','たくさん',['quantity'],source],
    ['V000086','N5','そして','そして','soshite','CONJ','然後；而且','and; and then','そして',['connection'],source],
    ['V000087','N5','でも','でも','demo','CONJ','但是；不過','but; however','でも',['contrast'],source],
    ['V000088','N5','それから','それから','sorekara','CONJ','然後；之後','and then; after that','それから',['sequence'],source],
    ['V000089','N5','だから','だから','dakara','CONJ','所以；因此','so; therefore','だから',['reason'],source],
    ['V000090','N5','けれども','けれども','keredomo','CONJ','但是；不過','but; although','けれども',['contrast'],source],
    ['V000091','N5','おはようございます','おはようございます','ohayou gozaimasu','EXP','早安','good morning','おはようございます',['greeting'],source],
    ['V000092','N5','こんにちは','こんにちは','konnichiwa','EXP','你好；午安','hello; good afternoon','こんにちは',['greeting'],source],
    ['V000093','N5','こんばんは','こんばんは','konbanwa','EXP','晚上好','good evening','こんばんは',['greeting'],source],
    ['V000094','N5','ありがとうございます','ありがとうございます','arigatou gozaimasu','EXP','謝謝','thank you','ありがとうございます',['greeting','politeness'],source],
    ['V000095','N5','すみません','すみません','sumimasen','EXP','不好意思；對不起；勞駕','excuse me; sorry','すみません',['politeness'],source],
    ['V000096','N5','ごめんなさい','ごめんなさい','gomennasai','EXP','對不起','I am sorry','ごめんなさい',['politeness'],source],
    ['V000097','N5','お願いします','おねがいします','onegai shimasu','EXP','拜託；麻煩您','please; I request it','お願いします',['politeness'],source],
    ['V000098','N5','いただきます','いただきます','itadakimasu','EXP','我要開動了（用餐前）','said before eating','いただきます',['food','culture'],source],
    ['V000099','N5','ごちそうさまでした','ごちそうさまでした','gochisousama deshita','EXP','多謝款待（用餐後）','thank you for the meal','ごちそうさまでした',['food','culture'],source],
    ['V000100','N5','また明日','またあした','mata ashita','EXP','明天見','see you tomorrow','また明日',['greeting','time'],source]
  ];
  const entries=raw.map(x=>({id:x[0],jlpt:x[1],japanese:x[2],kana:x[3],romaji:x[4],pos:x[5],meanings:{'zh-TW':x[6],en:x[7]},baseForm:x[8],tags:x[9],status:'New',source:x[10],confidence:'High'}));
  return {batch:'003',entries};
});
