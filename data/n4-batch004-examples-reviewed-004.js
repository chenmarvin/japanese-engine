(function(root,factory){
const d=factory(
  typeof module==='object'&&module.exports
    ?require('./n4-batch004-source005.js')
    :root.JapaneseN4Batch004Source005
);
if(typeof module==='object'&&module.exports)module.exports=d;
else root.JapaneseN4Examples004Reviewed004=d;
})(typeof globalThis!=='undefined'?globalThis:this,function(b){

const rows=[
['ベニヤ板','棚を作るために、厚いベニヤ板を買いました。','たなをつくるために、あついベニヤいたをかいました。','為了做架子，我買了厚夾板。','I bought thick plywood to make a shelf.'],
['ペン先','この万年筆はペン先が細くて書きやすいです。','このまんねんひつはペンさきがほそくてかきやすいです。','這支鋼筆的筆尖很細，很好寫。','This fountain pen has a fine nib and is easy to write with.'],
['ほうれん草','夕食にほうれん草のおひたしを作りました。','ゆうしょくにほうれんそうのおひたしをつくりました。','晚餐我做了涼拌菠菜。','I made seasoned spinach for dinner.'],
['みじん切り','玉ねぎをみじん切りにして、ひき肉と混ぜます。','たまねぎをみじんぎりにして、ひきにくとまぜます。','把洋蔥切成末，再和絞肉混合。','Finely chop the onion and mix it with the ground meat.'],
['メモ帳','忘れないように、予定をメモ帳に書きました。','わすれないように、よていをメモちょうにかきました。','為了避免忘記，我把行程寫在記事本上。','I wrote the schedule in my notepad so I would not forget it.'],

['張り切る','父は旅行の計画を立てるのに張り切っています。','ちちはりょこうのけいかくをたてるのにはりきっています。','父親正興致勃勃地規劃旅行。','My father is enthusiastically planning the trip.'],
['たどり着く','道に迷いましたが、やっとホテルにたどり着きました。','みちにまよいましたが、やっとホテルにたどりつきました。','雖然迷路了，但最後終於抵達飯店。','We got lost, but finally reached the hotel.'],
['はみ出す','荷物が大きすぎて、棚からはみ出しています。','にもつがおおきすぎて、たなからはみだしています。','行李太大，從架子上突出來了。','The luggage is too large and is sticking out from the shelf.'],
['ひっくり返る','強い風で庭の植木鉢がひっくり返りました。','つよいかぜでにわのうえきばちがひっくりかえりました。','庭院的花盆被強風吹翻了。','A flowerpot in the garden overturned in the strong wind.'],
['めぐり合う','旅先で思いがけず昔の友人にめぐり合いました。','たびさきでおもいがけずむかしのゆうじんにめぐりあいました。','旅行時意外遇見了老朋友。','I unexpectedly encountered an old friend while traveling.'],
['やり過ごす','雨が強かったので、駅でしばらくやり過ごしました。','あめがつよかったので、えきでしばらくやりすごしました。','雨很大，所以我在車站等了一陣子讓雨勢過去。','The rain was heavy, so I waited at the station until it passed.'],
['握る','子どもは母親の手をしっかり握りました。','こどもはははおやのてをしっかりにぎりました。','孩子緊緊握住母親的手。','The child firmly held his mother’s hand.'],
['安らぐ','静かな音楽を聞くと心が安らぎます。','しずかなおんがくをきくとこころがやすらぎます。','聽安靜的音樂會讓心情平靜。','Listening to quiet music makes me feel at ease.'],
['囲む','家族みんなで食卓を囲んで夕食を食べました。','かぞくみんなでしょくたくをかこんでゆうしょくをたべました。','全家人圍著餐桌吃晚餐。','The whole family gathered around the table for dinner.'],
['意気込む','彼は今度こそ優勝すると意気込んでいます。','かれはこんどこそゆうしょうするといきごんでいます。','他充滿幹勁，決心這次一定要奪冠。','He is determined to win the championship this time.'],
['異なる','この二つの製品は使い方が少し異なります。','このふたつのせいひんはつかいかたがすこしことなります。','這兩項產品的使用方法稍有不同。','These two products differ slightly in how they are used.'],
['育つ','この野菜は涼しい地域でよく育ちます。','このやさいはすずしいちいきでよくそだちます。','這種蔬菜在涼爽地區長得很好。','This vegetable grows well in cool regions.'],
['育む','子どもの好奇心を大切に育むことが必要です。','こどものこうきしんをたいせつにはぐくむことがひつようです。','細心培養孩子的好奇心很重要。','It is important to carefully nurture a child’s curiosity.'],
['引きずる','重い箱を床の上で引きずらないでください。','おもいはこをゆかのうえでひきずらないでください。','請不要在地板上拖重箱子。','Please do not drag the heavy box across the floor.'],
['引きつる','緊張して、笑ったときに顔が少し引きつりました。','きんちょうして、わらったときにかおがすこしひきつりました。','因為緊張，笑的時候臉有點僵硬。','I was nervous, and my face stiffened slightly when I smiled.'],
['引き延ばす','結論をこれ以上引き延ばすべきではありません。','けつろんをこれいじょうひきのばすべきではありません。','不應該再拖延作出結論。','We should not delay the conclusion any longer.'],
['引き起こす','睡眠不足は集中力の低下を引き起こすことがあります。','すいみんぶそくはしゅうちゅうりょくのていかをひきおこすことがあります。','睡眠不足有時會造成注意力下降。','Lack of sleep can cause reduced concentration.'],
['引き継ぐ','来月から先輩の仕事を引き継ぐことになりました。','らいげつからせんぱいのしごとをひきつぐことになりました。','從下個月起，我將接手前輩的工作。','I will take over my senior colleague’s work next month.'],
['引き取る','修理が終わった自転車を店から引き取りました。','しゅうりがおわったじてんしゃをみせからひきとりました。','我從店裡領回修好的自行車。','I collected my repaired bicycle from the shop.'],
['引き締まる','試合が始まると、選手たちの表情が引き締まりました。','しあいがはじまると、せんしゅたちのひょうじょうがひきしまりました。','比賽一開始，選手們的神情就變得嚴肅起來。','When the match began, the players’ expressions became serious.'],
['引き渡す','警察は見つかった財布を持ち主に引き渡しました。','けいさつはみつかったさいふをもちぬしにひきわたしました。','警方把找到的錢包交還給失主。','The police handed the found wallet over to its owner.'],
['引き抜く','庭の雑草を根元から引き抜きました。','にわのざっそうをねもとからひきぬきました。','我把院子裡的雜草從根部拔了出來。','I pulled the weeds out of the garden by the roots.'],
['引き返す','雨がひどくなったので、途中で家へ引き返しました。','あめがひどくなったので、とちゅうでいえへひきかえしました。','雨越下越大，所以半路折返回家。','The rain became heavy, so I turned back home halfway.'],
['引き戻す','係員が危ない場所から子どもを引き戻しました。','かかりいんがあぶないばしょからこどもをひきもどしました。','工作人員把孩子從危險的地方拉了回來。','The attendant pulled the child back from the dangerous area.'],
['引き離す','先生はけんかしている二人を引き離しました。','せんせいはけんかしているふたりをひきはなしました。','老師把正在打架的兩個人分開了。','The teacher separated the two people who were fighting.'],
['引き裂く','強い力で紙を二つに引き裂きました。','つよいちからでかみをふたつにひきさきました。','我用力把紙撕成兩半。','I tore the paper in two with force.'],
['引っかかる','かばんがドアの取っ手に引っかかりました。','かばんがドアのとってにひっかかりました。','包包勾在門把上了。','My bag got caught on the door handle.'],
['引っ込む','雨が降り始めたので、子どもたちは家に引っ込みました。','あめがふりはじめたので、こどもたちはいえにひっこみました。','開始下雨了，所以孩子們回到屋裡。','It started raining, so the children went back inside.'],
['飲み込む','薬を水と一緒に飲み込みました。','くすりをみずといっしょにのみこみました。','我用水把藥吞了下去。','I swallowed the medicine with water.'],
['隠す','彼は手紙を机の引き出しに隠しました。','かれはてがみをつくえのひきだしにかくしました。','他把信藏在書桌抽屜裡。','He hid the letter in the desk drawer.'],
['映し出す','大きな画面が会場の様子を映し出しています。','おおきながめんがかいじょうのようすをうつしだしています。','大螢幕正顯示會場的情況。','The large screen is displaying what is happening at the venue.'],
['延ばす','会議を来週まで延ばすことになりました。','かいぎをらいしゅうまでのばすことになりました。','會議決定延期到下週。','The meeting has been postponed until next week.'],
['煙る','雨の向こうに山が白く煙って見えます。','あめのむこうにやまがしろくけむってみえます。','雨幕後的山看起來白濛濛的。','The mountain looks hazy and white through the rain.'],
['遠ざかる','電車が駅を出ると、町の明かりが遠ざかっていきました。','でんしゃがえきをでると、まちのあかりがとおざかっていきました。','電車離站後，城鎮的燈光逐漸遠去。','As the train left the station, the town lights receded into the distance.'],
['汚す','泥のついた靴で床を汚さないでください。','どろのついたくつでゆかをよごさないでください。','請不要穿沾泥的鞋子弄髒地板。','Please do not dirty the floor with muddy shoes.'],
['押し切る','彼は周囲の反対を押し切って計画を実行しました。','かれはしゅういのはんたいをおしきってけいかくをじっこうしました。','他不顧周圍反對，仍執行了計畫。','He pushed ahead with the plan despite opposition from those around him.'],
['押し入る','男が夜中に店へ押し入ったと報道されました。','おとこがよなかにみせへおしいったとほうどうされました。','新聞報導一名男子半夜闖入商店。','It was reported that a man broke into the shop during the night.'],
['横たわる','道の先には大きな山が横たわっています。','みちのさきにはおおきなやまがよこたわっています。','道路前方橫亙著一座大山。','A large mountain lies ahead beyond the road.'],
['横切る','猫が突然道路を横切りました。','ねこがとつぜんどうろをよこぎりました。','一隻貓突然穿過馬路。','A cat suddenly crossed the road.'],
['殴る','人を殴ってはいけません。','ひとをなぐってはいけません。','不可以打人。','You must not hit people.'],
['卸す','店では毎朝、大根を細かく卸して料理に使います。','みせではまいあさ、だいこんをこまかくおろしてりょうりにつかいます。','店裡每天早上把白蘿蔔磨細後用於料理。','At the shop, daikon is finely grated every morning for use in cooking.'],
['加わる','来月から新しいメンバーがチームに加わります。','らいげつからあたらしいメンバーがチームにくわわります。','下個月起會有新成員加入團隊。','A new member will join the team next month.'],
['悔やむ','もっと早く相談しなかったことを悔やんでいます。','もっとはやくそうだんしなかったことをくやんでいます。','我很後悔沒有更早商量。','I regret not asking for advice sooner.'],
['懐かしむ','祖父は昔の町の写真を見て若いころを懐かしんでいました。','そふはむかしのまちのしゃしんをみてわかいころをなつかしんでいました。','祖父看著老街照片，懷念年輕時的歲月。','My grandfather looked at old photographs of the town and fondly remembered his youth.'],
['改まる','規則が改まって、申請方法も変わりました。','きそくがあらたまって、しんせいほうほうもかわりました。','規則修訂後，申請方法也改變了。','The rules were revised, and the application procedure also changed.']
];

const vocab=b.entries.slice(150,200);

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
    id:'S'+String(1321+i).padStart(6,'0'),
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
      'slice004'
    ]),
    status:'Reviewed',
    source:
      'Japanese Engine v0.95 Source005 contextual Core Example '+
      'linguistic review slice 004.',
    confidence:'High',
    grammarLinks:Object.freeze([])
  });
});

const links=vocab.map((v,i)=>
  Object.freeze({
    sentenceId:'S'+String(1321+i).padStart(6,'0'),
    vocabularyId:v.id,
    role:'primary',
    surfaceForm:v.japanese
  })
);

return Object.freeze({
  schemaVersion:'0.4',
  batchId:'N4-B004-EXAMPLES-REVIEWED-004',
  sentences:Object.freeze(sentences),
  links:Object.freeze(links)
});
});
