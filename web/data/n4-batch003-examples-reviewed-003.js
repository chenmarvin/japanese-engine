(function(root,factory){const d=factory(typeof module==='object'&&module.exports?require('./n4-batch003.js'):root.JapaneseN4Batch003,typeof module==='object'&&module.exports?require('./v190-zh-tw-corrections.js'):root.JapaneseV190ZhTwCorrections);if(typeof module==='object'&&module.exports)module.exports=d;else root.JapaneseN4Examples003Reviewed003=d;})(typeof globalThis!=='undefined'?globalThis:this,function(b,fix){
const rows=[
['ほとんど','宿題はほとんど終わりました。','しゅくだいはほとんどおわりました。','作業幾乎都做完了。','I have finished almost all of my homework.'],
['ほめる','先生は私の作文をほめてくれました。','せんせいはわたしのさくぶんをほめてくれました。','老師稱讚了我的作文。','My teacher praised my composition.'],
['翻訳','この本の英語の翻訳を読みました。','このほんのえいごのほんやくをよみました。','讀了這本書的英文翻譯。','I read the English translation of this book.'],
['参る','明日の午後、そちらへ参ります。','あしたのごご、そちらへまいります。','明天下午我會前往您那裡。','I will come to your place tomorrow afternoon.'],
['負ける','昨日の試合で相手に負けました。','きのうのしあいであいてにまけました。','昨天的比賽輸給了對手。','We lost to our opponent in yesterday’s game.'],
['まじめ','彼はとてもまじめな学生です。','かれはとてもまじめながくせいです。','他是非常認真的學生。','He is a very serious student.'],
['まず','まず名前を書いてください。','まずなまえをかいてください。','請先寫名字。','First, please write your name.'],
['または','電車またはバスで来てください。','でんしゃまたはバスできてください。','請搭電車或公車來。','Please come by train or bus.'],
['間違える','電話番号を間違えました。','でんわばんごうをまちがえました。','弄錯電話號碼了。','I got the telephone number wrong.'],
['間に合う','急げば九時の電車に間に合います。','いそげばくじのでんしゃにまにあいます。','如果快一點，就趕得上九點的電車。','If we hurry, we will be in time for the nine o’clock train.'],
['周り','学校の周りには店がたくさんあります。','がっこうのまわりにはみせがたくさんあります。','學校周圍有很多商店。','There are many shops around the school.'],
['回る','一日で町の名所を回りました。','いちにちでまちのめいしょをまわりました。','一天內走訪了城裡的景點。','I went around the town’s sights in one day.'],
['漫画','弟は日本の漫画をよく読みます。','おとうとはにほんのまんがをよくよみます。','弟弟常看日本漫畫。','My younger brother often reads Japanese comics.'],
['真中','部屋の真中に大きな机があります。','へやのまんなかにおおきなつくえがあります。','房間中央有一張大桌子。','There is a large desk in the middle of the room.'],
['見える','ここから富士山がよく見えます。','ここからふじさんがよくみえます。','從這裡可以清楚看到富士山。','Mount Fuji is clearly visible from here.'],
['湖','夏休みに家族と湖へ行きました。','なつやすみにかぞくとみずうみへいきました。','暑假和家人去了湖邊。','I went to a lake with my family during summer vacation.'],
['味噌','この料理には味噌を使います。','このりょうりにはみそをつかいます。','這道料理會使用味噌。','Miso is used in this dish.'],
['見つかる','なくした鍵がやっと見つかりました。','なくしたかぎがやっとみつかりました。','弄丟的鑰匙終於找到了。','The key I lost was finally found.'],
['見つける','駅の近くで安いホテルを見つけました。','えきのちかくでやすいホテルをみつけました。','在車站附近找到了一間便宜的飯店。','I found an inexpensive hotel near the station.'],
['皆','皆で一緒に写真を撮りました。','みなでいっしょにしゃしんをとりました。','大家一起拍了照片。','Everyone took a photo together.'],
['港','港に大きな船が止まっています。','みなとにおおきなふねがとまっています。','港口停著一艘大船。','A large ship is in the harbor.'],
['向かう','今、駅に向かっています。','いま、えきにむかっています。','現在正前往車站。','I am heading toward the station now.'],
['迎える','空港で友達を迎えました。','くうこうでともだちをむかえました。','在機場迎接了朋友。','I met my friend at the airport.'],
['昔','昔、この町には駅がありませんでした。','むかし、このまちにはえきがありませんでした。','以前這個城鎮沒有車站。','Long ago, this town did not have a station.'],
['虫','庭に小さな虫がたくさんいます。','にわにちいさなむしがたくさんいます。','院子裡有很多小昆蟲。','There are many small insects in the garden.'],
['息子','息子は今年大学に入りました。','むすこはことしだいがくにはいりました。','兒子今年上大學了。','My son entered university this year.'],
['娘','娘は毎朝七時に家を出ます。','むすめはまいあさしちじにいえをでます。','女兒每天早上七點出門。','My daughter leaves home at seven every morning.'],
['無理','一日で全部するのは無理です。','いちにちでぜんぶするのはむりです。','一天內全部做完是不可能的。','It is impossible to do everything in one day.'],
['召し上がる','先生は何を召し上がりますか。','せんせいはなにをめしあがりますか。','老師要吃什麼呢？','What would you like to eat, teacher?'],
['珍しい','この町では雪は珍しいです。','このまちではゆきはめずらしいです。','在這個城鎮，下雪很少見。','Snow is rare in this town.'],
['申し上げる','心からお礼を申し上げます。','こころからおれいをもうしあげます。','衷心向您致謝。','I offer my heartfelt thanks.'],
['申す','私は田中と申します。','わたしはたなかともうします。','我姓田中。','My name is Tanaka.'],
['もうすぐ','もうすぐ電車が来ます。','もうすぐでんしゃがきます。','電車很快就要來了。','The train will come soon.'],
['もし','もし時間があれば、手伝ってください。','もしじかんがあれば、てつだってください。','如果有時間，請幫忙。','If you have time, please help me.'],
['もちろん','もちろん私も参加します。','もちろんわたしもさんかします。','當然我也會參加。','Of course, I will participate too.'],
['もっとも','富士山は日本でもっとも高い山です。','ふじさんはにほんでもっともたかいやまです。','富士山是日本最高的山。','Mount Fuji is the highest mountain in Japan.'],
['戻る','昼までに会社へ戻ります。','ひるまでにかいしゃへもどります。','中午前回公司。','I will return to the office by noon.'],
['木綿','このシャツは木綿でできています。','このシャツはもめんでできています。','這件襯衫是棉製的。','This shirt is made of cotton.'],
['もらう','誕生日に友達から本をもらいました。','たんじょうびにともだちからほんをもらいました。','生日收到朋友送的書。','I received a book from a friend for my birthday.'],
['森','森の中を一時間歩きました。','もりのなかをいちじかんあるきました。','在森林裡走了一個小時。','I walked in the forest for an hour.']
];
const vocab=b.entries.slice(80,120);if(rows.length!==40)throw new Error('Slice 003 must contain exactly 40 reviewed rows');
// v1.90: an owner-confirmed headword change (e.g. 真中 → 真ん中) also updates the headword inside its Core Example.
const idOf=v=>fix&&fix.identityById&&fix.identityById[v.id];
const sentences=vocab.map((v,i)=>{const x=rows[i],c=idOf(v),head=c?c.from:v.japanese;if(x[0]!==head||(c&&v.japanese!==c.to))throw new Error('Reviewed example order mismatch for '+v.id+' expected '+head+' got '+x[0]);return Object.freeze({id:'S'+String(1081+i).padStart(6,'0'),jlpt:'N4',japanese:c?x[1].split(c.from).join(c.to):x[1],kana:x[2],translations:Object.freeze({'zh-TW':x[3],en:x[4]}),tags:Object.freeze(['n4','contextual','batch003','slice003']),status:'Reviewed',source:'Japanese Engine v0.35 contextual Core Example linguistic review slice 003.',confidence:'High',grammarLinks:Object.freeze([])})});
const links=vocab.map((v,i)=>Object.freeze({sentenceId:'S'+String(1081+i).padStart(6,'0'),vocabularyId:v.id,role:'primary',surfaceForm:v.japanese}));
return Object.freeze({schemaVersion:'0.3',batchId:'N4-B003-EXAMPLES-REVIEWED-003',sentences:Object.freeze(sentences),links:Object.freeze(links)});
});