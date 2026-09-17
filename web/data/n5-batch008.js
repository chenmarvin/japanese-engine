(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseVocabularyBatch008=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const source='Japanese Engine N5 Batch 008; promoted from N5 Candidate Batch 001 after deterministic missing-key reconciliation and N5-REVIEW-001 acceptance.';
const raw=[
['V000201','浴びる','あびる','abiru','V2','淋浴；沖洗','bathe; shower',['action','daily-life'],'N5C000051'],
['V000202','危ない','あぶない','abunai','A-i','危險的','dangerous',['quality','safety'],'N5C000052'],
['V000203','あげる','あげる','ageru','V2','給；舉起','give; raise',['action'],'N5C000053'],
['V000204','赤い','あかい','akai','A-i','紅色的','red',['color'],'N5C000054'],
['V000205','明るい','あかるい','akarui','A-i','明亮的','bright',['quality'],'N5C000055'],
['V000206','開ける','あける','akeru','V2','打開','open',['action'],'N5C000056'],
['V000207','甘い','あまい','amai','A-i','甜的','sweet',['food','quality'],'N5C000058'],
['V000208','雨','あめ','ame','N','雨','rain',['weather'],'N5C000059'],
['V000209','あなた','あなた','anata','N','你','you',['person'],'N5C000060'],
['V000210','青い','あおい','aoi','A-i','藍色的；青色的','blue; greenish blue',['color'],'N5C000061'],
['V000211','洗う','あらう','arau','V1','洗','wash',['action','daily-life'],'N5C000062'],
['V000212','ある','ある','aru','V1','有；存在（無生命）','exist; have (inanimate)',['existence'],'N5C000063'],
['V000213','歩く','あるく','aruku','V1','走路；步行','walk',['action','transport'],'N5C000064'],
['V000214','朝ご飯','あさごはん','asagohan','N','早餐','breakfast',['food','time'],'N5C000066'],
['V000215','明後日','あさって','asatte','N','後天','day after tomorrow',['time'],'N5C000067'],
['V000216','足','あし','ashi','N','腳；腿','foot; leg',['body'],'N5C000068'],
['V000217','あそこ','あそこ','asoko','N','那裡','over there',['place'],'N5C000070'],
['V000218','頭','あたま','atama','N','頭','head',['body'],'N5C000071'],
['V000219','暖かい','あたたかい','atatakai','A-i','溫暖的','warm',['temperature','weather'],'N5C000072'],
['V000220','後','あと','ato','N','之後；後面','after; behind',['time','position'],'N5C000073'],
['V000221','厚い','あつい','atsui','A-i','厚的','thick',['quality','size'],'N5C000074'],
['V000222','会う','あう','au','V1','見面；遇見','meet',['action','social'],'N5C000075'],
['V000223','晩ご飯','ばんごはん','bangohan','N','晚餐','dinner',['food','time'],'N5C000076'],
['V000224','番号','ばんごう','bangou','N','號碼','number',['daily-life'],'N5C000077'],
['V000225','帽子','ぼうし','boushi','N','帽子','hat',['clothing'],'N5C000078'],
['V000226','病気','びょうき','byouki','N','疾病；生病','illness; sickness',['health'],'N5C000079'],
['V000227','外国','がいこく','gaikoku','N','外國','foreign country',['place'],'N5C000080'],
['V000228','外国人','がいこくじん','gaikokujin','N','外國人','foreigner',['person'],'N5C000081'],
['V000229','牛乳','ぎゅうにゅう','gyuunyuu','N','牛奶','milk',['food','drink'],'N5C000083'],
['V000230','歯','は','ha','N','牙齒','tooth; teeth',['body'],'N5C000086'],
['V000231','入る','はいる','hairu','V1','進入','enter',['action'],'N5C000087'],
['V000232','始まる','はじまる','hajimaru','V1','開始','begin; start',['action','time'],'N5C000088'],
['V000233','箱','はこ','hako','N','箱子','box',['object'],'N5C000089']
];
return{batchId:'N5-B008',entries:raw.map(x=>({id:x[0],jlpt:'N5',japanese:x[1],kana:x[2],romaji:x[3],pos:x[4],meanings:{'zh-TW':x[5],en:x[6]},baseForm:x[1],tags:x[7],status:'New',source,confidence:'High',candidateRef:x[8],reviewRef:'N5-REVIEW-001'}))};
});