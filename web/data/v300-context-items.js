'use strict';
// v3.00 F30-001 (OD-1 (a), OD-2 (a)): context items for the four clause patterns that were detection-only after v2.90:
// GP000050 ようだ／みたいだ, GP000056 はずだ, GP000057 らしい and GP000065 わけではない. An item gives a short situation (the
// context sentence) that supplies what the pattern needs: something observed (ようだ), a reason to expect (はずだ), a sign
// or a source (らしい), or a statement to qualify (わけではない). The target clause is one Master word in one plain form; its
// surface and reading come from the engine that owns the word's forms (Conjugation Engine for verbs, Adjective Engine for
// adjectives, Noun-copula Engine for nouns), so no form is spelled by hand (requirements §7). AI-drafted by Claude
// (claude-opus-5-5), 2026-12-18; decided by the owner on V300-CONTEXT-SHEET-001 to 004 (one sheet per pattern). English
// and Traditional Chinese follow the owner's v2.20–v2.90 drafting corrections: the sense in context, no absolute claims,
// durations in digits, hearsay kept apart from appearance, Taiwanese terms. The full renderings are confirmed again on a
// V300-CONFIRM-SHEET before any drill is generated (AC-F30-002-02).
const path=require('path');
const table=require('./v280-sheet-table.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-18'});
const PATTERN_HELP=Object.freeze({GP000050:'HT000109',GP000056:'HT000115',GP000057:'HT000116',GP000065:'HT000124'});
const ENDING=Object.freeze({GP000050:['ようです','ようです'],GP000056:['はずです','はずです'],GP000057:['らしいです','らしいです'],GP000065:['わけではありません','わけではありません']});
// The plain forms an item may name. Verbs: CF001/CF005/CF003/CF007, or the te-form CF009 + いる. Adjectives: AF001 (the
// non-past is attached as AF009 attributive な for na-adjectives, except before らしい, which takes the stem), AF005, AF003,
// AF007. Nouns: the bare noun with の (ようだ, はずだ), nothing (らしい) or という (わけではない); past and negative from the
// Noun-copula Engine. Before わけではない a noun takes という, the form HT000124 calls usual (なわけではない is spoken).
const FORMS=Object.freeze(['NONPAST','PAST','NEGATIVE','PAST_NEGATIVE','TE_IRU']);
const VERB_FORM=Object.freeze({NONPAST:'CF001',PAST:'CF005',NEGATIVE:'CF003',PAST_NEGATIVE:'CF007',TE_IRU:'CF009'});
const ADJ_FORM=Object.freeze({NONPAST:'plainPresentAffirmative',PAST:'plainPastAffirmative',NEGATIVE:'plainPresentNegative',PAST_NEGATIVE:'plainPastNegative'});
const NOUN_FORM=Object.freeze({PAST:'plainPastAffirmative',NEGATIVE:'plainPresentNegative',PAST_NEGATIVE:'plainPastNegative'});
const NOUN_LINK=Object.freeze({GP000050:'の',GP000056:'の',GP000057:'',GP000065:'という'});
const FORM_LABEL=Object.freeze({NONPAST:'plain non-past',PAST:'plain past',NEGATIVE:'plain negative',PAST_NEGATIVE:'plain past negative',TE_IRU:'ている'});
// [item ID, pattern, context ja, context en, context zh, words before the clause (ja), their kana, Master ID, form, en, zh, reason]
const ITEMS=Object.freeze([
 // GP000050 ようだ: an inference from something the speaker sees or hears. No similes (天使のようです).
 ['C050-01','GP000050','部屋の電気が消えていて、呼んでも返事がありません。','The lights in the room are off, and no one answers when I call.','房間的燈是關著的，叫了也沒有人回應。','田中さんは','たなかさんは','V001152','NONPAST','Tanaka-san seems to be out.','田中先生好像不在家。','The dark room and no answer support an inference that he is out; noun + の + ようです.'],
 ['C050-02','GP000050','あの店の前に、いつも人が並んでいます。','There is always a line of people in front of that shop.','那家店前面總是有人在排隊。','あの店は人気が','あのみせはにんきが','V000151','NONPAST','That shop seems to be popular.','那家店好像很受歡迎。','A line of people is the observed sign; 人気がある is the usual collocation.'],
 ['C050-03','GP000050','窓の外を見ると、歩いている人がみんな傘をさしています。','Looking out of the window, I see everyone walking with an umbrella open.','往窗外一看，路上的人都撐著傘。','外は雨が','そとはあめが','V000326','TE_IRU','It seems to be raining outside.','外面好像在下雨。','Umbrellas are an indirect sign, not the rain itself; ている for an ongoing event.'],
 ['C050-04','GP000050','妹は顔が赤くて、元気がありません。','My younger sister\'s face is red, and she has no energy.','妹妹的臉很紅，看起來沒什麼精神。','妹は熱が','いもうとはねつが','V000151','NONPAST','My younger sister seems to have a fever.','妹妹好像發燒了。','Symptoms the speaker sees; the conclusion is the speaker\'s own inference.'],
 ['C050-05','GP000050','山田さんは、さっきから何度も時計を見ています。','Yamada-san has been looking at the clock again and again for a while.','山田先生從剛才就一直在看時鐘。','山田さんは','やまださんは','V000634','TE_IRU','Yamada-san seems to be in a hurry.','山田先生好像在趕時間。','Repeated glances at the clock are the evidence.'],
 ['C050-06','GP000050','映画館から出てきた人が、みんな笑っています。','Everyone coming out of the cinema is laughing.','從電影院出來的人都在笑。','この映画は','このえいがは','V000364','NONPAST','This movie seems to be funny.','這部電影好像很好笑。','i-adjective + ようです; the audience is the sign.'],
 ['C050-07','GP000050','鈴木さんは、いつも野菜だけ残しています。','Suzuki-san always leaves only the vegetables.','鈴木先生總是只把蔬菜剩下來。','鈴木さんは野菜が','すずきさんはやさいが','V000069','NONPAST','Suzuki-san seems to dislike vegetables.','鈴木先生好像不喜歡吃蔬菜。','na-adjective + な + ようです.'],
 ['C050-08','GP000050','窓から見ると、外の人はみんなコートを着ています。','From the window, I can see that everyone outside is wearing a coat.','從窗戶看出去，外面的人都穿著大衣。','今日は外が','きょうはそとが','V000058','NONPAST','It seems to be cold outside today.','今天外面好像很冷。','The speaker is indoors and infers from what people wear.'],
 ['C050-09','GP000050','駅のアナウンスが続いていて、ホームに人があふれています。','Announcements keep coming at the station, and the platform is packed with people.','車站一直在廣播，月台上擠滿了人。','電車が','でんしゃが','V000677','TE_IRU','The train seems to be delayed.','電車好像誤點了。','Announcements and crowds suggest a delay that is still going on.'],
 ['C050-10','GP000050','隣の家はずっと暗くて、窓にカーテンもありません。','The house next door has been dark for a long time, and there are no curtains in the windows.','隔壁一直都是暗的，窗戶上也沒有窗簾。','隣の人は','となりのひとは','V001046','PAST','It seems the people next door have moved out.','隔壁的人好像搬走了。','A completed change inferred from signs; plain past + ようです.'],
 ['C050-11','GP000050','会議室のドアが閉まっていて、中から声が聞こえます。','The meeting room door is closed, and I can hear voices inside.','會議室的門關著，裡面傳出說話的聲音。','まだ会議を','まだかいぎを','V000018','TE_IRU','It seems they are still having the meeting.','他們好像還在開會。','Heard, not seen: a typical ようだ basis.'],
 ['C050-12','GP000050','このパン屋は、昼にはもう棚が空になっています。','At this bakery, the shelves are already empty by noon.','這家麵包店到中午架子就已經空了。','ここのパンは','ここのパンは','V000065','NONPAST','The bread here seems to be good.','這裡的麵包好像很好吃。','Empty shelves suggest the bread sells well; the speaker has not tasted it.'],
 ['C050-13','GP000050','父は新聞を読みながら、何度もため息をついています。','My father keeps sighing while he reads the newspaper.','爸爸一邊看報紙，一邊不停地嘆氣。','父は','ちちは','V000439','TE_IRU','My father seems to be tired.','爸爸好像很累。','疲れている is the usual way to say "is tired"; sighing is the sign.'],
 ['C050-14','GP000050','公園の桜の木の下に、人がたくさん集まっています。','A lot of people have gathered under the cherry trees in the park.','公園的櫻花樹下聚集了很多人。','桜がもう','さくらがもう','V000296','PAST','It seems the cherry blossoms have already come out.','櫻花好像已經開了。','The crowd under the trees is the indirect evidence.'],
 ['C050-15','GP000050','母は電話を切ってから、ずっとにこにこしています。','My mother has been smiling ever since she hung up the phone.','媽媽掛了電話以後，就一直笑咪咪的。','何かいいことが','なにかいいことが','V000151','PAST','Something good seems to have happened.','好像發生了什麼好事。','Behaviour after a call supports the inference.'],
 ['C050-16','GP000050','図書館の入口の電気が消えていて、ドアも開きません。','The lights at the library entrance are off, and the door won\'t open.','圖書館入口的燈是關著的，門也打不開。','今日、図書館は','きょう、としょかんは','V000460','NONPAST','The library seems to be closed today.','圖書館今天好像沒開。','Noun + の + ようです; 休み for a closed day.'],
 ['C050-17','GP000050','佐藤さんは、話しかけても返事をしないで、ずっとパソコンを見ています。','Even when I speak to Sato-san, he doesn\'t answer and keeps looking at his computer.','跟佐藤先生說話他也不回應，一直盯著電腦。','佐藤さんは','さとうさんは','V000275','NONPAST','Sato-san seems to be busy.','佐藤先生好像很忙。','i-adjective + ようです.'],
 ['C050-18','GP000050','弟の部屋から、まだ音楽が聞こえます。','I can still hear music from my younger brother\'s room.','弟弟的房間還傳出音樂聲。','弟はまだ','おとうとはまだ','V000003','TE_IRU','My younger brother seems to be still awake.','弟弟好像還沒睡。','起きている = is awake; the music is the evidence.'],
 ['C050-19','GP000050','テストが返ってきてから、田中さんは元気がありません。','Since the tests were handed back, Tanaka-san has been looking down.','考卷發回來以後，田中先生就一直沒什麼精神。','テストの結果が','テストのけっかが','V000455','PAST','His test result seems to have been bad.','他的考試成績好像不太好。','i-adjective past + ようです.'],
 ['C050-20','GP000050','鍵がかかっていて、ベルを押しても誰も出ません。','The door is locked, and no one comes when I ring the bell.','門鎖著，按了門鈴也沒有人出來。','誰も','だれも','V000152','NEGATIVE','It seems no one is home.','好像沒有人在。','Plain negative + ようです.'],
 ['C050-21','GP000050','姉は食事のあと、すぐに自分の部屋に入って、ずっと机に向かっています。','After dinner, my older sister went straight to her room and has been at her desk ever since.','姊姊吃完飯就馬上回房間，一直坐在書桌前。','姉は明日','あねはあした','V000829','NONPAST','My older sister seems to have an exam tomorrow.','姊姊明天好像要考試。','Noun + の + ようです for a scheduled event.'],
 ['C050-22','GP000050','新しい先生は、学生の質問にいつもていねいに答えています。','The new teacher always answers students\' questions carefully.','新老師總是很仔細地回答學生的問題。','新しい先生は','あたらしいせんせいは','V000869','NONPAST','The new teacher seems to be kind.','新老師好像很親切。','na-adjective + な + ようです.'],
 ['C050-23','GP000050','祖父は最近、毎朝公園を歩いています。','My grandfather has been walking in the park every morning lately.','祖父最近每天早上都去公園散步。','祖父は','そふは','V000067','NONPAST','My grandfather seems to be doing well.','祖父最近好像很健康。','na-adjective + な + ようです; 祖父 does not say which side of the family, so the zh keeps 祖父 (not 爺爺 or 外公).'],
 ['C050-24','GP000050','机の上にあった書類が、なくなっています。','The papers that were on the desk are gone.','原本放在桌上的文件不見了。','誰かが','だれかが','V000720','PAST','Someone seems to have put them away.','好像有人把它們收起來了。','Plain past + ようです; the empty desk is the sign.'],
 ['C050-25','GP000050','あの二人は、会ってもほとんど話をしません。','Those two hardly talk even when they meet.','那兩個人見了面也幾乎不說話。','あの二人は仲が','あのふたりはなかが','V000455','NONPAST','Those two don\'t seem to get along.','那兩個人好像感情不好。','仲が悪い is the usual collocation.'],
 // GP000056 はずだ: an expectation the context gives a reason for.
 ['C056-01','GP000056','田中さんは30分前に家を出ました。駅までは歩いて10分です。','Tanaka-san left home 30 minutes ago. The station is a 10-minute walk away.','田中先生30分鐘前出門了。走到車站要10分鐘。','田中さんはもう駅に','たなかさんはもうえきに','V000442','PAST','Tanaka-san should have arrived at the station by now.','田中先生現在應該已經到車站了。','Times give the reason; the durations are written in digits.'],
 ['C056-02','GP000056','荷物は昨日送りました。','I sent the package yesterday.','包裹昨天寄出去了。','明日には','あしたには','V001803','NONPAST','It should arrive by tomorrow.','明天應該就會送到。','A future expectation from a known fact.'],
 ['C056-03','GP000056','山田さんは10年アメリカに住んでいました。','Yamada-san lived in the US for 10 years.','山田先生在美國住了10年。','山田さんは英語が','やまださんはえいごが','V000070','NONPAST','Yamada-san should be good at English.','山田先生的英文應該很好。','na-adjective + な + はずです.'],
 ['C056-04','GP000056','今日は日曜日です。','Today is Sunday.','今天是星期天。','銀行は','ぎんこうは','V000460','NONPAST','The bank should be closed.','銀行應該沒開。','Noun + の + はずです; usually, not always (no absolute claim).'],
 ['C056-05','GP000056','この店は先月できたばかりです。','This shop opened just last month.','這家店上個月才剛開。','店の中はまだ','みせのなかはまだ','V000053','NONPAST','The inside of the shop should still be new.','店裡面應該還很新。','i-adjective + はずです.'],
 ['C056-06','GP000056','会議は三時に終わる予定でした。今はもう四時です。','The meeting was scheduled to end at three. It\'s already four.','會議預定三點結束。現在已經四點了。','会議はもう','かいぎはもう','V000159','PAST','The meeting should be over by now.','會議應該已經結束了。','Plain past + はずです.'],
 ['C056-07','GP000056','鍵は、出かける前にかばんに入れました。','I put the key in my bag before I went out.','出門前我把鑰匙放進包包裡了。','かばんの中に','かばんのなかに','V000151','NONPAST','It should be in my bag.','應該在包包裡。','The speaker\'s own action is the reason.'],
 ['C056-08','GP000056','弟は昨日の夜、遅くまでゲームをしていました。','My younger brother was playing games until late last night.','弟弟昨天晚上打電動打到很晚。','今朝は','けさは','V001009','NONPAST','He should be sleepy this morning.','他今天早上應該很睏。','i-adjective + はずです.'],
 ['C056-09','GP000056','佐藤さんはその日、出張で大阪にいました。','Sato-san was in Osaka on a business trip that day.','佐藤先生那天出差去了大阪。','佐藤さんはその会議に','さとうさんはそのかいぎに','V000127','PAST_NEGATIVE','Sato-san wouldn\'t have attended that meeting.','佐藤先生應該沒有參加那個會議。','Plain past negative + はずです: a reasoned guess, weaker than はずがない.'],
 ['C056-10','GP000056','この道は毎日通っています。','I take this road every day.','這條路我每天都會走。','この先に郵便局が','このさきにゆうびんきょくが','V000151','NONPAST','There should be a post office up ahead.','前面應該有一間郵局。','Familiar route as the reason.'],
 ['C056-11','GP000056','薬を飲んで、一晩ゆっくり寝ました。','I took medicine and had a good night\'s sleep.','吃了藥，好好睡了一晚。','熱はもう','ねつはもう','V000810','PAST','My fever should have gone down by now.','燒應該已經退了。','A personal expectation, not a claim about the medicine.'],
 ['C056-12','GP000056','母は毎日この時間に買い物に行きます。','My mother goes shopping at this time every day.','媽媽每天這個時間都會去買東西。','今は家に','いまはいえに','V000152','NEGATIVE','She shouldn\'t be home now.','她現在應該不在家。','Plain negative + はずです; a habit as the reason.'],
 ['C056-13','GP000056','説明書のとおりに組み立てました。','I put it together just as the manual said.','我照著說明書組裝好了。','これで','これで','V000649','NONPAST','It should work now.','這樣應該就能動了。','動く (intransitive) for a machine working.'],
 ['C056-14','GP000056','林さんは毎朝走っています。','Hayashi-san goes running every morning.','林先生每天早上都去跑步。','林さんは体が','はやしさんはからだが','V000300','NONPAST','Hayashi-san should be in good health.','林先生的身體應該很好。','体が丈夫 = healthy, robust; na-adjective + な.'],
 ['C056-15','GP000056','あの映画は先週始まったばかりです。','That movie only opened last week.','那部電影上週才剛上映。','映画館はまだ','えいがかんはまだ','V005738','TE_IRU','The cinema should still be crowded.','電影院應該還很擠。','混んでいる = is crowded (state).'],
 ['C056-16','GP000056','木村さんの息子さんは、今年の春に大学を卒業しました。','Kimura-san\'s son graduated from university this spring.','木村先生的兒子今年春天大學畢業了。','今は会社で','いまはかいしゃで','V000123','TE_IRU','He should be working at a company now.','他現在應該在公司上班了。','ている for a current occupation.'],
 ['C056-17','GP000056','昨日、車にガソリンを入れたばかりです。','I just put gas in the car yesterday.','昨天才剛幫車子加了油。','ガソリンは','ガソリンは','V000943','NONPAST','There should be enough gas.','汽油應該夠。','足りる = be enough; avoids 十分 (reading じゅうぶん/じっぷん).'],
 ['C056-18','GP000056','この時計は、先週電池を替えたばかりです。','I only changed the battery in this clock last week.','這個時鐘上週才剛換過電池。','時間は','じかんは','V000932','NONPAST','The time should be right.','時間應該是準的。','i-adjective + はずです.'],
 ['C056-19','GP000056','昨日、メールで場所を知らせました。','I let everyone know the place by email yesterday.','昨天已經用電子郵件通知了地點。','みんな場所を','みんなばしょを','V000155','TE_IRU','Everyone should know the place.','大家應該都知道地點。','知っている is the usual form for "know".'],
 ['C056-20','GP000056','今日は祝日です。','Today is a public holiday.','今天是國定假日。','学校は','がっこうは','V000151','NEGATIVE','There should be no school today.','今天應該沒有上課。','ない (plain negative of ある) + はずです.'],
 ['C056-21','GP000056','この部屋は南向きで、窓が大きいです。','This room faces south and has large windows.','這個房間朝南，窗戶也很大。','昼間は','ひるまは','V000205','NONPAST','It should be bright during the day.','白天應該很明亮。','i-adjective + はずです.'],
 ['C056-22','GP000056','あの店は駅のすぐ前にあります。','That shop is right in front of the station.','那家店就在車站正前方。','駅を出れば、すぐ','えきをでれば、すぐ','V000133','NONPAST','You should find it as soon as you leave the station.','一出車站應該馬上就能找到。','分かる = recognise, find; an expectation for the listener.'],
 ['C056-23','GP000056','その本は、先週図書館に返しました。','I returned that book to the library last week.','那本書上週已經還給圖書館了。','もう私の部屋には','もうわたしのへやには','V000151','NEGATIVE','It shouldn\'t be in my room anymore.','應該已經不在我房間了。','Plain negative of ある + はずです.'],
 ['C056-24','GP000056','試験は簡単だったと、みんな言っていました。','Everyone said the exam was easy.','大家都說考試很簡單。','弟の点数も','おとうとのてんすうも','V000455','PAST_NEGATIVE','My younger brother\'s score shouldn\'t have been bad either.','弟弟的分數應該也不差。','i-adjective past negative + はずです.'],
 ['C056-25','GP000056','林さんは料理学校の先生です。','Hayashi-san teaches at a cooking school.','林小姐是烹飪學校的老師。','料理は','りょうりは','V001860','NONPAST','She should be good at cooking.','她應該很會做菜。','na-adjective + な + はずです; 得意 = good at (one\'s strength).'],
 // GP000057 らしい: an inference from a sign, or something heard. Not the 男らしい suffix.
 ['C057-01','GP000057','朝起きたら、道がぬれていて、水たまりがありました。','When I got up, the road was wet and there were puddles.','早上起來，路面濕濕的，還有水窪。','夜のうちに雨が','よるのうちにあめが','V000326','PAST','It looks like it rained during the night.','晚上好像下過雨。','Indirect evidence (wet road, puddles) for an event not seen.'],
 ['C057-02','GP000057','駅の近くの工事が終わって、新しい看板が出ています。','The construction near the station has finished, and there\'s a new sign up.','車站附近的工程結束了，掛出了新的招牌。','駅の近くに新しい店が','えきのちかくにあたらしいみせが','V000593','PAST','It looks like a new shop has opened near the station.','車站附近好像開了一家新店。','できる = open, be built; a sign as the basis.'],
 ['C057-03','GP000057','クラスのみんなが話しています。','Everyone in the class is talking about it.','班上的同學都在討論。','来週、テストが','らいしゅう、テストが','V000151','NONPAST','Apparently there\'s a test next week.','聽說下週有考試。','Hearsay from classmates; zh 聽說 for hearsay.'],
 ['C057-04','GP000057','隣の家から、毎晩ピアノの音が聞こえます。','I hear a piano from the house next door every evening.','每天晚上都會從隔壁傳來鋼琴聲。','隣の子どもはピアノを','となりのこどもはピアノを','V000132','TE_IRU','The child next door seems to be taking piano lessons.','隔壁的小孩好像在學鋼琴。','習っている = is taking lessons; the sound is the sign.'],
 ['C057-05','GP000057','会社の人たちがうわさしています。','People at work are talking about it.','公司的人都在傳。','部長は来月、大阪に','ぶちょうはらいげつ、おおさかに','V001046','NONPAST','Apparently the department manager is moving to Osaka next month.','聽說部長下個月要搬去大阪。','うわさ is unverified, so らしい fits (and the zh uses 聽說).'],
 ['C057-06','GP000057','課長が、山田さんから「熱があるので休みます」とメールが来たと言っていました。','The section chief said Yamada-san had emailed: "I have a fever, so I\'ll take the day off."','課長說，山田先生寄信來說「我發燒了，要請假」。','山田さんは','やまださんは','V000335','NONPAST','Apparently Yamada-san has a cold.','聽說山田先生感冒了。','Noun + らしいです (no の); second-hand information.'],
 ['C057-07','GP000057','店の前に、朝から長い列ができています。','There has been a long line in front of the shop since the morning.','從早上開始店門口就排了長長的隊伍。','あの店のケーキは','あのみせのケーキは','V000073','NONPAST','That shop\'s cakes seem to be famous.','那家店的蛋糕好像很有名。','na-adjective stem + らしいです (有名らしい), not 有名ならしい.'],
 ['C057-08','GP000057','テレビのニュースで言っていました。','They said it on the TV news.','電視新聞上說的。','今年の夏は','ことしのなつは','V000057','NONPAST','Apparently this summer will be hot.','聽說今年夏天會很熱。','Hearsay with らしい; compare F051-2 (暑いそうです).'],
 ['C057-09','GP000057','鈴木さんの机の上に、旅行の本がたくさんあります。','There are a lot of travel books on Suzuki-san\'s desk.','鈴木先生的桌上有很多旅遊書。','鈴木さんは旅行が','すずきさんはりょこうが','V000068','NONPAST','Suzuki-san seems to like traveling.','鈴木先生好像很喜歡旅行。','na-adjective stem + らしいです.'],
 ['C057-10','GP000057','姉の部屋の電気が、朝までついていました。','The light in my older sister\'s room was on until morning.','姊姊房間的燈一直亮到早上。','姉は昨夜','あねはゆうべ','V000004','PAST_NEGATIVE','My older sister apparently didn\'t sleep last night.','姊姊昨晚好像沒睡。','Plain past negative + らしいです. 昨夜 read ゆうべ.'],
 ['C057-11','GP000057','友達から聞きました。','I heard it from a friend.','我是聽朋友說的。','あのレストランは','あのレストランは','V000055','NONPAST','Apparently that restaurant is expensive.','聽說那家餐廳很貴。','Hearsay from a named source.'],
 ['C057-12','GP000057','駅に、電車の時間が変わるというお知らせが貼ってありました。','At the station, there was a notice saying the train times will change.','車站貼了電車時刻要更改的公告。','来月から電車の時間が','らいげつからでんしゃのじかんが','V000738','NONPAST','It seems the train times will change from next month.','從下個月開始，電車的時刻好像會改。','A written notice as the source.'],
 ['C057-13','GP000057','祖母から手紙が来ました。','A letter came from my grandmother.','祖母寄了一封信來。','祖母は','そぼは','V000067','NONPAST','My grandmother seems to be doing well.','祖母好像過得很好。','na-adjective stem + らしいです; the letter is the source.'],
 ['C057-14','GP000057','隣の部屋から、にぎやかな声や音楽が聞こえます。','I can hear lively voices and music from the next room.','隔壁房間傳來熱鬧的說話聲和音樂聲。','隣はパーティーを','となりはパーティーを','V000018','TE_IRU','It sounds like they\'re having a party next door.','隔壁好像在開派對。','Sound as the sign; ている for an event in progress.'],
 ['C057-15','GP000057','クラスの友達が話していました。','My classmates were talking about it.','班上的同學在討論。','新しい先生は','あたらしいせんせいは','V000751','NONPAST','Apparently the new teacher is strict.','聽說新老師很嚴格。','Hearsay from classmates; i-adjective + らしいです.'],
 ['C057-16','GP000057','庭の花が、全部倒れています。','All the flowers in the garden have fallen over.','院子裡的花全都倒了。','夜、強い風が','よる、つよいかぜが','V000324','PAST','It looks like a strong wind blew during the night.','晚上好像颳了強風。','Damage as the sign; zh 颳風.'],
 ['C057-17','GP000057','ニュースで言っていました。','They said it on the news.','新聞上說的。','来年、駅の前に大きな病院が','らいねん、えきのまえにおおきなびょういんが','V000593','NONPAST','Apparently a big hospital will be built in front of the station next year.','聽說明年車站前面會蓋一間大醫院。','できる = be built; news as the source.'],
 ['C057-18','GP000057','佐藤さんは、会議のあいだずっとあくびをしていました。','Sato-san was yawning all through the meeting.','佐藤先生開會的時候一直在打哈欠。','佐藤さんは最近','さとうさんはさいきん','V000275','NONPAST','Sato-san seems to have been busy lately.','佐藤先生最近好像很忙。','An everyday inference from a sign; no absolute claim.'],
 ['C057-19','GP000057','町の人たちが話しています。','People in town are talking about it.','鎮上的人都在說。','今年は桜が','ことしはさくらが','V000229','NONPAST','Apparently the cherry blossoms are early this year.','聽說今年櫻花開得比較早。','早い about timing; hearsay.'],
 ['C057-20','GP000057','冷蔵庫の牛乳が、なくなっています。','The milk in the fridge is gone.','冰箱裡的牛奶沒了。','誰かが','だれかが','V000005','PAST','It looks like someone drank it.','好像有人喝掉了。','Plain past + らしいです; contrast with C050-24 (ようです).'],
 ['C057-21','GP000057','友達のメールに書いてありました。','It was written in my friend\'s email.','朋友的電子郵件裡寫的。','友達は来月、日本に','ともだちはらいげつ、にほんに','V000019','NONPAST','Apparently my friend is coming to Japan next month.','朋友下個月好像要來日本。','A written source; 来る (V3) via the Conjugation Engine.'],
 ['C057-22','GP000057','店のドアに紙が貼ってあります。','There\'s a piece of paper stuck on the shop door.','店門上貼了一張紙。','あの店は今日','あのみせはきょう','V000460','NONPAST','It seems that shop is closed today.','那家店今天好像公休。','Noun + らしいです; contrast with C050-16 (休みのようです).'],
 ['C057-23','GP000057','子どもたちの靴が、どろだらけです。','The children\'s shoes are covered in mud.','孩子們的鞋子沾滿了泥巴。','子どもたちは外で','こどもたちはそとで','V000013','PAST','The children seem to have been playing outside.','孩子們好像在外面玩過了。','Plain past + らしいです; muddy shoes are the sign.'],
 ['C057-24','GP000057','映画を見た友達が、途中で何回も時計を見たと言っていました。','A friend who saw the movie said he kept checking the time.','看過那部電影的朋友說，他看到一半看了好幾次手錶。','あの映画は','あのえいがは','V000364','NEGATIVE','Apparently that movie isn\'t very interesting.','那部電影好像不太好看。','面白くない (plain negative) + らしいです; 詰まらない is avoided because Master stores it in rarely-written kanji.'],
 ['C057-25','GP000057','さっきまでの雨の音が、聞こえなくなりました。','I can no longer hear the rain that was falling until a moment ago.','剛才的雨聲聽不到了。','雨が','あめが','V001129','PAST','It seems the rain has stopped.','雨好像停了。','止む via the Conjugation Engine (止んだ); the silence is the sign.'],
 // GP000065 わけではない: a partial or qualified denial of what the context might suggest.
 ['C065-01','GP000065','野菜はあまり食べません。','I don\'t eat many vegetables.','我不太吃蔬菜。','','','V000069','NONPAST','It\'s not that I dislike them.','並不是因為討厭。','na-adjective + な + わけではありません: the context suggests a reason, and the sentence denies it.'],
 ['C065-02','GP000065','最近、あまり料理をしません。','I haven\'t been cooking much lately.','最近不太下廚。','時間が','じかんが','V000151','NEGATIVE','It\'s not that I don\'t have time.','並不是沒有時間。','Plain negative + わけではありません.'],
 ['C065-03','GP000065','日曜日は、いつも家にいます。','I\'m always at home on Sundays.','星期天我總是待在家裡。','友達が','ともだちが','V000152','NEGATIVE','It\'s not that I don\'t have friends.','並不是沒有朋友。','Denies a conclusion the listener might draw.'],
 ['C065-04','GP000065','値段の高いレストランに行ってみました。','I tried an expensive restaurant.','我去了一家價格很貴的餐廳。','高い店がいつも','たかいみせがいつも','V000065','NONPAST','Expensive restaurants aren\'t always good.','貴的店不一定都好吃。','いつも + わけではない = not always (partial denial).'],
 ['C065-05','GP000065','日本に10年住んでいます。','I\'ve lived in Japan for 10 years.','我在日本住了10年。','でも、日本語が全部','でも、にほんごがぜんぶ','V000133','NONPAST','But that doesn\'t mean I understand all Japanese.','但並不是全部都聽得懂。','全部 + わけではない = not everything.'],
 ['C065-06','GP000065','毎日ジムに行っています。','I go to the gym every day.','我每天都去健身房。','運動が','うんどうが','V000068','NONPAST','It\'s not that I like exercise.','並不是因為喜歡運動。','na-adjective + な + わけではありません.'],
 ['C065-07','GP000065','田中さんは、会議で何も言いませんでした。','Tanaka-san didn\'t say anything at the meeting.','田中先生在會議上什麼都沒說。','田中さんは意見が','たなかさんはいけんが','V000151','NEGATIVE','It\'s not that Tanaka-san has no opinion.','田中先生並不是沒有意見。','Plain negative + わけではありません.'],
 ['C065-08','GP000065','返事が遅くなって、すみません。','Sorry for the late reply.','抱歉這麼晚才回覆。','メールを','メールを','V000009','PAST_NEGATIVE','It\'s not that I didn\'t read your email.','並不是沒有看你的郵件。','Plain past negative + わけではありません.'],
 ['C065-09','GP000065','パーティーには行きませんでした。','I didn\'t go to the party.','我沒有去派對。','','','V000275','PAST','It\'s not that I was busy.','並不是因為很忙。','i-adjective past + わけではありません.'],
 ['C065-10','GP000065','この店は、いつも空いています。','This restaurant is always quiet.','這家店總是沒什麼客人。','料理が','りょうりが','V001822','NONPAST','It\'s not that the food is bad.','並不是菜不好吃。','i-adjective + わけではありません; 空いている = not crowded.'],
 ['C065-11','GP000065','私は車を持っていません。','I don\'t have a car.','我沒有車。','運転が','うんてんが','V000593','NEGATIVE','It\'s not that I can\'t drive.','並不是不會開車。','できない (plain negative of できる) + わけではありません.'],
 ['C065-12','GP000065','漢字の書き方を、よく間違えます。','I often get the way kanji are written wrong.','我常常寫錯漢字。','練習を','れんしゅうを','V000018','NEGATIVE','It\'s not that I don\'t practise.','並不是不練習。','Plain negative of する + わけではありません.'],
 ['C065-13','GP000065','昨日の試験は、あまりできませんでした。','I didn\'t do very well on yesterday\'s exam.','昨天的考試考得不太好。','勉強を','べんきょうを','V000018','PAST_NEGATIVE','It\'s not that I didn\'t study.','並不是沒有讀書。','Plain past negative of する + わけではありません.'],
 ['C065-14','GP000065','この部屋は狭いです。','This room is small.','這個房間很小。','でも、','でも、','V001065','NONPAST','But that doesn\'t mean it\'s inconvenient.','但並不是不方便。','na-adjective + な + わけではありません.'],
 ['C065-15','GP000065','弟は、今日はあまり話しません。','My younger brother isn\'t saying much today.','弟弟今天不太說話。','機嫌が','きげんが','V000455','NONPAST','It\'s not that he\'s in a bad mood.','他並不是心情不好。','機嫌が悪い is the usual collocation.'],
 ['C065-16','GP000065','日本の夏は暑いです。','Summers in Japan are hot.','日本的夏天很熱。','でも、毎日','でも、まいにち','V000057','NONPAST','But it isn\'t hot every day.','但並不是每天都很熱。','毎日 + わけではない = not every day; avoids an absolute claim.'],
 ['C065-17','GP000065','母は毎朝早く起きます。','My mother gets up early every morning.','媽媽每天早上都很早起床。','朝が','あさが','V000445','NONPAST','It\'s not that she\'s a morning person.','她並不是習慣早起的人。','朝が強い = a morning person (idiom).'],
 ['C065-18','GP000065','外国の映画は、字幕で見ます。','I watch foreign films with subtitles.','外國電影我都看字幕。','英語が','えいごが','V000133','NEGATIVE','It\'s not that I don\'t understand English.','並不是聽不懂英文。','Plain negative + わけではありません.'],
 ['C065-19','GP000065','林さんは、いつも一人で昼ごはんを食べます。','Hayashi-san always eats lunch alone.','林小姐總是一個人吃午餐。','みんなと仲が','みんなとなかが','V000455','NONPAST','It\'s not that she doesn\'t get along with the others.','她並不是和大家處不好。','仲が悪い + わけではありません.'],
 ['C065-20','GP000065','祖父は最近、あまり外に出ません。','My grandfather hasn\'t been going out much lately.','祖父最近不太出門。','','','V000220','NONPAST','It\'s not that he\'s ill.','並不是生病了。','Noun + という + わけではありません, the form HT000124 calls usual for nouns (病気なわけでは is spoken).'],
 ['C065-21','GP000065','新しい仕事は大変です。','My new job is hard work.','新工作很辛苦。','でも、','でも、','V000522','NONPAST','But it\'s not that I dislike it.','但我並不是討厭這份工作。','na-adjective + な + わけではありません (嫌なわけでは).'],
 ['C065-22','GP000065','安い物をよく買います。','I often buy cheap things.','我常常買便宜的東西。','お金が','おかねが','V000151','NEGATIVE','It\'s not that I don\'t have money.','並不是沒有錢。','Plain negative of ある + わけではありません.'],
 ['C065-23','GP000065','私は、いつもバスで会社に行きます。','I always take the bus to work.','我總是搭公車去公司。','駅が','えきが','V000062','NONPAST','It\'s not that the station is far.','並不是因為車站很遠。','i-adjective + わけではありません.'],
 ['C065-24','GP000065','この小説は、まだ半分しか読んでいません。','I\'ve only read half of this novel so far.','這本小說我才看了一半。','','','V000364','NEGATIVE','It\'s not that it isn\'t interesting.','並不是不好看。','面白くない + わけではありません: a double negative learners need to read carefully.'],
 ['C065-25','GP000065','日本の料理は好きです。','I like Japanese food.','我喜歡日本料理。','でも、何でも','でも、なんでも','V000001','NONPAST','But that doesn\'t mean I eat everything.','但並不是什麼都吃。','何でも + わけではない = not everything.']
].map(Object.freeze));
function master(){return new Map(require('./master-vocabulary.js').entries.map(e=>[e.id,e]));}
// The clause, from the engine that owns the word's forms: {surface, reading, inputFormId}. The Grammar Engine applies the
// same rules in F30-002; a drill whose output differs from the accepted item is refused.
function clause(v,patternId,form){
 if(!FORMS.includes(form))throw new Error('Unknown form '+form);
 const verb=['V1','V2','V3'].includes(v.pos);
 if(verb){
  const f=require('../conjugation-engine.js').generate(v).find(x=>x.id===VERB_FORM[form]);
  if(!f||f.applicability==='not-applicable')throw new Error(VERB_FORM[form]+' unavailable for '+v.japanese);
  const r=f.reading==null?f.surface:f.reading;
  return form==='TE_IRU'?{surface:f.surface+'いる',reading:r+'いる',inputFormId:'CF009'}:{surface:f.surface,reading:r,inputFormId:f.id};
 }
 if(form==='TE_IRU')throw new Error('ている needs a verb: '+v.japanese);
 if(v.pos==='A-i'||v.pos==='A-na'){
  const ae=require('../adjective-engine.js');
  if(v.pos==='A-na'&&form==='NONPAST'){
   if(patternId==='GP000057')return {surface:v.japanese,reading:v.kana,inputFormId:null};
   const f=ae.generate(v).find(x=>x.key==='attributive');return {surface:f.surface,reading:f.reading,inputFormId:f.formDefinitionId};
  }
  const f=ae.generate(v).find(x=>x.key===ADJ_FORM[form]);if(!f)throw new Error(ADJ_FORM[form]+' unavailable for '+v.japanese);
  return {surface:f.surface,reading:f.reading,inputFormId:f.formDefinitionId};
 }
 if(v.pos==='N'){
  if(form==='NONPAST')return {surface:v.japanese+NOUN_LINK[patternId],reading:v.kana+NOUN_LINK[patternId],inputFormId:null};
  const f=require('../noun-copula-engine.js').generate(v).find(x=>x.key===NOUN_FORM[form]);
  if(!f||!f.surface.startsWith(v.japanese))throw new Error(NOUN_FORM[form]+' unavailable for '+v.japanese);
  return {surface:f.surface,reading:v.kana+f.surface.slice(v.japanese.length),inputFormId:null};
 }
 throw new Error('Context items take a verb, adjective or noun: '+v.japanese);
}
// みたいです (GP000050 only) attaches to the plain form for verbs and i-adjectives, and to the stem or the noun for
// na-adjectives and nouns in the non-past.
function mitai(v,c,form){const bare=(v.pos==='A-na'||v.pos==='N')&&form==='NONPAST';return {japanese:(bare?v.japanese:c.surface)+'みたいです',reading:(bare?v.kana:c.reading)+'みたいです'};}
function build(it,M){
 const v=M.get(it.masterId);if(!v)throw new Error(it.id+': '+it.masterId+' is not in Master');
 const c=clause(v,it.patternId,it.form),[end,endKana]=ENDING[it.patternId];
 const out={japanese:it.preJa+c.surface+end,reading:it.preKana+c.reading+endKana,inputFormId:c.inputFormId,headword:v.japanese,kana:v.kana,pos:v.pos};
 if(it.patternId==='GP000050'){const m=mitai(v,c,it.form);out.alt={japanese:it.preJa+m.japanese,reading:it.preKana+m.reading};}
 return out;
}
let cache=null;
function rows(){
 if(cache)return cache;const M=master();
 cache=Object.freeze(ITEMS.map(([id,patternId,ctxJa,ctxEn,ctxZh,preJa,preKana,masterId,form,en,zh,reason])=>{
  const it={id,patternId,ctxJa,ctxEn,ctxZh,preJa,preKana,masterId,form,en,zh,reason};const b=build(it,M);
  return Object.freeze({...it,japanese:b.japanese,reading:b.reading,inputFormId:b.inputFormId,headword:b.headword,kana:b.kana,pos:b.pos,...(b.alt?{alt:b.alt}:{})});
 }));
 return cache;
}
// Owner decisions 2026-12-18 on V300-CONTEXT-SHEET-001 to 004: all 100 ACCEPT, every row with a note. The corrections below
// are the owner's wording, applied as given (fields not named keep the draft). Where a correction changes the words before
// the clause (C056-11, C065-17), the sentence and reading are rebuilt from the same Master word and form by build(), so the
// clause still comes from its engine. Every other note confirms the item; the notes that ask for the target pattern to be
// named in the prompt (C050-01, C057-01, C057-04, C057-12, C057-20) are carried by the generator (PROMPT_PATTERN, F30-002):
// other natural inference expressions are not marked wrong, the prompt names the one being practised.
const O=(ctxJa,ctxEn,ctxZh)=>({ctxJa,ctxEn,ctxZh});
const CHANGED_ROWS={
 'C050-01':[{ctxZh:'房間的燈沒開，喊了也沒有人回應。'},'#1'],
 'C050-07':[{ctxZh:'鈴木先生總是只剩下蔬菜不吃。'},'#7'],
 'C050-14':[O('遠くから見ると、公園の桜の木の下に、人がたくさん集まっています。','From a distance, I can see a lot of people gathered under the cherry trees in the park.','從遠處看，公園的櫻花樹下聚集了很多人。'),'#14'],
 'C050-16':[{ctxZh:'圖書館入口的燈沒開，門也打不開。'},'#16'],
 'C050-19':[{en:'It seems he did poorly on the test.'},'#19'],
 'C050-21':[O('姉は食事のあと、「明日は大変だ」と言って、試験の問題集を開きました。','After dinner, my older sister said, “Tomorrow is going to be tough,” and opened an exam practice book.','姊姊吃完飯後說：「明天會很辛苦。」接著翻開了考試題庫。'),'#21'],
 'C056-02':[O('荷物は昨日送りました。配達には2日かかるそうです。','I sent the package yesterday. I was told delivery takes two days.','包裹昨天寄出去了。聽說配送需要兩天。'),'#2'],
 'C056-09':[O('佐藤さんはその日、出張で大阪にいました。会議は東京の本社で対面で行われました。','Sato-san was in Osaka on a business trip that day. The meeting was held in person at the Tokyo head office.','佐藤先生那天在大阪出差。會議是在東京總公司以實體方式舉行的。'),'#9'],
 'C056-11':[{...O('この店では今日から値下げすると聞きました。','I heard that this shop was lowering its prices starting today.','聽說這家店從今天開始降價。'),preJa:'値段はもう',preKana:'ねだんはもう',en:'The prices should have gone down by now.',zh:'價格應該已經降了。'},'#11'],
 'C056-14':[O('林さんはめったに病気をしません。毎朝走っています。','Hayashi-san rarely gets sick and goes running every morning.','林先生很少生病，每天早上都去跑步。'),'#14'],
 'C056-15':[O('あの人気の映画は先週公開されたばかりです。','That popular movie only came out last week.','那部很受歡迎的電影上週才剛上映。'),'#15'],
 'C056-16':[O('木村さんの息子さんは、今年の春に大学を卒業しました。4月から会社に入る予定だと聞きました。今はもう夏です。','Kimura-san\'s son graduated from university this spring. I heard he was planning to start work at a company in April. It is already summer.','木村先生的兒子今年春天大學畢業了。聽說他預計4月開始到公司上班。現在已經是夏天了。'),'#16'],
 'C056-17':[O('昨日、車にガソリンを満タンに入れました。今日は近くの店まで行くだけです。','I filled the car\'s tank yesterday. Today I\'m only driving to a nearby shop.','昨天才把車子的油加滿，今天只要開到附近的店。'),'#17'],
 'C056-18':[O('この時計は、先週電池を替えて、時刻も合わせました。','I changed this clock\'s battery last week and set it to the correct time.','這個時鐘上週才換過電池，也調好了時間。'),'#18'],
 'C056-24':[O('弟は試験のためによく勉強していました。試験は簡単だったと、みんな言っていました。','My younger brother studied hard for the exam. Everyone said it was easy.','弟弟為了考試很認真讀書。大家都說考試很簡單。'),'#24'],
 'C057-06':[O('課長が、山田さんから「風邪をひいたので休みます」とメールが来たと言っていました。','The section chief said Yamada-san had emailed: “I\'ve caught a cold, so I\'ll take the day off.”','課長說，山田先生寄信來說：「我感冒了，所以要請假。」'),'#6'],
 'C057-07':[O('朝から店の前に長い列ができていて、ケーキを買いに来た人がたくさんいます。','There has been a long line in front of the shop since morning, with many people there to buy cake.','從早上開始店門口就排了長長的隊伍，很多人都是來買蛋糕的。'),'#7'],
 'C057-13':[O('祖母から手紙が来ました。毎日散歩をしていると書いてありました。','I got a letter from my grandmother saying she goes for a walk every day.','祖母寄來一封信，信上說她每天都去散步。'),'#13'],
 'C057-18':[O('佐藤さんは最近、毎晩遅くまで会社に残っています。会議のあいだもずっとあくびをしていました。','Sato-san has been staying late at the office every night lately and was yawning throughout the meeting.','佐藤先生最近每晚都在公司待到很晚，開會時也一直打哈欠。'),'#18'],
 'C057-22':[O('店のドアに「本日休業」と書いた紙が貼ってあります。','There is a note on the shop door saying “Closed today.”','店門上貼了一張寫著「今日公休」的紙。'),'#22'],
 'C057-24':[{ctxZh:'看過那部電影的朋友說，他在電影播放途中看了好幾次時間。'},'#24'],
 'C065-05':[{en:'But that doesn\'t mean I understand everything in Japanese.',zh:'但這並不代表我所有的日文都懂。'},'#5'],
 'C065-17':[{preJa:'朝に',preKana:'あさに',zh:'她並不是特別擅長早起。'},'#17'],
 'C065-18':[O('英語の映画は、字幕で見ます。','I watch English-language films with subtitles.','我看英文電影時都會看字幕。'),'#18'],
 'C065-19':[{zh:'她並不是和大家相處得不好。'},'#19']};
