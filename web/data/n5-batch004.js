(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports) module.exports=data;
  else root.JapaneseVocabularyBatch004=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const source='Japanese Engine N5 Batch 004; candidate cross-check: Tanos N5 vocabulary and JapaneseTest4You N5 vocabulary study references; level is an Engine curriculum classification.';
  const raw=[
    ['V000101','今日','きょう','kyou','N','今天','today',['time']],
    ['V000102','明日','あした','ashita','N','明天','tomorrow',['time']],
    ['V000103','昨日','きのう','kinou','N','昨天','yesterday',['time']],
    ['V000104','朝','あさ','asa','N','早上；早晨','morning',['time']],
    ['V000105','昼','ひる','hiru','N','白天；中午','daytime; noon',['time']],
    ['V000106','夜','よる','yoru','N','晚上；夜晚','night; evening',['time']],
    ['V000107','時間','じかん','jikan','N','時間；小時','time; hours',['time']],
    ['V000108','友達','ともだち','tomodachi','N','朋友','friend',['people','social']],
    ['V000109','男','おとこ','otoko','N','男人；男性','man; male',['people']],
    ['V000110','女','おんな','onna','N','女人；女性','woman; female',['people']],
    ['V000111','子供','こども','kodomo','N','孩子；兒童','child',['people','family']],
    ['V000112','店','みせ','mise','N','店；商店','shop; store',['place']],
    ['V000113','銀行','ぎんこう','ginkou','N','銀行','bank',['place']],
    ['V000114','郵便局','ゆうびんきょく','yuubinkyoku','N','郵局','post office',['place']],
    ['V000115','図書館','としょかん','toshokan','N','圖書館','library',['place']],
    ['V000116','電話','でんわ','denwa','N','電話','telephone; phone',['communication','object']],
    ['V000117','時計','とけい','tokei','N','時鐘；手錶','clock; watch',['object','time']],
    ['V000118','傘','かさ','kasa','N','雨傘','umbrella',['object']],
    ['V000119','靴','くつ','kutsu','N','鞋子','shoes',['clothing']],
    ['V000120','服','ふく','fuku','N','衣服','clothes',['clothing']],
    ['V000121','会う','あう','au','V1','見面；遇見','meet',['social','action']],
    ['V000122','歩く','あるく','aruku','V1','走路；步行','walk',['movement']],
    ['V000123','働く','はたらく','hataraku','V1','工作','work',['work','action']],
    ['V000124','使う','つかう','tsukau','V1','使用','use',['action']],
    ['V000125','開ける','あける','akeru','V2','打開','open',['action']]
  ];
  const entries=raw.map(x=>({id:x[0],jlpt:'N5',japanese:x[1],kana:x[2],romaji:x[3],pos:x[4],meanings:{'zh-TW':x[5],en:x[6]},baseForm:x[1],tags:x[7],status:'New',source,confidence:'High'}));
  return {batchId:'N5-B004',entries};
});
