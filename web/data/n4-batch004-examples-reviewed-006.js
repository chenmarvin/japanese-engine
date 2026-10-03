(function(root,factory){
const d=factory(
  typeof module==='object'&&module.exports
    ?require('./n4-batch004-source005.js')
    :root.JapaneseN4Batch004Source005
);
if(typeof module==='object'&&module.exports)module.exports=d;
else root.JapaneseN4Examples004Reviewed006=d;
})(typeof globalThis!=='undefined'?globalThis:this,function(b){

const rows=[
['割り当てる','新しい仕事を三人の担当者に割り当てました。','あたらしいしごとをさんにんのたんとうしゃにわりあてました。','我把新工作分配給三位負責人。','I assigned the new work to three people in charge.'],
['叶える','彼は長年の夢を叶えるために海外へ行きました。','かれはながねんのゆめをかなえるためにかいがいへいきました。','他為了實現多年的夢想而去了海外。','He went abroad to fulfill his long-held dream.'],
['勧める','医者は父に毎日少し運動することを勧めました。','いしゃはちちにまいにちすこしうんどうすることをすすめました。','醫生建議父親每天做一點運動。','The doctor advised my father to exercise a little every day.'],
['緩める','休憩の間にネクタイを少し緩めました。','きゅうけいのあいだにネクタイをすこしゆるめました。','休息時我把領帶稍微鬆開了。','I loosened my tie a little during the break.'],
['含める','参加費には昼食代も含めています。','さんかひにはちゅうしょくだいもふくめています。','參加費也包含午餐費。','The participation fee also includes the cost of lunch.'],
['詰まらせる','子どもが食べ物を喉に詰まらせないように注意してください。','こどもがたべものをのどにつまらせないようにちゅういしてください。','請注意不要讓孩子被食物噎住。','Please be careful that the child does not choke on food.'],
['虐げる','弱い立場の人を虐げることは許されません。','よわいたちばのひとをしいたげることはゆるされません。','不可以壓迫處於弱勢的人。','Oppressing people in a vulnerable position is unacceptable.'],
['休める','疲れたので、少し手を休めてお茶を飲みました。','つかれたので、すこしてをやすめておちゃをのみました。','因為累了，我停下手邊工作休息一下並喝了茶。','I was tired, so I rested my hands for a while and had some tea.'],
['救われる','困っていたとき、友人の優しい言葉に救われました。','こまっていたとき、ゆうじんのやさしいことばにすくわれました。','困難時，朋友溫暖的話讓我得到安慰。','When I was having a hard time, my friend’s kind words brought me relief.'],
['供える','お墓に花を供えて、家族で手を合わせました。','おはかにはなをそなえて、かぞくでてをあわせました。','我們在墓前供花，並全家一起合掌祭拜。','We offered flowers at the grave and prayed together as a family.'],
['強いる','会社が社員に無理な働き方を強いてはいけません。','かいしゃがしゃいんにむりなはたらきかたをしいてはいけません。','公司不應強迫員工以不合理的方式工作。','A company should not force employees to work under unreasonable conditions.'],
['強める','台風が近づき、雨と風がさらに強まる前に、窓の補強を強めました。','たいふうがちかづき、あめとかぜがさらに強まるまえに、まどのほきょうをつよめました。','颱風接近，在風雨進一步增強前，我們加強了窗戶的防護。','As the typhoon approached, we reinforced the windows before the rain and wind grew stronger.'],
['怯える','小さな犬が雷の音に怯えています。','ちいさないぬがかみなりのおとにおびえています。','小狗正害怕雷聲。','The small dog is frightened by the sound of thunder.'],
['恐れる','失敗を恐れずに、新しいことに挑戦してください。','しっぱいをおそれずに、あたらしいことにちょうせんしてください。','請不要害怕失敗，勇於挑戰新事物。','Do not fear failure; try something new.'],
['狭める','候補を三つに狭めてから、詳しく比較しました。','こうほをみっつにせばめてから、くわしくひかくしました。','把候選項目縮小到三個之後，我們再詳細比較。','We narrowed the choices down to three and then compared them carefully.'],
['曲げる','この針金を手でゆっくり曲げてください。','このはりがねをてでゆっくりまげてください。','請用手慢慢把這根鐵絲彎曲。','Please bend this wire slowly by hand.'],
['極める','彼は長年研究を続けて、その技術を極めました。','かれはながねんけんきゅうをつづけて、そのぎじゅつをきわめました。','他經過多年研究，終於精通了那項技術。','After years of study, he mastered the technique.'],
['禁じる','この建物では火の使用を禁じています。','このたてものではひのしようをきんじています。','這棟建築禁止使用火源。','The use of fire is prohibited in this building.'],
['近づける','説明が聞こえるように、椅子を先生の近くに近づけました。','せつめいがきこえるように、いすをせんせいのちかくにちかづけました。','為了聽清楚說明，我把椅子移近老師。','I moved my chair closer to the teacher so I could hear the explanation.'],
['近寄せる','危ないので、子どもを工事現場に近寄せないでください。','あぶないので、こどもをこうじげんばにちかよせないでください。','施工現場很危險，請不要讓孩子靠近。','It is dangerous, so please do not let children near the construction site.'],
['苦しめる','長い間、その病気が彼を苦しめていました。','ながいあいだ、そのびょうきがかれをくるしめていました。','那個疾病長期折磨著他。','The illness had troubled him for a long time.'],
['駆けつける','知らせを聞いて、家族がすぐ病院へ駆けつけました。','しらせをきいて、かぞくがすぐびょういんへかけつけました。','家人聽到消息後立刻趕到醫院。','After hearing the news, the family rushed to the hospital.'],
['繰り広げる','両チームは最後まで激しい試合を繰り広げました。','りょうチームはさいごまではげしいしあいをくりひろげました。','兩隊直到最後都展開了激烈的比賽。','The two teams fought an intense match until the very end.'],
['繰り上げる','台風が近づいたため、出発時間を一時間繰り上げました。','たいふうがちかづいたため、しゅっぱつじかんをいちじかんくりあげました。','因颱風接近，我們把出發時間提前了一小時。','Because the typhoon was approaching, we moved the departure time forward by one hour.'],
['群れる','池の近くにたくさんの鳥が群れています。','いけのちかくにたくさんのとりがむれています。','池塘附近聚集了許多鳥。','Many birds are flocking near the pond.'],
['傾ける','彼は相手の話に静かに耳を傾けました。','かれはあいてのはなしにしずかにみみをかたむけました。','他靜靜地傾聽對方說話。','He listened quietly to what the other person had to say.'],
['恵まれる','この地域は豊かな自然に恵まれています。','このちいきはゆたかなしぜんにめぐまれています。','這個地區擁有得天獨厚的豐富自然環境。','This area is blessed with abundant natural surroundings.'],
['携える','彼は地図を携えて、一人で山へ向かいました。','かれはちずをたずさえて、ひとりでやまへむかいました。','他帶著地圖獨自前往山區。','He took a map with him and headed into the mountains alone.'],
['経る','長い年月を経て、古い建物が修復されました。','ながいねんげつをへて、ふるいたてものがしゅうふくされました。','經過漫長歲月後，老建築獲得修復。','After many years had passed, the old building was restored.'],
['決め付ける','話を聞く前から相手が悪いと決め付けてはいけません。','はなしをきくまえからあいてがわるいときめつけてはいけません。','在聽對方說明之前，不可以武斷認定對方有錯。','You should not assume the other person is wrong before hearing what they have to say.'],

['関する','この本には日本の歴史に関する資料が多く載っています。','このほんにはにほんのれきしにかんするしりょうがおおくのっています。','這本書收錄了許多關於日本歷史的資料。','This book contains a great deal of material concerning Japanese history.'],
['対する','会社は利用者からの質問に対する回答を公開しました。','かいしゃはりようしゃからのしつもんにたいするかいとうをこうかいしました。','公司公布了針對使用者提問的回答。','The company published responses to questions from users.'],
['一人暮らし','大学に入ってから、一人暮らしを始めました。','だいがくにはいってから、ひとりぐらしをはじめました。','上大學之後，我開始一個人生活。','I started living alone after entering university.'],
['下書き','作文を提出する前に、まず下書きを作りました。','さくぶんをていしゅつするまえに、まずしたがきをつくりました。','交作文之前，我先寫了草稿。','Before submitting the essay, I first made a draft.'],
['下請け','この会社は大手メーカーの下請けとして部品を作っています。','このかいしゃはおおてメーカーのしたうけとしてぶひんをつくっています。','這家公司作為大型製造商的承包商生產零件。','This company manufactures parts as a subcontractor for a major manufacturer.'],
['回り道','工事中だったので、駅まで回り道をしました。','こうじちゅうだったので、えきまでまわりみちをしました。','因為道路施工，我繞路去了車站。','Because of construction, I took a detour to the station.'],
['娯楽','読書は私にとって大切な娯楽の一つです。','どくしょはわたしにとってたいせつなごらくのひとつです。','閱讀對我來說是一項重要的休閒娛樂。','Reading is one of my important forms of recreation.'],
['察する','彼の表情を見て、何か困っているのだと察しました。','かれのひょうじょうをみて、なにかこまっているのだとさっしました。','看到他的表情，我察覺到他似乎遇到了困難。','From his expression, I sensed that something was troubling him.'],
['失格','規則に違反すると、試合に失格になることがあります。','きそくにいはんすると、しあいにしっかくになることがあります。','違反規則時，有可能在比賽中被取消資格。','Breaking the rules can result in disqualification from the match.'],
['写真撮影','この美術館では写真撮影は禁止されています。','このびじゅつかんではしゃしんさつえいはきんしされています。','這座美術館禁止攝影。','Photography is prohibited in this museum.'],
['若返り','十分な睡眠で肌の若返りを期待する人もいます。','じゅうぶんなすいみんではだのわかがえりをきたいするひともいます。','有些人期待充足睡眠能讓肌膚恢復年輕。','Some people hope that sufficient sleep will help rejuvenate their skin.'],
['手当','けがをした選手はすぐに応急手当を受けました。','けがをしたせんしゅはすぐにおうきゅうてあてをうけました。','受傷的選手立刻接受了急救處置。','The injured player immediately received first aid.'],
['首尾','準備を十分にしたので、仕事は首尾よく進みました。','じゅんびをじゅうぶんにしたので、しごとはしゅびよくすすみました。','因為準備充分，工作進展順利。','Because we prepared thoroughly, the work proceeded successfully.'],

['か弱い','そのか弱い声は騒音の中ではほとんど聞こえませんでした。','そのかよわいこえはそうおんのなかではほとんどきこえませんでした。','那微弱的聲音在噪音中幾乎聽不見。','The frail voice was almost impossible to hear amid the noise.'],
['悪賢い','その悪賢い男は人をだまして利益を得ようとしました。','そのわるがしこいおとこはひとをだましてりえきをえようとしました。','那個狡猾的男人企圖欺騙別人獲利。','The cunning man tried to profit by deceiving others.'],
['安っぽい','値段は高かったのに、見た目は少し安っぽいです。','ねだんはたかかったのに、みためはすこしやすっぽいです。','明明價格很高，外觀看起來卻有點廉價。','Although it was expensive, it looks a little cheap.'],
['鋭い','この包丁は刃が鋭いので、扱いに注意してください。','このほうちょうははがするどいので、あつかいにちゅういしてください。','這把菜刀刀刃很鋒利，使用時請小心。','This kitchen knife has a sharp blade, so please handle it carefully.'],
['煙たい','部屋の中が煙たいので、窓を開けました。','へやのなかがけむたいので、まどをあけました。','房間裡煙霧嗆人，所以我打開了窗戶。','The room was smoky, so I opened the window.'],
['塩辛い','このスープは少し塩辛いので、水を足しましょう。','このスープはすこししおからいので、みずをたしましょう。','這碗湯有點鹹，加些水吧。','This soup is a little salty, so let us add some water.'],
['可愛らしい','庭に可愛らしい小さな花が咲いています。','にわにかわいらしいちいさなはながさいています。','院子裡開著可愛的小花。','Lovely little flowers are blooming in the garden.']
];

const vocab=b.entries.slice(250,300);

if(rows.length!==50)
  throw new Error(
    `expected 50 reviewed rows, got ${rows.length}`
  );

if(vocab.length!==50)
  throw new Error(
    `expected 50 vocabulary rows, got ${vocab.length}`
  );

const sentences=vocab.map((v,i)=>{
  const x=rows[i];

  if(x[0]!==v.japanese)
    throw new Error(
      `review order mismatch ${v.id}: `+
      `${v.japanese} != ${x[0]}`
    );

  return Object.freeze({
    id:'S'+String(1421+i).padStart(6,'0'),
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
      'slice006'
    ]),
    status:'Reviewed',
    source:
      'Japanese Engine v0.95 Source005 contextual Core Example '+
      'linguistic review slice 006.',
    confidence:'High',
    grammarLinks:Object.freeze([])
  });
});

const links=vocab.map((v,i)=>
  Object.freeze({
    sentenceId:'S'+String(1421+i).padStart(6,'0'),
    vocabularyId:v.id,
    role:'primary',
    surfaceForm:v.japanese
  })
);

return Object.freeze({
  schemaVersion:'0.4',
  batchId:'N4-B004-EXAMPLES-REVIEWED-006',
  sentences:Object.freeze(sentences),
  links:Object.freeze(links)
});
});
