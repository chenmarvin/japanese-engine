'use strict';
// v3.10 F31-003 (OD-1 (a), OD-2 (a)): context items for the five N5/N4 patterns whose drills need a situation:
// GP000010 ～けれども、～ (two contrasting facts), GP000013 どうして～か (a question about a stated situation), GP000032
// ～からといって (a reason and a conclusion it does not justify), GP000033 ～のか (an embedded question) and GP000034
// もう少しで～ところ (a near-miss). The item sentence is head + words before the clause + the clause + the pattern link +
// the words after it. The clause is one Master word in one plain form; its surface and reading come from the engine that
// owns the word's forms (Conjugation, Adjective or Noun-copula Engine), so no form is spelled by hand (requirements §7).
// AI-drafted by Claude (claude-opus-5-5), 2026-12-21; decided by the owner on V310-CONTEXT-SHEET-001 to 005 (one sheet per
// pattern). English and Traditional Chinese follow the owner's drafting corrections: the sense in context, no absolute claims
// (からといって items end in とは限りません or わけではありません), durations in digits, kinship terms only where the side is
// given, Taiwanese terms, no medical claims.
const path=require('path');
const table=require('./v280-sheet-table.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-21'});
const PATTERN_HELP=Object.freeze({GP000010:'HT000087',GP000013:'HT000090',GP000032:'HT000105',GP000033:'HT000106',GP000034:'HT000107'});
// [head ja, head kana, link after a plain form, link after a な-adjective or noun in the non-past (stem or bare noun)]
const SHAPE=Object.freeze({
 GP000010:['','','けれども','だけれども'],
 GP000013:['どうして','どうして','んですか','なんですか'],
 GP000032:['','','からといって','だからといって'],
 GP000033:['','','のか','なのか'],
 GP000034:['もう少しで','もうすこしで','ところでした',null]});
