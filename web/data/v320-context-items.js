'use strict';
// v3.20 F32-001 (OD-1 (a)): clause items for the three N3 patterns whose noun forms are drilled but whose clause forms were
// recognised only: GP000043 Vている間に／Vている間 (HT000078), GP000055 ～おかげで (HT000114) and GP000066 ～せいで (HT000125).
// The item sentence is the words before the clause + the clause + the link + the words after it. The clause is one Master
// word in one plain form, built by the engine that owns the word's forms (v310-context-items.js clause()), so no form is
// spelled by hand. GP000043 takes Vている only; its link is 間に (an event within the period) or 間 (throughout the period).
// おかげで and せいで take plain forms; a な-adjective in the non-past adds な.
// AI-drafted by Claude (claude-opus-5-5), 2026-12-22; decided by the owner on V320-CONTEXT-SHEET-001 to 003 (one sheet per
// pattern). Drafting follows the owner's rules: no gendered pronouns, no medical, demographic or stereotype claims, Taiwanese
// terms, kinship terms only where the side is given.
const path=require('path');
const table=require('./v280-sheet-table.js');
const v310=require('./v310-context-items.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-22'});
const PATTERN_HELP=Object.freeze({GP000043:'HT000078',GP000055:'HT000114',GP000066:'HT000125'});
// The links each pattern allows (after a plain form) and the link after a な-adjective in the non-past.
const LINKS=Object.freeze({GP000043:Object.freeze(['間に','間']),GP000055:Object.freeze(['おかげで']),GP000066:Object.freeze(['せいで'])});
const LINK_KANA=Object.freeze({'間に':'あいだに','間':'あいだ','おかげで':'おかげで','せいで':'せいで'});
const FORMS=Object.freeze({GP000043:Object.freeze(['TE_IRU']),GP000055:v310.FORMS,GP000066:v310.FORMS});
const FORM_LABEL=Object.freeze({NONPAST:'plain non-past',PAST:'plain past',NEGATIVE:'plain negative',PAST_NEGATIVE:'plain past negative',TE_IRU:'ている'});
// [item ID, pattern, context ja, context en, context zh, words before the clause (ja), their kana, Master ID, form, link,
//  words after the link (ja), their kana, en, zh, reason]
const ITEMS=Object.freeze([
 ["V320C001","GP000043","昨日の午後、私は買い物に出かけていました。","Yesterday afternoon I was out shopping.","昨天下午我出門去買東西了。","私が","わたしが","V000592","TE_IRU","間に","、友だちから電話がありました","、ともだちからでんわがありました","While I was out, a friend called me.","我出門的時候，朋友打電話來了。","間に: the call comes at one point within the time I was out."],
 ["V320C002","GP000043","朝起きたら、外が真っ白でした。","When I got up in the morning, it was all white outside.","早上起床時，外面一片雪白。","夜、","よる、","V000004","TE_IRU","間に","、雪が降りました","、ゆきがふりました","It snowed in the night while I was asleep.","晚上睡覺的時候下雪了。","間に: the snowfall happens within the time I was asleep."],
 ["V320C003","GP000043","夕方、家族で夕ご飯の準備をしました。","In the evening my family got dinner ready.","傍晚，家人一起準備晚餐。","母が夕ご飯を","ははがゆうごはんを","V000130","TE_IRU","間に","、私はテーブルを片付けました","、わたしはテーブルをかたづけました","While my mother was making dinner, I cleared the table.","媽媽在做晚餐的時候，我把桌子收拾好了。","間に: one task is completed within the period of another."],
 ["V320C004","GP000043","今朝はバス停に長い列ができていました。","This morning there was a long line at the bus stop.","今天早上公車站排了很長的隊。","バスを","バスを","V000011","TE_IRU","間に","、雨が降り始めました","、あめがふりはじめました","While I was waiting for the bus, it started to rain.","我在等公車的時候，開始下雨了。","間に: a change (the rain starting) within the wait."],
 ["V320C005","GP000043","やかんを火にかけてから、友だちに電話をしました。","I put the kettle on the stove and then phoned a friend.","我把水壺放到爐子上，然後打電話給朋友。","電話で","でんわで","V000006","TE_IRU","間に","、お湯が沸きました","、おゆがわきました","The water boiled while I was talking on the phone.","我在講電話的時候，水燒開了。","間に: an event within the call."],
 ["V320C006","GP000043","ネットで買った本が、今日届く予定でした。","A book I had ordered online was due to arrive today.","我在網路上買的書預定今天送到。","お風呂に","おふろに","V000126","TE_IRU","間に","、荷物が届きました","、にもつがとどきました","The package arrived while I was in the bath.","我在洗澡的時候，包裹送到了。","間に: the clause form of HT000078's own example (留守の間に荷物が届いた)."],
 ["V320C007","GP000043","休みを取って、一週間会社を休みました。","I took a week off work.","我請了一個星期的假。","会社を","かいしゃを","V000461","TE_IRU","間に","、机の上に書類がたまりました","、つくえのうえにしょるいがたまりました","While I was off work, papers piled up on my desk.","我請假的期間，桌上堆滿了文件。","間に: a change that builds up within the period; 間に does not require an instantaneous event (HT000078)."],
 ["V320C008","GP000043","春休みに、二週間日本へ旅行しました。","During spring break I travelled to Japan for two weeks.","春假時，我去日本旅行了兩個星期。","私が日本に","わたしがにほんに","V000016","TE_IRU","間に","、庭の花が咲きました","、にわのはながさきました","The flowers in the garden bloomed while I was away in Japan.","我去日本的期間，院子裡的花開了。","行っている here means being away (a resulting state), so 行っている間に is \"while I was away\"."],
 ["V320C009","GP000043","放課後、図書館で宿題をしました。","After school I did my homework at the library.","放學後我在圖書館寫作業。","図書館で","としょかんで","V000020","TE_IRU","間に","、外が暗くなりました","、そとがくらくなりました","While I was studying at the library, it got dark outside.","我在圖書館讀書的時候，外面天黑了。","間に: a change within the study time."],
 ["V320C010","GP000043","雨の中、傘をさして散歩に出かけました。","I went for a walk in the rain with an umbrella.","我撐著傘冒雨去散步。","公園を","こうえんを","V000122","TE_IRU","間に","、雨が止みました","、あめがやみました","The rain stopped while I was walking in the park.","我在公園散步的時候，雨停了。","間に: an event within the walk."],
 ["V320C011","GP000043","私は三年間、東京に住んでいました。","I lived in Tokyo for three years.","我在東京住過三年。","東京に","とうきょうに","V000157","TE_IRU","間に","、富士山に三回登りました","、ふじさんにさんかいのぼりました","While I lived in Tokyo, I climbed Mt Fuji three times.","我住在東京的期間，爬了三次富士山。","間に: completed, counted actions within a longer period."],
 ["V320C012","GP000043","夕ご飯のあと、私は台所で皿を洗いました。","After dinner I washed the dishes in the kitchen.","晚餐後，我在廚房洗碗。","皿を","さらを","V000137","TE_IRU","間に","、子どもが寝てしまいました","、こどもがねてしまいました","While I was washing the dishes, the child fell asleep.","我在洗碗的時候，孩子睡著了。","間に: an event within the dishwashing."],
 ["V320C013","GP000043","会社まで電車で一時間かかります。","It takes an hour to get to work by train.","搭電車到公司要一個小時。","電車に","でんしゃに","V000139","TE_IRU","間","、ずっと本を読んでいました","、ずっとほんをよんでいました","I read a book the whole time I was on the train.","坐電車的時候，我一直在看書。","間 with ずっと: the reading lasts throughout the ride."],
 ["V320C014","GP000043","友だちの家に、生まれたばかりの赤ちゃんを見に行きました。","I went to a friend's home to see their newborn baby.","我去朋友家看剛出生的寶寶。","赤ちゃんが","あかちゃんが","V001010","TE_IRU","間","、私たちは小さい声で話しました","、わたしたちはちいさいこえではなしました","While the baby was asleep, we talked in quiet voices.","寶寶睡覺的時候，我們都小聲說話。","間: the quiet talking goes on for as long as the baby sleeps."],
 ["V320C015","GP000043","人気のラーメン屋の前で、一時間待ちました。","We waited an hour outside a popular ramen shop.","我們在一家很受歡迎的拉麵店外面等了一個小時。","店の前に","みせのまえに","V004986","TE_IRU","間","、友だちとずっと話していました","、ともだちとずっとはなしていました","The whole time we were queuing outside the shop, I talked with my friend.","在店門口排隊的時候，我一直和朋友聊天。","間: the talking lasts throughout the queue."],
 ["V320C016","GP000043","ヘッドホンで好きな音楽を流しました。","I put on my favourite music on headphones.","我用耳機播放喜歡的音樂。","音楽を","おんがくを","V000008","TE_IRU","間","、外の音は聞こえませんでした","、そとのおとはきこえませんでした","While I was listening to music, I could not hear any sounds from outside.","聽音樂的時候，我聽不到外面的聲音。","間 with a state (聞こえない) that holds throughout."],
 ["V320C017","GP000043","家族で車に乗って、海へ行きました。","My family drove to the sea.","我們全家開車去海邊。","父が","ちちが","V000662","TE_IRU","間","、私は地図を見ていました","、わたしはちずをみていました","While my father was driving, I was looking at the map.","爸爸開車的時候，我一直在看地圖。","間: two ongoing actions over the same period."],
 ["V320C018","GP000043","二年間、日本の会社で働きました。","I worked at a Japanese company for two years.","我在日本的公司工作了兩年。","日本で","にほんで","V000123","TE_IRU","間","、毎日日本語で日記を書きました","、まいにちにほんごでにっきをかきました","Throughout the time I worked in Japan, I kept a diary in Japanese every day.","在日本工作的期間，我每天都用日文寫日記。","間 with a habit (毎日) repeated across the whole period."],
 ["V320C019","GP000043","日曜日は朝から夕方まで雨でした。","On Sunday it rained from morning till evening.","星期天從早到晚都在下雨。","雨が","あめが","V000326","TE_IRU","間","、ずっと家の中で遊びました","、ずっといえのなかであそびました","We played indoors the whole time it was raining.","下雨的時候，我們一直在家裡玩。","間 with ずっと: the playing lasts as long as the rain."],
 ["V320C020","GP000043","夏休みに、市民プールへ行きました。","In the summer holidays we went to the public pool.","暑假時我們去了市立游泳池。","子どもたちがプールで","こどもたちがプールで","V000015","TE_IRU","間","、親はプールサイドで見ていました","、おやはプールサイドでみていました","While the children were swimming, the parents watched from the poolside.","孩子們在游泳池游泳的時候，家長們在池邊看著。","間: the watching lasts throughout the swim."],
 ["V320C021","GP000055","初めての町を、一人で歩きました。","I walked around an unfamiliar town on my own.","我一個人在陌生的城鎮散步。","地図アプリが","ちずアプリが","V000072","NONPAST","おかげで","、道に迷いませんでした","、みちにまよいませんでした","Thanks to the map app being so handy, I didn't get lost.","多虧地圖App很方便，我沒有迷路。","な-adjective + なおかげで."],
 ["V320C022","GP000055","半年前から、漢字の練習を続けています。","I have kept up kanji practice for six months.","我從半年前開始持續練習漢字。","毎日少しずつ漢字を","まいにちすこしずつかんじを","V000007","PAST","おかげで","、たくさん覚えられました","、たくさんおぼえられました","Thanks to writing a few kanji every day, I was able to learn a lot of them.","多虧每天寫一點漢字，我記住了很多。","Plain past + おかげで: an effort that brought a good result."],
 ["V320C023","GP000055","今朝は5時に目覚まし時計をかけていました。","This morning I had set my alarm for five o'clock.","今天早上我把鬧鐘定在五點。","早く","はやく","V000003","PAST","おかげで","、始発の電車に乗れました","、しはつのでんしゃにのれました","Thanks to getting up early, I caught the first train.","多虧早起，我趕上了頭班電車。","Plain past + おかげで."],
 ["V320C024","GP000055","夕方まで強い雨が降っていました。","It rained hard until the evening.","到傍晚為止一直下著大雨。","雨が","あめが","V001129","PAST","おかげで","、花火大会は予定どおり行われました","、はなびたいかいはよていどおりおこなわれました","Thanks to the rain stopping, the fireworks display went ahead as planned.","多虧雨停了，煙火大會照原定計畫舉行。","A cause outside anyone's control can still take おかげで when the result is good."],
 ["V320C025","GP000055","新しい部屋に、友だちを呼びました。","I invited friends to my new flat.","我邀請朋友到新家。","部屋が","へやが","V000231","NONPAST","おかげで","、十人でパーティーができました","、じゅうにんでパーティーができました","Thanks to the room being spacious, ten of us could have a party.","多虧房間很寬敞，我們十個人能一起開派對。","い-adjective + おかげで."],
 ["V320C026","GP000055","今の家は駅から歩いて3分です。","My current home is a 3-minute walk from the station.","我現在的家離車站走路3分鐘。","駅が","えきが","V000061","NONPAST","おかげで","、毎朝ゆっくりできます","、まいあさゆっくりできます","Thanks to the station being close, I can take my time every morning.","多虧車站很近，我每天早上都可以慢慢來。","い-adjective + おかげで with a habitual good result."],
 ["V320C027","GP000055","週末、友だちと山に登りました。","At the weekend I climbed a mountain with friends.","週末我和朋友去爬山。","天気が","てんきが","V000266","PAST","おかげで","、山の上から富士山が見えました","、やまのうえからふじさんがみえました","Thanks to the good weather, we could see Mt Fuji from the top.","多虧天氣很好，我們從山頂看得到富士山。","いい takes よかった in the past (Adjective Engine)."],
 ["V320C028","GP000055","コンサートの一か月前に、チケットを買いました。","I bought the concert ticket a month in advance.","我在演唱會前一個月就買了票。","早めに席を","はやめにせきを","V000012","PAST","おかげで","、前のほうで見られました","、まえのほうでみられました","Thanks to getting a seat early, I could watch from near the front.","多虧提早訂位，我能在前面的位子觀賞。","Plain past + おかげで."],
 ["V320C029","GP000055","大きなデパートで、プレゼントを探しました。","I looked for a present in a big department store.","我在一家大百貨公司找禮物。","店員さんが","てんいんさんが","V000869","PAST","おかげで","、欲しいものがすぐに見つかりました","、ほしいものがすぐにみつかりました","Thanks to the shop assistant being kind, I found what I wanted right away.","多虧店員很親切，我馬上就找到想要的東西了。","な-adjective in the past (親切だった) + おかげで."],
 ["V320C030","GP000055","今朝は大雪の予報でした。","Heavy snow was forecast for this morning.","今天早上氣象預報說會下大雪。","電車が","でんしゃが","V000677","PAST_NEGATIVE","おかげで","、会議に間に合いました","、かいぎにまにあいました","Thanks to the train not being late, I made it to the meeting in time.","多虧電車沒有誤點，我趕上了會議。","A negative clause can be the good cause; pairs with V320C051 (遅れたせいで)."],
 ["V320C031","GP000055","昨日の夜は遅くまで仕事をしていました。","Last night I worked until late.","昨晚我工作到很晚。","目覚まし時計が","めざましどけいが","V005445","PAST","おかげで","、寝坊しませんでした","、ねぼうしませんでした","Thanks to the alarm clock going off, I didn't oversleep.","多虧鬧鐘響了，我沒有睡過頭。","Plain past + おかげで; pairs with V320C057 (鳴らなかったせいで)."],
 ["V320C032","GP000055","旅行用に、新しいかばんを買いました。","I bought a new bag for travelling.","我買了一個旅行用的新包包。","このかばんは","このかばんは","V000332","NONPAST","おかげで","、一日中持って歩いても疲れません","、いちにちじゅうもってあるいてもつかれません","Thanks to this bag being light, I don't get tired even carrying it all day.","多虧這個包包很輕，就算提著走一整天也不會累。","い-adjective + おかげで."],
 ["V320C033","GP000055","去年から日本語の勉強を続けています。","I have been studying Japanese since last year.","我從去年開始持續學日文。","毎日日本語のニュースを","まいにちにほんごのニュースを","V000008","TE_IRU","おかげで","、聞き取りが上手になってきました","、ききとりがじょうずになってきました","Thanks to listening to the news in Japanese every day, my listening is getting better.","多虧每天聽日文新聞，我的聽力越來越好了。","ている + おかげで: an ongoing habit as the cause."],
 ["V320C034","GP000055","新しいアパートは、大きな道から遠いです。","My new flat is far from any main road.","新公寓離大馬路很遠。","部屋が","へやが","V000066","NONPAST","おかげで","、よく眠れます","、よくねむれます","Thanks to the room being quiet, I sleep well.","多虧房間很安靜，我睡得很好。","な-adjective + なおかげで."],
 ["V320C035","GP000055","試験の前の一か月、友だちと図書館に通いました。","For a month before the exam, I went to the library with a friend.","考試前一個月，我和朋友天天去圖書館。","友だちと一緒に","ともだちといっしょに","V000020","PAST","おかげで","、試験に合格できました","、しけんにごうかくできました","Thanks to studying together with a friend, I passed the exam.","多虧和朋友一起讀書，我考試及格了。","Plain past + おかげで, as in HT000114's example (合格できました)."],
 ["V320C036","GP000055","夏の夜、部屋の中がとても暑かったです。","One summer night it was very hot in my room.","夏天晚上，房間裡非常熱。","窓を","まどを","V000125","PAST","おかげで","、部屋が涼しくなりました","、へやがすずしくなりました","Thanks to opening the window, the room cooled down.","多虧打開了窗戶，房間變涼快了。","Plain past + おかげで."],
 ["V320C037","GP000055","昨日は一日中雨でした。","Yesterday it rained all day.","昨天下了一整天的雨。","今日は朝から","きょうはあさから","V000246","PAST","おかげで","、洗濯物がよく乾きました","、せんたくものがよくかわきました","Thanks to it being clear from the morning today, the laundry dried well.","多虧今天從早上就放晴，洗好的衣服都乾了。","Plain past + おかげで; weather as a good cause."],
 ["V320C038","GP000055","セールで、ほしかったシャツを見つけました。","I found a shirt I had wanted in a sale.","我在特賣會上找到一件想要的襯衫。","値段が","ねだんが","V000056","PAST","おかげで","、二枚買えました","、にまいかえました","Thanks to the low price, I could buy two.","多虧價格便宜，我買了兩件。","い-adjective in the past (安かった) + おかげで."],
 ["V320C039","GP000055","海外旅行で、言葉がわからない国へ行きました。","On a trip abroad I went to a country whose language I don't speak.","出國旅行時，我去了一個語言不通的國家。","翻訳アプリを","ほんやくアプリを","V000124","PAST","おかげで","、レストランで料理を注文できました","、レストランでりょうりをちゅうもんできました","Thanks to using a translation app, I could order food at restaurants.","多虧用了翻譯App，我在餐廳也能點菜。","Plain past + おかげで."],
 ["V320C040","GP000055","やっと赤ちゃんが寝たところでした。","The baby had only just fallen asleep.","寶寶才剛睡著。","弟が大きい声で","おとうとがおおきいこえで","V000006","PAST","おかげで","、赤ちゃんが起きてしまいました","、あかちゃんがおきてしまいました","Thanks to my younger brother talking loudly, the baby woke up.","都是托弟弟大聲說話的福，寶寶醒了。","Ironic おかげで with a bad result (HT000114); ～てしまいました marks the outcome as unwanted. ～せいで would be the plain choice here."],
 ["V320C041","GP000066","週末にサッカーの試合がある予定でした。","A football match was planned for the weekend.","週末原本預定有足球比賽。","台風が","たいふうが","V000019","PAST","せいで","、試合が中止になりました","、しあいがちゅうしになりました","Because a typhoon came, the match was cancelled.","因為颱風來了，比賽取消了。","Plain past + せいで: the cause of a bad result."],
 ["V320C042","GP000066","今朝は準備に時間がかかりました。","This morning getting ready took a long time.","今天早上準備花了很多時間。","家を出るのが","いえをでるのが","V000373","PAST","せいで","、いつもの電車に乗れませんでした","、いつものでんしゃにのれませんでした","Because I left home late, I couldn't catch my usual train.","因為太晚出門，我沒趕上平常搭的電車。","い-adjective in the past (遅かった) + せいで."],
 ["V320C043","GP000066","駅前でバスを待っています。","I am waiting for a bus in front of the station.","我在車站前等公車。","道が","みちが","V005738","TE_IRU","せいで","、バスがなかなか来ません","、バスがなかなかきません","Because the roads are congested, the bus is taking a long time to come.","因為路上塞車，公車遲遲不來。","ている + せいで: an ongoing situation as the cause."],
 ["V320C044","GP000066","新しい机を買おうと思っています。","I am thinking of buying a new desk.","我在考慮買一張新書桌。","部屋が","へやが","V000401","NONPAST","せいで","、大きい机が置けません","、おおきいつくえがおけません","Because my room is small, I can't fit a big desk.","因為房間很窄，放不下大書桌。","い-adjective + せいで."],
 ["V320C045","GP000066","今日は外を歩くのが大変です。","Walking outside is hard today.","今天在外面走路很辛苦。","風が","かぜが","V000445","NONPAST","せいで","、傘がさせません","、かさがさせません","Because the wind is strong, I can't put up my umbrella.","因為風太大，沒辦法撐傘。","い-adjective + せいで."],
 ["V320C046","GP000066","新しい洗濯機の説明書を読みました。","I read the manual for my new washing machine.","我看了新洗衣機的說明書。","説明が","せつめいが","V001057","NONPAST","せいで","、使い方がよくわかりませんでした","、つかいかたがよくわかりませんでした","Because the explanation is complicated, I didn't really understand how to use it.","因為說明太複雜，我搞不太懂怎麼用。","な-adjective + なせいで."],
 ["V320C047","GP000066","仕事で、新しいソフトが必要になりました。","I needed new software for work.","工作上需要用新軟體。","パソコンが","パソコンが","V000054","NONPAST","せいで","、新しいソフトが使えません","、あたらしいソフトがつかえません","Because my computer is old, I can't use the new software.","因為電腦太舊，沒辦法用新軟體。","い-adjective + せいで."],
 ["V320C048","GP000066","昨日は夜中まで映画を見ていました。","Last night I watched films until midnight.","昨晚我看電影看到半夜。","夜遅く","よるおそく","V000004","PAST","せいで","、朝なかなか起きられませんでした","、あさなかなかおきられませんでした","Because I went to bed late, I had trouble getting up in the morning.","因為很晚才睡，早上怎麼也起不來。","Plain past + せいで: the speaker's own doing as the cause."],
 ["V320C049","GP000066","初めて行く山で、ハイキングをしました。","I went hiking on a mountain I had never been to.","我去一座從沒去過的山健行。","地図を","ちずを","V000160","PAST","せいで","、道に迷いました","、みちにまよいました","Because I forgot the map, I got lost.","因為忘了帶地圖，我迷路了。","Plain past + せいで."],
 ["V320C050","GP000066","友だちに誕生日のプレゼントを送りました。","I sent a friend a birthday present.","我寄了生日禮物給朋友。","住所を","じゅうしょを","V001089","PAST","せいで","、荷物が届きませんでした","、にもつがとどきませんでした","Because I got the address wrong, the package didn't arrive.","因為寫錯地址，包裹沒有送到。","Plain past + せいで."],
 ["V320C051","GP000066","今朝は大切な会議がありました。","This morning I had an important meeting.","今天早上有一場重要的會議。","電車が","でんしゃが","V000677","PAST","せいで","、会議に遅刻しました","、かいぎにちこくしました","Because the train was late, I was late for the meeting.","因為電車誤點，我開會遲到了。","Plain past + せいで; pairs with V320C030 (遅れなかったおかげで)."],
 ["V320C052","GP000066","初めて一人でスープを作りました。","I made soup on my own for the first time.","我第一次自己煮湯。","スープに塩をたくさん","スープにしおをたくさん","V000179","PAST","せいで","、しょっぱくなりました","、しょっぱくなりました","Because I put a lot of salt in the soup, it turned out salty.","因為湯裡放了太多鹽，變得很鹹。","Plain past + せいで."],
 ["V320C053","GP000066","本屋で、ずっと探していた本を見つけました。","At a bookshop I found a book I had long been looking for.","我在書店找到一直在找的書。","お金が","おかねが","V000943","PAST_NEGATIVE","せいで","、その本が買えませんでした","、そのほんがかえませんでした","Because I didn't have enough money, I couldn't buy the book.","因為錢不夠，沒能買那本書。","Plain past negative + せいで."],
 ["V320C054","GP000066","電気をつけないで、本を読もうとしました。","I tried to read without turning on the light.","我沒開燈就想看書。","部屋が","へやが","V000553","NONPAST","せいで","、字がよく見えません","、じがよくみえません","Because the room is dark, I can't see the letters well.","因為房間很暗，字看不清楚。","い-adjective + せいで."],
 ["V320C055","GP000066","朝、車で出かけようとしました。","In the morning I tried to go out by car.","早上我想開車出門。","今朝は","けさは","V000058","PAST","せいで","、車のエンジンがなかなかかかりませんでした","、くるまのエンジンがなかなかかかりませんでした","Because it was cold this morning, the car engine was slow to start.","因為今天早上很冷，車子的引擎一直發動不起來。","い-adjective in the past (寒かった) + せいで."],
 ["V320C056","GP000066","午後から急に雨が降りました。","In the afternoon it suddenly rained.","下午突然下起雨來。","天気予報を","てんきよほうを","V000002","PAST_NEGATIVE","せいで","、傘を持っていませんでした","、かさをもっていませんでした","Because I didn't check the weather forecast, I had no umbrella with me.","因為沒看氣象預報，我沒帶傘。","Plain past negative + せいで."],
 ["V320C057","GP000066","今朝、起きたら9時でした。","This morning when I woke up it was nine o'clock.","今天早上醒來時已經九點了。","目覚まし時計が","めざましどけいが","V005445","PAST_NEGATIVE","せいで","、1時間も寝坊しました","、いちじかんもねぼうしました","Because the alarm clock didn't go off, I overslept by a whole hour.","因為鬧鐘沒響，我睡過頭整整1個小時。","Plain past negative + せいで; pairs with V320C031 (鳴ったおかげで)."],
 ["V320C058","GP000066","今日は朝から大雪です。","It has been snowing heavily since this morning.","今天從早上開始下大雪。","雪が","ゆきが","V000326","TE_IRU","せいで","、電車が止まっています","、でんしゃがとまっています","Because it is snowing, the trains have stopped.","因為正在下雪，電車停駛了。","ている + せいで: an ongoing event (the snowfall) as the cause."],
 ["V320C059","GP000066","今年の夏はとても暑いです。","This summer is very hot.","今年夏天非常熱。","エアコンが","エアコンが","V004363","TE_IRU","せいで","、部屋がとても暑いです","、へやがとてもあついです","Because the air conditioner is broken, the room is very hot.","因為冷氣壞了，房間非常熱。","ている (resulting state) + せいで."],
 ["V320C060","GP000066","テストの最後の問題を、時間ぎりぎりで書きました。","I wrote the last answer on the test with barely any time left.","考試最後一題我在時間快到時才寫。","急いで","いそいで","V000007","PAST","せいで","、字が汚くなりました","、じがきたなくなりました","Because I wrote in a hurry, my handwriting got messy.","因為寫得太急，字變得很潦草。","Plain past + せいで."]
].map(Object.freeze));
let M=null;
function master(){return M||(M=new Map(require('./master-vocabulary.js').entries.map(e=>[e.id,e])));}
function build(it){
 const v=master().get(it.masterId);if(!v)throw new Error(it.id+': '+it.masterId+' is not in Master');
 if(!FORMS[it.patternId]||!FORMS[it.patternId].includes(it.form))throw new Error(it.id+': '+it.form+' is not a form of '+it.patternId);
 if(!LINKS[it.patternId].includes(it.link))throw new Error(it.id+': '+it.link+' is not a link of '+it.patternId);
 const c=v310.clause(v,it.patternId,it.form);if(c.bare&&v.pos!=='A-na')throw new Error(it.id+': a bare noun takes the noun-form drill');
 const n=c.bare?'な':'',l=n+it.link,lk=n+LINK_KANA[it.link];
 return {japanese:it.preJa+c.surface+l+it.postJa,reading:it.preKana+c.reading+lk+it.postKana,inputFormId:c.inputFormId,surface:c.surface,clauseReading:c.reading,headword:v.japanese,kana:v.kana,pos:v.pos};
}
let cache=null;
function rows(){
 if(cache)return cache;
 cache=Object.freeze(ITEMS.map(([id,patternId,ctxJa,ctxEn,ctxZh,preJa,preKana,masterId,form,link,postJa,postKana,en,zh,reason])=>{
  const it={id,patternId,ctxJa,ctxEn,ctxZh,preJa,preKana,masterId,form,link,postJa,postKana,en,zh,reason},b=build(it);
  return Object.freeze({...it,japanese:b.japanese,reading:b.reading,inputFormId:b.inputFormId,headword:b.headword,kana:b.kana,pos:b.pos});
 }));
 return cache;
}
// The drill names its target: the pattern and, for GP000043, which link (間に or 間) the sentence takes.
const SHEET_OF=Object.freeze({GP000043:'V320-CONTEXT-SHEET-001',GP000055:'V320-CONTEXT-SHEET-002',GP000066:'V320-CONTEXT-SHEET-003'});
// Owner decisions 2026-12-22 on V320-CONTEXT-SHEET-001 to 003: all 60 ACCEPT, each with a note. Where the note corrects a
// field, the owner's wording is applied as given (binding notes); a changed sentence is rebuilt from the engines and must
// equal the owner's sentence_ja and sentence_kana. The other notes confirm the item.
const C=(ctxJa,ctxEn,ctxZh)=>({ctxJa,ctxEn,ctxZh});
const CHANGED_ROWS={
 V320C018:[C('二年間、日本で働きました。','I worked in Japan for two years.','我在日本工作了兩年。'),'001#18'],
 V320C023:[{...C('今朝は5時に目覚まし時計が鳴るようにセットしていました。','I had set my alarm to go off at five this morning.','我把鬧鐘設定在今天早上五點響。'),zh:'多虧早起，我趕上了首班電車。'},'002#3'],
 V320C028:[{zh:'多虧提早訂到座位，我能在靠前的位置觀賞。'},'002#8'],
 V320C032:[{preJa:'このかばんが',preKana:'このかばんが'},'002#12'],
 V320C035:[{ctxZh:'考試前一個月，我和朋友經常去圖書館。'},'002#15'],
 V320C040:[{en:'Thanks to my younger brother talking so loudly, the baby woke up again. (sarcastic)',zh:'拜弟弟大聲說話所賜，寶寶又醒了。（反諷）'},'002#20'],
 V320C044:[{zh:'因為房間空間太小，放不下大書桌。'},'003#4'],
 V320C054:[C('電気をつけないで、本を読もうとしています。','I am trying to read without turning on the light.','我正試著不開燈看書。'),'003#14'],
 V320C060:[C('テストの最後の問題の答えを、時間ぎりぎりで書きました。','I wrote the answer to the last question on the test with barely any time left.','考試最後一題，我在時間快到時才寫下答案。'),'003#20']};
