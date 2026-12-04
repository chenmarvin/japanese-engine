'use strict';
// v1.90 F9-002: complete-entry drafts for the 1,000 selected words, written by Claude (Opus 5.5) and marked
// AI-drafted (AC-F9-002-06). Nothing here is learner-facing: every entry needs an owner decision (F9-003).
// Reserve words (OD-5) reuse their owner-accepted v1.70 text, with a v1.90 part of speech added; they are
// reviewed again like every other word.
// Row: ['headword|kana', POS, meaning en, meaning zh-TW, example Japanese, example kana, example en, example zh-TW]
const SCHEMA='V190-DRAFTS-1';
const RESERVE_POS=Object.freeze({'当時':'N','年中':'ADV','半日':'N','不注意':'A-na','不自由':'A-na','辺り':'N','無口':'A-na','明確':'A-na',
 '冷静':'A-na','利口':'A-na','少々':'ADV','所々':'N','久々':'A-na','別々':'A-na','むしろ':'ADV','割に':'ADV','大げさ':'A-na','心から':'ADV',
 '中でも':'ADV','今すぐ':'ADV'});
const ROWS=[
// Batch 001 (orders 21–40)
["委員|いいん","N","committee member","委員","彼はクラスの委員に選ばれました。","かれは クラスの いいんに えらばれました。","He was chosen as a class committee member.","他被選為班級委員。"],
["医療|いりょう","N","medical care; medical treatment","醫療","この町では医療が足りていません。","この まちでは いりょうが たりて いません。","There is not enough medical care in this town.","這個城鎮的醫療資源不足。"],
["一月|いちがつ","N","January","一月","一月はとても寒いです。","いちがつは とても さむいです。","January is very cold.","一月非常冷。"],
["右|みぎ","N","right (direction); right side","右；右邊","駅は右にあります。","えきは みぎに あります。","The station is on the right.","車站在右邊。"],
["影響|えいきょう","N","influence; effect","影響","天気は気分に影響を与えます。","てんきは きぶんに えいきょうを あたえます。","The weather affects our mood.","天氣會影響心情。"],
["価格|かかく","N","price","價格","野菜の価格が上がりました。","やさいの かかくが あがりました。","The price of vegetables has gone up.","蔬菜的價格上漲了。"],
["可能|かのう","A-na","possible","可能的；可以做到的","明日までに終わらせることは可能です。","あしたまでに おわらせる ことは かのうです。","It is possible to finish it by tomorrow.","明天之前完成是可能的。"],
["過去|かこ","N","the past","過去","過去のことは忘れましょう。","かこの ことは わすれましょう。","Let's forget about the past.","過去的事就忘了吧。"],
["会員|かいいん","N","member (of a club or organization)","會員","私はこのジムの会員です。","わたしは この ジムの かいいんです。","I am a member of this gym.","我是這家健身房的會員。"],
["会長|かいちょう","N","chairman; president (of a society or company)","會長；董事長","会長が会議で話しました。","かいちょうが かいぎで はなしました。","The chairman spoke at the meeting.","會長在會議上發言了。"],
["解決|かいけつ","N","solution; settlement; (suru) to solve, to be solved","解決","その問題はすぐに解決しました。","その もんだいは すぐに かいけつしました。","That problem was solved right away.","那個問題很快就解決了。"],
["回復|かいふく","N","recovery; (suru) to recover","恢復；康復","父の病気は少しずつ回復しています。","ちちの びょうきは すこしずつ かいふくして います。","My father is gradually recovering from his illness.","父親的病正在慢慢好轉。"],
["海外|かいがい","N","overseas; abroad","海外；國外","来年、海外で働きたいです。","らいねん、かいがいで はたらきたいです。","I want to work abroad next year.","明年我想去國外工作。"],
["開発|かいはつ","N","development; (suru) to develop","開發","この会社は新しい薬を開発しています。","この かいしゃは あたらしい くすりを かいはつして います。","This company is developing a new medicine.","這家公司正在開發新藥。"],
["拡大|かくだい","N","expansion; enlargement; (suru) to expand, to enlarge","擴大；放大","写真を拡大して見ました。","しゃしんを かくだいして みました。","I enlarged the photo and looked at it.","我把照片放大來看。"],
["患者|かんじゃ","N","patient (medical)","患者；病人","病院には患者がたくさんいました。","びょういんには かんじゃが たくさん いました。","There were many patients at the hospital.","醫院裡有很多病人。"],
["環境|かんきょう","N","environment; surroundings","環境","静かな環境で勉強したいです。","しずかな かんきょうで べんきょうしたいです。","I want to study in a quiet environment.","我想在安靜的環境裡讀書。"],
["監督|かんとく","N","director (of a film); manager (of a sports team); supervision","導演；教練；監督","その映画の監督はとても有名です。","その えいがの かんとくは とても ゆうめいです。","The director of that film is very famous.","那部電影的導演非常有名。"],
["管理|かんり","N","management; control; (suru) to manage","管理","父はマンションの管理をしています。","ちちは マンションの かんりを して います。","My father manages an apartment building.","父親負責管理公寓大樓。"],
["関心|かんしん","N","interest; concern","關心；興趣","若い人は政治に関心がありますか。","わかい ひとは せいじに かんしんが ありますか。","Are young people interested in politics?","年輕人對政治有興趣嗎？"],
// Batch 002 (orders 41–80)
["顔|かお","N","face","臉","顔を洗ってから朝ご飯を食べます。","かおを あらってから あさごはんを たべます。","I wash my face and then eat breakfast.","洗完臉後吃早餐。"],
["企業|きぎょう","N","company; enterprise","企業；公司","兄は大きな企業で働いています。","あには おおきな きぎょうで はたらいて います。","My older brother works for a large company.","哥哥在一家大企業工作。"],
["危機|きき","N","crisis","危機","その会社は危機を乗り越えました。","その かいしゃは ききを のりこえました。","That company overcame the crisis.","那家公司度過了危機。"],
["基本|きほん","N","basics; foundation","基本；基礎","まず基本をしっかり覚えましょう。","まず きほんを しっかり おぼえましょう。","First, let's learn the basics well.","首先把基本功好好記住吧。"],
["期間|きかん","N","period; term","期間","セールの期間は一週間です。","セールの きかんは いっしゅうかんです。","The sale period is one week.","特賣期間是一週。"],
["期待|きたい","N","expectation; hope; (suru) to expect","期待；期望","両親は私に期待しています。","りょうしんは わたしに きたいして います。","My parents have high hopes for me.","父母對我寄予期望。"],
["記事|きじ","N","article (in a newspaper or magazine)","報導；文章","新聞でおもしろい記事を読みました。","しんぶんで おもしろい きじを よみました。","I read an interesting article in the newspaper.","我在報紙上讀到一篇有趣的報導。"],
["記録|きろく","N","record; (suru) to record","紀錄；記錄","彼は新しい記録を作りました。","かれは あたらしい きろくを つくりました。","He set a new record.","他創下了新紀錄。"],
["疑い|うたがい","N","doubt; suspicion","懷疑；嫌疑","彼の話には疑いがあります。","かれの はなしには うたがいが あります。","There is some doubt about his story.","他說的話令人懷疑。"],
["教授|きょうじゅ","N","professor","教授","田中教授の授業はとても人気があります。","たなか きょうじゅの じゅぎょうは とても にんきが あります。","Professor Tanaka's classes are very popular.","田中教授的課非常受歡迎。"],
["九月|くがつ","N","September","九月","九月になると少し涼しくなります。","くがつに なると すこし すずしく なります。","It gets a little cooler in September.","到了九月會稍微涼快一些。"],
["具体的|ぐたいてき","A-na","concrete; specific","具體的","もっと具体的に説明してください。","もっと ぐたいてきに せつめいして ください。","Please explain more specifically.","請說明得更具體一點。"],
["契約|けいやく","N","contract; (suru) to sign a contract","契約；合約","新しい部屋の契約をしました。","あたらしい へやの けいやくを しました。","I signed the contract for a new room.","我簽了新房間的租約。"],
["景気|けいき","N","economic conditions; the economy","景氣","最近、景気が少しよくなりました。","さいきん、けいきが すこし よく なりました。","Recently, the economy has improved a little.","最近景氣稍微好轉了。"],
["経営|けいえい","N","management (of a business); (suru) to run a business","經營","祖父は小さな店を経営しています。","そふは ちいさな みせを けいえいして います。","My grandfather runs a small shop.","祖父經營一家小店。"],
["決定|けってい","N","decision; (suru) to decide, to be decided","決定","旅行の日程が決定しました。","りょこうの にっていが けっていしました。","The travel schedule has been decided.","旅行的行程已經決定了。"],
["建設|けんせつ","N","construction; (suru) to build","建設；興建","駅の前で新しいビルを建設しています。","えきの まえで あたらしい ビルを けんせつして います。","A new building is being built in front of the station.","車站前正在興建新大樓。"],
["見方|みかた","N","point of view; way of looking at things","看法；觀點","人によって見方が違います。","ひとに よって みかたが ちがいます。","Points of view differ from person to person.","每個人的看法都不同。"],
["現在|げんざい","N","the present; now; currently","現在；目前","現在、この店は休んでいます。","げんざい、この みせは やすんで います。","This shop is currently closed.","這家店目前暫停營業。"],
["現実|げんじつ","N","reality","現實","夢と現実は違います。","ゆめと げんじつは ちがいます。","Dreams and reality are different.","夢想和現實是不同的。"],
["現場|げんば","N","the scene; the site (where something happens)","現場","警察がすぐ事故の現場に来ました。","けいさつが すぐ じこの げんばに きました。","The police came to the scene of the accident right away.","警察馬上趕到了事故現場。"],
["現地|げんち","N","the actual place; local (area)","當地；現場","現地の人に道を聞きました。","げんちの ひとに みちを ききました。","I asked a local person for directions.","我向當地人問路。"],
["個人|こじん","N","individual; personal","個人","個人の情報は大切にしてください。","こじんの じょうほうは たいせつに して ください。","Please take good care of personal information.","請重視個人資料的保護。"],
["五月|ごがつ","N","May","五月","五月は天気がいい日が多いです。","ごがつは てんきが いい ひが おおいです。","There are many sunny days in May.","五月好天氣的日子很多。"],
["交流|こうりゅう","N","exchange; interaction; (suru) to interact","交流","留学生と交流するのが楽しいです。","りゅうがくせいと こうりゅうするのが たのしいです。","It's fun to interact with international students.","和留學生交流很開心。"],
["候補|こうほ","N","candidate","候選人；候補","彼は次のリーダーの候補です。","かれは つぎの リーダーの こうほです。","He is a candidate to be the next leader.","他是下一任領導人的候選人。"],
["効果|こうか","N","effect; result","效果","この薬はすぐに効果があります。","この くすりは すぐに こうかが あります。","This medicine works quickly.","這個藥很快就見效。"],
["攻撃|こうげき","N","attack; (suru) to attack","攻擊","犬が知らない人を攻撃しました。","いぬが しらない ひとを こうげきしました。","The dog attacked a stranger.","狗攻擊了陌生人。"],
["構造|こうぞう","N","structure; construction","構造；結構","この家は地震に強い構造です。","この いえは じしんに つよい こうぞうです。","This house has an earthquake-resistant structure.","這棟房子是耐震結構。"],
["考え|かんがえ","N","thought; idea; opinion","想法；主意","いい考えがあります。","いい かんがえが あります。","I have a good idea.","我有個好主意。"],
["行動|こうどう","N","action; behavior; (suru) to act","行動","考えるだけでなく、行動することが大切です。","かんがえるだけで なく、こうどうする ことが たいせつです。","It is important not only to think but also to act.","不只是思考，付諸行動也很重要。"],
["国内|こくない","N","domestic; within the country","國內","夏休みに国内を旅行しました。","なつやすみに こくないを りょこうしました。","I traveled within the country during summer vacation.","暑假時我在國內旅行。"],
["国民|こくみん","N","the people (of a nation); citizens","國民","選挙は国民にとって大切です。","せんきょは こくみんに とって たいせつです。","Elections are important for the people.","選舉對國民來說很重要。"],
["最終|さいしゅう","N","last; final","最終；最後","最終のバスは十時に出ます。","さいしゅうの バスは じゅうじに でます。","The last bus leaves at ten.","末班公車十點發車。"],
["最大|さいだい","N","largest; maximum","最大","これは日本で最大の湖です。","これは にほんで さいだいの みずうみです。","This is the largest lake in Japan.","這是日本最大的湖。"],
["裁判|さいばん","N","trial; court case","審判；訴訟","その事件の裁判は来月始まります。","その じけんの さいばんは らいげつ はじまります。","The trial for that case starts next month.","那起案件的審判下個月開始。"],
["作業|さぎょう","N","work; task; (suru) to work","作業；工作","この作業は三時間かかります。","この さぎょうは さんじかん かかります。","This task takes three hours.","這項工作需要三個小時。"],
["作品|さくひん","N","work (of art or literature)","作品","美術館で有名な作品を見ました。","びじゅつかんで ゆうめいな さくひんを みました。","I saw a famous work at the art museum.","我在美術館看了有名的作品。"],
["三月|さんがつ","N","March","三月","三月に学校を卒業します。","さんがつに がっこうを そつぎょうします。","I will graduate from school in March.","我三月從學校畢業。"],
["参加|さんか","N","participation; (suru) to participate, to attend","參加","明日の会議に参加しますか。","あしたの かいぎに さんかしますか。","Will you attend tomorrow's meeting?","你會參加明天的會議嗎？"],
// Batch 003 (orders 81–120)
["四月|しがつ","N","April","四月","日本の学校は四月に始まります。","にほんの がっこうは しがつに はじまります。","Japanese schools start in April.","日本的學校在四月開學。"],
["姿|すがた","N","figure; appearance; shape","身影；樣子","遠くに母の姿が見えました。","とおくに ははの すがたが みえました。","I could see my mother's figure in the distance.","遠遠地看到了母親的身影。"],
["姿勢|しせい","N","posture; attitude","姿勢；態度","いすに座るときは姿勢に気をつけてください。","いすに すわる ときは しせいに きを つけて ください。","Please mind your posture when you sit in a chair.","坐椅子時請注意姿勢。"],
["市場|いちば","N","market (place where goods are sold)","市場","朝、市場で魚を買いました。","あさ、いちばで さかなを かいました。","I bought fish at the market in the morning.","早上在市場買了魚。"],
["市内|しない","N","within the city","市內","市内には大きな公園が三つあります。","しないには おおきな こうえんが みっつ あります。","There are three large parks in the city.","市內有三座大公園。"],
["指導|しどう","N","guidance; instruction; (suru) to coach, to instruct","指導","先生の指導のおかげで合格できました。","せんせいの しどうの おかげで ごうかく できました。","Thanks to my teacher's guidance, I was able to pass.","多虧老師的指導，我才能考上。"],
["支持|しじ","N","support; (suru) to support (an idea or person)","支持","多くの人がその意見を支持しました。","おおくの ひとが その いけんを しじしました。","Many people supported that opinion.","很多人支持那個意見。"],
["施設|しせつ","N","facility; institution","設施","この町にはスポーツ施設がたくさんあります。","この まちには スポーツ しせつが たくさん あります。","This town has many sports facilities.","這個城鎮有很多運動設施。"],
["事件|じけん","N","incident; case (crime)","事件；案件","昨日、駅の近くで事件がありました。","きのう、えきの ちかくで じけんが ありました。","There was an incident near the station yesterday.","昨天車站附近發生了一起事件。"],
["事実|じじつ","N","fact; truth","事實","彼の話は事実ではありませんでした。","かれの はなしは じじつでは ありませんでした。","What he said was not true.","他說的話並不是事實。"],
["事情|じじょう","N","circumstances; situation; reasons","情況；緣故","家の事情で引っ越すことになりました。","いえの じじょうで ひっこす ことに なりました。","Due to family circumstances, we ended up moving.","因為家裡的緣故，決定搬家了。"],
["事務|じむ","N","office work; clerical work","事務；行政工作","姉は会社で事務の仕事をしています。","あねは かいしゃで じむの しごとを して います。","My older sister does office work at a company.","姊姊在公司做行政工作。"],
["時期|じき","N","time; period; season","時期；時候","今は桜の時期です。","いまは さくらの じきです。","Now is cherry blossom season.","現在是櫻花季節。"],
["自身|じしん","N","oneself; (one's) own","自己；本身","彼自身もその問題を知っていました。","かれ じしんも その もんだいを しって いました。","He himself also knew about the problem.","他本人也知道那個問題。"],
["自宅|じたく","N","one's home","自家；住處","今日は自宅で仕事をします。","きょうは じたくで しごとを します。","I'll work from home today.","今天在家工作。"],
["七月|しちがつ","N","July","七月","七月から夏休みです。","しちがつから なつやすみです。","Summer vacation starts in July.","從七月開始放暑假。"],
["首相|しゅしょう","N","prime minister","首相","首相がテレビで話しました。","しゅしょうが テレビで はなしました。","The prime minister spoke on TV.","首相在電視上發表了談話。"],
["周辺|しゅうへん","N","surrounding area; vicinity","周邊；附近","駅の周辺にはレストランが多いです。","えきの しゅうへんには レストランが おおいです。","There are many restaurants around the station.","車站周邊有很多餐廳。"],
["住宅|じゅうたく","N","house; housing","住宅","この辺りは静かな住宅地です。","この あたりは しずかな じゅうたくちです。","This area is a quiet residential area.","這一帶是安靜的住宅區。"],
["住民|じゅうみん","N","residents; inhabitants","居民","住民が集まって話し合いをしました。","じゅうみんが あつまって はなしあいを しました。","The residents gathered and had a discussion.","居民們聚在一起討論。"],
["十一月|じゅういちがつ","N","November","十一月","十一月は紅葉がきれいです。","じゅういちがつは こうようが きれいです。","The autumn leaves are beautiful in November.","十一月的紅葉很美。"],
["十月|じゅうがつ","N","October","十月","十月に旅行に行く予定です。","じゅうがつに りょこうに いく よていです。","I plan to go on a trip in October.","我打算十月去旅行。"],
["十二月|じゅうにがつ","N","December","十二月","十二月はとても忙しいです。","じゅうにがつは とても いそがしいです。","December is very busy.","十二月非常忙碌。"],
["重要|じゅうよう","A-na","important","重要的","これはとても重要な会議です。","これは とても じゅうような かいぎです。","This is a very important meeting.","這是非常重要的會議。"],
["出身|しゅっしん","N","one's hometown; origin; (graduated) from","出身；籍貫","私は大阪の出身です。","わたしは おおさかの しゅっしんです。","I am from Osaka.","我是大阪人。"],
["女子|じょし","N","girl; woman; female","女子；女生","このクラスは女子が多いです。","この クラスは じょしが おおいです。","There are many girls in this class.","這個班女生很多。"],
["商品|しょうひん","N","goods; product","商品","この店の商品は安くていいです。","この みせの しょうひんは やすくて いいです。","This shop's products are cheap and good.","這家店的商品又便宜又好。"],
["情報|じょうほう","N","information","資訊；情報","インターネットで情報を集めました。","インターネットで じょうほうを あつめました。","I gathered information on the internet.","我在網路上蒐集了資訊。"],
["条件|じょうけん","N","condition; terms","條件","この仕事の条件はとてもいいです。","この しごとの じょうけんは とても いいです。","The terms of this job are very good.","這份工作的條件非常好。"],
["状況|じょうきょう","N","situation; circumstances","狀況；情況","今の状況を説明してください。","いまの じょうきょうを せつめいして ください。","Please explain the current situation.","請說明目前的狀況。"],
["状態|じょうたい","N","condition; state","狀態","この車はまだいい状態です。","この くるまは まだ いい じょうたいです。","This car is still in good condition.","這輛車的狀態還很好。"],
["職員|しょくいん","N","staff member; employee","職員；工作人員","図書館の職員に本の場所を聞きました。","としょかんの しょくいんに ほんの ばしょを ききました。","I asked a library staff member where the book was.","我向圖書館的工作人員詢問書的位置。"],
["人間|にんげん","N","human being; person","人；人類","人間は一人では生きられません。","にんげんは ひとりでは いきられません。","Humans cannot live alone.","人無法獨自生存。"],
["人気|にんき","N","popularity","人氣；受歡迎","このレストランは若い人に人気があります。","この レストランは わかい ひとに にんきが あります。","This restaurant is popular with young people.","這家餐廳很受年輕人歡迎。"],
["制度|せいど","N","system; institution","制度","会社に新しい休みの制度ができました。","かいしゃに あたらしい やすみの せいどが できました。","The company introduced a new holiday system.","公司實施了新的休假制度。"],
["成長|せいちょう","N","growth; (suru) to grow","成長","子どもの成長は早いです。","こどもの せいちょうは はやいです。","Children grow up fast.","孩子長得很快。"],
["政治家|せいじか","N","politician","政治家；政治人物","彼は将来、政治家になりたいそうです。","かれは しょうらい、せいじかに なりたい そうです。","I hear he wants to become a politician in the future.","聽說他將來想當政治家。"],
["政府|せいふ","N","government","政府","政府は新しい計画を発表しました。","せいふは あたらしい けいかくを はっぴょうしました。","The government announced a new plan.","政府發表了新計畫。"],
["積極的|せっきょくてき","A-na","active; positive; proactive","積極的","授業ではもっと積極的に質問しましょう。","じゅぎょうでは もっと せっきょくてきに しつもんしましょう。","Let's ask questions more actively in class.","上課時要更積極地發問。"],
["責任|せきにん","N","responsibility","責任","この仕事の責任は私にあります。","この しごとの せきにんは わたしに あります。","I am responsible for this work.","這份工作的責任在我。"],
];
let cached=null;
function prepare(){
 if(cached)return cached;
 const sel=require('./v190-selection.js').prepare();
 const eff=require('./v170-effective-entries.js');
 const reserveText=new Map(eff.prepare().replacements.map(r=>[r.id,r]));
 const byKey=new Map(ROWS.map(r=>[r[0],r]));
 if(byKey.size!==ROWS.length)throw new Error('Duplicate draft row');
 const drafts=[];
 for(const s of sel.selected){
  if(s.origin==='V170_RESERVE'){
   const r=reserveText.get(s.replacementId);
   drafts.push(Object.freeze({order:s.order,entryId:s.entryId,headword:s.headword,kana:s.kana,romaji:eff.romaji(s.kana),pos:RESERVE_POS[s.headword],
    proposedLevel:s.proposedLevel,meanings:Object.freeze({en:r.meanings.en,'zh-TW':r.meanings['zh-TW']}),
    example:Object.freeze({japanese:r.coreExampleJapanese,kana:r.coreExampleKana,en:r.coreExampleTranslations.en,'zh-TW':r.coreExampleTranslations['zh-TW']}),
    draftSource:'V170_ACCEPTED_DRAFT ('+s.replacementId+')',aiDrafted:true}));
   continue;
  }
  const r=byKey.get(s.headword+'|'+s.kana);
  if(!r)continue; // not drafted yet
  drafts.push(Object.freeze({order:s.order,entryId:s.entryId,headword:s.headword,kana:s.kana,romaji:eff.romaji(s.kana),pos:r[1],proposedLevel:s.proposedLevel,
   meanings:Object.freeze({en:r[2],'zh-TW':r[3]}),example:Object.freeze({japanese:r[4],kana:r[5],en:r[6],'zh-TW':r[7]}),draftSource:'V190_CLAUDE_DRAFT',aiDrafted:true}));
 }
 const selectedKeys=new Set(sel.selected.map(s=>s.headword+'|'+s.kana));
 for(const k of byKey.keys())if(!selectedKeys.has(k))throw new Error('Draft for a word that is not selected: '+k);
 cached=Object.freeze({schema:SCHEMA,draftedCount:drafts.length,target:sel.target,drafts:Object.freeze(drafts.sort((a,b)=>a.order-b.order)),learnerFacing:false});
 return cached;
}
module.exports=Object.freeze({SCHEMA,prepare});