const FORMS=Object.freeze(['NONPAST','PAST','NEGATIVE','PAST_NEGATIVE','TE_IRU']);
const VERB_FORM=Object.freeze({NONPAST:'CF001',PAST:'CF005',NEGATIVE:'CF003',PAST_NEGATIVE:'CF007',TE_IRU:'CF009'});
const ADJ_FORM=Object.freeze({NONPAST:'plainPresentAffirmative',PAST:'plainPastAffirmative',NEGATIVE:'plainPresentNegative',PAST_NEGATIVE:'plainPastNegative'});
const NOUN_FORM=Object.freeze({PAST:'plainPastAffirmative',NEGATIVE:'plainPresentNegative',PAST_NEGATIVE:'plainPastNegative'});
const FORM_LABEL=Object.freeze({NONPAST:'plain non-past',PAST:'plain past',NEGATIVE:'plain negative',PAST_NEGATIVE:'plain past negative',TE_IRU:'ている'});
// [item ID, pattern, context ja, context en, context zh, words before the clause (ja), their kana, Master ID, form,
//  words after the link (ja), their kana, en, zh, reason]
const ITEMS=Object.freeze([
 // GP000010
 ["V310C001","GP000010","この店の料理は値段が高いです。でも、とてもおいしいです。","The food at this shop is pricey. But it is very tasty.","這家店的料理價格很高，但是非常好吃。","この店の料理は","このみせのりょうりは","V000055","NONPAST","、とてもおいしいです","、とてもおいしいです","The food at this shop is expensive, but it is very tasty.","這家店的料理雖然很貴，但是非常好吃。","Two contrasting facts joined in one sentence: the basic けれども use (i-adjective)."],
 ["V310C002","GP000010","昨日はたくさん勉強しました。でも、テストはよくできませんでした。","I studied a lot yesterday. But I did not do well on the test.","昨天讀了很多書，但是考試考得不好。","昨日はたくさん","きのうはたくさん","V000020","PAST","、テストはよくできませんでした","、テストはよくできませんでした","I studied a lot yesterday, but I did not do well on the test.","昨天雖然讀了很多書，但是考試考得不好。","An effort and an unexpected result (verb, past)."],
 ["V310C003","GP000010","この部屋は狭いです。でも、駅から近いです。","This room is small. But it is close to the station.","這個房間很小，但是離車站很近。","この部屋は","このへやは","V000401","NONPAST","、駅から近いです","、えきからちかいです","This room is small, but it is close to the station.","這個房間雖然很小，但是離車站很近。","A drawback and an advantage, a common けれども pairing."],
 ["V310C004","GP000010","兄はスポーツが好きです。でも、あまり上手ではありません。","My older brother likes sports. But he is not very good at them.","哥哥喜歡運動，但是不太擅長。","兄はスポーツが","あにはスポーツが","V000068","NONPAST","、あまり上手ではありません","、あまりじょうずではありません","My older brother likes sports, but he is not very good at them.","哥哥雖然喜歡運動，但是不太擅長。","な-adjective + だけれども."],
 ["V310C005","GP000010","この仕事は大変です。でも、楽しいです。","This job is hard. But it is enjoyable.","這份工作很辛苦，但是很有趣。","この仕事は","このしごとは","V000423","NONPAST","、楽しいです","、たのしいです","This job is hard, but it is enjoyable.","這份工作雖然很辛苦，但是很有趣。","な-adjective + だけれども; a hardship and a positive side."],
 ["V310C006","GP000010","バス停でバスを30分待ちました。でも、バスは来ませんでした。","I waited 30 minutes for the bus at the stop. But the bus did not come.","在公車站等了30分鐘，但是公車沒有來。","バス停でバスを30分","バスていでバスをさんじゅっぷん","V000011","PAST","、来ませんでした","、きませんでした","I waited 30 minutes for the bus, but it did not come.","我在公車站等了30分鐘，但是公車沒有來。","Verb, past; the duration in digits, as the owner prefers."],
 ["V310C007","GP000010","傘を持って出かけました。でも、雨は降りませんでした。","I went out with an umbrella. But it did not rain.","我帶著傘出門，但是沒有下雨。","傘を持って","かさをもって","V000592","PAST","、雨は降りませんでした","、あめはふりませんでした","I went out with an umbrella, but it did not rain.","我雖然帶了傘出門，但是沒有下雨。","A precaution that turned out unnecessary."],
 ["V310C008","GP000010","この町は静かです。でも、少し不便です。","This town is quiet. But it is a little inconvenient.","這個小鎮很安靜，但是有點不方便。","この町は","このまちは","V000066","NONPAST","、少し不便です","、すこしふべんです","This town is quiet, but it is a little inconvenient.","這個小鎮雖然很安靜，但是有點不方便。","な-adjective + だけれども."],
 ["V310C009","GP000010","友だちに電話をかけました。でも、友だちは出ませんでした。","I called my friend. But my friend did not answer.","我打電話給朋友，但是朋友沒有接。","友だちに電話を","ともだちにでんわを","V000538","PAST","、出ませんでした","、でませんでした","I called my friend, but they did not answer.","我打了電話給朋友，但是對方沒有接。","かける in the 電話をかける sense; the subject change is clear from the context."],
 ["V310C010","GP000010","今日は日曜日です。でも、会社に行かなければなりません。","Today is Sunday. But I have to go to the office.","今天是星期日，但是我必須去公司。","今日は","きょうは","V005563","NONPAST","、会社に行かなければなりません","、かいしゃにいかなければなりません","It is Sunday today, but I have to go to the office.","今天雖然是星期日，但是我必須去公司。","Noun + だけれども."],
 ["V310C011","GP000010","この本を読みました。でも、よく分かりませんでした。","I read this book. But I did not understand it well.","我讀了這本書，但是不太懂。","この本を","このほんを","V000009","PAST","、よく分かりませんでした","、よくわかりませんでした","I read this book, but I did not understand it well.","這本書我雖然讀了，但是不太懂。","Verb, past."],
 ["V310C012","GP000010","あの人の名前は知っています。でも、話したことはありません。","I know that person's name. But I have never talked to them.","我知道那個人的名字，但是從來沒跟他說過話。","あの人の名前は","あのひとのなまえは","V000155","TE_IRU","、話したことはありません","、はなしたことはありません","I know that person's name, but I have never talked to them.","我雖然知道那個人的名字，但是從來沒跟他說過話。","知っている (state) + けれども."],
 ["V310C013","GP000010","外は雨が降っています。でも、試合は予定どおりあります。","It is raining outside. But the match is going ahead as planned.","外面在下雨，但是比賽照常舉行。","外は雨が","そとはあめが","V000326","TE_IRU","、試合はあります","、しあいはあります","It is raining outside, but the match is on.","外面雖然在下雨，但是比賽照常舉行。","ている + けれども."],
 ["V310C014","GP000010","私はお酒を飲みません。でも、パーティーには行きます。","I don't drink alcohol. But I go to parties.","我不喝酒，但是會去參加派對。","私はお酒を","わたしはおさけを","V000005","NEGATIVE","、パーティーには行きます","、パーティーにはいきます","I don't drink alcohol, but I go to parties.","我雖然不喝酒，但是會去參加派對。","Negative + けれども."],
 ["V310C015","GP000010","このかばんは古いです。でも、まだ使えます。","This bag is old. But it can still be used.","這個包包很舊，但是還能用。","このかばんは","このかばんは","V000054","NONPAST","、まだ使えます","、まだつかえます","This bag is old, but I can still use it.","這個包包雖然很舊，但是還能用。","i-adjective + けれども."],
 ["V310C016","GP000010","今朝は早く起きました。でも、電車に間に合いませんでした。","I got up early this morning. But I did not make the train.","我今天早上很早起，但是沒趕上電車。","今朝は早く","けさははやく","V000003","PAST","、電車に間に合いませんでした","、でんしゃにまにあいませんでした","I got up early this morning, but I did not make the train.","我今天早上雖然很早起，但是沒趕上電車。","Verb, past."],
 ["V310C017","GP000010","この料理は作り方が簡単です。でも、時間がかかります。","This dish is easy to make. But it takes time.","這道菜做法很簡單，但是很花時間。","この料理は作り方が","このりょうりはつくりかたが","V000742","NONPAST","、時間がかかります","、じかんがかかります","This dish is easy to make, but it takes time.","這道菜雖然做法很簡單，但是很花時間。","な-adjective + だけれども."],
 ["V310C018","GP000010","弟は背が高くないです。でも、バスケットボールが上手です。","My younger brother is not tall. But he is good at basketball.","弟弟個子不高，但是很會打籃球。","弟は背が","おとうとはせが","V000055","NEGATIVE","、バスケットボールが上手です","、バスケットボールがじょうずです","My younger brother is not tall, but he is good at basketball.","弟弟雖然個子不高，但是很會打籃球。","i-adjective negative + けれども."],
 ["V310C019","GP000010","昨日は寒かったです。でも、子どもたちは公園で遊びました。","It was cold yesterday. But the children played in the park.","昨天很冷，但是孩子們還是在公園玩。","昨日は","きのうは","V000058","PAST","、子どもたちは公園で遊びました","、こどもたちはこうえんであそびました","It was cold yesterday, but the children played in the park.","昨天雖然很冷，但是孩子們還是在公園玩。","i-adjective past + けれども."],
 ["V310C020","GP000010","この時計は安かったです。でも、とても丈夫です。","This watch was cheap. But it is very sturdy.","這支手錶很便宜，但是非常耐用。","この時計は","このとけいは","V000056","PAST","、とても丈夫です","、とてもじょうぶです","This watch was cheap, but it is very sturdy.","這支手錶雖然很便宜，但是非常耐用。","i-adjective past + けれども; 丈夫 in its \"durable\" sense."],
 // GP000013
 ["V310C021","GP000013","田中さんが会議に30分遅れて来ました。","Tanaka-san came to the meeting 30 minutes late.","田中先生開會遲到了30分鐘。","","","V000677","PAST","","","Why were you late?","你為什麼遲到了呢？","Asking for the reason of something that happened (verb, past + んですか)."],
 ["V310C022","GP000013","友だちが昨日、学校を休みました。","My friend was absent from school yesterday.","朋友昨天沒去學校。","昨日、学校を","きのう、がっこうを","V000461","PAST","","","Why were you absent from school yesterday?","你昨天為什麼沒去學校呢？","Verb, past."],
 ["V310C023","GP000013","山田さんは毎朝5時に起きています。","Yamada-san gets up at 5 every morning.","山田先生每天早上5點起床。","毎朝5時に","まいあさごじに","V000003","NONPAST","","","Why do you get up at 5 every morning?","你為什麼每天早上5點就起床呢？","A habit; time in digits."],
 ["V310C024","GP000013","妹は晩ご飯を全然食べません。","My younger sister is not eating her dinner at all.","妹妹完全不吃晚餐。","晩ご飯を","ばんごはんを","V000001","NEGATIVE","","","Why aren't you eating your dinner?","妳為什麼不吃晚餐呢？","Negative + んですか: asking why something is not done."],
 ["V310C025","GP000013","この店はいつも人が多いです。","This shop is always crowded.","這家店總是很多人。","この店はいつも人が","このみせはいつもひとが","V000371","NONPAST","","","Why is this shop always so crowded?","這家店為什麼總是那麼多人呢？","i-adjective + んですか."],
 ["V310C026","GP000013","鈴木さんは日本語がとても上手です。","Suzuki-san is very good at Japanese.","鈴木先生的日文非常好。","日本語がそんなに","にほんごがそんなに","V000070","NONPAST","","","Why are you so good at Japanese?","你的日文為什麼那麼好呢？","な-adjective + なんですか."],
 ["V310C027","GP000013","会議室にだれもいないのに、電気がついています。","No one is in the meeting room, but the lights are on.","會議室裡沒有人，燈卻開著。","電気を","でんきを","V000182","NEGATIVE","","","Why don't you turn off the lights?","為什麼不把燈關掉呢？","Negative + んですか: a mild suggestion through a question."],
 ["V310C028","GP000013","先輩が朝からずっと怒っています。","My senior has been angry since the morning.","學長從早上就一直在生氣。","朝から","あさから","V000680","TE_IRU","","","Why have you been angry since the morning?","你為什麼從早上就一直在生氣呢？","ている + んですか."],
 ["V310C029","GP000013","弟は最近、毎晩遅くまで勉強しています。","My younger brother has been studying late every night recently.","弟弟最近每天晚上都讀書讀到很晚。","そんなに遅くまで","そんなにおそくまで","V000020","TE_IRU","","","Why are you studying so late?","你為什麼讀書讀到那麼晚呢？","ている + んですか."],
 ["V310C030","GP000013","佐藤さんは東京に住んでいましたが、大阪に引っ越しました。","Sato-san lived in Tokyo but moved to Osaka.","佐藤先生本來住在東京，後來搬到大阪了。","大阪に","おおさかに","V001046","PAST","","","Why did you move to Osaka?","你為什麼搬到大阪了呢？","Verb, past."],
 ["V310C031","GP000013","友だちは新しいセーターを買いましたが、まだ一度も着ていません。","My friend bought a new sweater but has not worn it even once.","朋友買了新毛衣，但是一次都還沒穿過。","そのセーターを","そのセーターを","V000342","NEGATIVE","","","Why don't you wear that sweater?","你為什麼不穿那件毛衣呢？","Negative + んですか."],
 ["V310C032","GP000013","今日の会議は中止になりました。","Today's meeting has been called off.","今天的會議取消了。","今日の会議は","きょうのかいぎは","V002532","NONPAST","","","Why is today's meeting called off?","今天的會議為什麼取消了呢？","Noun + なんですか."],
 ["V310C033","GP000013","木村さんは、昼ご飯をいつも同じ店で食べます。","Kimura-san always eats lunch at the same restaurant.","木村先生午餐總是在同一家店吃。","いつもあの店で","いつもあのみせで","V000001","NONPAST","","","Why do you always eat at that restaurant?","你為什麼總是在那家店吃飯呢？","A habit (verb, non-past)."],
 ["V310C034","GP000013","この部屋はとても寒いです。","This room is very cold.","這個房間非常冷。","この部屋はこんなに","このへやはこんなに","V000058","NONPAST","","","Why is this room so cold?","這個房間為什麼這麼冷呢？","i-adjective + んですか."],
 ["V310C035","GP000013","娘が部屋で泣いています。","My daughter is crying in her room.","女兒在房間裡哭。","","","V001000","TE_IRU","","","Why are you crying?","妳為什麼在哭呢？","ている + んですか."],
 ["V310C036","GP000013","パーティーの途中で、友だちが急に帰りました。","My friend suddenly went home in the middle of the party.","派對進行到一半，朋友突然回家了。","急に","きゅうに","V000017","PAST","","","Why did you suddenly go home?","你為什麼突然回家了呢？","Verb, past."],
 ["V310C037","GP000013","あのお寺は外国人にもとても有名です。","That temple is very famous among foreigners too.","那座寺廟在外國人之間也非常有名。","あのお寺はそんなに","あのおてらはそんなに","V000073","NONPAST","","","Why is that temple so famous?","那座寺廟為什麼那麼有名呢？","な-adjective + なんですか."],
 ["V310C038","GP000013","兄はタクシーで行かないで、駅まで歩いて行きました。","My older brother did not take a taxi; he walked to the station.","哥哥沒有搭計程車，而是走路去車站。","タクシーで","タクシーで","V000016","PAST_NEGATIVE","","","Why didn't you go by taxi?","你為什麼沒有搭計程車去呢？","Past negative + んですか."],
 ["V310C039","GP000013","この時計は止まっています。","This clock has stopped.","這個時鐘停了。","この時計は","このとけいは","V000432","TE_IRU","","","Why has this clock stopped?","這個時鐘為什麼停了呢？","ている (result) + んですか."],
 ["V310C040","GP000013","田中さんは昨日のパーティーに来ませんでした。","Tanaka-san did not come to yesterday's party.","田中先生沒有來參加昨天的派對。","昨日のパーティーに","きのうのパーティーに","V000019","PAST_NEGATIVE","","","Why didn't you come to yesterday's party?","你為什麼沒來參加昨天的派對呢？","Past negative + んですか."],
 // GP000032
 ["V310C041","GP000032","値段が高い物が、いつもいい物だとは限りません。","Pricey things are not always good things.","價格高的東西不一定就是好東西。","値段が","ねだんが","V000055","NONPAST","、いい物だとは限りません","、いいものだとはかぎりません","Just because something is expensive does not mean it is good.","並不是價格高的東西就一定好。","A reason that does not justify the conclusion; とは限りません keeps the claim from being absolute."],
 ["V310C042","GP000032","日本に住んでいても、日本語が上手ではない人もいます。","Some people live in Japan but are not good at Japanese.","有些人雖然住在日本，日文卻不好。","日本に","にほんに","V000157","TE_IRU","、日本語が上手だとは限りません","、にほんごがじょうずだとはかぎりません","Just because someone lives in Japan does not mean they are good at Japanese.","並不是住在日本，日文就一定好。","ている + からといって."],
 ["V310C043","GP000032","試合に一度負けても、あきらめる必要はありません。","Even if you lose a match once, there is no need to give up.","就算輸了一次比賽，也不必放棄。","試合に一度","しあいにいちど","V001085","PAST","、あきらめる必要はありません","、あきらめるひつようはありません","Just because you lost once does not mean you have to give up.","不能因為輸了一次比賽，就放棄。","Past + からといって."],
 ["V310C044","GP000032","たくさん勉強しても、成績がすぐに上がるとは限りません。","Even if you study a lot, your grades may not rise right away.","就算讀了很多書，成績也不一定馬上提高。","たくさん","たくさん","V000020","PAST","、成績がすぐに上がるとは限りません","、せいせきがすぐにあがるとはかぎりません","Just because you studied a lot does not mean your grades will go up right away.","並不是讀了很多書，成績就一定會馬上提高。","Past + からといって; no absolute claim (とは限りません)."],
 ["V310C045","GP000032","有名な店でも、料理がおいしくないこともあります。","Even famous restaurants sometimes serve food that is not tasty.","就算是有名的店，料理有時也不好吃。","あの店は","あのみせは","V000073","NONPAST","、おいしいとは限りません","、おいしいとはかぎりません","Just because that restaurant is famous does not mean it is good.","並不是那家店有名，就一定好吃。","な-adjective + だからといって."],
 ["V310C046","GP000032","子供でも、大人の話が分かることがあります。","Even children can sometimes understand what adults say.","就算是小孩，有時也聽得懂大人說的話。","","","V000111","NONPAST","、何も分からないわけではありません","、なにもわからないわけではありません","Just because they are children does not mean they understand nothing.","不能因為是小孩，就以為他們什麼都不懂。","Noun + だからといって."],
 ["V310C047","GP000032","忙しくても、友だちの誕生日を忘れたくないです。","Even when I am busy, I do not want to forget my friends' birthdays.","就算再忙，也不想忘記朋友的生日。","","","V000275","NONPAST","、友だちの誕生日を忘れていいわけではありません","、ともだちのたんじょうびをわすれていいわけではありません","Being busy does not mean it is all right to forget a friend's birthday.","不能因為很忙，就可以忘記朋友的生日。","i-adjective + からといって."],
 ["V310C048","GP000032","安い物でも、品質が悪いとは限りません。","Cheap things are not necessarily poor in quality.","便宜的東西品質不一定差。","値段が","ねだんが","V000056","NONPAST","、品質が悪いとは限りません","、ひんしつがわるいとはかぎりません","Just because something is cheap does not mean its quality is poor.","並不是價格便宜，品質就一定差。","i-adjective + からといって."],
 ["V310C049","GP000032","雨が降っていても、試合が中止になるとは限りません。","Even when it is raining, the match may not be called off.","就算在下雨，比賽也不一定會取消。","雨が","あめが","V000326","TE_IRU","、試合が中止になるとは限りません","、しあいがちゅうしになるとはかぎりません","Just because it is raining does not mean the match will be called off.","並不是在下雨，比賽就一定會取消。","ている + からといって."],
 ["V310C050","GP000032","先生でも、何でも知っているわけではありません。","Even teachers do not know everything.","就算是老師，也不是什麼都知道。","","","V000029","NONPAST","、何でも知っているわけではありません","、なんでもしっているわけではありません","Just because someone is a teacher does not mean they know everything.","不能因為是老師，就以為他什麼都知道。","Noun + だからといって."],
 ["V310C051","GP000032","メールの返事が来ないとき、相手が怒っているとは限りません。","When no reply comes to an email, the other person is not necessarily angry.","沒收到郵件回覆時，對方不一定是在生氣。","メールの返事が","メールのへんじが","V000019","NEGATIVE","、相手が怒っているとは限りません","、あいてがおこっているとはかぎりません","Just because no reply has come does not mean the other person is angry.","並不是沒收到回信，就代表對方在生氣。","Negative + からといって."],
 ["V310C052","GP000032","日本人でも、敬語が苦手な人はいます。","Some Japanese people are not good at keigo either.","就算是日本人，也有人不擅長敬語。","","","V001198","NONPAST","、敬語が上手だとは限りません","、けいごがじょうずだとはかぎりません","Just because someone is Japanese does not mean they are good at keigo.","並不是日本人，敬語就一定好。","Noun + だからといって; worded as \"not necessarily\", not as a claim about a group."],
 ["V310C053","GP000032","好きな食べ物でも、毎日食べたいとは思いません。","Even with a favourite food, I do not want to eat it every day.","就算是喜歡的食物，也不想每天吃。","","","V000068","NONPAST","、毎日食べたいわけではありません","、まいにちたべたいわけではありません","Just because I like it does not mean I want to eat it every day.","並不是喜歡，就想每天吃。","な-adjective + だからといって."],
 ["V310C054","GP000032","テストで一回悪い点を取っても、能力がないわけではありません。","Getting a bad score on one test does not mean you lack ability.","考試考差了一次，並不代表沒有能力。","テストで一回悪い点を","テストでいっかいわるいてんを","V000012","PAST","、能力がないわけではありません","、のうりょくがないわけではありません","Getting a bad score once does not mean you lack ability.","不能因為考試考差了一次，就說沒有能力。","Past + からといって."],
 ["V310C055","GP000032","新しいパソコンでも、壊れることがあります。","Even new computers sometimes break.","就算是新電腦，也有可能會壞。","パソコンが","パソコンが","V000053","NONPAST","、壊れないとは限りません","、こわれないとはかぎりません","Just because a computer is new does not mean it will not break.","並不是電腦是新的，就一定不會壞。","i-adjective + からといって."],
 ["V310C056","GP000032","背が高い人が、みんなバスケットボールが得意なわけではありません。","Not every tall person is good at basketball.","並不是個子高的人都擅長籃球。","背が","せが","V000055","NONPAST","、バスケットボールが得意だとは限りません","、バスケットボールがとくいだとはかぎりません","Just because someone is tall does not mean they are good at basketball.","並不是個子高，就一定擅長籃球。","i-adjective + からといって."],
 ["V310C057","GP000032","若い人でも、疲れることはあります。","Even young people get tired.","就算是年輕人，也會累。","","","V000454","NONPAST","、疲れないわけではありません","、つかれないわけではありません","Just because someone is young does not mean they never get tired.","不能因為年輕，就以為不會累。","i-adjective + からといって."],
 ["V310C058","GP000032","毎日ピアノを習っていても、すぐに上手になるとは限りません。","Even if you take piano lessons every day, you may not improve right away.","就算每天學鋼琴，也不一定馬上就會變厲害。","毎日ピアノを","まいにちピアノを","V000132","TE_IRU","、すぐに上手になるとは限りません","、すぐにじょうずになるとはかぎりません","Just because you take piano lessons every day does not mean you will improve right away.","並不是每天學鋼琴，就一定會馬上進步。","ている + からといって."],
 ["V310C059","GP000032","簡単な仕事でも、気をつけなければなりません。","Even simple tasks need care.","就算是簡單的工作，也必須小心。","仕事が","しごとが","V000742","NONPAST","、気をつけなくていいわけではありません","、きをつけなくていいわけではありません","Just because the task is simple does not mean you can be careless.","不能因為工作簡單，就可以不小心。","な-adjective + だからといって."],
 ["V310C060","GP000032","友だちが多い人でも、寂しいと感じることがあります。","Even people with many friends sometimes feel lonely.","就算是朋友很多的人，有時也會覺得寂寞。","友だちが","ともだちが","V000371","NONPAST","、寂しくないとは限りません","、さびしくないとはかぎりません","Just because someone has many friends does not mean they never feel lonely.","並不是朋友多，就一定不會寂寞。","i-adjective + からといって."],
 // GP000033
 ["V310C061","GP000033","会議の時間がまだ知らされていません。","The meeting time has not been announced yet.","會議時間還沒有通知。","会議が何時に","かいぎがなんじに","V000226","NONPAST","、だれも知りません","、だれもしりません","Nobody knows what time the meeting starts.","沒有人知道會議幾點開始。","An embedded question with a question word + のか."],
 ["V310C062","GP000033","知らない言葉がありました。","There was a word I did not know.","有一個我不認識的詞。","この言葉がどういう","このことばがどういう","V000233","NONPAST","、辞書で調べます","、じしょでしらべます","I will look up what this word means in a dictionary.","我要用字典查這個詞是什麼意思。","Noun + なのか."],
 ["V310C063","GP000033","弟が朝から家にいません。","My younger brother has not been home since the morning.","弟弟從早上就不在家。","弟がどこに","おとうとがどこに","V000016","PAST","、母が心配しています","、ははがしんぱいしています","My mother is worried about where my younger brother went.","媽媽很擔心弟弟去了哪裡。","Past + のか."],
 ["V310C064","GP000033","あの店はいつも人がいっぱいです。","That shop is always full of people.","那家店總是擠滿了人。","あの店にどうしていつも人が","あのみせにどうしていつもひとが","V000371","NONPAST","、不思議です","、ふしぎです","I wonder why there are always so many people at that shop.","真不知道那家店為什麼總是那麼多人。","i-adjective + のか."],
 ["V310C065","GP000033","駅まで歩いて行くつもりです。","I plan to walk to the station.","我打算走路去車站。","駅までどのくらい","えきまでどのくらい","V000536","NONPAST","、教えてください","、おしえてください","Please tell me how long it takes to get to the station.","請告訴我到車站要多久。","のか + a request."],
 ["V310C066","GP000033","机の上に、名前のない手紙がありました。","There was a letter without a name on the desk.","桌上有一封沒有署名的信。","だれがこの手紙を","だれがこのてがみを","V000007","PAST","、分かりません","、わかりません","I don't know who wrote this letter.","我不知道這封信是誰寫的。","Past + のか."],
 ["V310C067","GP000033","バス停にバスが何台も来ます。","Many buses come to the bus stop.","公車站有好幾班公車會來。","どのバスが駅に","どのバスがえきに","V000016","NONPAST","、分かりません","、わかりません","I don't know which bus goes to the station.","我不知道哪一班公車會到車站。","Non-past + のか."],
 ["V310C068","GP000033","友だちが急に話さなくなりました。","My friend suddenly stopped talking to me.","朋友突然不跟我說話了。","友だちがなぜ","ともだちがなぜ","V000680","TE_IRU","、分かりません","、わかりません","I don't know why my friend is angry.","我不知道朋友為什麼在生氣。","ている + のか."],
 ["V310C069","GP000033","パーティーの準備をしています。","I am getting ready for the party.","我正在準備派對。","パーティーに何人","パーティーになんにん","V000019","NONPAST","、まだ分かりません","、まだわかりません","I don't know yet how many people are coming to the party.","我還不知道派對會來幾個人。","Non-past + のか."],
 ["V310C070","GP000033","アレルギーがあるので、料理の材料が気になりました。","Because I have an allergy, I was concerned about the ingredients.","因為我有過敏，所以很在意料理的食材。","この料理に何が","このりょうりになにが","V000126","TE_IRU","、店の人に聞きました","、みせのひとにききました","I asked the staff what is in this dish.","我問了店員這道菜裡面有什麼。","ている + のか; a practical, not medical, context."],
 ["V310C071","GP000033","駅まで行く道が二つあります。","There are two routes to the station.","到車站有兩條路。","どちらの道が","どちらのみちが","V000061","NONPAST","、地図で確かめます","、ちずでたしかめます","I will check on the map which route is shorter.","我要用地圖確認哪一條路比較近。","i-adjective + のか."],
 ["V310C072","GP000033","あの店に行きたいですが、休みの日が分かりません。","I want to go to that shop, but I don't know when it is closed.","我想去那家店，但是不知道它哪天公休。","あの店は何曜日が","あのみせはなんようびが","V000460","NONPAST","、調べました","、しらべました","I looked up which day that shop is closed.","我查了那家店星期幾公休。","Noun + なのか."],
 ["V310C073","GP000033","林さんは先月、急に引っ越しました。","Hayashi-san suddenly moved last month.","林先生上個月突然搬家了。","林さんがどうして","はやしさんがどうして","V001046","PAST","、だれも知りません","、だれもしりません","Nobody knows why Hayashi-san moved.","沒有人知道林先生為什麼搬家。","Past + のか."],
 ["V310C074","GP000033","昨日の試合は見られませんでした。","I could not watch yesterday's match.","昨天的比賽我沒能看到。","昨日の試合はどちらが","きのうのしあいはどちらが","V000722","PAST","、まだ知りません","、まだしりません","I don't know yet which side won yesterday's match.","我還不知道昨天的比賽哪一隊贏了。","Past + のか."],
 ["V310C075","GP000033","暖房をつけても、部屋が暖かくなりません。","Even with the heating on, the room does not get warm.","開了暖氣，房間也沒有變暖。","この部屋がどうしてこんなに","このへやがどうしてこんなに","V000058","NONPAST","、分かりません","、わかりません","I don't know why this room is so cold.","我不知道這個房間為什麼這麼冷。","i-adjective + のか."],
 ["V310C076","GP000033","新しいパソコンを買いたいです。","I want to buy a new computer.","我想買新電腦。","どの店が","どのみせが","V000056","NONPAST","、友だちに聞きました","、ともだちにききました","I asked a friend which shop is cheap.","我問了朋友哪家店比較便宜。","i-adjective + のか."],
 ["V310C077","GP000033","あの二人は、とても仲がいいです。","Those two get along very well.","那兩個人感情非常好。","あの二人がどこで","あのふたりがどこで","V000121","PAST","、知っていますか","、しっていますか","Do you know where those two met?","你知道那兩個人是在哪裡認識的嗎？","Past + のか."],
 ["V310C078","GP000033","電車が駅の手前で止まったままです。","The train has stopped just before the station and is still not moving.","電車停在車站前面，一直沒有動。","電車がどうして","でんしゃがどうして","V000432","TE_IRU","、アナウンスで説明がありました","、アナウンスでせつめいがありました","An announcement explained why the train had stopped.","廣播說明了電車為什麼停下來。","ている + のか."],
 ["V310C079","GP000033","今の仕事はまだ半分も終わっていません。","The current job is not even half done.","現在的工作連一半都還沒做完。","この仕事がいつ","このしごとがいつ","V000159","NONPAST","、まだ分かりません","、まだわかりません","I don't know yet when this job will be finished.","我還不知道這份工作什麼時候會結束。","Non-past + のか."],
 ["V310C080","GP000033","静かな店で友だちと話したいです。","I want to talk with a friend at a quiet café.","我想在安靜的店裡和朋友聊天。","どの店がいちばん","どのみせがいちばん","V000066","NONPAST","、調べました","、しらべました","I looked up which café is the quietest.","我查了哪一家店最安靜。","な-adjective + なのか."],
 // GP000034
 ["V310C081","GP000034","駅まで走って、ドアが閉まる直前に電車に乗れました。","I ran to the station and got on the train just before the doors closed.","我跑到車站，在車門關上前一刻搭上了電車。","電車に","でんしゃに","V000677","NONPAST","","","I almost missed the train.","我差一點就沒趕上電車。","A near-miss that did not happen: dictionary form + ところでした."],
 ["V310C082","GP000034","雨の日に、駅の階段で足が滑りましたが、手すりにつかまりました。","On a rainy day my foot slipped on the station stairs, but I grabbed the handrail.","下雨天在車站樓梯上腳一滑，還好抓住了扶手。","階段で","かいだんで","V000890","NONPAST","","","I almost slipped on the stairs.","我差一點在樓梯上滑倒。","Dictionary form + ところでした."],
 ["V310C083","GP000034","財布をいすの上に置いたまま店を出ましたが、店の人が呼んでくれました。","I left the shop with my wallet still on the chair, but a staff member called me back.","我把錢包留在椅子上就走出店外，還好店員叫住了我。","財布を","さいふを","V000160","NONPAST","","","I almost forgot my wallet.","我差一點就忘了錢包。","Dictionary form + ところでした."],
 ["V310C084","GP000034","机の上の紙を片づけていたとき、その中に宿題のプリントがありました。","While I was clearing papers off my desk, my homework sheet was among them.","我在整理桌上的紙張時，裡面夾著作業講義。","宿題のプリントを","しゅくだいのプリントを","V000886","NONPAST","","","I almost threw away my homework sheet.","我差一點就把作業講義丟掉了。","Dictionary form + ところでした, as HT000107 describes."],
 ["V310C085","GP000034","角から自転車が急に出てきましたが、よけられました。","A bicycle suddenly came out from around the corner, but I managed to avoid it.","轉角突然衝出一台腳踏車，還好閃開了。","自転車と","じてんしゃと","V001172","NONPAST","","","I almost collided with a bicycle.","我差一點就跟腳踏車撞上了。","Dictionary form + ところでした."],
 ["V310C086","GP000034","火を止めるのを忘れていましたが、においで気がつきました。","I had forgotten to turn off the heat, but I noticed the smell.","我忘了關火，還好聞到味道發現了。","なべを","なべを","V006527","NONPAST","","","I almost burned the pot.","我差一點就把鍋子燒焦了。","焦がす in its accidental sense (v3.00 verb)."],
 ["V310C087","GP000034","友だちの誕生日を忘れそうでしたが、カレンダーを見て思い出しました。","I nearly forgot my friend's birthday, but I remembered when I looked at the calendar.","我差點忘了朋友的生日，看到月曆才想起來。","友だちの誕生日を","ともだちのたんじょうびを","V000160","NONPAST","","","I almost forgot my friend's birthday.","我差一點就忘了朋友的生日。","Dictionary form + ところでした."],
 ["V310C088","GP000034","テーブルの端のコップに手が当たりましたが、すぐにつかみました。","My hand hit a glass at the edge of the table, but I caught it right away.","我的手碰到桌邊的杯子，還好馬上抓住了。","コップを","コップを","V000689","NONPAST","","","I almost dropped the glass.","我差一點就把杯子弄掉了。","Dictionary form + ところでした."],
 ["V310C089","GP000034","長い列に並んで、最後の一つのケーキが買えました。","I stood in a long line and was able to buy the last cake.","排了很長的隊，買到了最後一個蛋糕。","ケーキが","ケーキが","V005569","NONPAST","","","The cakes almost sold out.","蛋糕差一點就賣完了。","A near-miss about an event, not the speaker's action."],
 ["V310C090","GP000034","最終バスに、ぎりぎりで乗れました。","I just barely caught the last bus.","我勉強趕上了末班公車。","最終バスに","さいしゅうバスに","V005551","NONPAST","","","I almost missed the last bus.","我差一點就沒搭上末班公車。","Dictionary form + ところでした."],
 ["V310C091","GP000034","子どもたちが投げたボールが、窓のすぐ近くを通りました。","A ball the children threw passed right by the window.","孩子們丟的球從窗戶旁邊飛過去。","ボールが窓に","ボールがまどに","V005274","NONPAST","","","The ball almost hit the window.","球差一點就打到窗戶。","Dictionary form + ところでした."],
 ["V310C092","GP000034","保存しないでファイルを閉じそうになりましたが、気がつきました。","I almost closed the file without saving it, but I noticed in time.","我差點沒存檔就把檔案關掉，還好發現了。","データを","データを","V000182","NONPAST","","","I almost deleted the data.","我差一點就把資料刪掉了。","Dictionary form + ところでした."],
 ["V310C093","GP000034","ホームで、違う電車に乗ろうとしましたが、行き先を見て気がつきました。","On the platform I was about to get on the wrong train, but I noticed when I saw the destination.","在月台上我差點上錯電車，看到目的地才發現。","違う電車に","ちがうでんしゃに","V000139","NONPAST","","","I almost got on the wrong train.","我差一點就上錯電車了。","Dictionary form + ところでした."],
 ["V310C094","GP000034","階段の最後の一段で、足を踏み外しそうになりました。","I nearly missed my footing on the last step of the stairs.","在樓梯的最後一階，我差點踩空。","階段から","かいだんから","V000684","NONPAST","","","I almost fell down the stairs.","我差一點就從樓梯上摔下來。","Dictionary form + ところでした."],
 ["V310C095","GP000034","料理をしているとき、砂糖と塩の入れ物がよく似ていました。","While I was cooking, the sugar and salt containers looked very much alike.","做菜的時候，糖和鹽的罐子看起來很像。","砂糖と塩を","さとうとしおを","V001089","NONPAST","","","I almost mixed up the sugar and the salt.","我差一點就把糖和鹽搞錯了。","Dictionary form + ところでした."],
 ["V310C096","GP000034","マラソンで、途中でとても苦しくなりましたが、最後まで走りました。","In the marathon it got very hard partway, but I ran to the end.","跑馬拉松時，中途非常辛苦，但我還是跑完了。","マラソンを","マラソンを","V001245","NONPAST","","","I almost gave up on the marathon.","我差一點就放棄跑馬拉松了。","Dictionary form + ところでした."],
 ["V310C097","GP000034","電話番号を一つ間違えて、知らない人にかけそうになりました。","I got one digit of the phone number wrong and nearly called a stranger.","我把電話號碼打錯一個數字，差點打給陌生人。","知らない人に電話を","しらないひとにでんわを","V000538","NONPAST","","","I almost called a stranger.","我差一點就打電話給陌生人。","Dictionary form + ところでした."],
 ["V310C098","GP000034","強い風で、帽子が頭から離れそうになりました。","In the strong wind my hat nearly came off my head.","風很大，帽子差點從頭上被吹走。","帽子が風で","ぼうしがかぜで","V000431","NONPAST","","","My hat almost blew away in the wind.","我的帽子差一點就被風吹走了。","Dictionary form + ところでした."],
 ["V310C099","GP000034","熱いお茶の入ったカップが、少し傾きました。","The cup of hot tea tipped a little.","裝著熱茶的杯子稍微傾斜了。","お茶を","おちゃを","V005627","NONPAST","","","I almost spilled the tea.","我差一點就把茶灑出來了。","Dictionary form + ところでした."],
 ["V310C100","GP000034","試合の最後に、ようやく逆転しました。","We finally came from behind at the end of the match.","比賽最後終於逆轉了。","試合に","しあいに","V001085","NONPAST","","","We almost lost the match.","我們差一點就輸掉比賽了。","Dictionary form + ところでした."],
].map(Object.freeze));
let M=null;
function master(){return M||(M=new Map(require('./master-vocabulary.js').entries.map(e=>[e.id,e])));}
// The clause for one word, form and pattern: {surface, reading, inputFormId, bare} (bare: a な-adjective or noun in the
// non-past, which takes the pattern's second link).
function clause(v,patternId,form){
 if(!FORMS.includes(form))throw new Error('Unknown form '+form);
 if(patternId==='GP000034'&&!(/^V[123]$/.test(v.pos)&&form==='NONPAST'))throw new Error('もう少しで～ところ takes a verb in the dictionary form (HT000107)');
 if(/^V[123]$/.test(v.pos)){
  const f=require('../conjugation-engine.js').generate(v).find(x=>x.id===VERB_FORM[form]);
  if(!f||f.applicability==='not-applicable')throw new Error(VERB_FORM[form]+' unavailable for '+v.japanese);
  const r=f.reading==null?f.surface:f.reading;
  return form==='TE_IRU'?{surface:f.surface+'いる',reading:r+'いる',inputFormId:'CF009',bare:false}:{surface:f.surface,reading:r,inputFormId:f.id,bare:false};
 }
 if(form==='TE_IRU')throw new Error('ている needs a verb: '+v.japanese);
 if((v.pos==='A-na'||v.pos==='N')&&form==='NONPAST')return {surface:v.japanese,reading:v.kana,inputFormId:null,bare:true};
 if(v.pos==='A-i'||v.pos==='A-na'){
  const f=require('../adjective-engine.js').generate(v).find(x=>x.key===ADJ_FORM[form]);if(!f)throw new Error(ADJ_FORM[form]+' unavailable for '+v.japanese);
  return {surface:f.surface,reading:f.reading,inputFormId:f.formDefinitionId,bare:false};
 }
 if(v.pos==='N'){
  const f=require('../noun-copula-engine.js').generate(v).find(x=>x.key===NOUN_FORM[form]);
  if(!f||!f.surface.startsWith(v.japanese))throw new Error(NOUN_FORM[form]+' unavailable for '+v.japanese);
  return {surface:f.surface,reading:v.kana+f.surface.slice(v.japanese.length),inputFormId:null,bare:false};
 }
 throw new Error('Context items take a verb, adjective or noun: '+v.japanese);
}
function build(it){
 const v=master().get(it.masterId);if(!v)throw new Error(it.id+': '+it.masterId+' is not in Master');
 const [head,headKana,link,bareLink]=SHAPE[it.patternId],c=clause(v,it.patternId,it.form),l=c.bare?bareLink:link;
 if(l==null)throw new Error(it.id+': no link for this form');
 return {japanese:head+it.preJa+c.surface+l+it.postJa,reading:headKana+it.preKana+c.reading+l+it.postKana,inputFormId:c.inputFormId,headword:v.japanese,kana:v.kana,pos:v.pos};
}
let cache=null;
function rows(){
 if(cache)return cache;
 cache=Object.freeze(ITEMS.map(([id,patternId,ctxJa,ctxEn,ctxZh,preJa,preKana,masterId,form,postJa,postKana,en,zh,reason])=>{
  const it={id,patternId,ctxJa,ctxEn,ctxZh,preJa,preKana,masterId,form,postJa,postKana,en,zh,reason};const b=build(it);
  return Object.freeze({...it,japanese:b.japanese,reading:b.reading,inputFormId:b.inputFormId,headword:b.headword,kana:b.kana,pos:b.pos});
 }));
 return cache;
}
// Owner decisions 2026-12-21 on V310-CONTEXT-SHEET-001 to 005: all 100 ACCEPT, each with a note. Where the note corrects a
// field, the owner's wording is applied as given (binding notes); a changed sentence is rebuilt from the engines and must
// equal the owner's sentence_ja and sentence_kana (tests/v310-sheets.test.js). The other notes confirm the item.
const C=(ctxJa,ctxEn,ctxZh)=>({ctxJa,ctxEn,ctxZh});
const CHANGED_ROWS={
 V310C006:[{en:'I waited 30 minutes for the bus at the bus stop, but it did not come.'},'#6'],
 V310C013:[{postJa:'、試合は予定どおりあります',postKana:'、しあいはよていどおりあります',en:'It is raining outside, but the match is going ahead as planned.'},'#13'],
 V310C027:[{reason:'Negative + んですか asks why someone responsible has not turned off the lights; depending on tone it can sound critical, rather than necessarily being a mild suggestion.'},'#7'],
 V310C032:[{en:'Why has today\'s meeting been called off?'},'#12'],
 V310C035:[{...C('同僚が部屋で泣いています。','My colleague is crying in the room.','同事正在房間裡哭。'),zh:'你為什麼在哭呢？'},'#15'],
 V310C043:[{zh:'不能只因為輸了一次比賽，就認為非放棄不可。'},'#3'],
 V310C045:[{preJa:'店が',preKana:'みせが',postJa:'、料理がおいしいとは限りません',postKana:'、りょうりがおいしいとはかぎりません',en:'Just because a restaurant is famous does not mean its food is delicious.',zh:'餐廳有名，並不代表料理一定好吃。'},'#5'],
 V310C047:[{...C('忙しくても、友だちの誕生日をちゃんと覚えている人もいます。','Some people remember their friends\' birthdays even when they are busy.','有些人即使很忙，也會記得朋友的生日。'),postJa:'、友だちの誕生日を忘れるとは限りません',postKana:'、ともだちのたんじょうびをわすれるとはかぎりません',en:'Just because someone is busy does not mean they will forget a friend\'s birthday.',zh:'並不是很忙，就一定會忘記朋友的生日。'},'#7'],
 V310C064:[{preJa:'あの店はどうしていつも人が',preKana:'あのみせはどうしていつもひとが',zh:'真好奇那家店為什麼總是那麼多人。'},'#4'],
 V310C065:[{preJa:'駅まで歩いてどのくらい',preKana:'えきまであるいてどのくらい',en:'Please tell me how long it takes to walk to the station.',zh:'請告訴我走路到車站要多久。'},'#5'],
 V310C068:[C('友だちが急に怒って、私と話さなくなりました。','My friend suddenly got angry and stopped talking to me.','朋友突然生氣了，不再跟我說話。'),'#8'],
 V310C070:[{ctxZh:'因為我有食物過敏的問題，所以很在意這道菜用了哪些食材。',en:'I asked the staff what was in this dish.'},'#10'],
 V310C076:[{en:'I asked a friend which shop has lower prices.'},'#16'],
 V310C077:[{preJa:'あの二人がどこで初めて',preKana:'あのふたりがどこではじめて',en:'Do you know where those two first met?',zh:'你知道那兩個人第一次是在哪裡見面的嗎？'},'#17'],
 V310C080:[{ctxJa:'静かな喫茶店で友だちと話したいです。',ctxZh:'我想在安靜的咖啡廳和朋友聊天。',preJa:'どの喫茶店がいちばん',preKana:'どのきっさてんがいちばん',zh:'我查了哪一家咖啡廳最安靜。'},'#20'],
 V310C081:[{...C('会社まで急いで、会議が始まる直前に着きました。','I hurried to the office and arrived just before the meeting began.','我趕到公司，在會議開始前一刻抵達。'),preJa:'会議に',preKana:'かいぎに',en:'I was almost late for the meeting.',zh:'我差一點就開會遲到了。'},'#1'],
 V310C082:[C('雨の日に、駅の階段で足が滑りそうになりましたが、手すりにつかまって滑らずにすみました。','On a rainy day I nearly slipped on the station stairs, but caught the handrail and avoided slipping.','下雨天在車站的樓梯上差點滑倒，還好抓住扶手，沒有滑倒。'),'#2'],
 V310C083:[C('財布をいすの上に置いたまま店を出ようとしたとき、店の人が声をかけてくれました。','Just as I was about to leave the shop with my wallet still on the chair, a staff member called out to me.','我把錢包留在椅子上，正要離開店裡時，店員叫住了我。'),'#3'],
 V310C084:[{...C('机の上の紙をまとめて捨てようとしたとき、その中に宿題のプリントがあることに気がつきました。','Just as I was about to throw away the papers on my desk, I noticed my homework worksheet among them.','我正要把桌上的紙張一起丟掉時，發現其中有一張作業單。'),zh:'我差一點就把作業單丟掉了。'},'#4'],
 V310C089:[{...C('店のケーキが残り1個になりましたが、売り切れる前に追加のケーキが届きました。','The shop had only one cake left, but more cakes arrived before it sold out.','店裡的蛋糕只剩1個，還好賣完之前又送來了新一批蛋糕。'),en:'The cakes nearly sold out.'},'#9'],
 V310C090:[{ctxZh:'我好不容易趕上了末班公車。'},'#10'],
 V310C092:[C('大事なファイルを間違って削除しようとしましたが、確認画面で気がつきました。','I was about to delete an important file by mistake, but noticed at the confirmation screen.','我差點誤刪重要檔案，還好在確認畫面發現了。'),'#12'],
 V310C095:[C('料理中、砂糖の代わりに塩を入れようとしましたが、入れる前に気がつきました。','While cooking I was about to add salt instead of sugar, but noticed before adding it.','做菜時，我差點把鹽當成糖加進去，還好加之前就發現了。'),'#15'],
 V310C096:[{preJa:'マラソンの完走を',preKana:'マラソンのかんそうを',en:'I almost gave up on finishing the marathon.',zh:'我差一點就放棄跑完這場馬拉松了。'},'#16'],
 V310C099:[C('熱いお茶の入ったカップが大きく傾きましたが、すぐに立て直しました。','The cup of hot tea tipped sharply, but I quickly set it upright again.','裝著熱茶的杯子大幅傾斜，我馬上把它扶正了。'),'#19']};
