(function(root,factory){
const d=factory(
  typeof module==='object'&&module.exports
    ?require('./n4-batch004-source005.js')
    :root.JapaneseN4Batch004Source005
);
if(typeof module==='object'&&module.exports)module.exports=d;
else root.JapaneseN4Examples004Reviewed003=d;
})(typeof globalThis!=='undefined'?globalThis:this,function(b){

const rows=[
['アナウンス','電車が遅れているというアナウンスが駅で流れました。','でんしゃがおくれているというアナウンスがえきでながれました。','車站播放了電車誤點的廣播。','An announcement that the train was delayed was made at the station.'],
['暗記','試験の前に新しい単語を二十個暗記しました。','しけんのまえにあたらしいたんごをにじゅっこあんきしました。','考試前背了二十個新單字。','I memorized twenty new words before the exam.'],
['言い訳','遅刻した理由を聞かれても、彼は言い訳をしませんでした。','ちこくしたりゆうをきかれても、かれはいいわけをしませんでした。','即使被問到遲到的原因，他也沒有找藉口。','Even when asked why he was late, he did not make excuses.'],
['行き来','この橋を渡って、毎日多くの人が町の間を行き来しています。','このはしをわたって、まいにちおおくのひとがまちのあいだをいききしています。','每天有許多人經由這座橋往來於城鎮之間。','Many people travel back and forth between the towns across this bridge every day.'],
['青白い','具合が悪いのか、彼の顔は青白く見えました。','ぐあいがわるいのか、かれのかおはあおじろくみえました。','也許身體不舒服，他的臉看起來很蒼白。','Perhaps he was unwell; his face looked pale.'],
['危うい','あと少しで車にぶつかるところで、危うい場面でした。','あとすこしでくるまにぶつかるところで、あやういばめんでした。','差一點就撞上汽車，是個十分危險的場面。','It was a dangerous moment; we nearly hit a car.'],
['淡い','春になると、この木には淡いピンクの花が咲きます。','はるになると、このきにはあわいピンクのはながさきます。','到了春天，這棵樹會開淡粉紅色的花。','In spring, pale pink flowers bloom on this tree.'],
['愛しい','久しぶりに会った愛しい家族を強く抱きしめました。','ひさしぶりにあったいとしいかぞくをつよくだきしめました。','我緊緊擁抱久違的摯愛家人。','I tightly hugged my beloved family whom I had not seen for a long time.'],
['薄暗い','薄暗い部屋で本を読むと目が疲れます。','うすぐらいへやでほんをよむとめがつかれます。','在昏暗的房間裡看書，眼睛會疲勞。','Reading in a dim room makes your eyes tired.'],
['羨ましい','毎年海外へ旅行できるなんて羨ましいです。','まいとしかいがいへりょこうできるなんてうらやましいです。','每年都能去國外旅行，真令人羨慕。','I am envious that you can travel abroad every year.'],
['明らか','調査の結果、事故の原因が明らかになりました。','ちょうさのけっか、じこのげんいんがあきらかになりました。','調查結果使事故原因變得明確了。','The investigation made the cause of the accident clear.'],
['悪質','悪質な電話には個人情報を教えないでください。','あくしつなでんわにはこじんじょうほうをおしえないでください。','遇到惡意電話時，請不要透露個人資料。','Do not give personal information to malicious callers.'],
['鮮やか','夕日に照らされて、空が鮮やかな赤に染まりました。','ゆうひにてらされて、そらがあざやかなあかにそまりました。','天空被夕陽染成鮮豔的紅色。','The sunset colored the sky a vivid red.'],
['当たり前','約束した時間を守るのは当たり前のことです。','やくそくしたじかんをまもるのはあたりまえのことです。','遵守約定的時間是理所當然的事。','It is only natural to keep an agreed time.'],
['新た','会社は来月から新たな制度を始めます。','かいしゃはらいげつからあらたなせいどをはじめます。','公司將從下個月開始實施新的制度。','The company will introduce a new system next month.'],
['安易','十分に調べずに安易な判断をするべきではありません。','じゅうぶんにしらべずにあんいなはんだんをするべきではありません。','不應該在沒有充分調查的情況下輕率判斷。','You should not make a careless decision without investigating thoroughly.'],
['明け方','明け方に雨がやんで、空が少し明るくなりました。','あけがたにあめがやんで、そらがすこしあかるくなりました。','黎明時雨停了，天空稍微亮了起來。','The rain stopped around dawn, and the sky became a little brighter.'],
['朝方','朝方は冷えましたが、昼には暖かくなりました。','あさがたはひえましたが、ひるにはあたたかくなりました。','清晨很冷，但到了中午就暖和了。','It was cold early in the morning, but it became warm by noon.'],
['後から','先に会場へ行ってください。私は後から行きます。','さきにかいじょうへいってください。わたしはあとからいきます。','請先去會場，我之後再過去。','Please go to the venue first. I will come later.'],
['改めて','詳しい日程については、改めてご連絡します。','くわしいにっていについては、あらためてごれんらくします。','關於詳細日程，我會再正式聯絡您。','I will contact you again regarding the detailed schedule.'],
['生き生き','子どもたちは外に出ると、生き生きと遊び始めました。','こどもたちはそとにでると、いきいきとあそびはじめました。','孩子們一到戶外，就充滿活力地玩了起來。','Once outside, the children began playing energetically.'],
['以後','この事故以後、毎朝安全を確認するようになりました。','このじこいご、まいあさあんぜんをかくにんするようになりました。','自從這次事故以後，我開始每天早上確認安全。','Since this accident, I have made a habit of checking safety every morning.'],
['以前','以前はこの場所に小さな映画館がありました。','いぜんはこのばしょにちいさなえいがかんがありました。','以前這個地方有一家小電影院。','There used to be a small movie theater here.'],
['お菓子屋','駅前のお菓子屋で家族へのお土産を買いました。','えきまえのおかしやでかぞくへのおみやげをかいました。','我在車站前的點心店買了送給家人的伴手禮。','I bought souvenirs for my family at the sweet shop in front of the station.'],
['お金持ち','あの大きな家にはお金持ちの家族が住んでいるそうです。','あのおおきないえにはおかねもちのかぞくがすんでいるそうです。','聽說那棟大房子裡住著一個富裕的家庭。','I hear that a wealthy family lives in that large house.'],
['お守り','旅行の安全を願って、神社でお守りを買いました。','りょこうのあんぜんをねがって、じんじゃでおまもりをかいました。','為了祈求旅途平安，我在神社買了御守。','I bought a protective charm at the shrine for a safe trip.'],
['お小遣い','子どもは毎月のお小遣いを少しずつ貯金しています。','こどもはまいげつのおこづかいをすこしずつちょきんしています。','孩子每個月都把零用錢一點一點存起來。','The child saves a little of their allowance every month.'],
['お世辞','彼はお世辞ではなく、本当に料理がおいしいと言ってくれました。','かれはおせじではなく、ほんとうにりょうりがおいしいといってくれました。','他不是在恭維，而是真的說料理很好吃。','He was not flattering me; he genuinely said the food was delicious.'],
['お年玉','正月に祖父母からお年玉をもらいました。','しょうがつにそふぼからおとしだまをもらいました。','新年時我從祖父母那裡收到了壓歲錢。','I received New Year’s money from my grandparents.'],
['ガラス戸','店のガラス戸を開けると、冷たい風が入ってきました。','みせのガラスどをあけると、つめたいかぜがはいってきました。','一打開店裡的玻璃門，冷風就吹了進來。','When I opened the shop’s glass door, cold air came in.'],
['けが人','救急隊がけが人を病院へ運びました。','きゅうきゅうたいがけがにんをびょういんへはこびました。','救護人員把傷者送到了醫院。','The emergency crew took the injured person to the hospital.'],
['この辺','この辺にコンビニがあるか知っていますか。','このへんにコンビニがあるかしっていますか。','你知道這附近有沒有便利商店嗎？','Do you know whether there is a convenience store around here?'],
['コピー機','事務所のコピー機が故障して、資料を印刷できません。','じむしょのコピーきがこしょうして、しりょうをいんさつできません。','辦公室的影印機故障了，無法列印資料。','The office copier is broken, so I cannot print the documents.'],
['ゴミ箱','空になったペットボトルをゴミ箱に捨てました。','からになったペットボトルをごみばこにすてました。','我把空的寶特瓶丟進垃圾桶。','I threw the empty plastic bottle into the trash can.'],
['シャボン玉','子どもたちが公園で大きなシャボン玉を作っています。','こどもたちがこうえんでおおきなシャボンだまをつくっています。','孩子們正在公園裡吹出大大的肥皂泡。','The children are making large soap bubbles in the park.'],
['そよ風','窓から涼しいそよ風が入ってきました。','まどからすずしいそよかぜがはいってきました。','涼爽的微風從窗戶吹了進來。','A cool gentle breeze came in through the window.'],
['ため息','仕事が終わらず、彼は大きなため息をつきました。','しごとがおわらず、かれはおおきなためいきをつきました。','工作做不完，他深深嘆了一口氣。','Unable to finish his work, he let out a deep sigh.'],
['タンパク質','運動した後は、タンパク質を含む食事を取るようにしています。','うんどうしたあとは、たんぱくしつをふくむしょくじをとるようにしています。','運動後，我會盡量吃含有蛋白質的餐點。','After exercising, I try to eat meals that contain protein.'],
['ちり紙','鼻をかむために、ちり紙を一枚取りました。','はなをかむために、ちりがみをいちまいとりました。','為了擤鼻涕，我拿了一張衛生紙。','I took a piece of tissue to blow my nose.'],
['つま先','背が届かなかったので、つま先で立って棚の本を取りました。','せがとどかなかったので、つまさきでたってたなのほんをとりました。','因為身高搆不到，我踮起腳尖拿了架子上的書。','I could not reach, so I stood on my toes and took the book from the shelf.'],
['テレビ局','駅の近くに新しいテレビ局の建物ができました。','えきのちかくにあたらしいテレビきょくのたてものができました。','車站附近蓋了一棟新的電視台大樓。','A new television station building was constructed near the station.'],
['テレビ番組','家族で毎週同じテレビ番組を楽しみに見ています。','かぞくでまいしゅうおなじテレビばんぐみをたのしみにみています。','我們全家每週都期待收看同一個電視節目。','Our family looks forward to watching the same television program every week.'],
['ドラム缶','工場の外に古いドラム缶が三つ並んでいます。','こうじょうのそとにふるいドラムかんがみっつならんでいます。','工廠外面並排放著三個舊鐵桶。','Three old metal drums are lined up outside the factory.'],
['ばい菌','食事の前に手を洗って、ばい菌を落としましょう。','しょくじのまえにてをあらって、ばいきんをおとしましょう。','吃飯前洗手，把病菌洗掉吧。','Let’s wash our hands before eating to remove germs.'],
['バス停','雨が降っていたので、バス停の屋根の下で待ちました。','あめがふっていたので、バスていのやねのしたでまちました。','因為下雨，我在公車站的屋頂下等車。','Because it was raining, I waited under the roof at the bus stop.'],
['パン屋','朝、駅前のパン屋で焼きたてのパンを買いました。','あさ、えきまえのパンやでやきたてのパンをかいました。','早上我在車站前的麵包店買了剛烤好的麵包。','In the morning, I bought freshly baked bread at the bakery near the station.'],
['パン粉','魚にパン粉をつけてから油で揚げました。','さかなにパンこをつけてからあぶらであげました。','魚裹上麵包粉後再用油炸。','I coated the fish with breadcrumbs and then fried it in oil.'],
['ビー玉','子どものころ、友達とビー玉でよく遊びました。','こどものころ、ともだちとビーだまでよくあそびました。','小時候我常和朋友玩玻璃彈珠。','When I was a child, I often played with marbles with my friends.'],
['ひとり言','父は考え事をしていると、よくひとり言を言います。','ちちはかんがえごとをしていると、よくひとりごとをいいます。','父親思考事情時常常會自言自語。','My father often talks to himself when he is thinking.'],
['ひな祭り','三月三日のひな祭りに、家族でひな人形を飾りました。','さんがつみっかのひなまつりに、かぞくでひなにんぎょうをかざりました。','三月三日女兒節時，全家一起擺設了雛人形。','On the Hinamatsuri festival on March 3, our family displayed hina dolls.']
];

const vocab=b.entries.slice(100,150);

if(rows.length!==50)
  throw new Error(
    'Slice 003 must contain exactly 50 reviewed rows'
  );

if(vocab.length!==50)
  throw new Error(
    'Slice 003 must map exactly 50 vocabulary records'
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
    id:'S'+String(1271+i).padStart(6,'0'),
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
      'slice003'
    ]),
    status:'Reviewed',
    source:
      'Japanese Engine v0.95 Source005 contextual Core Example '+
      'linguistic review slice 003.',
    confidence:'High',
    grammarLinks:Object.freeze([])
  });
});

const links=vocab.map((v,i)=>
  Object.freeze({
    sentenceId:
      'S'+String(1271+i).padStart(6,'0'),
    vocabularyId:v.id,
    role:'primary',
    surfaceForm:v.japanese
  })
);

return Object.freeze({
  schemaVersion:'0.4',
  batchId:'N4-B004-EXAMPLES-REVIEWED-003',
  sentences:Object.freeze(sentences),
  links:Object.freeze(links)
});
});
