(function(root,factory){
const d=factory(
  typeof module==='object'&&module.exports
    ?require('./n4-batch004-source005.js')
    :root.JapaneseN4Batch004Source005
);
if(typeof module==='object'&&module.exports)module.exports=d;
else root.JapaneseN4Examples004Reviewed005=d;
})(typeof globalThis!=='undefined'?globalThis:this,function(b){

const rows=[
['開き直る','注意されても、彼は謝らずに開き直りました。','ちゅういされても、かれはあやまらずにひらきなおりました。','即使受到提醒，他也沒有道歉，反而變得理直氣壯。','Even after being warned, he did not apologize and instead became defiant.'],
['外す','暑かったので、部屋に入って上着を外しました。','あつかったので、へやにはいってうわぎをはずしました。','因為很熱，我進房間後脫下了外套。','It was hot, so I took off my jacket after entering the room.'],
['覚ます','朝早く目を覚ますために、目覚まし時計を二つセットしました。','あさはやくめをさますために、めざましどけいをふたつセットしました。','為了早上早點醒來，我設了兩個鬧鐘。','I set two alarm clocks so I could wake up early in the morning.'],
['隔たる','二つの町は山を挟んで大きく隔たっています。','ふたつのまちはやまをはさんでおおきくへだたっています。','兩個城鎮隔著一座山，相距很遠。','The two towns are widely separated by a mountain.'],
['学ぶ','留学中に日本語だけでなく、日本の文化についても学びました。','りゅうがくちゅうににほんごだけでなく、にほんのぶんかについてもまなびました。','留學期間，我不只學了日語，也學習了日本文化。','While studying abroad, I learned not only Japanese but also about Japanese culture.'],
['割り引く','この店では学生証を見せると料金を一割割り引いてくれます。','このみせではがくせいしょうをみせるとりょうきんをいちわりわりびいてくれます。','這家店出示學生證就會把費用打九折。','At this shop, showing a student ID gets you a ten-percent discount.'],
['割り出す','警察は映像から車のナンバーを割り出しました。','けいさつはえいぞうからくるまのナンバーをわりだしました。','警方從影像中推查出了車牌號碼。','The police determined the car’s license plate number from the footage.'],
['割り切る','仕事は仕事だと割り切って、冷静に対応しました。','しごとはしごとだとわりきって、れいせいにたいおうしました。','我把工作單純當作工作看待，冷靜地處理了。','I treated it pragmatically as just part of the job and handled it calmly.'],
['割る','ジュースが濃すぎたので、水で割って飲みました。','ジュースがこすぎたので、みずでわってのみました。','果汁太濃了，所以我加水稀釋後喝。','The juice was too strong, so I diluted it with water before drinking it.'],
['叶う','長年の夢が叶って、海外で働くことになりました。','ながねんのゆめがかなって、かいがいではたらくことになりました。','多年的夢想實現了，我將到海外工作。','My long-held dream came true, and I will be working abroad.'],
['噛み付く','知らない犬に近づいたら、突然腕に噛み付かれました。','しらないいぬにちかづいたら、とつぜんうでにかみつかれました。','靠近陌生的狗時，手臂突然被牠咬住了。','When I approached an unfamiliar dog, it suddenly bit me on the arm.'],
['刈り込む','庭師が伸びた生け垣をきれいに刈り込みました。','にわしがのびたいけがきをきれいにかりこみました。','園丁把長高的樹籬修剪整齊了。','The gardener neatly trimmed the overgrown hedge.'],
['刈り取る','秋になると、農家の人たちは実った稲を刈り取ります。','あきになると、のうかのひとたちはみのったいねをかりとります。','到了秋天，農家會收割成熟的稻子。','In autumn, farmers harvest the ripe rice.'],
['刈る','週末に庭の伸びた草を刈りました。','しゅうまつににわののびたくさをかりました。','週末我割了院子裡長高的草。','I cut the overgrown grass in the garden over the weekend.'],
['乾かす','洗ったシャツを外に干して乾かしました。','あらったシャツをそとにほしてかわかしました。','我把洗好的襯衫晾在外面曬乾。','I hung the washed shirt outside to dry it.'],
['巻き込む','事故に関係のない人まで問題に巻き込んではいけません。','じこにかんけいのないひとまでもんだいにまきこんではいけません。','不可以連與事故無關的人也捲入問題中。','You should not drag people who have nothing to do with the accident into the problem.'],
['干す','天気がいいので、ベランダに布団を干しました。','てんきがいいので、ベランダにふとんをほしました。','天氣很好，所以我把棉被曬在陽台上。','The weather was nice, so I aired the futon on the balcony.'],
['感じ取る','彼の表情から不安な気持ちを感じ取りました。','かれのひょうじょうからふあんなきもちをかんじとりました。','我從他的表情察覺到不安的心情。','I sensed his anxiety from his expression.'],
['慣らす','旅行の前に、新しい靴を少しずつ足に慣らしています。','りょこうのまえに、あたらしいくつをすこしずつあしにならしています。','旅行前，我正逐漸讓腳適應新鞋。','Before the trip, I am gradually breaking in my new shoes.'],
['甘やかす','子どもを甘やかしすぎるのはよくありません。','こどもをあまやかしすぎるのはよくありません。','過度寵孩子並不好。','It is not good to spoil a child too much.'],
['緩む','長く使っているうちに、ねじが少し緩んできました。','ながくつかっているうちに、ねじがすこしゆるんできました。','使用久了之後，螺絲逐漸有點鬆了。','After prolonged use, the screw has gradually become a little loose.'],
['貫く','彼は最後まで自分の考えを貫きました。','かれはさいごまでじぶんのかんがえをつらぬきました。','他直到最後都貫徹自己的想法。','He stuck to his convictions until the end.'],
['関わる','この仕事では多くの人と関わる機会があります。','このしごとではおおくのひととかかわるきかいがあります。','這份工作有很多與人接觸的機會。','This job provides many opportunities to interact with people.'],
['陥る','準備をしないまま始めると、混乱に陥るおそれがあります。','じゅんびをしないままはじめると、こんらんにおちいるおそれがあります。','如果沒有準備就開始，可能會陷入混亂。','Starting without preparation may lead to confusion.'],
['かけ離れる','実際の結果は私たちの予想から大きくかけ離れていました。','じっさいのけっかはわたしたちのよそうからおおきくかけはなれていました。','實際結果與我們的預期相差很大。','The actual result was very different from our expectations.'],
['握り締める','緊張した彼は、手の中の紙を強く握り締めていました。','きんちょうしたかれは、てのなかのかみをつよくにぎりしめていました。','緊張的他把手中的紙緊緊握著。','Nervous, he was gripping the paper in his hand tightly.'],
['委ねる','最終的な判断は専門家に委ねることにしました。','さいしゅうてきなはんだんはせんもんかにゆだねることにしました。','我們決定把最終判斷交給專家。','We decided to entrust the final decision to the experts.'],
['慰める','試合に負けて落ち込んでいる友人を慰めました。','しあいにまけておちこんでいるゆうじんをなぐさめました。','我安慰了因比賽落敗而沮喪的朋友。','I comforted my friend, who was depressed after losing the match.'],
['引かれる','旅行先で見た美しい景色に心を引かれました。','りょこうさきでみたうつくしいけしきにこころをひかれました。','我被旅行地看到的美麗景色深深吸引。','I was drawn to the beautiful scenery I saw on my trip.'],
['引き下げる','会社は来月から商品の価格を引き下げる予定です。','かいしゃはらいげつからしょうひんのかかくをひきさげるよていです。','公司預定從下個月起調降商品價格。','The company plans to lower product prices starting next month.'],
['引き止める','帰ろうとする友人を引き止めて、もう少し話しました。','かえろうとするゆうじんをひきとめて、もうすこしはなしました。','我挽留正要回去的朋友，又聊了一會兒。','I stopped my friend from leaving and talked with them a little longer.'],
['引き受ける','忙しかったのですが、その仕事を引き受けることにしました。','いそがしかったのですが、そのしごとをひきうけることにしました。','雖然很忙，我還是決定接下那份工作。','Although I was busy, I decided to take on the job.'],
['引き締める','大事な試合の前に、選手たちは気持ちを引き締めました。','だいじなしあいのまえに、せんしゅたちはきもちをひきしめました。','重要比賽前，選手們振作精神、提高警覺。','Before the important match, the players braced themselves mentally.'],
['映える','青い空を背景に、白い建物がよく映えています。','あおいそらをはいけいに、しろいたてものがよくはえています。','以藍天為背景，白色建築顯得格外好看。','The white building stands out beautifully against the blue sky.'],
['栄える','この町は港町として長い間栄えてきました。','このまちはみなとまちとしてながいあいださかえてきました。','這座城市長久以來作為港口城市而繁榮。','This town has long prospered as a port town.'],
['越える','この山を越えると、向こう側に小さな村があります。','このやまをこえると、むこうがわにちいさなむらがあります。','越過這座山後，另一邊有一個小村莊。','Once you cross this mountain, there is a small village on the other side.'],
['延びる','工事が遅れて、完成予定が一か月延びました。','こうじがおくれて、かんせいよていがいっかげつのびました。','工程延誤，預定完工日期延後了一個月。','Construction was delayed, so the scheduled completion date was extended by one month.'],
['演じる','彼は映画で若い医師の役を演じました。','かれはえいがでわかいいしのやくをえんじました。','他在電影中飾演一名年輕醫師。','He played the role of a young doctor in the film.'],
['応じる','会社は利用者の要望に応じてサービスを改善しました。','かいしゃはりようしゃのようぼうにおうじてサービスをかいぜんしました。','公司依照使用者的需求改善了服務。','The company improved its service in response to users’ requests.'],
['押さえる','風で飛ばないように、紙の端を手で押さえてください。','かぜでとばないように、かみのはしをてでおさえてください。','請用手按住紙張邊緣，以免被風吹走。','Please hold down the edge of the paper so it does not blow away.'],
['化ける','舞台では俳優が化粧で老人に化けました。','ぶたいでははいゆうがけしょうでろうじんにばけました。','舞台上，演員透過化妝變成了老人。','On stage, the actor transformed into an old man with makeup.'],
['加える','スープに塩を少し加えて、味を整えました。','スープにしおをすこしくわえて、あじをととのえました。','我在湯裡加了一點鹽調整味道。','I added a little salt to the soup to adjust the flavor.'],
['悔いる','あのとき何も言わなかったことを今でも悔いています。','あのときなにもいわなかったことをいまでもくいています。','我到現在仍後悔當時什麼都沒說。','I still regret saying nothing at that time.'],
['改める','問題が見つかったので、作業の手順を改めました。','もんだいがみつかったので、さぎょうのてじゅんをあらためました。','因為發現問題，我們修改了作業程序。','We revised the work procedure after finding a problem.'],
['開ける','駅ができてから、この地域は急速に開けてきました。','えきができてから、このちいきはきゅうそくにひらけてきました。','車站建成後，這個地區迅速發展起來。','Since the station was built, this area has developed rapidly.'],
['外れる','強い風で窓の留め具が外れてしまいました。','つよいかぜでまどのとめぐがはずれてしまいました。','窗戶的固定扣被強風吹脫了。','The window fastener came loose in the strong wind.'],
['垣間見る','資料から当時の人々の暮らしを垣間見ることができます。','しりょうからとうじのひとびとのくらしをかいまみることができます。','從資料中可以窺見當時人們的生活。','The materials offer a glimpse into how people lived at the time.'],
['確かめる','出かける前に、ドアに鍵をかけたか確かめました。','でかけるまえに、ドアにかぎをかけたかたしかめました。','出門前，我確認了門是否已經上鎖。','Before leaving, I checked whether I had locked the door.'],
['覚める','夜中に大きな音がして、急に目が覚めました。','よなかにおおきなおとがして、きゅうにめがさめました。','半夜傳來很大的聲音，我突然醒了。','A loud noise in the middle of the night suddenly woke me up.'],
['隔てる','一本の川が二つの地域を隔てています。','いっぽんのかわがふたつのちいきをへだてています。','一條河流分隔著兩個地區。','A river separates the two areas.']
];

const vocab=b.entries.slice(200,250);

if(rows.length!==50)
  throw new Error(`expected 50 reviewed rows, got ${rows.length}`);

if(vocab.length!==50)
  throw new Error(`expected 50 vocabulary rows, got ${vocab.length}`);

const sentences=vocab.map((v,i)=>{
  const x=rows[i];

  if(x[0]!==v.japanese)
    throw new Error(
      `review order mismatch ${v.id}: ${v.japanese} != ${x[0]}`
    );

  return Object.freeze({
    id:'S'+String(1371+i).padStart(6,'0'),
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
      'slice005'
    ]),
    status:'Reviewed',
    source:
      'Japanese Engine v0.95 Source005 contextual Core Example '+
      'linguistic review slice 005.',
    confidence:'High',
    grammarLinks:Object.freeze([])
  });
});

const links=vocab.map((v,i)=>
  Object.freeze({
    sentenceId:'S'+String(1371+i).padStart(6,'0'),
    vocabularyId:v.id,
    role:'primary',
    surfaceForm:v.japanese
  })
);

return Object.freeze({
  schemaVersion:'0.4',
  batchId:'N4-B004-EXAMPLES-REVIEWED-005',
  sentences:Object.freeze(sentences),
  links:Object.freeze(links)
});
});
