'use strict';
// v2.10 F21-003 — AI-drafted (Claude, claude-opus-5-5, 2026-12-07) teaching content for the N3 (provisional) patterns
// GP000037–GP000048: one explanation per pattern (it becomes the pattern's Help topic HT000072–HT000083 and its Rule
// Explanation), three grammar example sentences (SG000001–SG000036, OD-3) and two linked Core Examples per topic.
// Nothing here is learner-facing until the owner ACCEPTs it on a V210-GRAMMAR-SHEET (web/data/v210-grammar-review.js).
// The explanations follow the owner's binding notes on V210-GRAMMAR-SELECTION-SHEET-001 (cause ため vs purpose ために,
// adverse passive 雨に降られた, ことがある vs Vたことがある, regret in てしまう depends on context, the four senses of
// によって and によると, てある vs ている／ておく, 間 vs 間に, ことにする vs ことになる, そうだ exceptions and hearsay,
// ようにする vs ようになる, 食べなくなる vs 食べないようになる).
// Example words: [headword, Master ID]; words outside Master would be listed in `outside` (none are needed).
const DRAFTER='Claude (claude-opus-5-5), AI-drafted';
const P=(gpId,helpId,key,titleJa,titleZhTW,titleEn,summaryZhTW,summaryEn,refs,coreRefs,examples)=>({gpId,helpId,key,titleJa,titleZhTW,titleEn,
 summaryZhTW,summaryEn,cfRefs:refs.cf||[],afRefs:refs.af||[],coreRefs,examples});