// GP000065 drills show this pattern line (owner, V300-CONTEXT-SHEET-004#20), not the registry's Nの label; the registry
// text is unchanged.
const PROMPT_PATTERN=Object.freeze({GP000065:'V／A-i普通形＋わけではない、A-na語幹＋な＋わけではない、N＋という＋わけではない（口語ではN＋な＋わけではないも可）'});
const SHEET_OF={GP000050:'V300-CONTEXT-SHEET-001',GP000056:'V300-CONTEXT-SHEET-002',GP000057:'V300-CONTEXT-SHEET-003',GP000065:'V300-CONTEXT-SHEET-004'};
let DISP=null;
function DISPOSITIONS(){
 if(DISP)return DISP;const M=master(),all=rows(),changed={};
 for(const [id,[ch,ref]] of Object.entries(CHANGED_ROWS)){const r=all.find(x=>x.id===id);if(!r)throw new Error('No item '+id);
  const next={...r,...ch},b=build(next,M);
  changed[id]={kind:'REVISED',row:{...ch,japanese:b.japanese,reading:b.reading,...(b.alt?{alt:b.alt}:{})},note:SHEET_OF[r.patternId]+ref+': owner wording applied as given.'};}
 changed['C065-20']={kind:'KEEP',note:'V300-CONTEXT-SHEET-004#20: answer kept; the GP000065 prompt shows the owner\'s pattern line (PROMPT_PATTERN).'};
 return DISP=table.inSheetOrder(all,r=>r.id,[['V300-CONTEXT-SHEET-001',0,25],['V300-CONTEXT-SHEET-002',25,25],['V300-CONTEXT-SHEET-003',50,25],['V300-CONTEXT-SHEET-004',75,25]],changed);
}
const CHANGED=Object.freeze(CHANGED_ROWS);
const sheet=table.create({name:'context',schema:'V300-OWNER-CONTEXT-DECISIONS-1',sheetPrefix:'V300-CONTEXT-SHEET',store:path.join(__dirname,'v300-owner-context-decisions.json'),
 key:r=>r.id,snap:r=>[r.patternId,r.ctxJa,r.ctxEn,r.ctxZh,r.preJa,r.preKana,r.masterId,r.form,r.en,r.zh],rows,dispositions:DISPOSITIONS,
 columns:[['item_id',r=>r.id],['pattern_id',r=>r.patternId],['pattern',r=>require('../grammar-patterns.js').getById(r.patternId).patternJa],['help_topic',r=>PATTERN_HELP[r.patternId]],
  ['context_ja',r=>r.ctxJa],['context_en',r=>r.ctxEn],['context_zh_tw',r=>r.ctxZh],
  ['target_word',r=>r.headword+'【'+r.kana+'】 '+r.masterId+' '+r.pos],['form',r=>FORM_LABEL[r.form]],
  ['sentence_ja',r=>r.japanese],['sentence_kana',r=>r.reading],['also_accepted',r=>r.alt?r.alt.japanese:''],['en',r=>r.en],['zh_tw',r=>r.zh],['claude_reason',r=>r.reason]]});
module.exports=Object.freeze({...sheet,ITEMS,FORMS,ENDING,PATTERN_HELP,PROMPT_PATTERN,NOUN_LINK,CHANGED,DISPOSITIONS,drafter,rows,clause,build});
