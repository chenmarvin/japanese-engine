'use strict';
// v3.20 F32-002 (OD-2 (a)): one context item for each of the 72 CONTEXT verb-pattern pairs in the v2.90, v3.00 and v3.10 verb
// limits (OWNER_CONTEXT in v290-, v300- and v310-verb-limits.js: the cells the owner allowed "only with … context"). A
// CONTEXT cell stays CONTEXT: the engine never builds the pair from the bare verb; only the accepted item is drilled.
// The item sentence is the words before the verb + the verb form the pattern asks for + the pattern's link + the words after
// it. The verb form comes from the Conjugation Engine (no form spelled by hand):
//   tameNi GP000037 Vる＋ために, youNiSuru GP000045 Vる＋ようにする, youNiSuruNegative GP000045 Vない＋ようにする,
//   passive GP000038 the passive (CF011) in its て or past form, deliberate GP000016 Vて＋みる or GP000029 Vる＋ことにする
//   (the owner's example decides which), causativeRequest GP000049 causative (CF012) て＋ください, tabiNi GP000067
//   Vる＋たびに, saichuuNi GP000068 Vている＋最中に, uchiNi GP000058 Vている＋うちに.
// Sources: OWNER — the sentence is the owner's example in the verb-limit note, verbatim (the test checks the note contains
// it); OWNER_FRAGMENT — the owner's note gives the phrase up to the link and Claude completes the sentence; CLAUDE — the note
// gives no example and Claude drafts one. Context lines and translations are Claude's throughout.
// AI-drafted by Claude (claude-opus-5-5), 2026-12-22; decided by the owner on V320-PAIR-SHEET-001 and 002.
const path=require('path'),fs=require('fs');
const table=require('./v280-sheet-table.js');
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-22'});
const TABLES=Object.freeze({V290:'./v290-verb-limits.js',V300:'./v300-verb-limits.js',V310:'./v310-verb-limits.js'});
const dropRu=(s,add)=>{if(!s.endsWith('る'))throw new Error('Expected a る ending: '+s);return s.slice(0,-1)+add;};
// flag → {pattern, cf: input form, tail: the form's ending added by the drill (before the link), link}
const KIND=Object.freeze({
 tameNi:{patternId:'GP000037',cf:'CF001',link:'ために'},
 youNiSuru:{patternId:'GP000045',cf:'CF001',link:'ようにする'},
 youNiSuruNegative:{patternId:'GP000045',cf:'CF003',link:'ようにする'},
 'passive:TE':{patternId:'GP000038',cf:'CF011',end:s=>dropRu(s,'て'),link:''},
 'passive:PAST':{patternId:'GP000038',cf:'CF011',end:s=>dropRu(s,'た'),link:''},
 'deliberate:TEMIRU':{patternId:'GP000016',cf:'CF009',link:'みる'},
 'deliberate:KOTONISURU':{patternId:'GP000029',cf:'CF001',link:'ことにする'},
 causativeRequest:{patternId:'GP000049',cf:'CF012',end:s=>dropRu(s,'て'),link:'ください'},
 tabiNi:{patternId:'GP000067',cf:'CF001',link:'たびに'},
 saichuuNi:{patternId:'GP000068',cf:'CF009',end:s=>s+'いる',link:'最中に',linkKana:'さいちゅうに'},
 uchiNi:{patternId:'GP000058',cf:'CF009',end:s=>s+'いる',link:'うちに'}});
