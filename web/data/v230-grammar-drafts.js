'use strict';
// v2.30 F23-002 — AI-drafted (Claude, claude-opus-5-5, 2026-12-11) teaching content for the 20 N3 (provisional) patterns
// GP000049–GP000068. One explanation per pattern (it becomes the pattern's Help topic HT000108–HT000127 and its Rule
// Explanation) and three examples per pattern (OD-4): owner-ratified Core Examples that the pattern's v2.30 rule detects
// come first (`coreRefs`, S000001–S004500), and new grammar example sentences (SG000054 onward) fill the rest. Core
// Examples were chosen by hand among the rule's matches: S000936 (例えば京都のような, "such as") is a ような of
// exemplification, so the ようだ topic uses the two resemblance examples and a new inference example.
// Forms and meanings follow the owner's notes on V210-GRAMMAR-SELECTION-SHEET-001; the drafting style follows the owner's
// v2.20 corrections (faithful translations, Taiwanese Traditional Chinese, register marked, the pattern itself used).
// Nothing here is learner-facing until the owner ACCEPTs it on a V230-GRAMMAR-SHEET (web/data/v230-grammar-review.js).
// Example words: [headword, Master ID]. Function words (なる, する, ところ, 最中, ころ) are not linked, as in v2.10/v2.20.
const DRAFTER='Claude (claude-opus-5-5), AI-drafted';
const P=(gpId,helpId,key,titleJa,titleZhTW,titleEn,summaryZhTW,summaryEn,refs,coreRefs,examples=[])=>({gpId,helpId,key,titleJa,titleZhTW,titleEn,
 summaryZhTW,summaryEn,cfRefs:refs.cf||[],afRefs:refs.af||[],coreRefs,examples});
