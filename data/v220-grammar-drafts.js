'use strict';
// v2.20 F22-005 — AI-drafted (Claude, claude-opus-5-5, 2026-12-09) teaching content for the 24 N5/N4 patterns that had
// no explanation: GP000007–013, GP000015–020, GP000022, GP000023, GP000026–034. One explanation per pattern (it becomes
// the pattern's Help topic HT000084–HT000107 and its Rule Explanation) and three examples per pattern (OD-6): owner-ratified
// Core Examples that the pattern's rule detects come first (`coreRefs`), and new grammar example sentences (SG000037
// onward) fill the rest. Core Examples were chosen by hand among the rule's matches; false matches of the existing rules
// were left out, not fixed (AC-F22-005-03): だらし無い and 見当たらない (～たら), 落として (～として), もう一度 and
// もう少し (もう～ました), あまりに (あまり～ません). Known miss: the そんなに～ない rule finds only a sentence-final ない or
// ありません, not ～くないです, so SG000045 uses the plain form.
// Nothing here is learner-facing until the owner ACCEPTs it on a V220-GRAMMAR-SHEET (web/data/v220-grammar-review.js).
// Example words: [headword, Master ID]; words outside Master would be listed in `outside` (none are needed).
const DRAFTER='Claude (claude-opus-5-5), AI-drafted';
const P=(gpId,helpId,key,titleJa,titleZhTW,titleEn,summaryZhTW,summaryEn,refs,coreRefs,examples=[])=>({gpId,helpId,key,titleJa,titleZhTW,titleEn,
 summaryZhTW,summaryEn,cfRefs:refs.cf||[],afRefs:refs.af||[],coreRefs,examples});
