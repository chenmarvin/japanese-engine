(function(root,factory){const d=factory(typeof module==='object'&&module.exports?require('./n4-batch003.js'):root.JapaneseN4Batch003);if(typeof module==='object'&&module.exports)module.exports=d;else root.JapaneseN4Examples003Reviewed002=d;})(typeof globalThis!=='undefined'?globalThis:this,function(b){
const rows=[
['飛行場','飛行場までバスで行きました。','ひこうじょうまでバスでいきました。','搭公車去了機場。','I went to the airport by bus.'],
['久しぶり','久しぶりに大学の友達に会いました。','ひさしぶりにだいがくのともだちにあいました。','好久不見地見到了大學朋友。','I met a university friend for the first time in a long while.'],
['美術館','午後は美術館で絵を見ました。','ごごはびじゅつかんでえをみました。','下午在美術館看了畫。','I looked at paintings at the art museum in the afternoon.'],
['非常に','この問題は非常に重要です。','このもんだいはひじょうにじゅうようです。','這個問題非常重要。','This issue is extremely important.'],
['びっくりする','突然大きな音がして、びっくりしました。','とつぜんおおきなおとがして、びっくりしました。','突然出現很大的聲音，嚇了一跳。','A sudden loud noise surprised me.'],
['引っ越す','来月、大阪へ引っ越します。','らいげつ、おおさかへひっこします。','下個月要搬到大阪。','I will move to Osaka next month.'],
['必要','旅行にはパスポートが必要です。','りょこうにはパスポートがひつようです。','旅行需要護照。','A passport is necessary for the trip.'],
['ひどい','昨日はひどい雨でした。','きのうはひどいあめでした。','昨天雨下得很大。','The rain was terrible yesterday.'],
['開く','来週、駅の近くで会議を開きます。','らいしゅう、えきのちかくでかいぎをひらきます。','下週在車站附近舉行會議。','We will hold a meeting near the station next week.'],
['ビル','会社はあの高いビルの中にあります。','かいしゃはあのたかいビルのなかにあります。','公司在那棟高樓裡。','The company is in that tall building.'],
['昼間','昼間は仕事をして、夜は勉強します。','ひるまはしごとをして、よるはべんきょうします。','白天工作，晚上讀書。','I work during the day and study at night.'],
['昼休み','昼休みに同僚と食事しました。','ひるやすみにどうりょうとしょくじしました。','午休時和同事吃了飯。','I had lunch with a coworker during the lunch break.'],
['拾う','道で財布を拾いました。','みちでさいふをひろいました。','在路上撿到了一個錢包。','I picked up a wallet on the street.'],
['ファックス','会社にファックスを送りました。','かいしゃにファックスをおくりました。','傳了一份傳真到公司。','I sent a fax to the company.'],
['増える','この町では外国人が増えています。','このまちではがいこくじんがふえています。','這個城鎮的外國人正在增加。','The number of foreigners in this town is increasing.'],
['深い','この湖はとても深いです。','このみずうみはとてもふかいです。','這個湖很深。','This lake is very deep.'],
['複雑','この機械の使い方は少し複雑です。','このきかいのつかいかたはすこしふくざつです。','這台機器的使用方法有點複雜。','This machine is a little complicated to use.'],
['復習','授業のあとで文法を復習します。','じゅぎょうのあとでぶんぽうをふくしゅうします。','下課後複習文法。','I review grammar after class.'],
['部長','部長は午後の会議に出席します。','ぶちょうはごごのかいぎにしゅっせきします。','部長會出席下午的會議。','The department head will attend the afternoon meeting.'],
['普通','この駅には普通電車だけ止まります。','このえきにはふつうでんしゃだけとまります。','這個車站只有普通列車停靠。','Only local trains stop at this station.'],
['ぶどう','秋になるとぶどうをよく食べます。','あきになるとぶどうをよくたべます。','到了秋天常吃葡萄。','I often eat grapes when autumn comes.'],
['太る','甘い物を食べすぎると太ります。','あまいものをたべすぎるとふとります。','甜食吃太多會變胖。','You gain weight if you eat too many sweets.'],
['布団','寝る前に布団を敷きます。','ねるまえにふとんをしきます。','睡前鋪棉被。','I lay out the futon before going to bed.'],
['舟','小さな舟で川を渡りました。','ちいさなふねでかわをわたりました。','搭小船過了河。','I crossed the river in a small boat.'],
['不便','この町は電車が少なくて不便です。','このまちはでんしゃがすくなくてふべんです。','這個城鎮電車很少，不方便。','This town is inconvenient because there are few trains.'],
['踏む','電車の中で足を踏まれました。','でんしゃのなかであしをふまれました。','在電車裡腳被踩到了。','Someone stepped on my foot on the train.'],
['降り出す','駅に着く前に雨が降り出しました。','えきにつくまえにあめがふりだしました。','到車站前開始下雨了。','It started to rain before I reached the station.'],
['プレゼント','友達から誕生日のプレゼントをもらいました。','ともだちからたんじょうびのプレゼントをもらいました。','從朋友那裡收到生日禮物。','I received a birthday present from a friend.'],
['文化','大学で日本の文化を勉強しています。','だいがくでにほんのぶんかをべんきょうしています。','在大學學習日本文化。','I study Japanese culture at university.'],
['文学','姉は大学で日本文学を勉強しています。','あねはだいがくでにほんぶんがくをべんきょうしています。','姊姊在大學學日本文學。','My older sister studies Japanese literature at university.'],
['文法','この文法はまだよく分かりません。','このぶんぽうはまだよくわかりません。','這個文法我還不太懂。','I still do not understand this grammar very well.'],
['別','これは私のとは別のかばんです。','これはわたしのとはべつのかばんです。','這是和我的不同的包包。','This is a different bag from mine.'],
['ベル','ベルが鳴ったら教室に入ってください。','ベルがなったらきょうしつにはいってください。','鈴響後請進教室。','Please enter the classroom when the bell rings.'],
['変','今日は田中さんの様子が少し変です。','きょうはたなかさんのようすがすこしへんです。','今天田中先生的樣子有點奇怪。','Mr. Tanaka seems a little strange today.'],
['返事','メールを読んだら返事をください。','メールをよんだらへんじをください。','看完郵件後請回覆。','Please reply after you read the email.'],
['貿易','父は外国との貿易の仕事をしています。','ちちはがいこくとのぼうえきのしごとをしています。','爸爸從事和外國貿易相關的工作。','My father works in international trade.'],
['放送する','その試合は今夜テレビで放送します。','そのしあいはこんやテレビでほうそうします。','那場比賽今晚會在電視播出。','They will broadcast the game on television tonight.'],
['法律','外国へ行く前に、その国の法律を調べました。','がいこくへいくまえに、そのくにのほうりつをしらべました。','去國外之前，查了那個國家的法律。','Before going abroad, I checked the laws of that country.'],
['僕','僕は来年日本へ留学します。','ぼくはらいねんにほんへりゅうがくします。','我明年要去日本留學。','I will study abroad in Japan next year.'],
['星','今夜は空に星がたくさん見えます。','こんやはそらにほしがたくさんみえます。','今晚天空中可以看到很多星星。','Many stars are visible in the sky tonight.']
];
const vocab=b.entries.slice(40,80);if(rows.length!==40)throw new Error('Slice 002 must contain exactly 40 reviewed rows');
const sentences=vocab.map((v,i)=>{const x=rows[i];if(x[0]!==v.japanese)throw new Error('Reviewed example order mismatch for '+v.id+' expected '+v.japanese+' got '+x[0]);return Object.freeze({id:'S'+String(1041+i).padStart(6,'0'),jlpt:'N4',japanese:x[1],kana:x[2],translations:Object.freeze({'zh-TW':x[3],en:x[4]}),tags:Object.freeze(['n4','contextual','batch003','slice002']),status:'Reviewed',source:'Japanese Engine v0.35 contextual Core Example linguistic review slice 002.',confidence:'High',grammarLinks:Object.freeze([])})});
const links=vocab.map((v,i)=>Object.freeze({sentenceId:'S'+String(1041+i).padStart(6,'0'),vocabularyId:v.id,role:'primary',surfaceForm:v.japanese}));
return Object.freeze({schemaVersion:'0.3',batchId:'N4-B003-EXAMPLES-REVIEWED-002',sentences:Object.freeze(sentences),links:Object.freeze(links)});
});