const X=(japanese,kana,en,zhTW,words,outside=[])=>({japanese,kana,en,zhTW,words,outside});
const PATTERNS=[
 P('GP000037','HT000072','tameNiPurpose','～ために（目的）','「～ために」：表示目的','～ために: purpose',
  '「～ために」表示目的，意思是「為了～」。動詞用辭書形接「ために」（買うために），名詞用「Nのために」（健康のために）。它用於主語自己能控制的目標；如果目標是能力或不受意志控制的結果，通常改用「～ように」（よく聞こえるように）。另外，「ため（に）」也可以表示原因（雨のために試合が中止になった），要依上下文判斷。',
  '～ために expresses purpose: "in order to ~" or "for the sake of ~". Verbs take the dictionary form + ために (買うために); nouns take Nのために (健康のために). It is used for a goal the subject can control; for an ability or an outcome outside one\'s control, ～ように is usually used instead (よく聞こえるように). ため（に） can also give a cause (雨のために試合が中止になった), so read it in context.',
  {cf:['CF001']},['S001159','S001130'],[
  X('外国の大学に入るために、毎日勉強しています。','がいこくの だいがくに はいるために、まいにち べんきょうして います。','I study every day in order to get into a university abroad.','為了進國外的大學，我每天都在念書。',[['外国','V000221'],['大学'],['入る'],['毎日'],['勉強する']]),
  X('写真を撮るために、カメラを買いました。','しゃしんを とるために、カメラを かいました。','I bought a camera to take photos.','為了拍照，我買了相機。',[['写真'],['撮る'],['カメラ'],['買う']]),
  X('健康のために、毎朝歩いています。','けんこうの ために、まいあさ あるいて います。','I walk every morning for my health.','為了健康，我每天早上都去走路。',[['健康'],['毎朝'],['歩く']])]),
 P('GP000038','HT000073','niUkemi','Nに＋受身','被動句：「Nに＋被動形」','The passive: Nに + passive verb',
  '被動句表示主語「受到」某個動作。形式是「（動作者）に＋被動形」：五段動詞把語尾改成あ段再加「れる」（呼ぶ→呼ばれる），一段動詞加「られる」（見る→見られる），「する」變成「される」，「来る」變成「来られる」。動作者用「に」標示（先生に呼ばれた）。日語還有「受害的被動」：主語因為別人的動作或某件事而受到困擾，連不及物動詞也能用（雨に降られた、子供に泣かれた）。一段動詞的「られる」和可能形同形，要看上下文分辨。',
  'The passive presents the subject as receiving an action. The form is (agent)に + passive verb: godan verbs change the final sound to the あ-row and add れる (呼ぶ → 呼ばれる), ichidan verbs add られる (見る → 見られる), する becomes される and 来る becomes 来られる. The agent is marked with に (先生に呼ばれた). Japanese also has an adverse passive, in which the subject is troubled by someone\'s action or by an event, even with intransitive verbs (雨に降られた, 子供に泣かれた). Ichidan られる looks the same as the potential, so context decides.',
  {cf:['CF011']},['S002160','S001821'],[
  X('弟にケーキを食べられました。','おとうとに ケーキを たべられました。','My cake was eaten by my younger brother.','我的蛋糕被弟弟吃掉了。',[['弟'],['ケーキ'],['食べる']]),
  X('先生に名前を呼ばれました。','せんせいに なまえを よばれました。','My name was called by the teacher.','我被老師叫到名字。',[['先生'],['名前'],['呼ぶ']]),
  X('帰りに雨に降られて、服がぬれました。','かえりに あめに ふられて、ふくが ぬれました。','I got caught in the rain on the way home, and my clothes got wet.','回家路上被雨淋到，衣服都濕了。',[['帰り'],['雨'],['降る'],['服'],['ぬれる']])]),
 P('GP000039','HT000074','kotoGaAruSometimes','～ことがある（時々）','「～ことがある」：有時會～','～ことがある: sometimes ~',
  '「動詞辭書形／ない形＋ことがある」表示「有時會～」「偶爾會～」，說的是不常發生、但確實會發生的事（電車が遅れることがある、朝ご飯を食べないことがある）。禮貌體是「ことがあります」。要和「動詞た形＋ことがある」區分：那是表示經驗「曾經～過」（日本へ行ったことがある）。',
  'The dictionary form or ない form + ことがある means "sometimes ~" or "there are times when ~": something that does not happen often but does happen (電車が遅れることがある, 朝ご飯を食べないことがある). The polite form is ことがあります. Do not confuse it with the た form + ことがある, which expresses experience, "have done ~" (日本へ行ったことがある).',
  {cf:['CF001','CF003']},['S001551','S001550'],[
  X('朝はバスが遅れることがあります。','あさは バスが おくれることが あります。','The bus is sometimes late in the morning.','早上公車有時會誤點。',[['朝'],['バス','V000471'],['遅れる']]),
  X('忙しい時は、昼ご飯を食べないことがあります。','いそがしい ときは、ひるごはんを たべないことが あります。','When I am busy, I sometimes do not eat lunch.','忙的時候，我有時不吃午餐。',[['忙しい'],['時'],['昼ご飯'],['食べる']]),
  X('父は休みの日も会社へ行くことがあります。','ちちは やすみの ひも かいしゃへ いくことが あります。','My father sometimes goes to the office even on his days off.','我爸爸有時連休假日也會去公司。',[['父'],['休み'],['日'],['会社'],['行く']])]),
 P('GP000040','HT000075','teShimau','～てしまう（完了・意図しない結果）','「～てしまう」：完了或非預期的結果','～てしまう: completion or an unintended result',
  '「動詞て形＋しまう」有兩個主要用法：一是把動作完全做完（宿題を全部やってしまった），二是發生了說話者不希望或沒預料到的結果（財布を忘れてしまった）。是否帶有遺憾要看上下文，不是每次都有。口語常縮成「～ちゃう」「～じゃう」（忘れちゃった、飲んじゃった）。',
  'Vて + しまう has two main uses: doing something completely (宿題を全部やってしまった) and an outcome the speaker did not want or expect (財布を忘れてしまった). Whether it carries regret depends on the context; it does not always. In casual speech it often contracts to ～ちゃう or ～じゃう (忘れちゃった, 飲んじゃった).',
  {cf:['CF009']},['S001832','S000888'],[
  X('電車に傘を忘れてしまいました。','でんしゃに かさを わすれて しまいました。','I left my umbrella on the train.','我把雨傘忘在電車上了。',[['電車'],['傘'],['忘れる']]),
  X('面白くて、一晩でその本を全部読んでしまいました。','おもしろくて、ひとばんで その ほんを ぜんぶ よんで しまいました。','It was so interesting that I read the whole book in one night.','因為太有趣了，我一個晚上就把那本書全部看完了。',[['面白い'],['一晩'],['本'],['全部'],['読む']]),
  X('寝坊して、バスに遅れてしまいました。','ねぼうして、バスに おくれて しまいました。','I overslept and missed the bus.','我睡過頭，沒趕上公車。',[['寝坊'],['バス','V000471'],['遅れる']])]),
 P('GP000041','HT000076','niYotte','～によって／～による','「～によって／～による」：藉由、依～而異、由於、由','～によって／～による: means, variation, cause, agent',
  '「Nによって」有幾個用法：①方法、手段「藉由～」（話し合いによって解決する）；②「依～而異」（人によって考え方が違う）；③原因「由於～」（地震によって道路が壊れた）；④被動句中的動作者「由～」（この寺は有名な建築家によって建てられた）。修飾名詞時用「Nによる＋名詞」（地震による被害）。「によると」「によれば」是「根據～（消息來源）」，屬於不同的表達。這個句型只在句子中辨識，不用來自動產生練習。',
  'Nによって has several uses: (1) means, "by means of ~" (話し合いによって解決する); (2) "depending on ~" (人によって考え方が違う); (3) cause, "due to ~" (地震によって道路が壊れた); (4) the agent in a passive sentence, "by ~" (この寺は有名な建築家によって建てられた). Before a noun it becomes Nによる + noun (地震による被害). によると and によれば mean "according to" a source and are a different expression. This pattern is recognised in sentences but not generated for practice.',
  {},['S002058','S001223'],[
  X('国によって、習慣が違います。','くにに よって、しゅうかんが ちがいます。','Customs differ from country to country.','習慣因國家而異。',[['国'],['習慣'],['違う']]),
  X('台風による被害が大きかったです。','たいふうに よる ひがいが おおきかったです。','The damage from the typhoon was severe.','颱風造成的災害很嚴重。',[['台風'],['被害'],['大きい']]),
  X('この問題は話し合いによって解決しました。','この もんだいは はなしあいに よって かいけつしました。','This problem was resolved through discussion.','這個問題透過討論解決了。',[['問題'],['話し合い'],['解決']])]),
 P('GP000042','HT000077','teAru','他動詞＋てある','「他動詞て形＋ある」：結果狀態','Transitive verb + てある: a resulting state',
  '「他動詞て形＋ある」表示某人有意做了某個動作，而結果的狀態現在還保留著（窓が開けてある：窗戶〔有人〕打開了，現在開著）。動作的對象通常用「が」：「ドアに名前が書いてある」。要和「自動詞て形＋いる」區分：「窓が開いている」只描述窗戶開著，不涉及是誰做的。也和「～ておく」不同：「ておく」著重事先準備的動作，「てある」著重準備之後留下的狀態。這個句型需要知道動詞是不是他動詞，所以只在句子中辨識，不自動產生練習。',
  'Transitive verb te-form + ある describes a state that someone deliberately brought about and that still remains (窓が開けてある: the window has been opened and is open). The object of the action is usually marked with が: ドアに名前が書いてある. Compare intransitive te-form + いる: 窓が開いている simply describes the window as open, with no one implied. It also differs from ～ておく, which focuses on the action of preparing in advance; てある focuses on the state left afterwards. Because it needs to know whether a verb is transitive, this pattern is recognised in sentences but not generated for practice.',
  {cf:['CF009']},['S001494','S003358'],[
  X('机の上に手紙が置いてあります。','つくえの うえに てがみが おいて あります。','A letter has been left on the desk.','桌上放著一封信。',[['机'],['上'],['手紙'],['置く']]),
  X('冷蔵庫にお茶が冷やしてあります。','れいぞうこに おちゃが ひやして あります。','Some tea has been put in the fridge to chill.','冰箱裡冰著茶。',[['冷蔵庫'],['お茶'],['冷やす']]),
  X('手帳に来週の予定が書いてあります。','てちょうに らいしゅうの よていが かいて あります。','Next week\'s schedule is written in my planner.','記事本上寫著下週的行程。',[['手帳'],['来週'],['予定'],['書く']])]),
 P('GP000043','HT000078','aidaNi','～間／～間に','「～間」與「～間に」：在～期間','～間 and ～間に: during ~',
  '「間」和「間に」都表示「在～的期間」，接在「Vている」「Vる」或「Nの」後面。差別在後句：「間」表示在整段期間內一直持續的狀態或動作（夏休みの間、ずっと実家にいた：暑假期間一直待在老家），「間に」表示在那段期間內某個時間點發生的事或變化（留守の間に荷物が届いた：不在家的期間包裹送到了）。這個句型只在句子中辨識，不自動產生練習。',
  '間 and 間に both mean "during ~" and follow Vている, Vる or Nの. The difference lies in the main clause: 間 is used when a state or action continues throughout the period (夏休みの間、ずっと実家にいた: I stayed at my parents\' home all through the summer break), and 間に when something happens or changes at some point within it (留守の間に荷物が届いた: a package arrived while I was out). This pattern is recognised in sentences but not generated for practice.',
  {},['S001226','S001424'],[
  X('子供が寝ている間に、部屋を片付けました。','こどもが ねて いる あいだに、へやを かたづけました。','I tidied the room while my child was asleep.','趁孩子睡覺的時候，我把房間整理好了。',[['子供','V000111'],['寝る'],['部屋'],['片付ける']]),
  X('夏休みの間、ずっとアルバイトをしていました。','なつやすみの あいだ、ずっと アルバイトを して いました。','I worked part-time all through the summer break.','暑假期間我一直在打工。',[['夏休み'],['ずっと'],['アルバイト']]),
  X('留守の間に、荷物が届きました。','るすの あいだに、にもつが とどきました。','A package arrived while I was out.','我不在家的時候，包裹送到了。',[['留守'],['荷物'],['届く']])]),
 P('GP000044','HT000079','teOku','～ておく','「～ておく」：事先做好、維持原狀','～ておく: doing in advance, leaving as it is',
  '「動詞て形＋おく」有兩個用法：一是為了之後的需要，事先把事情做好（旅行の前にホテルを予約しておく）；二是讓某個狀態維持原樣（窓を開けておいてください：請讓窗戶開著）。口語常縮成「～とく」「～どく」（買っとく、読んどく）。要和「～てある」區分：「ておく」著重做準備的動作，「てある」著重準備之後留下的狀態。',
  'Vて + おく has two uses: doing something in advance for later (旅行の前にホテルを予約しておく) and leaving something as it is (窓を開けておいてください: please leave the window open). In casual speech it often contracts to ～とく or ～どく (買っとく, 読んどく). Compare ～てある: ておく focuses on the action of preparing, てある on the state left afterwards.',
  {cf:['CF009']},['S003359','S003410'],[
  X('ホテルはもう予約しておきました。','ホテルは もう よやくして おきました。','I have already booked the hotel.','飯店我已經先訂好了。',[['ホテル'],['もう'],['予約']]),
  X('会議の資料をコピーしておきます。','かいぎの しりょうを コピーして おきます。','I will make copies of the meeting materials in advance.','我會先把會議資料影印好。',[['会議'],['資料'],['コピーする']]),
  X('暑いので、窓を開けておいてください。','あついので、まどを あけて おいて ください。','It is hot, so please leave the window open.','很熱，請讓窗戶開著。',[['暑い'],['窓'],['開ける','V000125']])]),
 P('GP000045','HT000080','youNiSuru','～ようにする','「～ようにする」：盡量～、設法（不）～','～ようにする: trying to, making a point of',
  '「動詞辭書形／ない形＋ようにする」表示有意識地努力去做或不做某事，或把它養成習慣，相當於「盡量～」「設法（不）～」（毎日野菜を食べるようにしている、遅れないようにする）。「ようにしている」常表示持續的習慣。要和「～ようになる」區分：「ようにする」是自己努力去促成，「ようになる」是能力或習慣產生的變化（話せるようになった）。',
  'The dictionary form or ない form + ようにする means making a deliberate effort to do or not do something, or making it a habit: "try to ~", "make a point of (not) ~" (毎日野菜を食べるようにしている, 遅れないようにする). ようにしている often describes an ongoing habit. Compare ～ようになる: ようにする is one\'s own effort to bring something about, while ようになる describes a change in ability or habit (話せるようになった).',
  {cf:['CF001','CF003']},['S002203','S003131'],[
  X('夜遅くまでテレビを見ないようにしています。','よる おそくまで テレビを みないように して います。','I try not to watch TV until late at night.','我盡量不看電視看到太晚。',[['夜'],['遅い'],['テレビ'],['見る']]),
  X('約束の時間に遅れないようにしてください。','やくそくの じかんに おくれないように して ください。','Please make sure you are not late for the appointment.','請注意不要比約好的時間晚到。',[['約束'],['時間'],['遅れる']]),
  X('できるだけ階段を使うようにしています。','できるだけ かいだんを つかうように して います。','I try to use the stairs as much as possible.','我盡量走樓梯。',[['できるだけ'],['階段'],['使う']])]),
 P('GP000046','HT000081','kotoNiNaru','～ことになる','「～ことになる」：決定將～、結果就會～','～ことになる: it has been decided; it turns out',
  '「動詞辭書形／ない形＋ことになる」表示不是由自己單方面決定，而是由別人、組織或情況安排決定的事（来月、大阪へ転勤することになった：決定下個月將調到大阪），也可以表示依邏輯推下去的結果（このままだと遅刻することになる：這樣下去就會遲到）。中文不一定要用被動。已經決定的事常用「ことになった」，規定則用「ことになっている」。要和「～ことにする」區分：「ことにする」是自己做的決定。',
  'The dictionary form or ない form + ことになる expresses something decided or arranged by others, an organisation or circumstances, not by the speaker alone (来月、大阪へ転勤することになった: it has been decided that I will transfer to Osaka next month). It can also give a logical consequence (このままだと遅刻することになる: at this rate I will end up being late). ことになった is common for a decision already made, and ことになっている for a rule. Compare ～ことにする, which is one\'s own decision.',
  {cf:['CF001','CF003']},['S001343','S002091'],[
  X('来月から外国で働くことになりました。','らいげつから がいこくで はたらくことに なりました。','It has been decided that I will work abroad from next month.','已經決定下個月起到國外工作。',[['来月'],['外国','V000221'],['働く']]),
  X('この部屋では、靴を脱ぐことになっています。','この へやでは、くつを ぬぐことに なって います。','The rule is that you take off your shoes in this room.','這個房間規定要脫鞋。',[['部屋'],['靴'],['脱ぐ']]),
  X('今日の会議には、私が出ることになりました。','きょうの かいぎには、わたしが でることに なりました。','It has been decided that I will attend today\'s meeting.','決定由我出席今天的會議。',[['今日'],['会議'],['私'],['出る']])]),
 P('GP000047','HT000082','souDaAppearance','～そうだ（様態）','「～そうだ」（樣態）：看起來好像～、快要～了','～そうだ (appearance): looks like, seems about to',
  '樣態的「そうだ」表示根據眼睛看到的樣子做判斷：「看起來好像～」，或表示事情「快要～了」。接續：動詞用ます形去掉「ます」（降ります→降りそうだ），い形容詞去掉「い」（おいしい→おいしそうだ），な形容詞用語幹（元気→元気そうだ）。例外：「いい」→「よさそうだ」，「ない」→「なさそうだ」。否定說法另有規則（降りそうにない、おいしくなさそうだ）。修飾名詞用「そうな」（おいしそうなケーキ），修飾動詞用「そうに」（楽しそうに話す）。要和傳聞的「そうだ」區分：「普通形＋そうだ」表示「聽說～」（雨が降るそうだ）。',
  'そうだ of appearance gives a judgement from how something looks, "looks like ~", or says that something "seems about to ~". It attaches to the ます-stem of a verb (降ります → 降りそうだ), to an i-adjective without い (おいしい → おいしそうだ) and to a na-adjective stem (元気 → 元気そうだ). Exceptions: いい → よさそうだ and ない → なさそうだ. Negatives follow their own rules (降りそうにない, おいしくなさそうだ). Before a noun it becomes そうな (おいしそうなケーキ), and before a verb そうに (楽しそうに話す). Do not confuse it with hearsay: the plain form + そうだ means "I hear that ~" (雨が降るそうだ).',
  {cf:['CF002'],af:['AF010']},['S002363','S003197'],[
  X('空が暗いですね。雨が降りそうです。','そらが くらいですね。あめが ふりそうです。','The sky is dark, isn\'t it? It looks like it is going to rain.','天色好暗喔。好像快要下雨了。',[['空','V000164'],['暗い'],['雨'],['降る']]),
  X('このケーキはとてもおいしそうですね。','この ケーキは とても おいしそうですね。','This cake looks really delicious.','這個蛋糕看起來很好吃呢。',[['ケーキ'],['とても'],['おいしい']]),
  X('彼は元気そうな顔をしていました。','かれは げんきそうな かおを して いました。','He looked well.','他看起來氣色很好。',[['彼'],['元気'],['顔']])]),
 P('GP000048','HT000083','youNiNaru','～ようになる','「～ようになる」：變得（能）～、開始會～','～ようになる: coming to (be able to) do',
  '「動詞辭書形／ない形（包括可能形）＋ようになる」表示能力、習慣或狀況逐漸發生變化：「變得（能）～」「開始會～」。用可能形表示能力的變化（泳げるようになった：學會游泳了），用辭書形表示習慣的變化（毎朝走るようになった：開始每天早上跑步），用ない形表示不再做某事（甘いものを食べないようになった）。「食べなくなった」也表示不再吃，而且更常用；「食べないようになった」較強調逐漸變成這樣的過程。要和「～ようにする」區分：「ようになる」是變化的結果，「ようにする」是自己努力去做。',
  'The dictionary form or ない form (including the potential) + ようになる expresses a change in ability, habit or circumstance: "come to (be able to) ~", "reach the point where ~". The potential describes a new ability (泳げるようになった: I have learned to swim), the dictionary form a new habit (毎朝走るようになった: I started running every morning), and the ない form something that no longer happens (甘いものを食べないようになった). 食べなくなった also means "stopped eating" and is more common; 食べないようになった puts more weight on the gradual change. Compare ～ようにする: ようになる is the result of a change, while ようにする is one\'s own effort.',
  {cf:['CF001','CF003','CF010']},['S000925','S001175'],[
  X('練習して、自転車に乗れるようになりました。','れんしゅうして、じてんしゃに のれるように なりました。','After practice, I learned to ride a bicycle.','練習之後，我學會騎腳踏車了。',[['練習'],['自転車'],['乗る']]),
  X('漢字が少し読めるようになりました。','かんじが すこし よめるように なりました。','I have become able to read a little kanji.','我變得能看懂一點漢字了。',[['漢字'],['少し'],['読む']]),
  X('最近、子供が自分で起きるようになりました。','さいきん、こどもが じぶんで おきるように なりました。','Recently, my child has started getting up on their own.','最近孩子開始會自己起床了。',[['最近'],['子供','V000111'],['自分'],['起きる']])]),
];
// Registry labels Claude reworded from the owner's selection-sheet notes (not the owner's own wording): confirm them.
// `proposed` is the text put to the owner on V210-GRAMMAR-SHEET-001/002; the registry carries the effective label
// (proposed, or the owner's revision in v210-grammar-revisions.js).
const LABELS=[
 {gpId:'GP000040',field:'labelEn',proposed:'do ~ completely / end up doing ~ (regret depends on context)',sheetText:'end up doing ~ / do ~ completely (often with regret)',
  note:'Your note: regret is context-dependent, not mandatory. Reworded to match your corrected Chinese label.'},
 {gpId:'GP000043',field:'labelEn',proposed:'while ~ / during ~ (間: throughout the time; 間に: at some point within it)',sheetText:'while ~ / during ~',
  note:'Your note: 間 denotes duration throughout an interval; 間に an event or change within it. The parenthesis carries that distinction.'},
];
// Generation decisions Claude made without an owner instruction.
const GENERATION=[
 {gpId:'GP000047',key:'souSkip',text:'〜そうだ (appearance) is not generated for かわいい (かわいそう is a different word, "pitiful") or for colour adjectives (赤い, 青い, 白い, 黒い, 黄色い, 茶色い), since a colour is judged by sight directly and 赤そう is unnatural.'},
];
let cache=null;
// IDs, Master links and the registry text for each item; fails if a word is not in Master.
function prepare(){
 if(cache)return cache;
 const M=require('./master-vocabulary.js').entries.filter(e=>e.id<='V003750'),byHead=new Map();for(const e of M){if(!byHead.has(e.japanese))byHead.set(e.japanese,[]);byHead.get(e.japanese).push(e.id);}
 const gp=require('../grammar-patterns.js');let n=0;
 const patterns=PATTERNS.map(p=>({...p,examples:p.examples.map(x=>({...x,id:'SG'+String(++n).padStart(6,'0'),gpId:p.gpId,
  words:x.words.map(([w,id])=>{const ids=byHead.get(w)||[];if(id?!ids.includes(id):ids.length!==1)throw new Error('Master link for '+w+': '+ids.join(','));return [w,id||ids[0]];})}))}));
 const labels=LABELS.map(l=>({...l,id:l.gpId+'-'+l.field,patternJa:gp.getById(l.gpId).patternJa}));
 const generation=GENERATION.map(g=>({...g,id:g.gpId+'-'+g.key}));
 const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
 cache=freeze({drafter:DRAFTER,patterns,labels,generation});
 return cache;
}
module.exports=Object.freeze({DRAFTER,prepare});