const X=(japanese,kana,en,zhTW,words,outside=[])=>({japanese,kana,en,zhTW,words,outside});
const PATTERNS=[
 P('GP000007','HT000084','amariNegativePattern','あまり～ません','「あまり～ません」：不太～','あまり～ません: not very ~',
  '「あまり＋否定」表示「不太～」「不怎麼～」，用來減弱否定的程度。動詞用「ません」或「ない」（あまり飲みません），形容詞用否定形（あまり高くない、あまり静かではありません）。接肯定句時意思不同：「あまりに（も）～」表示「太過～」（あまりに高くて買えなかった）。',
  'あまり + a negative predicate means "not very ~" or "not much": it softens the negative. Verbs take ません or ない (あまり飲みません); adjectives take their negative form (あまり高くない, あまり静かではありません). With a positive predicate the meaning changes: あまりに（も）～ means "too ~" (あまりに高くて買えなかった).',
  {cf:['CF003','CF004'],af:['AF003','AF004']},['S000079','S002498','S002641']),
 P('GP000008','HT000085','mouCompleted','もう～ました','「もう～ました」：已經～了','もう～ました: already did ~',
  '「もう＋過去形」表示動作「已經～了」（もう昼ご飯を食べました）。回答「もう～ましたか」時，肯定說「はい、もう～ました」，否定說「いいえ、まだです」或「まだ～ていません」。注意「もう一度」（再一次）、「もう少し」（再一點）裡的「もう」意思是「再」，不是「已經」。',
  'もう + the past form means "already did ~" (もう昼ご飯を食べました). To answer もう～ましたか, say はい、もう～ました, or for "no", いいえ、まだです or まだ～ていません. In もう一度 ("once more") and もう少し ("a little more"), もう means "more", not "already".',
  {cf:['CF005','CF006']},['S000081','S001124','S001140']),
 P('GP000009','HT000086','madaNotYet','まだ～ていません','「まだ～ていません」：還沒～','まだ～ていません: have not ~ yet',
  '「まだ＋～ていません」表示「還沒～」：預期會發生的事到現在還沒發生（電車はまだ来ていません）。因為說的是現在的狀態，所以用「～ていない」，不用過去否定；「まだ食べませんでした」不自然。口語可以只說「まだです」。它和「もう～ました」是一組問答。',
  'まだ + ～ていません means "have not ~ yet": something expected has not happened up to now (電車はまだ来ていません). Because it describes the present state, Japanese uses ～ていない, not the past negative; まだ食べませんでした is unnatural. In conversation まだです alone is enough. It pairs with もう～ました in questions and answers.',
  {cf:['CF009']},['S000082','S002811'],[
  X('宿題はまだ終わっていません。','しゅくだいは まだ おわって いません。','My homework is not finished yet.','作業還沒寫完。',[['宿題'],['終わる']])]),
 P('GP000010','HT000087','keredomoContrastPattern','～けれども、～','「～けれども、～」：雖然～但是～','～けれども、～: although ~ / ~, but ...',
  '「～けれども、～」連接兩個子句，表示「雖然～但是～」（この部屋は小さいけれども、駅から近くて便利です）。前面用普通形或禮貌形都可以。口語常縮短成「けれど」「けど」；「が」意思相近，多用於書面和禮貌的說法。也可以放在句尾，讓語氣緩和（すみませんけど…）。',
  '～けれども、～ joins two clauses in contrast: "although ~" or "~, but ..." (この部屋は小さいけれども、駅から近くて便利です). The first clause may be plain or polite. In speech it is often shortened to けれど or けど; が has a similar meaning and is common in writing and polite speech. It can also end a sentence to soften what is said (すみませんけど…).',
  {},['S000090'],[
  X('この料理は辛いけれども、とてもおいしいです。','この りょうりは からいけれども、とても おいしいです。','This dish is spicy, but it is very tasty.','這道菜雖然很辣，但是非常好吃。',[['料理'],['辛い'],['とても'],['おいしい']]),
  X('雨が降っていたけれども、試合は続きました。','あめが ふって いたけれども、しあいは つづきました。','It was raining, but the game went on.','雖然在下雨，但比賽還是繼續進行。',[['雨'],['降る'],['試合'],['続く']])]),
 P('GP000011','HT000088','taAtoDePattern','Vた後で～','「Vた後で～」：做完～之後','Vた後で～: after doing ~',
  '「動詞た形＋後で」表示「做完～之後（再）～」（晩ご飯を食べた後で、テレビを見ます）。前面的動詞一定用た形，即使說的是未來的事。名詞用「Nの後で」（授業の後で）。和「～てから」相比，「後で」單純表示時間的先後；「てから」則強調先完成前一個動作，再接著做下一個。',
  'The た form + 後で means "after doing ~" (晩ご飯を食べた後で、テレビを見ます). The verb is always in the た form, even about the future. With a noun, use Nの後で (授業の後で). Compared with ～てから, 後で simply orders the two events in time, while てから stresses finishing the first action and then doing the next.',
  {cf:['CF005']},[],[
  X('晩ご飯を食べた後で、テレビを見ます。','ばんごはんを たべた あとで、テレビを みます。','After eating dinner, I watch TV.','吃完晚飯後，我看電視。',[['晩ご飯'],['食べる'],['テレビ'],['見る']]),
  X('授業が終わった後で、先生に質問しました。','じゅぎょうが おわった あとで、せんせいに しつもんしました。','After class ended, I asked the teacher a question.','下課之後，我去問了老師問題。',[['授業'],['終わる'],['先生'],['質問']]),
  X('仕事が終わった後で、友達と会う予定です。','しごとが おわった あとで、ともだちと あう よていです。','I plan to meet a friend after work is over.','工作結束後，我打算和朋友見面。',[['仕事'],['終わる'],['友達'],['会う'],['予定']])]),
 P('GP000012','HT000089','nounWoKudasai','Nをください','「Nをください」：請給我～','Nをください: please give me ~',
  '「名詞＋をください」用來向對方要東西，意思是「請給我～」「我要～」，常用於購物或點餐（水をください）。數量放在「を」後面、「ください」前面（りんごを一つください）。更客氣可以說「～をお願いします」。要請對方做某個動作時，則用「動詞て形＋ください」（參看「～てください」）。',
  'Noun + をください asks for something: "please give me ~" or "I\'d like ~", common in shops and restaurants (水をください). A quantity goes after を and before ください (りんごを一つください). ～をお願いします is more polite. To ask someone to do something, use the te-form + ください instead (see ～てください).',
  {},['S000518','S000549','S002465']),
 P('GP000013','HT000090','doushiteReasonQuestion','どうして～か','「どうして～か」：為什麼～？','どうして～か: why ~?',
  '「どうして～か」用來問原因，意思是「為什麼～？」（どうして今日は学校を休みますか）。口語常用「どうして～の？」或「どうして～んですか」，後者帶有想聽對方說明的語氣。「なぜ」意思相同但較正式，「なんで」較口語。回答時常用「～から」「～ので」。',
  'どうして～か asks for a reason: "why ~?" (どうして今日は学校を休みますか). In speech, どうして～の？ and どうして～んですか are common; the んですか form asks for an explanation. なぜ means the same but is more formal, and なんで is more casual. Answers often use ～から or ～ので.',
  {},['S000596'],[
  X('どうして日本語を勉強していますか。','どうして にほんごを べんきょうして いますか。','Why are you studying Japanese?','你為什麼在學日語？',[['日本語'],['勉強する']]),
  X('どうして昨日は来ませんでしたか。','どうして きのうは きませんでしたか。','Why didn\'t you come yesterday?','你昨天為什麼沒來？',[['昨日'],['来る']])]),
 P('GP000015','HT000091','tsumori','Vる／Vない＋つもりです','「～つもりです」：打算～','～つもりです: intend to ~',
  '「動詞辭書形＋つもりです」表示說話者的打算「打算～」（来年、日本へ留学するつもりです）；「ない形＋つもりです」表示「打算不～」（今日は出かけないつもりです）。它說的是已經有的計畫或決心。「～つもりはありません」是較強的否定：「根本沒打算～」。',
  'The dictionary form + つもりです states the speaker\'s intention: "I intend to ~" (来年、日本へ留学するつもりです); the ない form + つもりです means "I intend not to ~" (今日は出かけないつもりです). It describes a plan or decision already made. ～つもりはありません is a stronger denial: "I have no intention of ~".',
  {cf:['CF001','CF003']},['S000964','S002285','S002535']),
 P('GP000016','HT000092','teMiru','～てみます','「～てみます」：試著～','～てみます: try doing ~',
  '「動詞て形＋みる」表示「試著～」「～看看」：做某件事，看看結果如何（新しい方法を試してみます）。禮貌體是「てみます」，過去是「てみました」，「～てみたい」表示「想試試～」。這裡的「みる」寫成假名，不寫成「見る」。',
  'The te-form + みる means "try doing ~": doing something to see what it is like or how it turns out (新しい方法を試してみます). The polite form is てみます, the past てみました, and ～てみたい means "want to try ~". This みる is written in kana, not as 見る.',
  {cf:['CF009']},['S003483','S001906','S001853']),
 P('GP000017','HT000093','teKureru','～てくれる／～てくれます','「～てくれる」：（別人）為我做～','～てくれる: someone does ~ for me',
  '「動詞て形＋くれる」表示別人為說話者或說話者這一方做某事（店員は丁寧に説明してくれました）。接受動作的是「我」或我方的人，所以常省略「私に」。做事的人用「が」或「は」標示。反過來，我為別人做事用「～てあげる」，請別人為我做則用「～てもらう」。更尊敬的說法是「～てくださる」。',
  'The te-form + くれる says that someone does something for the speaker or the speaker\'s side (店員は丁寧に説明してくれました). The receiver is "me" or someone close to me, so 私に is often left out. The doer is marked with が or は. For doing something for someone else, use ～てあげる; for having someone do something for you, ～てもらう. ～てくださる is the respectful form.',
  {cf:['CF009']},['S000967','S001907','S002510']),
 P('GP000018','HT000094','sonnaniNegative','そんなに～ない／～ません','「そんなに～ない」：沒有那麼～','そんなに～ない: not that ~',
  '「そんなに＋否定」表示「沒有那麼～」「並不怎麼～」（このかばんはそんなに重くありません）。常用來回應對方的說法或預期，例如對方以為很貴，就回答「そんなに高くないですよ」。意思和「あまり～ない」相近，但「そんなに」帶有「沒有你想的那樣」的語氣。',
  'そんなに + a negative predicate means "not that ~" or "not so ~" (このかばんはそんなに重くありません). It often answers what someone has said or expected: to someone who thinks something is expensive, そんなに高くないですよ. It is close to あまり～ない, but そんなに suggests "not as much as you think".',
  {af:['AF003','AF004']},['S000918'],[
  X('この映画はそんなに長くない。','この えいがは そんなに ながくない。','This film is not that long.','這部電影沒有那麼長。',[['映画'],['長い']]),
  X('今日はそんなに寒くありません。','きょうは そんなに さむく ありません。','It is not that cold today.','今天沒有那麼冷。',[['今日'],['寒い']])]),
 P('GP000019','HT000095','nakanakaNegative','なかなか～ない／～ません','「なかなか～ない」：怎麼也不～','なかなか～ない: not easily ~',
  '「なかなか＋否定」表示「怎麼也不～」「不容易～」：努力或等待了，事情卻遲遲沒有實現（この問題はなかなか解けません）。注意「なかなか」接肯定句時，意思是「相當～」「挺～的」（なかなかおいしい）。',
  'なかなか + a negative predicate means "not easily ~" or "just won\'t ~": something does not happen despite effort or waiting (この問題はなかなか解けません). With a positive predicate, なかなか means "quite ~" or "rather ~" (なかなかおいしい).',
  {cf:['CF003','CF004']},['S000999','S002985'],[
  X('夜、なかなか眠れません。','よる、なかなか ねむれません。','At night I just can\'t get to sleep.','晚上怎麼也睡不著。',[['夜'],['眠る']])]),
 P('GP000020','HT000096','nounNiTsuite','Nについて','「Nについて」：關於～','Nについて: about ~',
  '「名詞＋について」表示「關於～」「針對～」，指出說話、思考或調查的主題（進路について先生に相談しました）。修飾名詞時用「Nについての＋名詞」（日本の歴史についての本）。較正式的文章也用「～に関して」。',
  'Noun + について means "about ~" or "on ~": it names the topic of speaking, thinking or research (進路について先生に相談しました). Before a noun it becomes Nについての + noun (日本の歴史についての本). In formal writing, ～に関して is also used.',
  {},['S000907','S002140','S002701']),
 P('GP000022','HT000097','baConditional','～ば','「～ば」：如果～（就）～','～ば: if ~',
  '「～ば」是假定條件「如果～（就）～」。五段動詞把語尾改成え段再加「ば」（急ぐ→急げば），一段動詞把「る」改成「れば」（見る→見れば），「する→すれば」「来る→来れば」；い形容詞用「～ければ」（安ければ），な形容詞和名詞用「～なら（ば）」。它著重「只要前件成立，後件就會成立」（急げば九時の電車に間に合います）。後句是請求或意志時，動作動詞一般改用「～たら」，但「ある」「いる」等狀態的詞可以用「ば」（時間があれば、手伝ってください）。',
  '～ば is the provisional conditional: "if ~ (then) ~". Godan verbs change the final sound to the え-row and add ば (急ぐ → 急げば), ichidan verbs change る to れば (見る → 見れば), する → すれば and 来る → 来れば; i-adjectives take ～ければ (安ければ), and な-adjectives and nouns take ～なら（ば）. It stresses that if the first part holds, the result follows (急げば九時の電車に間に合います). When the main clause is a request or intention, an action verb usually takes ～たら instead, but state words such as ある and いる can take ば (時間があれば、手伝ってください).',
  {cf:['CF016'],af:['AF012']},['S001090','S001114','S002224']),
 P('GP000023','HT000098','taraConditional','～たら','「～たら」：如果～／～之後','～たら: if ~ / when ~',
  '「～たら」由た形加「ら」構成（食べたら、高かったら、静かだったら），有兩個主要用法：一是條件「如果～」（雨が止んだら出かけましょう），二是確定的先後「～之後」「～的時候」（家に着いたら電話します）。後句可以是請求、意志或邀請，所以是日常會話中最常用的條件形。後句用過去式時，常表示「～之後，發現／發生了～」（薬を飲んだら痛みが消えました）。',
  '～たら is the た form + ら (食べたら, 高かったら, 静かだったら). It has two main uses: a condition, "if ~" (雨が止んだら出かけましょう), and a sequence, "when ~" or "once ~" (家に着いたら電話します). The main clause can be a request, intention or invitation, so it is the most common conditional in everyday conversation. With a past main clause it often means "when I did ~, (I found that) ~" (薬を飲んだら痛みが消えました).',
  {cf:['CF005'],af:['AF005']},['S001129','S003011','S003649']),
 P('GP000026','HT000099','teKaraTemporalSequence','～てから','「～てから」：～之後（再）～','～てから: after doing ~',
  '「動詞て形＋から」表示「～之後（再）～」：先完成前一個動作，再做下一個（顔を洗ってから朝ご飯を食べます）。它強調順序，所以常用於說明步驟或請求（火を消してから寝てください）。也可以表示「從～以來」（日本に来てから三年になります）。和「Vた後で」相比，「てから」把兩個動作連得更緊。注意普通形加「から」是表示原因（雨だから）。',
  'The te-form + から means "after doing ~, ...": finish the first action, then do the next (顔を洗ってから朝ご飯を食べます). It stresses the order, so it is common in instructions and requests (火を消してから寝てください). It can also mean "since ~" (日本に来てから三年になります). Compared with Vた後で, てから ties the two actions more closely. Do not confuse it with から after a plain form, which gives a reason (雨だから).',
  {cf:['CF009']},['S002041','S001033','S003098']),
 P('GP000027','HT000100','toshiteRoleCapacity','～として','「～として」：作為～','～として: as ~',
  '「名詞＋として」表示身分、立場、資格或用途「作為～」「以～身分」（先生の助手として働いています、暑さ対策として、水をたくさん飲みます）。修飾名詞時用「Nとしての＋名詞」（親としての責任）；加「は」「も」可以表示對比或追加（日本人としては珍しい）。',
  'Noun + として: a role, position, capacity or purpose, "as ~" (先生の助手として働いています, 暑さ対策として、水をたくさん飲みます). Before a noun it becomes Nとしての + noun (親としての責任); は or も can be added for contrast or addition (日本人としては珍しい).',
  {},['S003093','S002127','S002129']),
 P('GP000028','HT000101','toOmouThoughtQuotation','～と思う','「～と思う」：我想～／我認為～','～と思う: I think ~',
  '「普通形＋と思う」表示說話者的想法或判斷「我想～」「我認為～」（この方法が一番いいと思います）。名詞和な形容詞要加「だ」（親孝行は大切だと思います）。說第三人稱的想法時，常用「～と思っている」（彼は本気で医者になりたいと思っています）。「意向形＋と思う」表示「打算～」（来年留学しようと思います）。',
  'A plain-form clause + と思う gives the speaker\'s opinion or judgement: "I think ~" (この方法が一番いいと思います). Nouns and な-adjectives take だ (親孝行は大切だと思います). For a third person\'s thoughts, ～と思っている is usual (彼は本気で医者になりたいと思っています). The volitional + と思う means "I am thinking of doing ~" (来年留学しようと思います).',
  {cf:['CF001','CF014']},['S000154','S001742','S003461']),
 P('GP000029','HT000102','kotoNiSuruDecision','～ことにする','「～ことにする」：決定～','～ことにする: decide to ~',
  '「動詞辭書形／ない形＋ことにする」表示自己做出的決定「決定～」「決定不～」（家で猫を飼うことにしました、甘い物を食べないことにしました）。常用過去「ことにしました」報告已經做的決定；「ことにしている」表示自己定下、一直遵守的規矩（毎朝走ることにしています）。和「ことになる」不同：「ことになる」是由別人或情況決定的結果。',
  'The dictionary or ない form + ことにする states a decision the speaker makes: "decide to ~" or "decide not to ~" (家で猫を飼うことにしました, 甘い物を食べないことにしました). The past ことにしました reports a decision; ことにしている describes a rule one keeps (毎朝走ることにしています). Compare ことになる, where the outcome is decided by others or by circumstances.',
  {cf:['CF001','CF003']},['S001786','S001128','S000809']),
 P('GP000030','HT000103','hajimeruAspectualInchoative','～始める','「～始める」：開始～','～始める: begin to ~',
  '「動詞ます形語幹＋始める」表示動作或變化「開始～」（急に雨が降り始めました、桜の花が散り始めました）。「始める」本身照一段動詞變化（始めます、始めた）。表示結束的是「～終わる」（読み終わる），表示持續的是「～続ける」（話し続ける）。',
  'The masu stem + 始める means "begin to ~" or "start ~ing" (急に雨が降り始めました, 桜の花が散り始めました). 始める itself conjugates as an ichidan verb (始めます, 始めた). The matching forms for ending and continuing are ～終わる (読み終わる) and ～続ける (話し続ける).',
  {cf:['CF002']},['S001523','S001941','S002843']),
 P('GP000031','HT000104','temoDemoConcessive','～ても／～でも','「～ても／～でも」：即使～也～','～ても／～でも: even if ~',
  '「～ても」表示「即使～也～」：前面的條件成立，結果也不會改變（失敗しても、もう一度やってみます）。動詞用て形加「も」（読んでも），い形容詞用「～くても」（高くても），な形容詞和名詞用「～でも」（静かでも、雨でも）。和疑問詞一起用時表示「不管～都～」（何を食べても、おいしい）。',
  '～ても means "even if ~" or "even though ~": the result does not change even when the condition holds (失敗しても、もう一度やってみます). Verbs take the te-form + も (読んでも), i-adjectives ～くても (高くても), and な-adjectives and nouns ～でも (静かでも, 雨でも). With a question word it means "no matter ~" (何を食べても、おいしい).',
  {cf:['CF009'],af:['AF011']},['S000836','S003700','S002557']),
 P('GP000032','HT000105','karaToItteConcessiveRestriction','～からといって','「～からといって」：不能只因為～就…','～からといって: just because ~',
  '「普通形＋からといって」表示「不能只因為～就…」「雖說～，但…」：前面的理由不足以推出一般預期的結論（少し成功したからといって、人の前で威張るのはよくありません）。後句通常是否定或批評的說法，常用「～わけではない」「～とは限らない」「～てはいけない」。',
  'A plain-form clause + からといって means "just because ~ does not mean ...": the reason given is not enough for the conclusion one might expect (少し成功したからといって、人の前で威張るのはよくありません). The main clause is usually negative or critical, often with ～わけではない, ～とは限らない or ～てはいけない.',
  {},['S001238'],[
  X('高いからといって、いいとは限りません。','たかいからと いって、いいとは かぎりません。','Just because something is expensive does not mean it is good.','東西貴，不一定就好。',[['高い'],['いい'],['限る']]),
  X('忙しいからといって、朝ご飯を食べないのはよくないです。','いそがしいからと いって、あさごはんを たべないのは よくないです。','Being busy is no reason to skip breakfast.','不能因為忙就不吃早餐。',[['忙しい'],['朝ご飯'],['食べる'],['よい']])]),
 P('GP000033','HT000106','noKaInference','～のか','「～のか」：大概是因為～吧／是否～','～のか: perhaps because ~ / whether ~',
  '「普通形＋のか」有兩種用法。一是在句子中間說出不確定的原因或推測「大概是因為～吧」（具合が悪いのか、彼の顔は青白く見えました）。二是構成疑問或間接疑問「是否～」「～呢」（どこへ行くのか分かりません）。名詞和な形容詞用「～なのか」（病気なのか）。',
  'A plain-form clause + のか has two uses. Mid-sentence it gives an uncertain reason or guess: "perhaps because ~" (具合が悪いのか、彼の顔は青白く見えました). It also forms questions and embedded questions: "whether ~" (どこへ行くのか分かりません). Nouns and な-adjectives take なのか (病気なのか).',
  {},['S001275'],[
  X('疲れているのか、弟は早く寝ました。','つかれて いるのか、おとうとは はやく ねました。','My younger brother went to bed early, perhaps because he was tired.','弟弟大概是累了吧，很早就睡了。',[['疲れる'],['弟'],['早い'],['寝る']]),
  X('うれしいのか、姉はずっと笑っています。','うれしいのか、あねは ずっと わらって います。','My older sister keeps smiling; she must be happy about something.','姊姊一直在笑，大概是很開心吧。',[['うれしい'],['姉'],['ずっと'],['笑う']])]),
 P('GP000034','HT000107','nearEventTokoro','もう少し／あと少しで～ところ','「もう少しで～ところだった」：差一點就～','もう少しで～ところだった: almost ~',
  '「もう少しで／あと少しで＋動詞辭書形＋ところだった」表示「差一點就～」：某件事（多半是不好的事）幾乎發生，最後卻沒有發生（もう少しで電車に遅れるところでした）。句尾通常用過去「ところだった」。「ところ」還有其他用法，例如「～ているところ」（正在～）。',
  'もう少しで or あと少しで + the dictionary form + ところだった means "almost ~" or "nearly ~": something, usually unwelcome, very nearly happened but did not (もう少しで電車に遅れるところでした). The sentence usually ends in the past, ところだった. ところ has other uses too, such as ～ているところ, "be in the middle of ~".',
  {cf:['CF001']},['S001276'],[
  X('もう少しで電車に遅れるところでした。','もう すこしで でんしゃに おくれる ところでした。','I very nearly missed the train.','我差一點就沒趕上電車。',[['少し'],['電車'],['遅れる']]),
  X('あと少しで財布を忘れるところでした。','あと すこしで さいふを わすれる ところでした。','I almost forgot my wallet.','我差一點就忘了帶錢包。',[['少し'],['財布'],['忘れる']])]),
];
// IDs continue after v2.10's SG000036 (OD-6).
const FIRST_SG=37;
// v2.20 F22-006: generation decisions Claude made without an owner instruction (V220-GRAMMAR-SHEET-002).
const GENERATION=[
 {gpId:'GP000015',key:'volitionalLimits',text:'Vる／Vない＋つもりです, ～てみます and ～ことにする need a deliberate action, so they are generated only for verbs your verb-limits sheet (V210-VERB-LIMITS-SHEET-001) allows with ～ようにする; the negative つもり / ことにする variants follow its ～ようにしない column. Non-volitional verbs (降る, 分かる, ある, できる ...) are not generated.'},
 {gpId:'GP000030',key:'stativeSkip',text:'Stative verbs (ある, いる, 要る, できる, 分かる, 違う, 異なる, 関する, 対する, 属する, 反する) are not generated for Vた後で, ～てくれる, ～てから or ～始める, where they make unnatural practice items (あってから, あり始める). They stay open for ～ば, ～たら and ～ても (あれば, あったら, あっても).'},
 {gpId:'GP000017',key:'keigoSkip',text:'Honorific and humble verbs (いらっしゃる, おっしゃる, 召し上がる, くださる, いただく, 伺う, 参る, 申す, 申し上げる, 差し上げる, 致す, 拝見する, おいでになる) are not generated for ～てくれる, whose respectful counterpart is ～てくださる.'},
 {gpId:'GP000022',key:'adjectives',text:'Adjectives: ～ば is generated for い-adjectives only (高ければ); な-adjectives take ～なら, a different pattern, so they are not generated. ～たら and ～ても are generated for both (高かったら / 静かだったら, 高くても / 静かでも). Nouns are not generated for any of the ten patterns.'},
 {gpId:'GP000016',key:'answerForms',text:'Practice answers follow each pattern heading: ～てみます and ～つもりです polite; ～てくれる, ～ことにする, ～始める, Vた後で, ～てから, ～ば, ～たら and ～ても plain. Both kanji and kana answers are accepted.'},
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
module.exports=Object.freeze({DRAFTER,prepare});
