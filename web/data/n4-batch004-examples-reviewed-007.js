(function(root,factory){
const d=factory(
  typeof module==='object'&&module.exports
    ?require('./n4-batch004-source005.js')
    :root.JapaneseN4Batch004Source005
);
if(typeof module==='object'&&module.exports)module.exports=d;
else root.JapaneseN4Examples004Reviewed007=d;
})(typeof globalThis!=='undefined'?globalThis:this,function(b){

const rows=[
['果てしない','砂漠には果てしない景色が広がっていました。','さばくにははてしないけしきがひろがっていました。','沙漠中展開著一望無際的景色。','An endless landscape stretched across the desert.'],
['華々しい','彼女は国際大会で華々しい活躍を見せました。','かのじょはこくさいたいかいではなばなしいかつやくをみせました。','她在國際大賽中有亮眼的表現。','She gave a spectacular performance at the international competition.'],
['快い','窓を開けると、快い風が部屋に入ってきました。','まどをあけると、こころよいかぜがへやにはいってきました。','打開窗戶後，舒適的風吹進了房間。','When I opened the window, a pleasant breeze entered the room.'],
['怪しい','店の前を怪しい男が何度も行ったり来たりしていました。','みせのまえをあやしいおとこがなんどもいったりきたりしていました。','一名可疑男子在店門前來回走了好幾次。','A suspicious man was repeatedly walking back and forth in front of the shop.'],
['悔しい','一点差で試合に負けて、とても悔しいです。','いってんさでしあいにまけて、とてもくやしいです。','比賽以一分之差落敗，讓我非常不甘心。','I am very frustrated that we lost the match by one point.'],
['懐かしい','昔住んでいた町を歩くと、懐かしい気持ちになりました。','むかしすんでいたまちをあるくと、なつかしいきもちになりました。','走在以前住過的城鎮裡，讓我感到十分懷念。','Walking through the town where I used to live made me feel nostalgic.'],
['喜ばしい','事故によるけが人がいなかったのは喜ばしいことです。','じこによるけがにんがいなかったのはよろこばしいことです。','事故中沒有人受傷，是令人欣慰的事。','It is gratifying that no one was injured in the accident.'],
['気持ち悪い','朝から少し気持ち悪いので、今日は家で休みます。','あさからすこしきもちわるいので、きょうはいえでやすみます。','從早上開始有點不舒服，所以今天在家休息。','I have felt a little sick since this morning, so I will rest at home today.'],
['気難しい','あの先生は少し気難しいですが、質問には丁寧に答えてくれます。','あのせんせいはすこしきむずかしいですが、しつもんにはていねいにこたえてくれます。','那位老師有點難以取悅，但會仔細回答問題。','That teacher is a little hard to please, but answers questions carefully.'],
['輝かしい','選手たちは大会で輝かしい成績を残しました。','せんしゅたちはたいかいでかがやかしいせいせきをのこしました。','選手們在大賽中留下了輝煌的成績。','The athletes achieved brilliant results at the competition.'],
['久しい','彼とは久しい間、連絡を取っていません。','かれとはひさしいあいだ、れんらくをとっていません。','我已經很長一段時間沒有和他聯絡了。','I have not been in contact with him for a long time.'],
['虚しい','何時間も探したのに何も見つからず、虚しい気持ちになりました。','なんじかんもさがしたのになにもみつからず、むなしいきもちになりました。','找了好幾個小時卻什麼也沒找到，讓人感到空虛。','After searching for hours and finding nothing, I felt empty.'],
['興味深い','先生からとても興味深い話を聞きました。','せんせいからとてもきょうみぶかいはなしをききました。','我從老師那裡聽到了一個非常有趣的故事。','I heard a very interesting story from the teacher.'],
['見苦しい','人前で責任を押し付け合う姿は見苦しいです。','ひとまえでせきにんをおしつけあうすがたはみぐるしいです。','在人前互相推卸責任的樣子很不體面。','It is unseemly to blame one another in front of other people.'],
['険しい','山頂までの道は予想以上に険しいものでした。','さんちょうまでのみちはよそういじょうにけわしいものでした。','通往山頂的道路比預期更加險峻。','The path to the summit was steeper than expected.'],
['古臭い','この考え方は今の社会では少し古臭いかもしれません。','このかんがえかたはいまのしゃかいではすこしふるくさいかもしれません。','這種想法在現今社會可能有點過時。','This way of thinking may be a little old-fashioned in today’s society.'],
['好ましい','問題が起きる前に話し合って解決するのが好ましいです。','もんだいがおきるまえにはなしあってかいけつするのがこのましいです。','在問題發生前透過討論解決是較理想的。','It is preferable to discuss and resolve the issue before a problem occurs.'],
['慌ただしい','引っ越しの前日は朝から慌ただしい一日でした。','ひっこしのぜんじつはあさからあわただしいいちにちでした。','搬家前一天從早上開始就是忙亂的一天。','The day before the move was hectic from the morning onward.'],
['荒い','今日は波が荒いので、海に入らないでください。','きょうはなみがあらいので、うみにはいらないでください。','今天海浪很猛烈，請不要下海。','The waves are rough today, so please do not enter the sea.'],
['荒っぽい','荷物をそんなに荒っぽい扱い方で運ばないでください。','にもつをそんなにあらっぽいあつかいかたではこばないでください。','請不要用那麼粗暴的方式搬運行李。','Please do not handle the luggage so roughly.'],
['香ばしい','パンを焼くと、台所に香ばしい香りが広がりました。','パンをやくと、だいどころにこうばしいかおりがひろがりました。','麵包烘烤後，廚房裡充滿了誘人的香氣。','When the bread baked, an appetizing aroma filled the kitchen.'],
['黒っぽい','今日は黒っぽい服を着て出かけました。','きょうはくろっぽいふくをきてでかけました。','今天我穿著偏黑的衣服出門。','Today I went out wearing dark-colored clothes.'],
['根強い','この地域では昔からの習慣が今も根強く残っています。','このちいきではむかしからのしゅうかんがいまもねづよくのこっています。','這個地區自古以來的習慣至今仍根深蒂固。','Old customs remain deeply rooted in this region even today.'],
['細長い','机の上に細長い箱が置いてあります。','つくえのうえにほそながいはこがおいてあります。','桌上放著一個細長的盒子。','There is a long, narrow box on the desk.'],
['酸っぱい','このみかんは思ったより酸っぱいです。','このみかんはおもったよりすっぱいです。','這顆橘子比想像中還酸。','This mandarin is more sour than I expected.'],
['四角い','書類を四角い箱の中に入れてください。','しょるいをしかくいはこのなかにいれてください。','請把文件放進方形的箱子裡。','Please put the documents into the square box.'],
['思いがけない','旅行中に思いがけない友人と再会しました。','りょこうちゅうにおもいがけないゆうじんとさいかいしました。','旅行途中意外地與一位朋友重逢。','During the trip, I unexpectedly ran into a friend again.'],
['歯痒い','助けたいのに何もできないのが歯痒いです。','たすけたいのになにもできないのがはがゆいです。','想幫忙卻什麼也做不了，讓人十分焦急。','It is frustrating to want to help but be unable to do anything.'],
['お得','このセットは飲み物も付いていて、とてもお得です。','このセットはのみものもついていて、とてもおとくです。','這份套餐還附飲料，非常划算。','This set also includes a drink, so it is very good value.'],
['偉大','多くの人が彼を偉大な科学者として尊敬しています。','おおくのひとがかれをいだいなかがくしゃとしてそんけいしています。','許多人把他視為偉大的科學家而尊敬他。','Many people respect him as a great scientist.']
];

const vocab=b.entries.slice(300,330);

if(rows.length!==30)
  throw new Error(
    `expected 30 reviewed rows, got ${rows.length}`
  );

if(vocab.length!==30)
  throw new Error(
    `expected 30 vocabulary rows, got ${vocab.length}`
  );

const sentences=vocab.map((v,i)=>{
  const x=rows[i];

  if(x[0]!==v.japanese)
    throw new Error(
      `review order mismatch ${v.id}: `+
      `${v.japanese} != ${x[0]}`
    );

  return Object.freeze({
    id:'S'+String(1471+i).padStart(6,'0'),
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
      'slice007'
    ]),
    status:'Reviewed',
    source:
      'Japanese Engine v0.95 Source005 contextual Core Example '+
      'linguistic review slice 007.',
    confidence:'High',
    grammarLinks:Object.freeze([])
  });
});

const links=vocab.map((v,i)=>
  Object.freeze({
    sentenceId:'S'+String(1471+i).padStart(6,'0'),
    vocabularyId:v.id,
    role:'primary',
    surfaceForm:v.japanese
  })
);

return Object.freeze({
  schemaVersion:'0.4',
  batchId:'N4-B004-EXAMPLES-REVIEWED-007',
  sentences:Object.freeze(sentences),
  links:Object.freeze(links)
});
});