Object.values(KIND).forEach(Object.freeze);
const kindOf=(flag,variant)=>KIND[variant?flag+':'+variant:flag];
// [item ID, Master ID, flag, variant, source, context ja, context en, context zh, words before the verb (ja), their kana,
//  words after the link (ja), their kana, en, zh, reason]
const ITEMS=Object.freeze([
 ["V320P001","V006233","youNiSuru","","OWNER","明日は大切な会議があります。","There is an important meeting tomorrow.","明天有一場重要的會議。","十分に準備して、会議が","じゅうぶんにじゅんびして、かいぎが","","","I prepare thoroughly so that the meeting goes well.","好好準備，讓會議順利進行。","Owner example (V290 うまくいく): an arranged outcome with an explicit arranging subject."],
 ["V320P002","V006239","youNiSuru","","OWNER","チームのみんなが、同じ資料を使います。","The whole team uses the same materials.","團隊所有人都使用同樣的資料。","必要な資料がいつでも","ひつようなしりょうがいつでも","","","I arrange things so that the materials we need are always available.","讓需要的資料隨時都拿得到。","Owner example (V290 手に入る): a controlled arrangement of availability."],
 ["V320P003","V006240","passive","TE","OWNER","限定品の発売日に、店へ急いで行きました。","On the release day of a limited item, I hurried to the shop.","限量商品發售當天，我急忙趕到店裡。","探していた限定品をほかの人に先に","さがしていたげんていひんをほかのひとにさきに","しまった","しまった","Someone else got hold of the limited item I had been looking for before I could.","我一直在找的限量商品被別人搶先買走了。","Owner example (V290 手に入れる): a clear passive, not the potential; the target is the passive in its て form before しまった."],
 ["V320P004","V006267","tameNi","","OWNER","来月から、新しい会社で働きます。","I start at a new company next month.","下個月起我要在新公司上班。","新しい職場に","あたらしいしょくばに","、自分から挨拶する","、じぶんからあいさつする","To fit in at my new workplace, I greet people first.","為了融入新的職場，我主動跟大家打招呼。","Owner example (V290 なじむ): goal-directed adaptation."],
 ["V320P005","V006267","youNiSuru","","OWNER","留学して、外国で生活を始めました。","I went abroad to study and started a new life there.","我出國留學，開始在國外生活。","新しい環境に","あたらしいかんきょうに","","","I try to get used to my new surroundings.","我努力適應新環境。","Owner example (V290 なじむ)."],
 ["V320P006","V006273","youNiSuru","","OWNER","子ども用のシールを作っています。","I am making stickers for children.","我在製作兒童貼紙。","シールがきれいに","シールがきれいに","","","I make it so the stickers peel off cleanly.","讓貼紙可以乾淨地撕下來。","Owner example (V290 はがれる): a deliberately arranged result; intransitive はがれる, not はがす."],
 ["V320P007","V006274","saichuuNi","","OWNER","旅行先で、ガイドと一緒に古い町を歩きました。","On a trip, I walked around an old town with a guide.","旅行時，我跟著導遊在古老的街道散步。","ガイドに","ガイドに","雨が降り始めた","あめがふりはじめた","It started to rain while I was following the guide.","我跟著導遊走的時候，開始下雨了。","Owner example (V290 ついていく): ついていっている as an ongoing activity."],
 ["V320P008","V006274","uchiNi","","OWNER","毎朝、ガイドと一緒に山道を歩きました。","Every morning I walked a mountain trail with a guide.","我每天早上都跟著導遊走山路。","ガイドに","ガイドに","道を覚えた","みちをおぼえた","While following the guide, I learned the way.","跟著導遊走著走著，我就記住路了。","Owner example (V290 ついていく)."],
 ["V320P009","V006275","youNiSuru","","OWNER","箱に名前のラベルをはります。","I am putting name labels on boxes.","我在箱子上貼名字標籤。","ラベルがしっかり","ラベルがしっかり","","","I make sure the labels stick firmly.","讓標籤牢牢貼住。","Owner example (V290 付く): an arranged attachment result."],
 ["V320P010","V006289","youNiSuru","","OWNER","毎朝、植物の葉の色を見ています。","Every morning I check the colour of the plants' leaves.","我每天早上都會看植物葉子的顏色。","変化にすぐ","へんかにすぐ","","","I try to notice changes right away.","盡量讓自己馬上察覺變化。","Owner example (V290 気がつく): noticing through precautions."],
 ["V320P011","V006289","youNiSuruNegative","","OWNER","友だちの誕生日に、サプライズパーティーを準備しています。","I am preparing a surprise party for a friend's birthday.","我在為朋友的生日準備驚喜派對。","相手が","あいてが","","","I make sure the other person doesn't notice.","不讓對方察覺。","Owner example (V290 気がつく): preventing another person from noticing."],
 ["V320P012","V006322","tameNi","","OWNER","友だちが悩みを相談しに来ました。","A friend came to talk to me about a worry.","朋友來找我商量煩惱。","相手の気持ちを","あいてのきもちを","、まず話を聞く","、まずはなしをきく","To be considerate of their feelings, I listen to them first.","為了體諒對方的心情，先聽對方說話。","Owner example (V290 思いやる)."],
 ["V320P013","V006322","deliberate","TEMIRU","OWNER","同僚が約束の時間に来ませんでした。","A colleague did not come at the agreed time.","同事沒有在約好的時間出現。","相手の事情を","あいてのじじょうを","","","I try putting myself in their position.","試著體諒對方的處境。","Owner example (V290 思いやる): てみる."],
 ["V320P014","V006322","causativeRequest","","CLAUDE","友だちが、つらい時期を過ごしています。","A friend is going through a hard time.","朋友正經歷一段難熬的時期。","せめて、あなたの気持ちを","せめて、あなたのきもちを","","","At least let me be considerate of your feelings.","至少讓我體諒你的心情吧。","The owner's note gives no causative example. Claude found no natural one: asking permission to be considerate is odd, so Claude recommends REJECT (the cell then stays CONTEXT and undrilled)."],
 ["V320P015","V006352","youNiSuru","","OWNER","人の多いお祭りに、子どもを連れて行きます。","I am taking my child to a crowded festival.","我要帶孩子去人很多的祭典。","子どもが迷わず","こどもがまよわず","","","I make sure my child follows me without getting lost.","讓孩子能跟著走不會迷路。","Owner example (V290 ついてくる): an explicit caused arrangement."],
 ["V320P016","V006352","youNiSuruNegative","","OWNER","朝、家を出るとき、犬がいつも玄関まで来ます。","When I leave home in the morning, the dog always comes to the door.","我早上出門時，狗總是跟到門口。","犬が外まで","いぬがそとまで","","","I make sure the dog doesn't follow me outside.","不讓狗跟到外面來。","Owner example (V290 ついてくる)."],
 ["V320P017","V006376","youNiSuru","","OWNER","目覚まし時計を使わない生活をしたいです。","I want to live without an alarm clock.","我想過不用鬧鐘的生活。","朝自然に","あさしぜんに","","","I arrange things so that I wake up naturally in the morning.","讓自己早上自然醒來。","Owner example (V290 目が覚める): an arrangement of waking."],
 ["V320P018","V006376","youNiSuruNegative","","OWNER","赤ちゃんがやっと寝ました。","The baby has finally fallen asleep.","寶寶終於睡著了。","赤ちゃんの","あかちゃんの","","","I make sure the baby doesn't wake up.","不讓寶寶醒來。","Owner example (V290 目が覚める): prevention of waking."],
 ["V320P019","V006410","saichuuNi","","OWNER","工場で、新しい機械を初めて動かしました。","At the factory we ran a new machine for the first time.","我們在工廠第一次啟動新機器。","試運転の","しうんてんの","電話が鳴った","でんわがなった","The phone rang while I was watching the trial run.","我在觀察試運轉情形的時候，電話響了。","Owner example (V290 様子を見る): a bounded monitoring activity."],
 ["V320P020","V006305","tameNi","","OWNER","冬の旅行の荷物を準備しています。","I am packing for a winter trip.","我在整理冬季旅行的行李。","鼻を","はなを","ティッシュを用意する","ティッシュをよういする","I get tissues ready for blowing my nose.","準備好面紙擤鼻涕用。","Owner example (V290 かむ): 鼻を in every item keeps the nose-blowing sense."],
 ["V320P021","V006305","youNiSuru","","OWNER","子どもに、ティッシュの使い方を教えています。","I am teaching my child how to use tissues.","我在教孩子怎麼用面紙。","必要なときは鼻を","ひつようなときははなを","","","I make a point of blowing my nose when I need to.","需要的時候就擤鼻涕。","Owner example (V290 かむ)."],
 ["V320P022","V006305","youNiSuruNegative","","OWNER","寒い日が続いて、ティッシュをよく使います。","It has been cold for days, and I use a lot of tissues.","連日寒冷，我常常用面紙。","強く鼻を","つよくはなを","","","I try not to blow my nose too hard.","盡量不要太用力擤鼻涕。","Owner example (V290 かむ)."],
 ["V320P023","V006305","deliberate","TEMIRU","OWNER","鼻がつまって、声が変です。","My nose is blocked and my voice sounds strange.","鼻子塞住，聲音怪怪的。","鼻を","はなを","","","I try blowing my nose.","試著擤一下鼻涕。","Owner example (V290 かむ): てみる."],
 ["V320P024","V006305","causativeRequest","","CLAUDE","会議の途中で、鼻水が出てきました。","My nose started running in the middle of a meeting.","開會中途開始流鼻水。","すみません、ちょっと鼻を","すみません、ちょっとはなを","","","Excuse me, please let me blow my nose for a moment.","不好意思，請讓我擤一下鼻涕。","The owner's note gives no causative example. Claude drafts a request for permission, the usual use of 使役Vてください; 鼻を keeps the nose-blowing sense."],
 ["V320P025","V006305","tabiNi","","OWNER_FRAGMENT","机の横に、小さいごみ箱を置いています。","I keep a small bin beside my desk.","我在桌子旁邊放了一個小垃圾桶。","鼻を","はなを","、ティッシュをごみ箱に捨てる","、ティッシュをごみばこにすてる","Every time I blow my nose, I throw the tissue in the bin.","每次擤完鼻涕，我都把面紙丟進垃圾桶。","The owner's note gives 鼻をかむたびに; Claude completes the sentence."],
 ["V320P026","V006305","saichuuNi","","OWNER_FRAGMENT","寒い部屋で、仕事をしていました。","I was working in a cold room.","我在寒冷的房間裡工作。","鼻を","はなを","、電話が鳴った","、でんわがなった","The phone rang while I was blowing my nose.","我正在擤鼻涕的時候，電話響了。","The owner's note gives 鼻をかんでいる最中に; Claude completes the sentence."],
 ["V320P027","V006305","uchiNi","","OWNER_FRAGMENT","朝から鼻水が止まりませんでした。","My nose had been running since the morning.","從早上開始鼻水就流個不停。","何度も鼻を","なんどもはなを","、ティッシュがなくなった","、ティッシュがなくなった","After blowing my nose again and again, I ran out of tissues.","擤了好幾次鼻涕，面紙就用完了。","The owner's note gives 何度も鼻をかんでいるうちに; Claude completes the sentence."],
 ["V320P028","V006463","tabiNi","","OWNER","遠く離れて住む二人は、ときどき空港で再会しました。","The two, who live far apart, sometimes met again at the airport.","住得很遠的兩個人，有時會在機場重逢。","二人は","ふたりは","安心した","あんしんした","Every time the two hugged, they felt relieved.","兩個人每次擁抱，都感到很安心。","Owner example (V300 抱き合う): an explicit reciprocal subject."],
 ["V320P029","V006463","saichuuNi","","OWNER","卒業式のあと、二人は再会を喜んでいました。","After the graduation ceremony, the two were delighted to see each other again.","畢業典禮後，兩個人為重逢感到高興。","二人が","ふたりが","友人が現れた","ゆうじんがあらわれた","A friend appeared while the two were hugging.","兩個人正在擁抱的時候，朋友出現了。","Owner example (V300 抱き合う)."],
 ["V320P030","V006467","youNiSuru","","OWNER","先生は、子どもたちにもっと外で遊んでほしいと思っています。","The teacher wants the children to play outside more.","老師希望孩子們多到戶外玩。","子どもたちが休み時間に外で","こどもたちがやすみじかんにそとで","","","The teacher makes sure the children run around outside during break.","老師讓孩子們下課時間到外面跑來跑去。","Owner example (V300 走り回る): a safe, purposeful context."],
 ["V320P031","V006467","deliberate","TEMIRU","OWNER","新しい町に引っ越して、近くに大きな公園を見つけました。","I moved to a new town and found a big park nearby.","我搬到新城鎮，在附近發現了一座大公園。","広い公園を","ひろいこうえんを","","","I try running around the big park.","試著在寬廣的公園裡跑一跑。","Owner example (V300 走り回る): てみる."],
 ["V320P032","V006467","causativeRequest","","CLAUDE","公園の管理人に、子どもたちが遊べる場所を聞きました。","I asked the park keeper where the children could play.","我向公園管理員詢問孩子們可以玩的地方。","子どもたちを、この広場で自由に","こどもたちを、このひろばでじゆうに","","","Please let the children run around freely in this square.","請讓孩子們在這個廣場自由地跑來跑去。","The owner's note gives no causative example. Claude drafts a request for permission on behalf of others (Nを使役Vてください) in a safe outdoor context."],
 ["V320P033","V006467","tabiNi","","OWNER","家の庭で、子どもと犬がよく遊びます。","A child and a dog often play in our garden.","孩子和狗常在家裡的院子玩。","子どもが庭を","こどもがにわを","、犬もついていく","、いぬもついていく","Every time the child runs around the garden, the dog follows.","每次孩子在院子裡跑來跑去，狗也會跟著跑。","Owner example (V300 走り回る): a repeated action."],
 ["V320P034","V006469","youNiSuruNegative","","OWNER","試験では、読む時間が足りなくなることが多いです。","In exams I often run short of reading time.","考試時我常常閱讀時間不夠。","読解練習では、同じ箇所を何度も","どっかいれんしゅうでは、おなじかしょをなんども","","","In reading practice, I try not to reread the same part many times.","做閱讀練習時，盡量不反覆重讀同一個地方。","Owner example (V300 読み返す): avoiding rereading as a deliberate aim."],
 ["V320P035","V006482","youNiSuru","","OWNER","風の実験で、送風機の向きを調整します。","In a wind experiment, I adjust the direction of the fan.","在風的實驗中，我調整送風機的方向。","紙が","かみが","","","I set it up so the paper gets blown away.","讓紙被吹走。","Owner example (V300 吹き飛ぶ: 紙が吹き飛ぶようにする with the wind-experiment context, which the context line gives)."],
 ["V320P036","V006482","tabiNi","","OWNER","海辺は、一日中風が強かったです。","It was windy all day at the seaside.","海邊一整天風都很大。","帽子が","ぼうしが","拾いに行った","ひろいにいった","Every time my hat blew off, I went to pick it up.","每次帽子被吹走，我都去撿回來。","Owner example (V300 吹き飛ぶ): repetition established."],
 ["V320P037","V006488","tabiNi","","OWNER","事務所のコピー機が古くなりました。","The office copier has got old.","辦公室的影印機變舊了。","紙がコピー機に","かみがコピーきに","、作業が止まる","、さぎょうがとまる","Every time paper gets jammed in the copier, work stops.","每次紙卡在影印機裡，工作就停下來。","Owner example (V300 挟まる): a recurring event."],
 ["V320P038","V006490","youNiSuruNegative","","OWNER","学校の廊下に、ガムが落ちていました。","There was gum on the floor of the school corridor.","學校走廊上有口香糖。","ガムを床に","ガムをゆかに","","","We make a point of not spitting gum onto the floor.","大家注意不把口香糖吐在地上。","Owner example (V300 吐き出す)."],
 ["V320P039","V006490","tabiNi","","OWNER","冬の朝、外を歩いています。","I am walking outside on a winter morning.","冬天早上，我在外面走路。","寒い日に息を","さむいひにいきを","、白い息が見える","、しろいいきがみえる","On cold days, every time I breathe out, I can see my white breath.","寒冷的日子，每次吐氣都看得到白色的氣息。","Owner example (V300 吐き出す): breathing out, not vomiting."],
 ["V320P040","V006490","saichuuNi","","OWNER","工場で、古い機械を動かしていました。","An old machine was running at the factory.","工廠裡，一台舊機器正在運轉。","機械が煙を","きかいがけむりを","停止した","ていしした","The machine stopped while it was giving off smoke.","機器正在冒煙的時候停了下來。","Owner example (V300 吐き出す): emission by a machine."],
 ["V320P041","V006490","uchiNi","","OWNER","発表の前に、とても緊張していました。","I was very nervous before my presentation.","報告前我非常緊張。","ゆっくり息を","ゆっくりいきを","、気持ちが落ち着いた","、きもちがおちついた","As I slowly breathed out, I calmed down.","慢慢吐氣的時候，心情就平靜下來了。","Owner example (V300 吐き出す)."],
 ["V320P042","V006495","youNiSuru","","OWNER","引っ越しの荷物を、できるだけ少なくしたいです。","I want to keep my moving boxes to a minimum.","我想盡量減少搬家的行李。","荷物を一つの箱に","にもつをひとつのはこに","","","I try to pack things into a single box.","盡量把東西塞進一個箱子裡。","Owner example (V300 詰め込む): a bounded packing context."],
 ["V320P043","V006495","tabiNi","","OWNER","旅行の前の夜、スーツケースに荷物を入れています。","The night before a trip, I am packing my suitcase.","旅行前一晚，我在把行李裝進行李箱。","服を","ふくを","、スーツケースが重くなる","、スーツケースがおもくなる","Every time I stuff in more clothes, the suitcase gets heavier.","每塞進一件衣服，行李箱就變得更重。","Owner example (V300 詰め込む): a repeated action."],
 ["V320P044","V006495","uchiNi","","OWNER","旅行に持っていく服を、全部ケースに入れようとしました。","I tried to put all the clothes for the trip into the case.","我想把旅行要帶的衣服全部放進行李箱。","服を","ふくを","、ケースがいっぱいになった","、ケースがいっぱいになった","While I was stuffing in clothes, the case filled up.","塞著塞著，行李箱就滿了。","Owner example (V300 詰め込む)."],
 ["V320P045","V006510","tameNi","","OWNER","会社の今年の目標が決まりました。","The company's target for this year has been set.","公司今年的目標已經決定了。","去年の売上を","きょねんのうりあげを","、新商品を開発する","、しんしょうひんをかいはつする","To exceed last year's sales, we will develop new products.","為了超越去年的營業額，要開發新商品。","Owner example (V300 上回る): a purposeful goal with an explicit metric."],
 ["V320P046","V006510","youNiSuru","","OWNER","店長として、店の計画を立てています。","As store manager, I am making plans for the shop.","身為店長，我在擬定店裡的計畫。","今年の売上が去年の売上を","ことしのうりあげがきょねんのうりあげを","","","I work to make this year's sales exceed last year's.","設法讓今年的營業額超過去年。","Owner example (V300 上回る): arranging an outcome."],
 ["V320P047","V006510","tabiNi","","OWNER","毎週、マラソンの練習でタイムを計っていました。","Every week I timed myself in marathon training.","我每週練習馬拉松時都會計時。","自己記録を","じこきろくを","自信がついた","じしんがついた","Every time I beat my personal best, I gained confidence.","每次超越自己的紀錄，就更有自信。","Owner example (V300 上回る): repeated surpassing."],
 ["V320P048","V006516","tameNi","","OWNER","この町では、大雨のときに停電することがあります。","In this town, power cuts sometimes happen in heavy rain.","這個城鎮下大雨時有時會停電。","近所の人と","きんじょのひとと","、普段から連絡を取っておく","、ふだんかられんらくをとっておく","To help each other out with the neighbours, we keep in touch regularly.","為了和鄰居互相幫助，平時就保持聯絡。","Owner example (V300 助け合う): explicit reciprocal participants."],
 ["V320P049","V006516","youNiSuru","","OWNER","新しいチームで、大きな仕事を始めました。","Our new team has started a big project.","我們的新團隊開始了一項大工作。","互いに","たがいに","","","We make a point of helping one another.","大家盡量互相幫忙。","Owner example (V300 助け合う)."],
 ["V320P050","V006516","uchiNi","","OWNER","一年間、同じチームで働きました。","I worked in the same team for a year.","我在同一個團隊工作了一年。","仲間と","なかまと","、信頼が深まった","、しんらいがふかまった","As we helped one another, our trust deepened.","和夥伴們互相幫忙的過程中，彼此的信任加深了。","Owner example (V300 助け合う)."],
 ["V320P051","V006522","youNiSuruNegative","","OWNER","届いた書類の一部を、会社に返します。","I am returning some of the documents I received to the company.","我要把收到的部分文件寄回公司。","必要な書類まで","ひつようなしょるいまで","","","I make sure not to send back the documents I need as well.","注意不要連需要的文件也寄回去。","Owner example (V300 送り返す)."],
 ["V320P052","V006522","tabiNi","","OWNER","ネットで買った服のサイズが、よく合いません。","Clothes I buy online often don't fit.","我在網路上買的衣服常常尺寸不合。","商品を","しょうひんを","送料がかかる","そうりょうがかかる","Every time I send an item back, I have to pay postage.","每次把商品寄回去都要付運費。","Owner example (V300 送り返す)."],
 ["V320P053","V006522","saichuuNi","","OWNER","工場から届いた部品に、不良品がたくさんありました。","Many of the parts from the factory were defective.","工廠送來的零件裡有很多瑕疵品。","不良品を一つずつ","ふりょうひんをひとつずつ","電話が鳴った","でんわがなった","The phone rang while I was sending the defective items back one by one.","我正在把瑕疵品一個一個寄回去的時候，電話響了。","Owner example (V300 送り返す): an ongoing batch return."],
 ["V320P054","V006522","uchiNi","","OWNER","ネットで買い物をすると、よく返品します。","When I shop online, I often return things.","我在網路上購物時常常退貨。","何度も商品を","なんどもしょうひんを","手続きに慣れた","てつづきになれた","After sending items back many times, I got used to the procedure.","退了好幾次貨之後，我就熟悉手續了。","Owner example (V300 送り返す): a recurring return process."],
 ["V320P055","V006539","youNiSuru","","OWNER","このドレッシングは、使う前に混ぜる必要があります。","This dressing needs mixing before use.","這種沙拉醬使用前需要搖勻。","瓶を軽く","びんをかるく","","","I make a point of shaking the bottle gently.","記得輕輕搖一搖瓶子。","Owner example (V300 ゆする): a benign object."],
 ["V320P056","V006539","tabiNi","","OWNER","秋の公園で、子どもが木の枝で遊んでいます。","In an autumn park, a child is playing with a tree branch.","秋天的公園裡，孩子在玩樹枝。","枝を","えだを","葉が落ちる","はがおちる","Every time the branch is shaken, leaves fall.","每次搖樹枝，葉子就會掉下來。","Owner example (V300 ゆする)."],
 ["V320P057","V006539","saichuuNi","","OWNER","庭の木から、実を落とそうとしていました。","I was trying to shake fruit down from a tree in the garden.","我想把院子裡樹上的果實搖下來。","枝を","えだを","雨が降り始めた","あめがふりはじめた","It began to rain while I was shaking the branch.","我正在搖樹枝的時候，開始下雨了。","Owner example (V300 ゆする)."],
 ["V320P058","V006612","youNiSuruNegative","","OWNER","窓口で、大切な書類を渡す仕事をしています。","My job is handing over important documents at a counter.","我的工作是在櫃台交付重要文件。","書類を本人以外には","しょるいをほんにんいがいには","","","I make sure not to hand the documents to anyone but the person concerned.","注意不把文件交給本人以外的人。","Owner example (V310 手渡す): a restriction on recipients."],
 ["V320P059","V006616","youNiSuruNegative","","OWNER","調査に、予定より多くのお金がかかっています。","The survey is costing more than planned.","調查花費比預定的還多。","予算の都合だけで調査を","よさんのつごうだけでちょうさを","","","We make sure not to end the survey just because of the budget.","注意不要只因為預算的關係就中止調查。","Owner example (V310 打ち切る): a prevention context."],
 ["V320P060","V006638","deliberate","KOTONISURU","OWNER","ネットで買った商品の代金を払います。","I am paying for something I bought online.","我要付網路上買的商品的貨款。","代金を銀行口座に","だいきんをぎんこうこうざに","","","I decide to pay the money into the bank account.","決定把貨款匯到銀行帳戶。","Owner example (V310 振り込む): ことにする, a money-transfer sense with a clear destination."],
 ["V320P061","V006638","causativeRequest","","CLAUDE","店の人に、代金の払い方を聞かれました。","The shop asked me how I would pay.","店家問我要怎麼付款。","代金は来週","だいきんはらいしゅう","","","Please allow me to transfer the payment next week.","貨款請讓我下週再匯。","The owner's note gives no causative example. Claude drafts a polite request for permission about a transfer, a common business use of 使役Vてください."],
 ["V320P062","V006646","tameNi","","OWNER","子どもの誕生日パーティーの準備をしています。","I am getting ready for a child's birthday party.","我在準備孩子的生日派對。","風船を","ふうせんを","空気入れを使う","くうきいれをつかう","To blow up the balloons, I use a pump.","為了把氣球吹起來，我用打氣筒。","Owner example (V310 膨らます): an explicit inflation object."],
 ["V320P063","V006646","youNiSuru","","OWNER","パーティーで使う風船が、百個もあります。","There are as many as a hundred balloons for the party.","派對要用的氣球多達一百個。","空気入れで風船を","くうきいれでふうせんを","","","I make a point of blowing up the balloons with a pump.","改用打氣筒來吹氣球。","Owner example (V310 膨らます)."],
 ["V320P064","V006646","passive","PAST","OWNER","イベント会場に、たくさんの風船が飾られていました。","Lots of balloons decorated the event hall.","活動會場裝飾著許多氣球。","風船はスタッフによって一つずつ","ふうせんはスタッフによってひとつずつ","","","The balloons were blown up one by one by the staff.","氣球由工作人員一個一個吹起來。","Owner example (V310 膨らます): a direct passive with a clear patient and agent; the target is the passive in the past."],
 ["V320P065","V006646","tabiNi","","OWNER","空気入れがないので、口で風船に空気を入れます。","I have no pump, so I blow air into the balloons by mouth.","因為沒有打氣筒，我用嘴巴吹氣球。","風船を","ふうせんを","頬が痛くなる","ほおがいたくなる","Every time I blow up a balloon, my cheeks start to hurt.","每次吹氣球，臉頰都會痛。","Owner example (V310 膨らます)."],
 ["V320P066","V006646","uchiNi","","OWNER","空気入れが壊れていたので、口で風船に空気を入れました。","The pump was broken, so I blew air into the balloons by mouth.","打氣筒壞了，所以我用嘴巴吹氣球。","風船を","ふうせんを","頬が痛くなった","ほおがいたくなった","While I was blowing up balloons, my cheeks started to hurt.","吹著吹著氣球，臉頰就痛了起來。","Owner example (V310 膨らます)."],
 ["V320P067","V006695","tabiNi","","OWNER","セールの日はいつも、店に着くのが遅くなります。","On sale days I always get to the shop late.","特賣會那天，我總是很晚才到店裡。","","","悔しい思いをする","くやしいおもいをする","Every time I get off to a late start, I feel frustrated.","每次慢了一步，都覺得很不甘心。","Owner example (V310 出遅れる): an explicit repeated missed-start context."],
 ["V320P068","V006696","tabiNi","","OWNER","クラスのオンライン掲示板を使っています。","We use an online message board for our class.","我們使用班級的線上留言板。","掲示板に","けいじばんに","通知が届く","つうちがとどく","Every time someone posts on the board, a notification arrives.","每次有人在留言板上留言，就會收到通知。","Owner example (V310 書き込む): posting online."],
 ["V320P069","V006696","uchiNi","","OWNER","その日は、いやなことがありました。","Something unpleasant happened that day.","那天發生了不愉快的事。","日記に出来事を","にっきにできごとを","気持ちが落ち着いた","きもちがおちついた","As I wrote the day's events in my diary, I calmed down.","在日記裡寫下發生的事情時，心情就平靜下來了。","Owner example (V310 書き込む): writing in a notebook."],
 ["V320P070","V006729","youNiSuruNegative","","OWNER","引っ越し会社で働いています。","I work for a moving company.","我在搬家公司工作。","規定以上の荷物をトラックに","きていいじょうのにもつをトラックに","","","We make sure not to load more than the permitted amount onto the truck.","注意不要把超過規定的行李裝上卡車。","Owner example (V310 積み込む)."],
 ["V320P071","V006729","tabiNi","","OWNER","倉庫から、毎日トラックで荷物を運んでいます。","Every day we carry goods from the warehouse by truck.","我們每天用卡車從倉庫運送貨物。","荷物を","にもつを","個数を確認する","こすうをかくにんする","Every time we load goods, we check the number of items.","每次裝貨都會確認件數。","Owner example (V310 積み込む)."],
 ["V320P072","V006729","uchiNi","","OWNER","引っ越しの日、朝から荷物をトラックに運びました。","On moving day, we carried boxes to the truck from the morning.","搬家那天，我們從早上開始把行李搬上卡車。","荷物を","にもつを","日が暮れた","ひがくれた","While we were loading the boxes, the sun went down.","裝著裝著行李，天就黑了。","Owner example (V310 積み込む)."]
].map(Object.freeze));
const SOURCES=Object.freeze(['OWNER','OWNER_FRAGMENT','CLAUDE']);
// The CONTEXT pairs [table, Master ID, verb, flag] in table order, and the owner's latest note for each verb.
let P=null;
function pairs(){
 if(P)return P;const out=[],notes=new Map();
 for(const [t,file] of Object.entries(TABLES)){const m=require(file),rs=m.rows();
  const st=fs.existsSync(m.STORE)?JSON.parse(fs.readFileSync(m.STORE,'utf8')).decisions:[];
  for(const [verb,flags] of m.OWNER_CONTEXT){const r=rs.find(x=>x.verb===verb);if(!r)throw new Error(t+': no row for '+verb);
   const d=st.filter(x=>x.masterId===r.masterId).at(-1);notes.set(r.masterId,d?d.ownerNote:'');
   for(const f of flags)out.push(Object.freeze({table:t,masterId:r.masterId,verb,flag:f}));}}
 return P=Object.freeze({list:Object.freeze(out),notes});
}
let M=null;
function master(){return M||(M=new Map(require('./master-vocabulary.js').entries.map(e=>[e.id,e])));}
function build(it){
 const v=master().get(it.masterId);if(!v)throw new Error(it.id+': '+it.masterId+' is not in Master');
 const k=kindOf(it.flag,it.variant);if(!k)throw new Error(it.id+': no pattern for '+it.flag+(it.variant?':'+it.variant:''));
 const f=require('../conjugation-engine.js').generate(v).find(x=>x.id===k.cf);
 if(!f||f.applicability==='not-applicable')throw new Error(it.id+': '+k.cf+' unavailable for '+v.japanese);
 const r=f.reading==null?f.surface:f.reading,end=k.end||(s=>s),surface=end(f.surface),reading=end(r);
 return {japanese:it.preJa+surface+k.link+it.postJa,reading:it.preKana+reading+(k.linkKana||k.link)+it.postKana,target:surface+k.link,
  patternId:k.patternId,inputFormId:k.cf,headword:v.japanese,kana:v.kana};
}
let cache=null;
function rows(){
 if(cache)return cache;const {list}=pairs();
 cache=Object.freeze(ITEMS.map(([id,masterId,flag,variant,source,ctxJa,ctxEn,ctxZh,preJa,preKana,postJa,postKana,en,zh,reason])=>{
  if(!SOURCES.includes(source))throw new Error(id+': unknown source '+source);
  const p=list.find(x=>x.masterId===masterId&&x.flag===flag);if(!p)throw new Error(id+': '+masterId+' '+flag+' is not a CONTEXT pair');
  const it={id,table:p.table,masterId,verb:p.verb,flag,variant,source,ctxJa,ctxEn,ctxZh,preJa,preKana,postJa,postKana,en,zh,reason},b=build(it);
  return Object.freeze({...it,patternId:b.patternId,japanese:b.japanese,reading:b.reading,target:b.target,inputFormId:b.inputFormId,headword:b.headword,kana:b.kana});
 }));
 return cache;
}
// What the owner's note must contain verbatim: the whole sentence (OWNER) or the sentence up to the link (OWNER_FRAGMENT).
function ownerText(r){return r.source==='OWNER'?r.japanese:r.source==='OWNER_FRAGMENT'?r.preJa+r.target:null;}
const SOURCE_LABEL=Object.freeze({OWNER:'owner example (verbatim)',OWNER_FRAGMENT:'owner phrase, completed by Claude',CLAUDE:'drafted by Claude (no owner example)'});
// Owner decisions 2026-12-22 on V320-PAIR-SHEET-001 and 002: 71 ACCEPT and 1 REJECT (V320P014 思いやる causative request:
// the cell stays CONTEXT and is not drilled), each with a note. Corrections are applied as given (binding notes); a changed
// sentence is rebuilt from the Conjugation Engine and must equal the owner's sentence_ja and sentence_kana. Notes "with
// clarification" (P001, P004, P007, P008, P064) confirm the item as a curated one; the other notes confirm it as drafted.
const C=(ctxJa,ctxEn,ctxZh)=>({ctxJa,ctxEn,ctxZh});
const CHANGED_ROWS={
 V320P009:[{ctxEn:'I will put name labels on the boxes.',ctxZh:'我要在箱子上貼姓名標籤。'},'001#9'],
 V320P021:[C('鼻がつまることがよくあります。','My nose often gets blocked.','我常常鼻塞。'),'001#21'],
 V320P037:[{preJa:'紙がコピー機のローラーに',preKana:'かみがコピーきのローラーに',en:'Every time paper gets caught in the copier\'s rollers, work stops.',zh:'每次紙張夾在影印機的滾輪裡，工作就會停下來。'},'002#1'],
 V320P039:[{zh:'天氣寒冷時，每次吐氣都看得見白霧。'},'002#3'],
 V320P042:[C('引っ越しで使う段ボール箱の数を、できるだけ減らしたいです。','I want to keep the number of moving boxes to a minimum.','我想盡量減少搬家使用的紙箱數量。'),'002#6'],
 V320P043:[{zh:'每多塞一些衣服，行李箱就會變得更重。'},'002#7'],
 V320P047:[C('毎週、走り幅跳びの練習で跳んだ距離を記録していました。','Every week I recorded my jump distance during long-jump training.','我每週練習跳遠時都會記錄跳出的距離。'),'002#11'],
 V320P063:[{zh:'我會盡量用打氣筒幫氣球充氣。'},'002#27'],
 V320P066:[{zh:'吹氣球吹著吹著，臉頰就開始痛了。'},'002#30'],
 V320P067:[{ctxZh:'每逢特賣日，我總是很晚才到店裡。'},'002#31'],
 V320P068:[{en:'Every time we post on the message board, a notification arrives.',zh:'每次我們在留言板上發文，就會收到通知。'},'002#32'],
 V320P070:[{preJa:'規定の積載量を超えて荷物をトラックに',preKana:'きていのせきさいりょうをこえてにもつをトラックに',en:'We make sure not to load goods onto the truck beyond the permitted load limit.',zh:'注意裝上卡車的貨物不要超過規定的載重上限。'},'002#34']};