// The owner's sentence for each rebuilt item (sentence_ja, sentence_kana), checked against the engine build.
const OWNER_SENTENCE=Object.freeze({
 V310C013:['外は雨が降っているけれども、試合は予定どおりあります','そとはあめがふっているけれども、しあいはよていどおりあります'],
 V310C045:['店が有名だからといって、料理がおいしいとは限りません','みせがゆうめいだからといって、りょうりがおいしいとはかぎりません'],
 V310C047:['忙しいからといって、友だちの誕生日を忘れるとは限りません','いそがしいからといって、ともだちのたんじょうびをわすれるとはかぎりません'],
 V310C064:['あの店はどうしていつも人が多いのか、不思議です','あのみせはどうしていつもひとがおおいのか、ふしぎです'],
 V310C065:['駅まで歩いてどのくらいかかるのか、教えてください','えきまであるいてどのくらいかかるのか、おしえてください'],
 V310C077:['あの二人がどこで初めて会ったのか、知っていますか','あのふたりがどこではじめてあったのか、しっていますか'],
 V310C080:['どの喫茶店がいちばん静かなのか、調べました','どのきっさてんがいちばんしずかなのか、しらべました'],
 V310C081:['もう少しで会議に遅れるところでした','もうすこしでかいぎにおくれるところでした'],
 V310C096:['もう少しでマラソンの完走を諦めるところでした','もうすこしでマラソンのかんそうをあきらめるところでした']});
