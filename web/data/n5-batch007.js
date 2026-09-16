(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.JapaneseVocabularyBatch007=data;})(typeof globalThis!=='undefined'?globalThis:this,function(){
const source='Japanese Engine N5 Batch 007; candidate cross-check: Tanos N5 vocabulary and JapaneseTest4You N5 vocabulary study references; level is an Engine curriculum classification.';
const raw=[
['V000176','貸す','かす','kasu','V1','借出；借給','lend',['action','daily-life']],
['V000177','借りる','かりる','kariru','V2','借入；借用','borrow',['action','daily-life']],
['V000178','返す','かえす','kaesu','V1','歸還；還回','return; give back',['action','daily-life']],
['V000179','入れる','いれる','ireru','V2','放入；加入','put in',['action']],
['V000180','出す','だす','dasu','V1','拿出；提出；寄出','take out; submit; send',['action']],
['V000181','付ける','つける','tsukeru','V2','打開（電器）；附上','turn on; attach',['action','daily-life']],
['V000182','消す','けす','kesu','V1','關掉；擦掉','turn off; erase',['action','daily-life']],
['V000183','買い物','かいもの','kaimono','N','購物','shopping',['shopping','daily-life']],
['V000184','食べ物','たべもの','tabemono','N','食物','food',['food']],
['V000185','飲み物','のみもの','nomimono','N','飲料','drink; beverage',['food','drink']],
['V000186','お金','おかね','okane','N','錢','money',['money','daily-life']],
['V000187','円','えん','en','N','日圓；圓','yen',['money']],
['V000188','切符','きっぷ','kippu','N','票；車票','ticket',['transport','daily-life']],
['V000189','飛行機','ひこうき','hikouki','N','飛機','airplane',['transport']],
['V000190','バス','ばす','basu','N','公車；巴士','bus',['transport']],
['V000191','地下鉄','ちかてつ','chikatetsu','N','地下鐵','subway',['transport']],
['V000192','春','はる','haru','N','春天','spring',['time','season']],
['V000193','夏','なつ','natsu','N','夏天','summer',['time','season']],
['V000194','秋','あき','aki','N','秋天','autumn; fall',['time','season']],
['V000195','冬','ふゆ','fuyu','N','冬天','winter',['time','season']],
['V000196','月曜日','げつようび','getsuyoubi','N','星期一','Monday',['time','weekday']],
['V000197','火曜日','かようび','kayoubi','N','星期二','Tuesday',['time','weekday']],
['V000198','水曜日','すいようび','suiyoubi','N','星期三','Wednesday',['time','weekday']],
['V000199','木曜日','もくようび','mokuyoubi','N','星期四','Thursday',['time','weekday']],
['V000200','金曜日','きんようび','kinyoubi','N','星期五','Friday',['time','weekday']]
];return{batchId:'N5-B007',entries:raw.map(x=>({id:x[0],jlpt:'N5',japanese:x[1],kana:x[2],romaji:x[3],pos:x[4],meanings:{'zh-TW':x[5],en:x[6]},baseForm:x[1],tags:x[7],status:'New',source,confidence:'High'}))};});