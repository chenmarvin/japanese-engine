(function(root,factory){
const d=factory(
  typeof module==='object'&&module.exports
    ?require('./n4-batch004-source005.js')
    :root.JapaneseN4Batch004Source005
);
if(typeof module==='object'&&module.exports)module.exports=d;
else root.JapaneseN4Examples004Reviewed001=d;
})(typeof globalThis!=='undefined'?globalThis:this,function(b){

const rows=[
['ずっと','朝からずっと雨が降っています。','あさからずっとあめがふっています。','從早上開始一直在下雨。','It has been raining continuously since this morning.'],
['ぶつかる','自転車で走っていて、木にぶつかりました。','じてんしゃではしっていて、きにぶつかりました。','騎腳踏車時撞到了樹。','I bumped into a tree while riding my bicycle.'],
['ぶら下がる','木の枝から小さなかばんがぶら下がっています。','きのえだからちいさなかばんがぶらさがっています。','樹枝上吊著一個小包包。','A small bag is hanging from the tree branch.'],
['ぶら下げる','首からカメラをぶら下げて歩きました。','くびからカメラをぶらさげてあるきました。','把相機掛在脖子上走路。','I walked with a camera hanging from my neck.'],
['もっと','日本語をもっと上手に話せるようになりたいです。','にほんごをもっとじょうずにはなせるようになりたいです。','我想把日文說得更好。','I want to become able to speak Japanese even better.'],
['やり方','この機械のやり方を教えてください。','このきかいのやりかたをおしえてください。','請告訴我這台機器的操作方法。','Please show me how to use this machine.'],
['アイデア','会議で新しいアイデアを出しました。','かいぎであたらしいアイデアをだしました。','我在會議中提出了新的想法。','I suggested a new idea at the meeting.'],
['アルバム','旅行の写真をアルバムに入れました。','りょこうのしゃしんをアルバムにいれました。','把旅行的照片放進相簿裡了。','I put the travel photos in an album.'],
['ウイルス','このウイルスは人から人へ広がります。','このウイルスはひとからひとへひろがります。','這種病毒會在人與人之間傳播。','This virus spreads from person to person.'],
['リットル','この水は一リットルあります。','このみずはいちリットルあります。','這瓶水有一公升。','There is one liter of water here.'],
['一口','このケーキを一口食べてみてください。','このケーキをひとくちたべてみてください。','請試著吃一口這個蛋糕。','Please try a bite of this cake.'],
['園内','園内では自転車に乗らないでください。','えんないではじてんしゃにのらないでください。','園區內請不要騎腳踏車。','Please do not ride bicycles inside the park.'],
['学習','毎日一時間、日本語を学習しています。','まいにちいちじかん、にほんごをがくしゅうしています。','我每天學習一小時日文。','I study Japanese for one hour every day.'],
['宮殿','旅行で古い宮殿を見学しました。','りょこうでふるいきゅうでんをけんがくしました。','旅行時參觀了一座古老的宮殿。','I visited an old palace during my trip.'],
['恐ろしい','昨夜、恐ろしい夢を見ました。','さくや、おそろしいゆめをみました。','昨晚做了一個可怕的夢。','I had a frightening dream last night.'],
['勤め先','勤め先は駅の近くにあります。','つとめさきはえきのちかくにあります。','我的工作地點在車站附近。','My workplace is near the station.'],
['交代','疲れたので、弟と運転を交代しました。','つかれたので、おとうととうんてんをこうたいしました。','因為累了，所以和弟弟交換開車。','I was tired, so my younger brother and I took turns driving.'],
['更衣室','更衣室で運動着に着替えました。','こういしつでうんどうぎにきがえました。','在更衣室換上了運動服。','I changed into sports clothes in the changing room.'],
['合言葉','入口で合言葉を言って中に入りました。','いりぐちであいことばをいってなかにはいりました。','在入口說出口令後進去了。','I said the password at the entrance and went inside.'],
['作者','この小説の作者は有名な作家です。','このしょうせつのさくしゃはゆうめいなさっかです。','這本小說的作者是一位有名的作家。','The author of this novel is a famous writer.'],
['子守唄','母が赤ちゃんに子守唄を歌っています。','ははがあかちゃんにこもりうたをうたっています。','媽媽正在對嬰兒唱搖籃曲。','My mother is singing a lullaby to the baby.'],
['時代劇','祖父はテレビの時代劇を毎週見ています。','そふはテレビのじだいげきをまいしゅうみています。','祖父每週都看電視上的時代劇。','My grandfather watches a period drama on television every week.'],
['書き直す','間違いがあったので、作文を書き直しました。','まちがいがあったので、さくぶんをかきなおしました。','因為有錯誤，所以把作文重寫了。','There was a mistake, so I rewrote the composition.'],
['商社','兄は東京の商社で働いています。','あにはとうきょうのしょうしゃではたらいています。','哥哥在東京的商社工作。','My older brother works for a trading company in Tokyo.'],
['真夜中','真夜中に電話が鳴って目が覚めました。','まよなかにでんわがなってめがさめました。','半夜電話響了，把我吵醒了。','The phone rang at midnight and woke me up.'],
['図書室','昼休みに図書室で本を読みました。','ひるやすみにとしょしつでほんをよみました。','午休時在圖書室看了書。','I read a book in the library room during lunch break.'],
['大雨','大雨で電車が止まりました。','おおあめででんしゃがとまりました。','因為大雨，電車停駛了。','The train stopped because of the heavy rain.'],
['日本人','このクラスには日本人の学生が三人います。','このクラスにはにほんじんのがくせいがさんにんいます。','這個班上有三名日本學生。','There are three Japanese students in this class.'],
['不十分','説明が不十分だったので、もう一度説明しました。','せつめいがふじゅうぶんだったので、もういちどせつめいしました。','因為說明不充分，所以又說明了一次。','The explanation was insufficient, so I explained it again.'],
['やり直す','答えを間違えたので、最初からやり直しました。','こたえをまちがえたので、さいしょからやりなおしました。','因為答錯了，所以從頭重做。','I got the answer wrong, so I started over from the beginning.'],
['見つめる','子どもは空の星をじっと見つめていました。','こどもはそらのほしをじっとみつめていました。','孩子一直凝視著天空中的星星。','The child was gazing intently at the stars in the sky.'],
['愛嬌','あの店員は愛嬌があって人気があります。','あのてんいんはあいきょうがあってにんきがあります。','那位店員很討喜，所以很受歡迎。','That clerk is charming and popular.'],
['赤字','今年は売り上げが減って会社は赤字です。','ことしはうりあげがへってかいしゃはあかじです。','今年銷售額下降，公司出現虧損。','Sales fell this year, and the company is in the red.'],
['悪影響','寝不足は仕事に悪影響を与えます。','ねぶそくはしごとにあくえいきょうをあたえます。','睡眠不足會對工作造成不良影響。','Lack of sleep has a negative effect on work.'],
['憧れ','子どものころから海外生活に憧れがありました。','こどものころからかいがいせいかつにあこがれがありました。','從小就對海外生活抱有憧憬。','I have longed to live abroad since I was a child.'],
['顎','転んだときに顎を少し打ちました。','ころんだときにあごをすこしうちました。','跌倒時稍微撞到了下巴。','I hit my chin a little when I fell.'],
['朝一番','朝一番に病院へ電話しました。','あさいちばんにびょういんへでんわしました。','一大早就打電話到醫院。','I called the hospital first thing in the morning.'],
['足音','廊下から誰かの足音が聞こえます。','ろうかからだれかのあしおとがきこえます。','從走廊傳來某人的腳步聲。','I can hear someone’s footsteps from the hallway.'],
['味わい','この古い建物には特別な味わいがあります。','このふるいたてものにはとくべつなあじわいがあります。','這棟老建築有一種特別的韻味。','This old building has a special charm.'],
['預かり所','駅の預かり所に荷物を預けました。','えきのあずかりじょににもつをあずけました。','把行李寄放在車站的寄物處。','I left my luggage at the station baggage check.'],
['焦り','時間がなくても、焦りは禁物です。','じかんがなくても、あせりはきんもつです。','即使時間不夠，也不能焦躁。','Even when time is short, you should not panic.'],
['遊び相手','弟は近所の子を遊び相手にしています。','おとうとはきんじょのこをあそびあいてにしています。','弟弟把鄰居的小孩當作玩伴。','My younger brother plays with a child from the neighborhood.'],
['厚紙','箱を作るために厚紙を切りました。','はこをつくるためにあつがみをきりました。','為了做盒子剪了厚紙。','I cut some cardboard to make a box.'],
['宛先','封筒に宛先を書いてください。','ふうとうにあてさきをかいてください。','請在信封上寫收件地址。','Please write the address on the envelope.'],
['後書','本の最後にある後書を読みました。','ほんのさいごにあるあとがきをよみました。','讀了書末的後記。','I read the afterword at the end of the book.'],
['あの世','祖母はあの世でも祖父と一緒だと思います。','そぼはあのよでもそふといっしょだとおもいます。','我想祖母在另一個世界也和祖父在一起。','I think my grandmother is together with my grandfather in the afterlife too.'],
['脂','肉の脂を少し取ってから焼きました。','にくのあぶらをすこしとってからやきました。','先去掉一些肉上的脂肪再烤。','I removed some fat from the meat before grilling it.'],
['甘え','人の親切への甘えが強すぎるのはよくありません。','ひとのしんせつへのあまえがつよすぎるのはよくありません。','過度依賴別人的好意並不好。','It is not good to depend too much on other people’s kindness.'],
['網','川で魚を捕るために網を使いました。','かわでさかなをとるためにあみをつかいました。','為了在河裡捕魚使用了網子。','I used a net to catch fish in the river.'],
['雨降り','今日は一日中雨降りでした。','きょうはいちにちじゅうあめふりでした。','今天一整天都是雨天。','It was rainy all day today.']
];

const vocab=b.entries.slice(0,50);

if(rows.length!==50)
  throw new Error(
    'Slice 001 must contain exactly 50 reviewed rows'
  );

if(vocab.length!==50)
  throw new Error(
    'Slice 001 must map exactly 50 vocabulary records'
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
    id:'S'+String(1171+i).padStart(6,'0'),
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
      'slice001'
    ]),
    status:'Reviewed',
    source:
      'Japanese Engine v0.95 Source005 contextual Core Example '+
      'linguistic review slice 001.',
    confidence:'High',
    grammarLinks:Object.freeze([])
  });
});

const links=vocab.map((v,i)=>
  Object.freeze({
    sentenceId:
      'S'+String(1171+i).padStart(6,'0'),
    vocabularyId:v.id,
    role:'primary',
    surfaceForm:v.japanese
  })
);

return Object.freeze({
  schemaVersion:'0.4',
  batchId:'N4-B004-EXAMPLES-REVIEWED-001',
  sentences:Object.freeze(sentences),
  links:Object.freeze(links)
});
});
