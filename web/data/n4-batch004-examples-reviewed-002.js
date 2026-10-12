(function(root,factory){
const d=factory(
  typeof module==='object'&&module.exports
    ?require('./n4-batch004-source005.js')
    :root.JapaneseN4Batch004Source005
);
if(typeof module==='object'&&module.exports)module.exports=d;
else root.JapaneseN4Examples004Reviewed002=d;
})(typeof globalThis!=='undefined'?globalThis:this,function(b){

const rows=[
['過ち','自分の過ちを認めて、相手に謝りました。','じぶんのあやまちをみとめて、あいてにあやまりました。','我承認自己的錯誤，並向對方道歉了。','I admitted my mistake and apologized to the other person.'],
['歩み','この町の百年の歩みを写真で紹介しています。','このまちのひゃくねんのあゆみをしゃしんでしょうかいしています。','透過照片介紹這座城鎮百年來的歷程。','The town’s hundred-year history is presented through photographs.'],
['相次ぐ','大雨による被害が各地で相次いでいます。','おおあめによるひがいがかくちであいついでいます。','各地接連發生豪雨造成的災害。','Damage caused by heavy rain is occurring one after another in many areas.'],
['明かす','彼は長い間隠していた秘密を友人に明かしました。','かれはながいあいだかくしていたひみつをゆうじんにあかしました。','他向朋友透露了長久以來隱瞞的秘密。','He revealed to his friend a secret he had kept for a long time.'],
['味わう','旅行先でその土地の料理をゆっくり味わいました。','りょこうさきでそのとちのりょうりをゆっくりあじわいました。','旅行時慢慢品嚐了當地的料理。','I slowly savored the local food while traveling.'],
['預かる','旅行の間、友人の犬を預かることになりました。','りょこうのあいだ、ゆうじんのいぬをあずかることになりました。','朋友旅行期間，我要幫忙照顧他的狗。','I will look after my friend’s dog while they are traveling.'],
['温まる','寒かったので、温かいスープを飲んで体が温まりました。','さむかったので、あたたかいスープをのんでからだがあたたまりました。','因為很冷，喝了熱湯後身體暖和起來了。','It was cold, so the hot soup warmed me up.'],
['編む','祖母は冬に使うマフラーを毎晩少しずつ編んでいます。','そぼはふゆにつかうマフラーをまいばんすこしずつあんでいます。','祖母每天晚上都一點一點地織冬天要用的圍巾。','My grandmother knits a little of a winter scarf every evening.'],
['歩み寄る','意見は違いましたが、双方が歩み寄って解決策を見つけました。','いけんはちがいましたが、そうほうがあゆみよってかいけつさくをみつけました。','雖然意見不同，但雙方互相讓步，找到了解決方法。','Although their opinions differed, both sides compromised and found a solution.'],
['争う','二つのチームが優勝を争っています。','ふたつのチームがゆうしょうをあらそっています。','兩支隊伍正在爭奪冠軍。','The two teams are competing for the championship.'],
['歩き回る','知らない町を一日中歩き回って、面白い店を見つけました。','しらないまちをいちにちじゅうあるきまわって、おもしろいみせをみつけました。','我在陌生的城鎮四處走了一整天，發現了一家有趣的店。','I walked around an unfamiliar town all day and found an interesting shop.'],
['言い表す','この景色の美しさは言葉では言い表せません。','このけしきのうつくしさはことばではいいあらわせません。','這片景色的美麗無法用言語表達。','The beauty of this scenery cannot be expressed in words.'],
['生かす','留学で学んだことを今の仕事に生かしています。','りゅうがくでまなんだことをいまのしごとにいかしています。','我把留學時學到的東西運用在現在的工作上。','I make use of what I learned while studying abroad in my current job.'],
['生き返る','水をやると、元気のなかった花が生き返りました。','みずをやると、げんきのなかったはながいきかえりました。','澆水後，原本沒有精神的花又恢復生氣了。','After I watered it, the wilted flower came back to life.'],
['傷む','冷蔵庫に入れなかったので、食べ物が傷んでしまいました。','れいぞうこにいれなかったので、たべものがいたんでしまいました。','因為沒有放進冰箱，食物壞掉了。','The food spoiled because it was not put in the refrigerator.'],
['偽る','申込書に年齢を偽って書いてはいけません。','もうしこみしょにねんれいをいつわってかいてはいけません。','不可以在申請表上虛報年齡。','You must not give a false age on the application form.'],
['挑む','選手たちは強い相手に挑むため、毎日練習しています。','せんしゅたちはつよいあいてにいどむため、まいにちれんしゅうしています。','選手們為了挑戰強勁的對手，每天都在練習。','The athletes practice every day to challenge a strong opponent.'],
['威張る','少し成功したからといって、人の前で威張るのはよくありません。','すこしせいこうしたからといって、ひとのまえでいばるのはよくありません。','不能因為稍微成功了，就在人前擺架子。','It is not good to act arrogantly in front of others just because you have had some success.'],
['嫌がる','子どもが野菜を食べるのを嫌がっています。','こどもがやさいをたべるのをいやがっています。','孩子很不願意吃蔬菜。','The child is reluctant to eat vegetables.'],
['入り込む','窓を開けたままにすると、虫が部屋に入り込むことがあります。','まどをあけたままにすると、むしがへやにはいりこむことがあります。','如果一直開著窗戶，有時蟲會跑進房間。','If you leave the window open, insects may get into the room.'],
['彩る','色とりどりの花が春の公園を彩っています。','いろとりどりのはながはるのこうえんをいろどっています。','五彩繽紛的花朵為春天的公園增添色彩。','Colorful flowers brighten the park in spring.'],
['祝う','家族みんなで祖父の七十歳の誕生日を祝いました。','かぞくみんなでそふのななじゅっさいのたんじょうびをいわいました。','全家人一起慶祝祖父七十歲生日。','The whole family celebrated my grandfather’s seventieth birthday.'],
['浮かび上がる','詳しく調べると、問題の原因が浮かび上がってきました。','くわしくしらべると、もんだいのげんいんがうかびあがってきました。','仔細調查後，問題的原因逐漸浮現出來。','A closer investigation brought the cause of the problem to light.'],
['青ざめる','財布がないことに気づいて、彼は青ざめました。','さいふがないことにきづいて、かれはあおざめました。','發現錢包不見時，他臉色都白了。','He turned pale when he realized his wallet was missing.'],
['諦める','一度失敗しただけで夢を諦める必要はありません。','いちどしっぱいしただけでゆめをあきらめるひつようはありません。','沒有必要只因為失敗一次就放棄夢想。','You do not need to give up your dream just because you failed once.'],
['憧れる','子どものころから、海外で働くことに憧れていました。','こどものころから、かいがいではたらくことにあこがれていました。','從小就一直嚮往在國外工作。','I have dreamed of working abroad since I was a child.'],
['預け入れる','給料の一部を毎月銀行に預け入れています。','きゅうりょうのいちぶをまいげつぎんこうにあずけいれています。','我每個月都把一部分薪水存進銀行。','I deposit part of my salary in the bank every month.'],
['温める','冷めた料理を電子レンジで温めました。','さめたりょうりをでんしレンジであたためました。','我用微波爐把冷掉的料理加熱了。','I heated the cold food in the microwave.'],
['当てはめる','この規則をすべての場合に当てはめることはできません。','このきそくをすべてのばあいにあてはめることはできません。','這項規則不能套用在所有情況。','This rule cannot be applied to every situation.'],
['暴れる','大きな音に驚いて、馬が急に暴れました。','おおきなおとにおどろいて、うまがきゅうにあばれました。','馬受到巨大聲響驚嚇，突然猛烈掙扎起來。','Startled by a loud noise, the horse suddenly became violent.'],
['浴びせる','記者たちは選手に次々と質問を浴びせました。','きしゃたちはせんしゅにつぎつぎとしつもんをあびせました。','記者們接連不斷地向選手提出問題。','The reporters showered the athlete with questions.'],
['荒れる','台風が近づくと、海が荒れるおそれがあります。','たいふうがちかづくと、うみがあれるおそれがあります。','颱風接近時，海面可能會變得洶湧。','The sea may become rough when a typhoon approaches.'],
['合わせる','みんなの予定を合わせて、会議の日を決めました。','みんなのよていをあわせて、かいぎのひをきめました。','配合大家的行程後，決定了開會日期。','We coordinated everyone’s schedules and decided on a meeting date.'],
['言い換える','難しい言葉をもっと簡単な表現に言い換えてください。','むずかしいことばをもっとかんたんなひょうげんにいいかえてください。','請把困難的詞語換成更簡單的說法。','Please rephrase the difficult words in simpler language.'],
['行き過ぎる','話に夢中になって、降りる駅を行き過ぎてしまいました。','はなしにむちゅうになって、おりるえきをいきすぎてしまいました。','因為聊得太投入，不小心坐過了要下車的車站。','I was so absorbed in the conversation that I went past my stop.'],
['傷める','重い荷物を持ち上げたとき、腰を傷めました。','おもいにもつをもちあげたとき、こしをいためました。','搬起重物時，我傷到了腰。','I injured my lower back while lifting a heavy load.'],
['浮かべる','彼女はうれしそうな笑顔を浮かべていました。','かのじょはうれしそうなえがおをうかべていました。','她臉上帶著開心的笑容。','She had a happy smile on her face.'],
['受け入れる','最初は反対しましたが、最後にはその提案を受け入れました。','さいしょははんたいしましたが、さいごにはそのていあんをうけいれました。','起初雖然反對，但最後接受了那項提議。','I opposed it at first, but eventually accepted the proposal.'],
['薄める','このジュースは甘すぎるので、水で少し薄めます。','このジュースはあますぎるので、みずですこしうすめます。','這果汁太甜了，所以我要加一點水稀釋。','This juice is too sweet, so I will dilute it with a little water.'],
['埋める','庭に穴を掘って、土で埋めました。','にわにあなをほって、つちでうずめました。','我在院子裡挖了洞，再用土埋起來。','I dug a hole in the garden and filled it with soil.'],
['打ち明ける','彼女は親しい友人に悩みを打ち明けました。','かのじょはしたしいゆうじんになやみをうちあけました。','她向親近的朋友吐露了煩惱。','She confided her worries to a close friend.'],
['訴える','住民たちは市に道路の安全対策を訴えています。','じゅうみんたちはしにどうろのあんぜんたいさくをうったえています。','居民們正在向市政府訴求改善道路安全措施。','Residents are appealing to the city for better road safety measures.'],
['愛する','彼は家族を心から愛しています。','かれはかぞくをこころからあいしています。','他打從心底愛著家人。','He loves his family deeply.'],
['握手','試合の後、二人の選手は笑顔で握手しました。','しあいのあと、ふたりのせんしゅはえがおであくしゅしました。','比賽後，兩位選手微笑著握手。','After the match, the two athletes shook hands with smiles.'],
['朝寝坊','休日だったので、久しぶりに朝寝坊しました。','きゅうじつだったので、ひさしぶりにあさねぼうしました。','因為是假日，我久違地睡了個懶覺。','Since it was a day off, I slept late for the first time in a while.'],
['足止め','大雪のため、空港で三時間足止めされました。','おおゆきのため、くうこうでさんじかんあしどめされました。','因為大雪，我在機場受困了三個小時。','Because of heavy snow, I was stranded at the airport for three hours.'],
['悪化','無理を続けると、症状が悪化するかもしれません。','むりをつづけると、しょうじょうがあっかするかもしれません。','如果繼續勉強自己，症狀可能會惡化。','If you keep pushing yourself, your symptoms may worsen.'],
['厚着','今日は寒いので、子どもに厚着をさせました。','きょうはさむいので、こどもにあつぎをさせました。','今天很冷，所以讓孩子穿得很厚。','It is cold today, so I dressed the child warmly.'],
['後押し','家族の後押しがあって、留学を決心しました。','かぞくのあとおしがあって、りゅうがくをけっしんしました。','有家人的支持，我下定決心去留學。','With my family’s support, I decided to study abroad.'],
['アドバイス','先生から進路についてアドバイスをもらいました。','せんせいからしんろについてアドバイスをもらいました。','我從老師那裡得到了關於升學與未來方向的建議。','I received advice from my teacher about my future path.']
];

const vocab=b.entries.slice(50,100);

if(rows.length!==50)
  throw new Error(
    'Slice 002 must contain exactly 50 reviewed rows'
  );

if(vocab.length!==50)
  throw new Error(
    'Slice 002 must map exactly 50 vocabulary records'
  );

const sentences=vocab.map((v,i)=>{
  const x=rows[i];

  if(x[0]!==v.japanese)
    throw new Error(
      'Reviewed example order mismatch for '+
      v.id+
      ' expected '+
      v.japanese+
      ' got '+
      x[0]
    );

  return Object.freeze({
    id:'S'+String(1221+i).padStart(6,'0'),
    jlpt:'N4',
    japanese:x[1],
    kana:x[2],
    translations:Object.freeze({
      'zh-TW':x[3],
      en:x[4]
    }),
    tags:Object.freeze([
      'n4',
      'contextual',
      'batch004',
      'source005',
      'slice002'
    ]),
    status:'Reviewed',
    source:
      'Japanese Engine v0.95 Source005 contextual Core Example '+
      'linguistic review slice 002.',
    confidence:'High',
    grammarLinks:Object.freeze([])
  });
});

const links=vocab.map((v,i)=>
  Object.freeze({
    sentenceId:
      'S'+String(1221+i).padStart(6,'0'),
    vocabularyId:v.id,
    role:'primary',
    surfaceForm:v.japanese
  })
);

return Object.freeze({
  schemaVersion:'0.4',
  batchId:'N4-B004-EXAMPLES-REVIEWED-002',
  sentences:Object.freeze(sentences),
  links:Object.freeze(links)
});
});
