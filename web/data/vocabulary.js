(function(root,factory){
  const data=factory();
  if(typeof module==='object'&&module.exports) module.exports=data;
  else root.JapaneseVocabulary=data;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const schemaVersion='0.2';
  const curriculumNote='JLPT levels are Japanese Engine curriculum classifications, not an official JLPT vocabulary list.';
  const sourceSeed='Japanese Engine v0.1 engineering seed set';
  const sourceN5='Japanese Engine N5 Batch 001; candidate cross-check: Tanos N5 and JapaneseTest4You N5 study lists; level is an Engine classification.';
  const raw=[
    ['V000001','N5','食べる','たべる','taberu','V2','吃','eat','食べる',['action','food'],sourceSeed],
    ['V000002','N5','見る','みる','miru','V2','看','see; watch','見る',['action','perception'],sourceSeed],
    ['V000003','N5','起きる','おきる','okiru','V2','起床','wake up; get up','起きる',['daily-life'],sourceSeed],
    ['V000004','N5','寝る','ねる','neru','V2','睡覺','sleep; go to bed','寝る',['daily-life'],sourceSeed],
    ['V000005','N5','飲む','のむ','nomu','V1','喝','drink','飲む',['action','food'],sourceSeed],
    ['V000006','N5','話す','はなす','hanasu','V1','說；說話','speak; talk','話す',['communication'],sourceSeed],
    ['V000007','N5','書く','かく','kaku','V1','寫','write','書く',['communication'],sourceSeed],
    ['V000008','N5','聞く','きく','kiku','V1','聽；詢問','listen; hear; ask','聞く',['communication','perception'],sourceSeed],
    ['V000009','N5','読む','よむ','yomu','V1','閱讀','read','読む',['communication'],sourceSeed],
    ['V000010','N5','買う','かう','kau','V1','買','buy','買う',['shopping'],sourceSeed],
    ['V000011','N5','待つ','まつ','matsu','V1','等待','wait','待つ',['action'],sourceSeed],
    ['V000012','N5','取る','とる','toru','V1','拿；取得','take; get','取る',['action'],sourceSeed],
    ['V000013','N5','遊ぶ','あそぶ','asobu','V1','玩；遊玩','play','遊ぶ',['activity'],sourceSeed],
    ['V000014','N5','死ぬ','しぬ','shinu','V1','死','die','死ぬ',['life'],sourceSeed],
    ['V000015','N5','泳ぐ','およぐ','oyogu','V1','游泳','swim','泳ぐ',['activity'],sourceSeed],
    ['V000016','N5','行く','いく','iku','V1','去','go','行く',['movement'],sourceSeed],
    ['V000017','N5','帰る','かえる','kaeru','V1','回去；回家','return; go home','帰る',['movement'],sourceSeed],
    ['V000018','N5','する','する','suru','V3','做','do','する',['action','irregular'],sourceSeed],
    ['V000019','N5','来る','くる','kuru','V3','來','come','来る',['movement','irregular'],sourceSeed],
    ['V000020','N5','勉強する','べんきょうする','benkyou suru','V3','學習','study','勉強する',['education','suru-verb'],sourceSeed],
    ['V000021','N5','人','ひと','hito','N','人','person; people','人',['people'],sourceN5],
    ['V000022','N5','家族','かぞく','kazoku','N','家人；家庭','family','家族',['people','family'],sourceN5],
    ['V000023','N5','父','ちち','chichi','N','父親；爸爸（自己的）','father; my father','父',['family'],sourceN5],
    ['V000024','N5','母','はは','haha','N','母親；媽媽（自己的）','mother; my mother','母',['family'],sourceN5],
    ['V000025','N5','兄','あに','ani','N','哥哥（自己的）','older brother; my older brother','兄',['family'],sourceN5],
    ['V000026','N5','姉','あね','ane','N','姊姊（自己的）','older sister; my older sister','姉',['family'],sourceN5],
    ['V000027','N5','弟','おとうと','otouto','N','弟弟','younger brother','弟',['family'],sourceN5],
    ['V000028','N5','妹','いもうと','imouto','N','妹妹','younger sister','妹',['family'],sourceN5],
    ['V000029','N5','先生','せんせい','sensei','N','老師；先生','teacher','先生',['people','education'],sourceN5],
    ['V000030','N5','学生','がくせい','gakusei','N','學生','student','学生',['people','education'],sourceN5],
    ['V000031','N5','学校','がっこう','gakkou','N','學校','school','学校',['education','place'],sourceN5],
    ['V000032','N5','大学','だいがく','daigaku','N','大學','university; college','大学',['education','place'],sourceN5],
    ['V000033','N5','会社','かいしゃ','kaisha','N','公司','company','会社',['work'],sourceN5],
    ['V000034','N5','仕事','しごと','shigoto','N','工作','work; job','仕事',['work'],sourceN5],
    ['V000035','N5','本','ほん','hon','N','書；書本','book','本',['object','education'],sourceN5],
    ['V000036','N5','駅','えき','eki','N','車站','station','駅',['place','transport'],sourceN5],
    ['V000037','N5','電車','でんしゃ','densha','N','電車','train','電車',['transport'],sourceN5],
    ['V000038','N5','自転車','じてんしゃ','jitensha','N','自行車','bicycle','自転車',['transport'],sourceN5],
    ['V000039','N5','車','くるま','kuruma','N','汽車；車','car; vehicle','車',['transport'],sourceN5],
    ['V000040','N5','病院','びょういん','byouin','N','醫院','hospital','病院',['place'],sourceN5],
    ['V000041','N5','家','いえ','ie','N','家；房子','house; home','家',['home','place'],sourceN5],
    ['V000042','N5','部屋','へや','heya','N','房間','room','部屋',['home','place'],sourceN5],
    ['V000043','N5','水','みず','mizu','N','水','water','水',['food','drink'],sourceN5],
    ['V000044','N5','ご飯','ごはん','gohan','N','飯；餐','cooked rice; meal','ご飯',['food'],sourceN5],
    ['V000045','N5','お茶','おちゃ','ocha','N','茶','tea','お茶',['food','drink'],sourceN5],
    ['V000046','N5','犬','いぬ','inu','N','狗','dog','犬',['animal'],sourceN5],
    ['V000047','N5','猫','ねこ','neko','N','貓','cat','猫',['animal'],sourceN5],
    ['V000048','N5','魚','さかな','sakana','N','魚','fish','魚',['animal','food'],sourceN5],
    ['V000049','N5','花','はな','hana','N','花','flower','花',['nature'],sourceN5],
    ['V000050','N5','手','て','te','N','手','hand','手',['body'],sourceN5]
  ];
  const entries=raw.map(x=>({id:x[0],jlpt:x[1],japanese:x[2],kana:x[3],romaji:x[4],pos:x[5],meanings:{'zh-TW':x[6],en:x[7]},baseForm:x[8],tags:x[9],status:'New',source:x[10],confidence:'High'}));
  return {schemaVersion,curriculumNote,entries};
});
