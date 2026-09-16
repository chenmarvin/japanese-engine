(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports) module.exports=data;
  else root.JapaneseVocabulary=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const schemaVersion='0.2';
  const curriculumNote='JLPT levels are Japanese Engine curriculum classifications, not an official JLPT vocabulary list.';
  const entries=[
    ['V000001','N5','食べる','たべる','taberu','V2','吃','eat','食べる',['action','food']],
    ['V000002','N5','見る','みる','miru','V2','看','see; watch','見る',['action','perception']],
    ['V000003','N5','起きる','おきる','okiru','V2','起床','wake up; get up','起きる',['daily-life']],
    ['V000004','N5','寝る','ねる','neru','V2','睡覺','sleep; go to bed','寝る',['daily-life']],
    ['V000005','N5','飲む','のむ','nomu','V1','喝','drink','飲む',['action','food']],
    ['V000006','N5','話す','はなす','hanasu','V1','說；說話','speak; talk','話す',['communication']],
    ['V000007','N5','書く','かく','kaku','V1','寫','write','書く',['communication']],
    ['V000008','N5','聞く','きく','kiku','V1','聽；詢問','listen; hear; ask','聞く',['communication','perception']],
    ['V000009','N5','読む','よむ','yomu','V1','閱讀','read','読む',['communication']],
    ['V000010','N5','買う','かう','kau','V1','買','buy','買う',['shopping']],
    ['V000011','N5','待つ','まつ','matsu','V1','等待','wait','待つ',['action']],
    ['V000012','N5','取る','とる','toru','V1','拿；取得','take; get','取る',['action']],
    ['V000013','N5','遊ぶ','あそぶ','asobu','V1','玩；遊玩','play','遊ぶ',['activity']],
    ['V000014','N5','死ぬ','しぬ','shinu','V1','死','die','死ぬ',['life']],
    ['V000015','N5','泳ぐ','およぐ','oyogu','V1','游泳','swim','泳ぐ',['activity']],
    ['V000016','N5','行く','いく','iku','V1','去','go','行く',['movement']],
    ['V000017','N5','帰る','かえる','kaeru','V1','回去；回家','return; go home','帰る',['movement']],
    ['V000018','N5','する','する','suru','V3','做','do','する',['action','irregular']],
    ['V000019','N5','来る','くる','kuru','V3','來','come','来る',['movement','irregular']],
    ['V000020','N5','勉強する','べんきょうする','benkyou suru','V3','學習','study','勉強する',['education','suru-verb']]
  ].map(x=>({id:x[0],jlpt:x[1],japanese:x[2],kana:x[3],romaji:x[4],pos:x[5],meanings:{'zh-TW':x[6],en:x[7]},baseForm:x[8],tags:x[9],status:'New',source:'Japanese Engine v0.1 engineering seed set',confidence:'High'}));
  return {schemaVersion,curriculumNote,entries};
});