// The drill names its target (owner, V310-CONTEXT-SHEET-001#1, 002#1, 003#1, 004#1, 005#1): が／けど, ても, か alone and
// あと少しで are also natural but are not the answer here. GP000013 asks the person concerned with どうして～んですか (002#1).
// The prompt lines for GP000013 and GP000034 differ from the registry labels, so they go on V310-CONFIRM-SHEET-001 first.
const PROMPT_TARGET=Object.freeze({GP000010:'けれども',GP000013:'どうして～んですか',GP000032:'からといって',GP000033:'のか',GP000034:'もう少しで～ところでした'});
const SHEET_OF={GP000010:'V310-CONTEXT-SHEET-001',GP000013:'V310-CONTEXT-SHEET-002',GP000032:'V310-CONTEXT-SHEET-003',GP000033:'V310-CONTEXT-SHEET-004',GP000034:'V310-CONTEXT-SHEET-005'};
const CHANGED=Object.freeze(CHANGED_ROWS);
let DISP=null;
function DISPOSITIONS(){
 if(DISP)return DISP;const all=rows(),changed={};
 for(const [id,[ch,ref]] of Object.entries(CHANGED_ROWS)){const r=all.find(x=>x.id===id);if(!r)throw new Error('No item '+id);
  const b=build({...r,...ch});if(OWNER_SENTENCE[id]&&(b.japanese!==OWNER_SENTENCE[id][0]||b.reading!==OWNER_SENTENCE[id][1]))throw new Error(id+' does not rebuild to the owner\'s sentence');
  changed[id]={kind:'REVISED',row:{...ch,japanese:b.japanese,reading:b.reading},note:SHEET_OF[r.patternId]+ref+': owner wording applied as given.'};}
 return DISP=table.inSheetOrder(all,r=>r.id,[0,1,2,3,4].map(i=>['V310-CONTEXT-SHEET-00'+(i+1),i*20,20]),changed);
}
const sheet=table.create({name:'context',schema:'V310-OWNER-CONTEXT-DECISIONS-1',sheetPrefix:'V310-CONTEXT-SHEET',store:path.join(__dirname,'v310-owner-context-decisions.json'),
 key:r=>r.id,snap:r=>[r.patternId,r.ctxJa,r.ctxEn,r.ctxZh,r.preJa,r.preKana,r.masterId,r.form,r.postJa,r.postKana,r.en,r.zh],rows,dispositions:DISPOSITIONS,
 columns:[['item_id',r=>r.id],['pattern_id',r=>r.patternId],['pattern',r=>require('../grammar-patterns.js').getById(r.patternId).patternJa],['help_topic',r=>PATTERN_HELP[r.patternId]],
  ['context_ja',r=>r.ctxJa],['context_en',r=>r.ctxEn],['context_zh_tw',r=>r.ctxZh],
  ['target_word',r=>r.headword+'【'+r.kana+'】 '+r.masterId+' '+r.pos],['form',r=>FORM_LABEL[r.form]],
  ['sentence_ja',r=>r.japanese],['sentence_kana',r=>r.reading],['en',r=>r.en],['zh_tw',r=>r.zh],['claude_reason',r=>r.reason]]});
module.exports=Object.freeze({...sheet,ITEMS,FORMS,SHAPE,PATTERN_HELP,CHANGED,OWNER_SENTENCE,PROMPT_TARGET,DISPOSITIONS,drafter,rows,clause,build});