const X=(japanese,kana,en,zhTW,words,outside=[])=>({japanese,kana,en,zhTW,words,outside});
const PATTERNS=[
 P('GP000049','HT000108','saseteKudasaiPermission','使役Vて＋ください','「～させてください」：請讓我～','～させてください: please let me ~',
  '「使役形的て形＋ください」用來請求對方允許自己做某件事：「請讓我～」（この仕事は私にやらせてください）。使役形的變化：V1 把詞尾改成あ段再加「せる」（読む→読ませる），V2 去掉「る」加「させる」（食べる→食べさせる），する→させる，来る→来させる。做動作的人要看上下文：通常是說話者自己，也可以是別人（子供を遊ばせてください「請讓孩子們玩」）。更客氣的說法是「～させていただけませんか」。注意「見せる」「知らせる」本身就是動詞：「見せてください」是「請給我看」，不是使役。',
  'The causative te-form + ください asks for permission: "please let me ~" (この仕事は私にやらせてください). Causative forms: V1 changes the final sound to the あ row and adds せる (読む→読ませる); V2 drops る and adds させる (食べる→食べさせる); する→させる, 来る→来させる. Context shows who does the action: usually the speaker, but it can be someone else (子供を遊ばせてください, "please let the children play"). A more polite request is ～させていただけませんか. Note that 見せる and 知らせる are verbs in their own right: 見せてください means "please show me", not a causative.',
  {cf:['CF012','CF009']},['S002636','S003014'],[
  X('少し休ませてください。','すこし やすませて ください。','Please let me rest a little.','請讓我休息一下。',[['少し'],['休む']])]),
 P('GP000050','HT000109','youDaInference','～ようだ／～みたいだ','「～ようだ／～みたいだ」：好像～／似乎～','～ようだ／～みたいだ: it seems ~ / it looks like ~',
  '「～ようだ」表示說話者根據自己看到、聽到的情況所做的推測：「好像～」「似乎～」（部屋に誰もいないようです）；也可以用來比喻「像～一樣」（天使のようです）。接續：動詞、い形容詞用普通形（降るようだ、高いようだ），な形容詞加「な」（静かなようだ），名詞加「の」（子供のようだ）。修飾名詞時用「ような」（夢のような話）。「みたいだ」意思相同，但比較口語，名詞和な形容詞直接接（子供みたいだ、静かみたいだ）。比較：「らしい」多根據聽來的消息；傳聞的「そうだ」是轉述別人說的話；「ように」（目的、變化）是不同的句型。',
  '～ようだ gives the speaker\'s inference from what they see or hear: "it seems ~", "it looks like ~" (部屋に誰もいないようです). It also makes comparisons: "is like ~" (天使のようです). Verbs and i-adjectives take the plain form (降るようだ, 高いようだ), な-adjectives add な (静かなようだ) and nouns add の (子供のようだ). Before a noun it becomes ような (夢のような話). みたいだ means the same but is colloquial; nouns and な-adjectives attach to it directly (子供みたいだ, 静かみたいだ). Compare: らしい usually rests on something heard; hearsay そうだ reports what someone said; ように (purpose, change) is a different pattern.',
  {},['S003293','S003689'],[
  X('部屋に誰もいないようです。','へやに だれも いないようです。','There seems to be nobody in the room.','房間裡好像沒有人。',[['部屋'],['誰'],['いる']])]),
 P('GP000051','HT000110','souDaHearsay','～そうだ（伝聞）','「～そうだ」（傳聞）：聽說～','～そうだ (hearsay): I hear that ~',
  '「普通形＋そうだ」用來轉述從別人或新聞等處聽來的消息：「聽說～」「據說～」（午後から気温が下がるそうです）。名詞和な形容詞要加「だ」（雨だそうだ、元気だそうだ）。消息來源常用「～によると」說明（天気予報によると）。這個「そうだ」沒有否定和過去的形式，也不放在名詞前面。要和表示樣子的「そうだ」分清楚：樣子的「そうだ」接ます形語幹或形容詞語幹（降りそうだ「看起來快下雨了」、高そうだ「看起來很貴」），傳聞的「そうだ」接普通形（降るそうだ「聽說會下雨」、高いそうだ「聽說很貴」）。',
  'A plain-form clause + そうだ reports information heard from someone else or from the news: "I hear that ~", "they say ~" (午後から気温が下がるそうです). Nouns and な-adjectives keep だ (雨だそうだ, 元気だそうだ). The source is often given with ～によると (天気予報によると). This そうだ has no negative or past form and does not come before a noun. Keep it apart from そうだ of appearance, which follows the ます-stem or an adjective stem (降りそうだ, "it looks like rain"; 高そうだ, "it looks expensive"); hearsay そうだ follows the plain form (降るそうだ, "I hear it will rain"; 高いそうだ, "I hear it is expensive").',
  {},['S000810','S001295','S002117']),
 P('GP000052','HT000111','zuNiWithout','Vずに','「～ずに」：不～（就）／沒有～而','～ずに: without doing ~',
  '「～ずに」表示「不～就…」「沒有～而…」：在沒有做前一個動作的情況下做後一個動作（朝ご飯を食べずに出かけました）。接法：把ない形的「ない」去掉，加「ずに」（食べない→食べずに、行かない→行かずに）。する和来る是例外：する→せずに，来る→来ずに。意思和「～ないで」相同，但「ずに」比較書面、正式。',
  '～ずに means "without doing ~": the second action happens without the first (朝ご飯を食べずに出かけました). Take the ない form, drop ない and add ずに (食べない→食べずに, 行かない→行かずに). する and 来る are exceptions: する→せずに, 来る→来ずに. It means the same as ～ないで but is more formal and more common in writing.',
  {cf:['CF003']},['S001434','S004384','S001286']),
 P('GP000053','HT000112','niYoruToSource','～によると／～によれば','「～によると／～によれば」：根據～（的說法）','～によると／～によれば: according to ~',
  '「名詞＋によると／によれば」說明消息的來源：「根據～（的說法）」（天気予報によると、明日は晴れです）。句尾常和表示傳聞的「そうだ」「らしい」「ということだ」一起用（ニュースによると、事故があったそうです）。「によれば」意思相同，稍微書面一點。不要和表示手段、原因的「によって」混淆。',
  'A noun + によると or によれば names the source of information: "according to ~" (天気予報によると、明日は晴れです). The sentence often ends in hearsay そうだ, らしい or ということだ (ニュースによると、事故があったそうです). によれば means the same and is slightly more formal. Do not confuse it with によって (means, cause).',
  {},['S003231','S002740'],[
  X('ニュースによると、駅の近くで事故があったそうです。','ニュースに よると、えきの ちかくで じこが あったそうです。','According to the news, there was an accident near the station.','根據新聞報導，車站附近發生了事故。',[['ニュース'],['駅'],['近く'],['事故'],['ある']])]),
 P('GP000054','HT000113','niTotteStandpoint','～にとって','「～にとって」：對～來說','～にとって: for ~ / from the standpoint of ~',
  '「名詞＋にとって」表示從某人或某個團體的立場來評價：「對～來說」（これは会社にとって重大な問題です）。後句多是評價的說法，如「大切だ」「難しい」「問題だ」。它不是單純表示受益的對象：「為他買了禮物」要說「彼のためにプレゼントを買った」，不說「彼にとって」。和「～に対して」比較：「に対して」表示動作或態度的對象（客に対して丁寧だ）。',
  'A noun + にとって gives the standpoint from which something is judged: "for ~", "from the point of view of ~" (これは会社にとって重大な問題です). The main clause is usually an assessment such as 大切だ, 難しい or 問題だ. It does not simply mark who benefits: "I bought him a present" is 彼のためにプレゼントを買った, not 彼にとって. Compare ～に対して, which marks the target of an action or attitude (客に対して丁寧だ).',
  {},['S001457','S002073','S002487']),
 P('GP000055','HT000114','okageDeThanks','～おかげで','「～おかげで」：多虧～','～おかげで: thanks to ~',
  '「～おかげで」表示帶來好結果的原因：「多虧～」「托～的福」（先生のおかげで合格できました）。接續：動詞、い形容詞用普通形，な形容詞加「な」，名詞加「の」（薬を飲んだおかげで、熱が下がった）。用在壞結果時帶有諷刺的語氣（君のおかげで遅刻したよ「都是托你的福，我遲到了」）。壞結果一般用「～せいで」。打招呼用的「おかげさまで」是固定說法。',
  '～おかげで gives the cause of a good result: "thanks to ~" (先生のおかげで合格できました). Verbs and i-adjectives take the plain form, な-adjectives add な and nouns add の (薬を飲んだおかげで、熱が下がった). With a bad result it sounds ironic (君のおかげで遅刻したよ, "thanks to you, I was late"). For a bad result the usual pattern is ～せいで. The greeting おかげさまで is a fixed phrase.',
  {},['S002086','S003901'],[
  X('毎日練習したおかげで、上手に話せるようになりました。','まいにち れんしゅうした おかげで、じょうずに はなせるように なりました。','Thanks to practising every day, I can now speak well.','多虧每天練習，我現在能說得很好了。',[['毎日'],['練習'],['上手'],['話す']])]),
 P('GP000056','HT000115','hazuDaExpectation','～はずだ','「～はずだ」：理應～／按理說應該～','～はずだ: ~ should be the case',
  '「～はずだ」表示說話者根據某些根據或事實所做的推斷：「理應～」「按理說應該～」（田中さんはもう着いたはずです）。接續：動詞、い形容詞用普通形，な形容詞加「な」，名詞加「の」（休みのはずだ）。它表示推斷，不表示義務：「必須～」用「～なければならない」，表示建議的「應該～」用「～べきだ」。「～はずがない」表示「不可能～」。',
  '～はずだ gives an expectation based on evidence: "~ should be the case", "~ is expected to ~" (田中さんはもう着いたはずです). Verbs and i-adjectives take the plain form, な-adjectives add な and nouns add の (休みのはずだ). It expresses an expectation, not an obligation: for "must" use ～なければならない, and for advice ("ought to") use ～べきだ. ～はずがない means "there is no way ~".',
  {},['S001021'],[
  X('荷物は今日届くはずです。','にもつは きょう とどくはずです。','The package should arrive today.','包裹今天應該會到。',[['荷物'],['今日'],['届く']]),
  X('あの店は今日も開いているはずです。','あの みせは きょうも あいて いるはずです。','That shop should be open today too.','那家店今天應該也有開。',[['店'],['今日'],['開く','V000509']])]),
 P('GP000057','HT000116','rashiiHearsay','～らしい','「～らしい」：好像～／聽說～','～らしい: apparently ~ / it seems ~',
  '「～らしい」表示根據聽來的消息或間接的根據所做的判斷：「好像～」「聽說～」（彼は来月引っ越すらしい）。接續：動詞、い形容詞用普通形，な形容詞語幹和名詞直接接，不加「だ」（静からしい、雨らしい）。說話者把內容當作從別處得來的資訊，所以比「ようだ」更有距離感。要和接在名詞後、表示「有～的樣子、典型的～」的「らしい」分清楚：「男らしい人」是「有男子氣概的人」，不是推測。',
  '～らしい gives a judgement based on hearsay or indirect evidence: "apparently ~", "it seems ~" (彼は来月引っ越すらしい). Verbs and i-adjectives take the plain form; な-adjective stems and nouns attach directly, without だ (静からしい, 雨らしい). The speaker presents the information as coming from elsewhere, so it sounds more distant than ようだ. Keep it apart from the suffix らしい after a noun, meaning "typical of ~": 男らしい人 is "a manly person", not a guess.',
  {},[],[
  X('彼は来月、外国へ引っ越すらしいです。','かれは らいげつ、がいこくへ ひっこすらしいです。','Apparently he is moving abroad next month.','聽說他下個月要搬到國外。',[['彼'],['来月'],['外国'],['引っ越す']]),
  X('明日は今日より寒いらしいです。','あしたは きょうより さむいらしいです。','Apparently tomorrow will be colder than today.','聽說明天會比今天冷。',[['明日','V000102'],['今日'],['寒い']]),
  X('あの店は、昨日休みだったらしいです。','あの みせは、きのう やすみだったらしいです。','Apparently that shop was closed yesterday.','那家店昨天好像沒營業。',[['店'],['昨日'],['休み']])]),
 P('GP000058','HT000117','uchiNiWhile','～うちに','「～うちに」：趁～的時候／在～期間','～うちに: while ~ / before ~ changes',
  '「～うちに」有兩種用法。一是「趁～的時候（做）」：在情況改變之前先做某事（若いうちに、外国へ行ってみたい；暗くならないうちに帰りましょう「趁天還沒黑回家吧」）。二是在某個狀態持續的期間，不知不覺發生了變化（長く使っているうちに、ねじが緩んできました）。接續：動詞辭書形、ている形、ない形，い形容詞，な形容詞加「な」，名詞加「の」（元気なうちに、夏休みのうちに）。',
  '～うちに has two uses. First, "while ~": doing something before the situation changes (若いうちに、外国へ行ってみたい; 暗くならないうちに帰りましょう, "let\'s go home before it gets dark"). Second, a change that happens while a state continues (長く使っているうちに、ねじが緩んできました). It follows the dictionary, ている or ない form of a verb, an i-adjective, a な-adjective with な, or a noun with の (元気なうちに, 夏休みのうちに).',
  {},['S001391'],[
  X('若いうちに、外国へ行ってみたいです。','わかいうちに、がいこくへ いって みたいです。','I want to go abroad while I am young.','我想趁年輕的時候去國外看看。',[['若い'],['外国'],['行く']]),
  X('暗くならないうちに、家に帰りましょう。','くらく ならないうちに、いえに かえりましょう。','Let\'s go home before it gets dark.','趁天還沒黑，我們回家吧。',[['暗い'],['家','V000041'],['帰る']])]),
 P('GP000059','HT000118','toTomoNiTogether','～と共に','「～と共に」：和～一起／隨著～','～と共に: together with ~ / as ~',
  '「～と共に」有兩種意思。一是接名詞表示「和～一起」（家族と共に新しい年を迎えました），比「～と一緒に」書面。二是表示「隨著～」：一方變化，另一方也跟著變化，接表示變化的名詞或動詞辭書形（年を取るとともに、体力が落ちる；時代とともに）。也常寫成「とともに」。',
  '～と共に has two meanings. After a noun it can mean "together with ~" (家族と共に新しい年を迎えました); it is more formal than ～と一緒に. After a noun or dictionary-form verb that expresses change it means "as ~": one change goes with another (年を取るとともに、体力が落ちる; 時代とともに). It is also written とともに.',
  {},['S003164'],[
  X('年を取るとともに、体力が落ちてきました。','としを とるとともに、たいりょくが おちて きました。','As I have grown older, my physical strength has declined.','隨著年紀增長，體力漸漸衰退了。',[['年'],['取る'],['体力'],['落ちる']]),
  X('時代とともに、町の様子も変わります。','じだいと ともに、まちの ようすも かわります。','The look of the town also changes with the times.','隨著時代變遷，城鎮的樣貌也會改變。',[['時代'],['町'],['様子'],['変わる']])]),
 P('GP000060','HT000119','niTaishiteTarget','～に対して','「～に対して」：對於～／與～相對','～に対して: towards ~ / in contrast to ~',
  '「名詞＋に対して」有兩種用法。一是表示動作、感情、態度的對象：「對～」「對於～」（彼は客に対して丁寧です）；修飾名詞時用「～に対する」（質問に対する回答）。二是表示對比：「與～相對」「相較於～」；對比兩個子句時用「～のに対して」（兄は背が高いのに対して、弟は低い）。和「～にとって」不同：「にとって」表示評價的立場。',
  'A noun + に対して has two uses. First, it marks the target of an action, feeling or attitude: "towards ~", "to ~" (彼は客に対して丁寧です); before a noun it becomes ～に対する (質問に対する回答). Second, it sets up a contrast: "in contrast to ~"; to contrast two clauses, use ～のに対して (兄は背が高いのに対して、弟は低い). It differs from ～にとって, which gives the standpoint of a judgement.',
  {},['S001452'],[
  X('彼はお客さんに対して、いつも丁寧です。','かれは おきゃくさんに たいして、いつも ていねいです。','He is always polite to customers.','他對客人總是很有禮貌。',[['彼'],['客','V000758'],['いつも'],['丁寧']]),
  X('兄は背が高いのに対して、弟は低いです。','あには せが たかいのに たいして、おとうとは ひくいです。','My older brother is tall, whereas my younger brother is short.','哥哥個子高，弟弟則個子矮。',[['兄'],['背'],['高い'],['弟'],['低い']])]),
 P('GP000061','HT000120','taBakariJustDone','Vた＋ばかり','「Vたばかり」：剛～不久','Vたばかり: have just ~',
  '「動詞た形＋ばかり」表示動作發生後還沒過多久：「剛～」（この本は昨日買ったばかりです）。重點是說話者覺得時間很短，實際上不一定是幾分鐘前：「この町に来たばかりのころ」可以指幾個月前。修飾名詞時用「～たばかりの」（買ったばかりの靴）。和「～たところだ」比較：「～たところだ」指動作剛完成的那個時間點，時間上更限定。「～てばかりいる」（老是～）是不同的句型。',
  'The た form + ばかり means "have just ~": not much time has passed since the action (この本は昨日買ったばかりです). What counts is that it feels recent to the speaker, so it need not be minutes ago: この町に来たばかりのころ can mean months. Before a noun it is ～たばかりの (買ったばかりの靴). Compare ～たところだ, which marks the moment just after the action and is stricter about time. ～てばかりいる ("do nothing but ~") is a different pattern.',
  {cf:['CF005']},[],[
  X('この本は昨日買ったばかりです。','この ほんは きのう かったばかりです。','I only bought this book yesterday.','這本書是昨天才剛買的。',[['本'],['昨日'],['買う']]),
  X('買ったばかりの靴が、もう汚れてしまいました。','かったばかりの くつが、もう よごれて しまいました。','The shoes I just bought have already got dirty.','剛買的鞋子已經弄髒了。',[['買う'],['靴'],['汚れる']]),
  X('この町に来たばかりのころは、何も分かりませんでした。','この まちに きたばかりの ころは、なにも わかりませんでした。','When I had just come to this town, I did not understand anything.','剛來到這個城鎮的時候，我什麼都不懂。',[['町'],['来る'],['何'],['分かる']])]),
 P('GP000062','HT000121','baHodoTheMore','～ば～ほど','「～ば～ほど」：越～越～','～ば～ほど: the more ~, the more ~',
  '「～ば～ほど」表示一方的程度增加，另一方也跟著變化：「越～越～」（練習すればするほど上手になります）。同一個詞要說兩次：先用條件形「～ば」，再用辭書形加「ほど」（読めば読むほど、高ければ高いほど）。な形容詞用「～なら～なほど」（静かなら静かなほど）。',
  '～ば～ほど means "the more ~, the more ~": as one thing increases, another changes with it (練習すればするほど上手になります). The same word appears twice: first in the ば conditional, then in the dictionary form + ほど (読めば読むほど, 高ければ高いほど). な-adjectives use ～なら～なほど (静かなら静かなほど).',
  {cf:['CF016','CF001']},[],[
  X('この本は、読めば読むほど面白くなります。','この ほんは、よめば よむほど おもしろく なります。','The more you read this book, the more interesting it gets.','這本書越讀越有意思。',[['本'],['読む'],['面白い']]),
  X('練習すればするほど、上手になります。','れんしゅう すれば するほど、じょうずに なります。','The more you practise, the better you get.','越練習就會越熟練。',[['練習'],['上手']]),
  X('部屋は広ければ広いほどいいです。','へやは ひろければ ひろいほど いいです。','The bigger the room, the better.','房間越大越好。',[['部屋'],['広い'],['いい']])]),
 P('GP000063','HT000122','teHoshiiWish','Vて＋ほしい','「～てほしい」：希望（別人）～','～てほしい: I want (someone) to ~',
  '「動詞て形＋ほしい」表示希望別人做某件事，或希望某種狀態、事情發生（もっと早く来てほしい；早く春になってほしい）。做動作的人常用「に」表示（子供に野菜を食べてほしい），但常常省略，由上下文判斷。自己想做的事用「～たい」。直接對長輩說「～てほしい」可能顯得強硬，請求時用「～てもらえませんか」等說法比較委婉。否定說「～ないでほしい」（行かないでほしい）。',
  'The te-form + ほしい expresses a wish that someone else does something, or that a state or event comes about (もっと早く来てほしい; 早く春になってほしい). The person who should act is marked with に (子供に野菜を食べてほしい), but is often left to context. For what you want to do yourself, use ～たい. Said directly to a superior, ～てほしい can sound blunt; ～てもらえませんか is a softer request. The negative is ～ないでほしい (行かないでほしい).',
  {cf:['CF009']},['S003845'],[
  X('子供に野菜をもっと食べてほしいです。','こどもに やさいを もっと たべて ほしいです。','I want my children to eat more vegetables.','我希望孩子多吃一點蔬菜。',[['子供'],['野菜'],['もっと'],['食べる']]),
  X('早く暖かくなってほしいです。','はやく あたたかく なって ほしいです。','I want it to get warm soon.','真希望天氣快點變暖和。',[['早い'],['暖かい']])]),
 P('GP000064','HT000123','tokoroDaStage','Vる／Vている／Vた＋ところだ','「～ところだ」：正要～／正在～／剛～','～ところだ: about to ~ / in the middle of ~ / have just ~',
  '「～ところだ」說明動作處在哪個階段。辭書形＋ところだ：正要開始（今から出かけるところです）；ている形＋ところだ：正在進行（今、晩ご飯を作っているところです）；た形＋ところだ：剛剛完成（今、駅に着いたところです）。常和「今から」「今」「ちょうど」一起用。和「～たばかり」比較：「～たところだ」只指動作剛完成的時間點，「～たばかり」則是說話者覺得時間不久。「もう少しで～ところだった」（差一點就～）是另一個用法，有自己的說明。',
  '～ところだ says what stage an action is at. With the dictionary form it is about to start (今から出かけるところです); with the ている form it is in progress (今、晩ご飯を作っているところです); with the た form it has just finished (今、駅に着いたところです). It often goes with 今から, 今 or ちょうど. Compare ～たばかり: ～たところだ marks the point just after the action, while ～たばかり says it feels recent to the speaker. もう少しで～ところだった ("almost ~") is a separate use with its own topic.',
  {cf:['CF001','CF009','CF005']},[],[
  X('今から出かけるところです。','いまから でかける ところです。','I am just about to go out.','我現在正要出門。',[['今'],['出かける']]),
  X('今、晩ご飯を作っているところです。','いま、ばんごはんを つくって いる ところです。','I am making dinner right now.','我現在正在做晚飯。',[['今'],['晩ご飯'],['作る']]),
  X('今、駅に着いたところです。','いま、えきに ついた ところです。','I have just arrived at the station.','我剛剛到車站。',[['今'],['駅'],['着く']])]),
 P('GP000065','HT000124','wakeDewaNaiPartial','～わけではない','「～わけではない」：並不是～','～わけではない: it does not mean that ~',
  '「～わけではない」表示部分否定，或修正對方可能有的想法：「並不是～」「並非（全然）～」（嫌いなわけではありませんが、あまり食べません）。它不等於單純的否定：「行かない」是「不去」，「行かないわけではない」是「並不是不去」。常和「全部」「いつも」「みんな」「必ずしも」一起用（日本人がみんな刺身が好きなわけではない）。接續：動詞、い形容詞用普通形，な形容詞加「な」，名詞加「の」（依上下文也可能用其他形式）。口語說「～わけじゃない」。',
  '～わけではない gives a partial or qualified denial: "it does not mean that ~", "not necessarily ~" (嫌いなわけではありませんが、あまり食べません). It is not the same as a simple negative: 行かない is "I won\'t go", while 行かないわけではない is "it is not that I won\'t go". It often goes with 全部, いつも, みんな or 必ずしも (日本人がみんな刺身が好きなわけではない). Verbs and i-adjectives take the plain form, な-adjectives add な and nouns add の (other forms are possible in context). In casual speech it is ～わけじゃない.',
  {},[],[
  X('魚が嫌いなわけではありませんが、あまり食べません。','さかなが きらいな わけでは ありませんが、あまり たべません。','It is not that I dislike fish, but I do not eat it much.','我並不是討厭魚，只是不常吃。',[['魚'],['嫌い'],['あまり'],['食べる']]),
  X('お金があれば幸せになれるわけではない。','おかねが あれば しあわせに なれる わけでは ない。','Having money does not necessarily make you happy.','並不是有錢就能幸福。',[['お金'],['ある'],['幸せ']]),
  X('日本人がみんな刺身が好きなわけじゃない。','にほんじんが みんな さしみが すきな わけじゃ ない。','Not every Japanese person likes sashimi. (casual)','並不是每個日本人都喜歡生魚片。',[['日本人'],['みんな'],['刺身'],['好き']])]),
 P('GP000066','HT000125','seiDeBlame','～せいで','「～せいで」：都怪～／由於～（不好的原因）','～せいで: because of ~ (a bad result)',
  '「～せいで」表示造成不好結果的原因，常帶有責怪的語氣：「都怪～」「因為～（才…）」（雨のせいで、試合が中止になりました）。接續：動詞、い形容詞用普通形，な形容詞加「な」，名詞加「の」。放在句尾時說「～のせいだ」（私のせいです「是我的錯」）。好結果用「～おかげで」。「～せいか」表示「也許是因為～」，用在原因不確定時（疲れているせいか、頭が痛い）。',
  '～せいで gives the cause of a bad result, often with a sense of blame: "because of ~", "it is ~\'s fault" (雨のせいで、試合が中止になりました). Verbs and i-adjectives take the plain form, な-adjectives add な and nouns add の. At the end of a sentence it is ～のせいだ (私のせいです, "it is my fault"). For a good result use ～おかげで. ～せいか means "perhaps because ~", when the cause is uncertain (疲れているせいか、頭が痛い).',
  {},[],[
  X('雨のせいで、試合が中止になりました。','あめの せいで、しあいが ちゅうしに なりました。','The game was cancelled because of the rain.','因為下雨，比賽取消了。',[['雨'],['試合'],['中止']]),
  X('寝坊したせいで、会議に遅れてしまいました。','ねぼうした せいで、かいぎに おくれて しまいました。','I was late for the meeting because I overslept.','都怪我睡過頭，開會遲到了。',[['寝坊'],['会議'],['遅れる']]),
  X('私のせいで、みんなに迷惑をかけました。','わたしの せいで、みんなに めいわくを かけました。','Because of me, everyone was put to trouble.','因為我的關係，給大家添了麻煩。',[['私'],['みんな'],['迷惑'],['かける']])]),
 P('GP000067','HT000126','tabiNiEveryTime','～たびに','「～たびに」：每次～（都）','～たびに: every time ~',
  '「動詞辭書形／名詞の＋たびに」表示「每次～（都）…」：每當某件事發生，另一件事也總是跟著發生（この写真を見るたびに、子供のころを思い出します）。用在反覆發生的事，不用在只發生一次的事。和「～とき」不同，「たびに」強調每一次都一樣。',
  'A dictionary-form verb or Nの + たびに means "every time ~": whenever one thing happens, the other always happens too (この写真を見るたびに、子供のころを思い出します). It is used for repeated occasions, not for a single event. Unlike ～とき, たびに stresses that it is the same every time.',
  {cf:['CF001']},[],[
  X('この写真を見るたびに、子供のころを思い出します。','この しゃしんを みるたびに、こどもの ころを おもいだします。','Every time I see this photo, I remember my childhood.','每次看到這張照片，我都會想起小時候。',[['写真'],['見る'],['子供'],['思い出す']]),
  X('旅行のたびに、家族にお土産を買います。','りょこうの たびに、かぞくに おみやげを かいます。','Every time I travel, I buy souvenirs for my family.','每次旅行，我都會買伴手禮給家人。',[['旅行'],['家族'],['お土産'],['買う']]),
  X('彼は会うたびに、新しい話をしてくれます。','かれは あうたびに、あたらしい はなしを して くれます。','Every time we meet, he tells me something new.','每次見面，他都會跟我說新的事情。',[['彼'],['会う'],['新しい'],['話']])]),
 P('GP000068','HT000127','saichuuNiMidst','～最中に','「～最中に」：正在～的時候','～最中に: right in the middle of ~',
  '「動詞ている形／名詞の＋最中に」表示某個動作或事情正在進行的時候：「正在～的時候」「～到一半的時候」（会議の最中に、電話がかかってきました）。後句常是意外打斷進行中動作的事。比「～ているときに」更強調「正好在進行中」。',
  'A ている-form verb or Nの + 最中に means "right in the middle of ~": an action or event is in full progress (会議の最中に、電話がかかってきました). The main clause is often something unexpected that interrupts it. It stresses "right in the middle" more than ～ているときに.',
  {cf:['CF009']},[],[
  X('会議の最中に、電話がかかってきました。','かいぎの さいちゅうに、でんわが かかって きました。','A phone call came in the middle of the meeting.','開會開到一半，有電話打來。',[['会議'],['電話'],['かかる']]),
  X('料理をしている最中に、停電しました。','りょうりを して いる さいちゅうに、ていでんしました。','The power went out right while I was cooking.','正在做菜的時候停電了。',[['料理'],['停電']]),
  X('試験の最中に、急にお腹が痛くなりました。','しけんの さいちゅうに、きゅうに おなかが いたく なりました。','In the middle of the exam, I suddenly got a stomachache.','考試考到一半，肚子突然痛了起來。',[['試験'],['急'],['お腹'],['痛い']])]),
];
// IDs continue after v2.20's SG000053 (OD-4).
const FIRST_SG=54;
// v2.30 F23-003: generation decisions Claude made (OD-3 b), for V230-GRAMMAR-SHEET-003. Counts are over the 696 Master
// verbs (tests/v230-grammar-engine.test.js).
const GENERATION=[
 {gpId:'GP000049',key:'scope',text:'Generated (OD-3): 使役Vてください, ～ずに, ～たばかり, ～てほしい (with ～ないでほしい) and ～ところだ (Vる, Vている and Vた). Not generated: ～はずだ and ～ば～ほど, which need a meaning check Master cannot supply (an expectation based on evidence; a gradable outcome), and the other 13 patterns, which attach to nouns or whole clauses. Those 15 are taught with explanations and examples only.'},
 {gpId:'GP000049',key:'deliberateLimits',text:'使役Vてください and ～ところだ need a deliberate action, so they are generated only for verbs your verb limits (V210-VERB-LIMITS-SHEET-001) allow with ～ようにする, minus the v2.20 default context-free exclusions (分かる, できる, 忘れる …, V220-GRAMMAR-CONFIRM-SHEET-002) and harmful acts. Honorific and humble verbs are not generated for 使役Vてください, nor are ～合う verbs, whose causative is also an ordinary verb (付き合わせる, 話し合わせる). The 36 verbs added in v2.20 (V003751 onward) have had no verb-limit review, so they are not generated for these two patterns until they are reviewed. The same gap affects the v2.20 ～つもりです, ～てみます and ～ことにする generators, which currently treat these 36 verbs as allowed; Claude recommends a short verb-limit sheet for them. Result: 447 of 696 verbs for 使役Vてください and 449 for ～ところだ. As in v2.20, these are default safeguards, not grammatical prohibitions.'},
 {gpId:'GP000052',key:'zuNiForms',text:'～ずに is generated for every verb except ある (あらずに is archaic), from the controlled ない form: する verbs take せずに (勉強せずに) and 来る takes 来ずに. Harmful acts are kept, because ～ずに means not doing them (殴らずに). Result: 695 of 696 verbs.'},
 {gpId:'GP000061',key:'taBakariStative',text:'～たばかり needs a completed event, so the stative verbs on the v2.20 default list (ある, いる, 要る, できる, 分かる, 違う, 異なる, 関する, 対する, 属する, 反する) and harmful acts are not generated. Result: 677 of 696 verbs.'},
 {gpId:'GP000063',key:'teHoshiiScope',text:'～てほしい and ～ないでほしい are generated for every verb except honorific and humble verbs and harmful acts. Verbs for events and states are kept, because the pattern also wishes for events (雨が降ってほしい, 早く春になってほしい). Result: 675 of 696 verbs for each variant.'},
 {gpId:'GP000064',key:'progressiveInstant',text:'～ているところだ needs an action that takes time. With change-of-state and movement verbs, ～ている means the resulting state (着いている, 行っている), so these are not generated for the Vている variant: 着く, 届く, 到着する, 出発する, 死ぬ, 結婚する, 離婚する, 卒業する, 入学する, 入院する, 退院する, 入る, 出る, 決める, 決まる, 見つける, 見つかる, 落ちる, 消える, 始まる, 終わる, 止まる, 忘れる, 知る, 気付く, やめる, 止める, 乗る, 降りる, 行く, 来る, 帰る, 戻る, 出かける, 着る, 座る and 立つ. They are still generated with Vる and Vた＋ところだ where the deliberate-action filter allows it. Result: 430 verbs for Vている.'},
 {gpId:'GP000064',key:'answerForms',text:'Practice answers: 使役Vてください as a request; ～たばかり, ～てほしい and ～ところだ in the polite form (～たばかりです, ～てほしいです, ～ところです), as in the examples; ～ずに as the connecting form (食べずに). Both kanji and kana answers are accepted. The five patterns join the existing N3 Practice and session option; default sessions do not change.'},
];
let cache=null;
// IDs, Master links and the registry text for each item; fails if a word is not in Master.
function prepare(){
 if(cache)return cache;
 const M=require('./master-vocabulary.js').entries,byHead=new Map();for(const e of M){if(!byHead.has(e.japanese))byHead.set(e.japanese,[]);byHead.get(e.japanese).push(e.id);}
 let n=FIRST_SG-1;
 const patterns=PATTERNS.map(p=>({...p,examples:p.examples.map(x=>({...x,id:'SG'+String(++n).padStart(6,'0'),gpId:p.gpId,
  words:x.words.map(([w,id])=>{const ids=byHead.get(w)||[];if(id?!ids.includes(id):ids.length!==1)throw new Error('Master link for '+w+': '+ids.join(','));return [w,id||ids[0]];})}))}));
 const freeze=v=>{if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;};
 cache=freeze({drafter:DRAFTER,patterns,labels:[],generation:GENERATION.map(g=>({...g,id:g.gpId+'-'+g.key}))});
 return cache;
}
module.exports=Object.freeze({DRAFTER,PATTERNS_COUNT:PATTERNS.length,prepare});