const OWNER_SENTENCE=Object.freeze({
 V320P037:['紙がコピー機のローラーに挟まるたびに、作業が止まる','かみがコピーきのローラーにはさまるたびに、さぎょうがとまる'],
 V320P070:['規定の積載量を超えて荷物をトラックに積み込まないようにする','きていのせきさいりょうをこえてにもつをトラックにつみこまないようにする']});
const CHANGED=Object.freeze(CHANGED_ROWS);
let DISP=null;
function DISPOSITIONS(){
 if(DISP)return DISP;const all=rows(),changed={};
 for(const [id,[ch,ref]] of Object.entries(CHANGED_ROWS)){const r=all.find(x=>x.id===id);if(!r)throw new Error('No item '+id);
  const b=build({...r,...ch});if(OWNER_SENTENCE[id]&&(b.japanese!==OWNER_SENTENCE[id][0]||b.reading!==OWNER_SENTENCE[id][1]))throw new Error(id+' does not rebuild to the owner\'s sentence');
  if(!OWNER_SENTENCE[id]&&b.japanese!==r.japanese)throw new Error(id+': sentence changed without an owner sentence');
  changed[id]={kind:'REVISED',row:{...ch,japanese:b.japanese,reading:b.reading},note:'V320-PAIR-SHEET-'+ref+': owner wording applied as given.'};}
 return DISP=table.inSheetOrder(all,r=>r.id,[['V320-PAIR-SHEET-001',0,36],['V320-PAIR-SHEET-002',36,36]],changed);
}
const sheet=table.create({name:'pair',schema:'V320-OWNER-PAIR-DECISIONS-1',sheetPrefix:'V320-PAIR-SHEET',store:path.join(__dirname,'v320-owner-pair-decisions.json'),
 key:r=>r.id,snap:r=>[r.masterId,r.flag,r.variant,r.source,r.ctxJa,r.ctxEn,r.ctxZh,r.preJa,r.preKana,r.postJa,r.postKana,r.en,r.zh],rows,dispositions:DISPOSITIONS,
 columns:[['item_id',r=>r.id],['limits_table',r=>r.table],['verb',r=>r.headword+'【'+r.kana+'】 '+r.masterId],['context_flag',r=>r.flag],
  ['pattern_id',r=>r.patternId],['pattern',r=>require('../grammar-patterns.js').getById(r.patternId).patternJa],['sentence_source',r=>SOURCE_LABEL[r.source]],
  ['context_ja',r=>r.ctxJa],['context_en',r=>r.ctxEn],['context_zh_tw',r=>r.ctxZh],['target',r=>r.target],
  ['sentence_ja',r=>r.japanese],['sentence_kana',r=>r.reading],['en',r=>r.en],['zh_tw',r=>r.zh],['claude_reason',r=>r.reason]]});
module.exports=Object.freeze({...sheet,ITEMS,KIND,SOURCES,CHANGED,OWNER_SENTENCE,DISPOSITIONS,drafter,pairs,rows,build,ownerText});