// The owner's sentence for each rebuilt item (sentence_ja, sentence_kana), checked against the engine build.
const OWNER_SENTENCE=Object.freeze({V320C032:['このかばんが軽いおかげで、一日中持って歩いても疲れません','このかばんがかるいおかげで、いちにちじゅうもってあるいてもつかれません']});
// Ironic おかげで is labelled as an exception wherever it is drilled; せいで is the ordinary choice for an unwanted outcome,
// not an interchangeable answer (owner, V320-CONTEXT-SHEET-002#20).
const IRONIC=Object.freeze(['V320C040']);
const CHANGED=Object.freeze(CHANGED_ROWS);
let DISP=null;
function DISPOSITIONS(){
 if(DISP)return DISP;const all=rows(),changed={};
 for(const [id,[ch,ref]] of Object.entries(CHANGED_ROWS)){const r=all.find(x=>x.id===id);if(!r)throw new Error('No item '+id);
  const b=build({...r,...ch});if(OWNER_SENTENCE[id]&&(b.japanese!==OWNER_SENTENCE[id][0]||b.reading!==OWNER_SENTENCE[id][1]))throw new Error(id+' does not rebuild to the owner\'s sentence');
  if(!OWNER_SENTENCE[id]&&b.japanese!==r.japanese)throw new Error(id+': sentence changed without an owner sentence');
  changed[id]={kind:'REVISED',row:{...ch,japanese:b.japanese,reading:b.reading},note:'V320-CONTEXT-SHEET-'+ref+': owner wording applied as given.'};}
 return DISP=table.inSheetOrder(all,r=>r.id,[0,1,2].map(i=>['V320-CONTEXT-SHEET-00'+(i+1),i*20,20]),changed);
}
const sheet=table.create({name:'context',schema:'V320-OWNER-CONTEXT-DECISIONS-1',sheetPrefix:'V320-CONTEXT-SHEET',store:path.join(__dirname,'v320-owner-context-decisions.json'),
 key:r=>r.id,snap:r=>[r.patternId,r.ctxJa,r.ctxEn,r.ctxZh,r.preJa,r.preKana,r.masterId,r.form,r.link,r.postJa,r.postKana,r.en,r.zh],rows,dispositions:DISPOSITIONS,
 columns:[['item_id',r=>r.id],['pattern_id',r=>r.patternId],['pattern',r=>require('../grammar-patterns.js').getById(r.patternId).patternJa],['help_topic',r=>PATTERN_HELP[r.patternId]],
  ['context_ja',r=>r.ctxJa],['context_en',r=>r.ctxEn],['context_zh_tw',r=>r.ctxZh],
  ['target_word',r=>r.headword+'【'+r.kana+'】 '+r.masterId+' '+r.pos],['form',r=>FORM_LABEL[r.form]+' + '+(r.pos==='A-na'&&r.form==='NONPAST'?'な':'')+r.link],
  ['sentence_ja',r=>r.japanese],['sentence_kana',r=>r.reading],['en',r=>r.en],['zh_tw',r=>r.zh],['claude_reason',r=>r.reason]]});
module.exports=Object.freeze({...sheet,ITEMS,FORMS,LINKS,LINK_KANA,FORM_LABEL,PATTERN_HELP,SHEET_OF,CHANGED,OWNER_SENTENCE,IRONIC,DISPOSITIONS,drafter,rows,build});
