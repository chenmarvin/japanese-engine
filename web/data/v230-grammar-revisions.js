'use strict';
// v2.30 F23-002 — dispositions of owner notes on V230-GRAMMAR-SHEET-nnn. An item ACCEPTed with a note is learner-facing
// only once it has a row here (the note is binding). Row: [itemId, kind ('TEXT_REVISED'|'NO_CHANGE'), summary, fields]
// where fields replaces draft fields verbatim (explanation: titleJa/summaryZhTW/summaryEn; example: japanese/kana/en/zhTW,
// plus words [[headword, Master ID]] when the Japanese changes). CONFIRM lists explanations whose wording Claude completed
// from a note (V230-GRAMMAR-CONFIRM-SHEET-nnn); AFTER_CONFIRM holds owner text from confirmation-sheet replies.
// 2026-12-11: sheets 001–002 returned, all 58 ACCEPT with notes. SG000085 and SG000090: the owner's English applied
// verbatim. Eleven explanation notes give corrections without full wording; Claude completed it (CONFIRM), and those
// explanations stay hidden until the owner confirms them. The other notes confirm the draft.
// Sheet 003 (generation decisions, 2026-12-11): all seven ACCEPT with notes that confirm the rules as conservative
// defaults; their instructions are applied in web/grammar-engine.js (v2.20 volitional pools exclude unreviewed verbs) and
// the V230 verb-limit sheet.
const REVISIONS=Object.freeze([
 ["HT000108","TEXT_REVISED","う→わせる, 来させる（こさせる）, lexical 見せる／知らせる vs causative 見させる (Claude completed the wording from the owner note; awaits confirmation)",{"summaryZhTW":"「使役形的て形＋ください」用來請求對方允許自己做某件事：「請讓我～」（この仕事は私にやらせてください）。使役形的變化：V1 把詞尾改成あ段再加「せる」（読む→読ませる），詞尾是「う」的動詞改成「わ」再加「せる」（買う→買わせる）；V2 去掉「る」加「させる」（食べる→食べさせる、見る→見させる）；する→させる，来る→来させる（こさせる）。做動作的人要看上下文：通常是說話者自己，也可以是別人（子供を遊ばせてください「請讓孩子們玩」）。更客氣的說法是「～させていただけませんか」。注意「見せてください」（請給我看）和「知らせてください」（請通知我）是用動詞「見せる」「知らせる」本身提出的請求，不是使役；「見る」的使役形是「見させる」。","summaryEn":"The causative te-form + ください asks for permission: \"please let me ~\" (この仕事は私にやらせてください). Causative forms: V1 changes the final sound to the あ row and adds せる (読む→読ませる), and verbs ending in う change it to わ (買う→買わせる); V2 drops る and adds させる (食べる→食べさせる, 見る→見させる); する→させる, 来る→来させる (こさせる). Context shows who does the action: usually the speaker, but it can be someone else (子供を遊ばせてください, \"please let the children play\"). A more polite request is ～させていただけませんか. Note that 見せてください (\"please show me\") and 知らせてください (\"please let me know\") are requests made with the verbs 見せる and 知らせる themselves, not causatives; the causative of 見る is 見させる."}],
 ["SG000054","NO_CHANGE","Note confirms the draft",{}],
 ["HT000109","NO_CHANGE","Note confirms the draft",{}],
 ["SG000055","NO_CHANGE","Note confirms the draft",{}],
 ["HT000110", "TEXT_REVISED", "reported clause can be negative or past; revised again from the V230-GRAMMAR-CONFIRM-SHEET-001 reply (Claude completed the wording; awaits confirmation)", {"summaryZhTW": "「普通形＋そうだ」用來轉述從別人或新聞等處聽來的消息：「聽說～」「據說～」（午後から気温が下がるそうです）。名詞和な形容詞在肯定、非過去時要加「だ」（雨だそうだ、元気だそうだ）；過去或否定時用各自的普通形（雨だったそうです、元気ではないそうです）。消息來源常用「～によると」說明（天気予報によると）。「そうだ」本身通常不變成否定或過去，也不放在名詞前面；但前面轉述的內容可以是否定或過去（行かないそうです、行ったそうです）。要和表示樣子的「そうだ」分清楚：樣子的「そうだ」接ます形語幹或形容詞語幹（降りそうだ「看起來快下雨了」、高そうだ「看起來很貴」），傳聞的「そうだ」接普通形（降るそうだ「聽說會下雨」、高いそうだ「聽說很貴」）。", "summaryEn": "A plain-form clause + そうだ reports information heard from someone else or from the news: \"I hear that ~\", \"they say ~\" (午後から気温が下がるそうです). In the affirmative non-past, nouns and な-adjectives keep だ (雨だそうだ, 元気だそうだ); in the past or negative they take their own plain forms (雨だったそうです, 元気ではないそうです). The source is often given with ～によると (天気予報によると). The そうだ itself does not normally take a negative or past form, and it does not come before a noun; the reported clause before it can be negative or past (行かないそうです, 行ったそうです). Keep it apart from そうだ of appearance, which follows the ます-stem or an adjective stem (降りそうだ, \"it looks like rain\"; 高そうだ, \"it looks expensive\"); hearsay そうだ follows the plain form (降るそうだ, \"I hear it will rain\"; 高いそうだ, \"I hear it is expensive\")."}],
 ["HT000111", "TEXT_REVISED", "only する is irregular; 来る→来ずに（こずに） follows the rule; revised again from the V230-GRAMMAR-CONFIRM-SHEET-001 reply (Claude completed the wording; awaits confirmation)", {"summaryZhTW": "「～ずに」表示「不～就…」「沒有～而…」：在沒有做前一個動作的情況下做後一個動作（朝ご飯を食べずに出かけました）。接法：把ない形的「ない」去掉，加「ずに」（食べない→食べずに、行かない→行かずに）。来る也照這個規則：来ない→来ずに（こずに）。就現代一般動詞的規則來說，例外只有「する」：する→せずに（勉強する→勉強せずに）。「ある」一般不說「あらずに」，這是書面或古語的說法。意思和「～ないで」相同，但「ずに」比較書面、正式。", "summaryEn": "～ずに means \"without doing ~\": the second action happens without the first (朝ご飯を食べずに出かけました). Take the ない form, drop ない and add ずに (食べない→食べずに, 行かない→行かずに). 来る follows the same rule: 来ない→来ずに (こずに). In the standard modern rule for ordinary verbs, the one exception is する: する→せずに (勉強する→勉強せずに). ある is not normally used this way; あらずに is literary or archaic. It means the same as ～ないで but is more formal and more common in writing."}],
 ["HT000112","NO_CHANGE","Note confirms the draft",{}],
 ["SG000056","NO_CHANGE","Note confirms the draft",{}],
 ["HT000113","NO_CHANGE","Note confirms the draft",{}],
 ["HT000114","NO_CHANGE","Note confirms the draft",{}],
 ["SG000057","NO_CHANGE","Note confirms the draft",{}],
 ["HT000115","NO_CHANGE","Note confirms the draft",{}],
 ["SG000058","NO_CHANGE","Note confirms the draft",{}],
 ["SG000059","NO_CHANGE","Note confirms the draft",{}],
 ["HT000116","TEXT_REVISED","distance from ようだ as a tendency; indirect observation (Claude completed the wording from the owner note; awaits confirmation)",{"summaryZhTW":"「～らしい」表示根據聽來的消息或間接的根據所做的判斷：「好像～」「聽說～」（彼は来月引っ越すらしい）。接續：動詞、い形容詞用普通形，な形容詞語幹和名詞直接接，不加「だ」（静からしい、雨らしい）。「らしい」常表示資訊來自別處，也可以根據間接觀察到的情況；和「ようだ」相比，通常聽起來比較有距離感，但這是一般傾向，不是固定的規則。要和接在名詞後、表示「有～的樣子、典型的～」的「らしい」分清楚：「男らしい人」是「有男子氣概的人」，不是推測。","summaryEn":"～らしい gives a judgement based on hearsay or indirect evidence: \"apparently ~\", \"it seems ~\" (彼は来月引っ越すらしい). Verbs and i-adjectives take the plain form; な-adjective stems and nouns attach directly, without だ (静からしい, 雨らしい). らしい often presents information as coming from elsewhere, though it can also rest on indirect observation; compared with ようだ it tends to sound more distant, but this is a tendency, not a fixed rule. Keep it apart from the suffix らしい after a noun, meaning \"typical of ~\": 男らしい人 is \"a manly person\", not a guess."}],
 ["SG000060","NO_CHANGE","Note confirms the draft",{}],
 ["SG000061","NO_CHANGE","Note confirms the draft",{}],
 ["SG000062","NO_CHANGE","Note confirms the draft",{}],
 ["HT000117","NO_CHANGE","Note confirms the draft",{}],
 ["SG000063","NO_CHANGE","Note confirms the draft",{}],
 ["SG000064","NO_CHANGE","Note confirms the draft",{}],
 ["HT000118","TEXT_REVISED","third sense: simultaneous events (とともに) (Claude completed the wording from the owner note; awaits confirmation)",{"summaryZhTW":"「～と共に」有三種意思。一是接名詞表示「和～一起」（家族と共に新しい年を迎えました），比「～と一緒に」書面。二是表示「隨著～」：一方變化，另一方也跟著變化，接表示變化的名詞或動詞辭書形（年を取るとともに、体力が落ちる；時代とともに）。三是表示兩件事同時發生：「同時～」「與此同時」，不需要是逐漸的變化（新しい制度が始まるとともに、旧制度は廃止された）。也常寫成「とともに」。","summaryEn":"～と共に has three meanings. After a noun it can mean \"together with ~\" (家族と共に新しい年を迎えました); it is more formal than ～と一緒に. After a noun or dictionary-form verb that expresses change it means \"as ~\": one change goes with another (年を取るとともに、体力が落ちる; 時代とともに). It can also mark two events happening at the same time: \"at the same time as ~\", \"together with ~\", with no gradual change needed (新しい制度が始まるとともに、旧制度は廃止された). It is also written とともに."}],
 ["SG000065","NO_CHANGE","Note confirms the draft",{}],
 ["SG000066","NO_CHANGE","Note confirms the draft",{}],
 ["HT000119", "TEXT_REVISED", "clause forms of のに対して; revised again from the V230-GRAMMAR-CONFIRM-SHEET-001 reply (Claude completed the wording; awaits confirmation)", {"summaryZhTW": "「名詞＋に対して」有兩種用法。一是表示動作、感情、態度的對象：「對～」「對於～」（彼は客に対して丁寧です）；修飾名詞時用「～に対する」（質問に対する回答）。二是表示對比：「與～相對」「相較於～」；對比兩個子句時，動詞、い形容詞用普通形（包括過去和否定）＋「のに対して」，な形容詞和名詞在肯定、非過去時用「なのに対して」或「であるのに対して」，過去或否定時用普通形＋「のに対して」（学生だったのに対して、静かではないのに対して；兄は背が高いのに対して、弟は低い；兄が静かなのに対して、弟はにぎやかだ）。和「～にとって」不同：「にとって」表示評價的立場。", "summaryEn": "A noun + に対して has two uses. First, it marks the target of an action, feeling or attitude: \"towards ~\", \"to ~\" (彼は客に対して丁寧です); before a noun it becomes ～に対する (質問に対する回答). Second, it sets up a contrast: \"in contrast to ~\"; to contrast two clauses, verbs and i-adjectives take the plain form (past and negative included) + のに対して, and な-adjectives and nouns take なのに対して or であるのに対して in the affirmative non-past, and their plain past or negative form + のに対して otherwise (学生だったのに対して, 静かではないのに対して; 兄は背が高いのに対して、弟は低い; 兄が静かなのに対して、弟はにぎやかだ). It differs from ～にとって, which gives the standpoint of a judgement."}],
 ["SG000067","NO_CHANGE","Note confirms the draft",{}],
 ["SG000068","NO_CHANGE","Note confirms the draft",{}],
 ["HT000120","TEXT_REVISED","来たばかりのころ = the period shortly after arrival (Claude completed the wording from the owner note; awaits confirmation)",{"summaryZhTW":"「動詞た形＋ばかり」表示動作發生後還沒過多久：「剛～」（この本は昨日買ったばかりです）。重點是說話者覺得時間很短，實際上不一定是幾分鐘前：「この町に来たばかりのころ」指剛到這個城鎮之後的那段時期，而那段時期本身可能是幾個月前的事。修飾名詞時用「～たばかりの」（買ったばかりの靴）。和「～たところだ」比較：「～たところだ」指動作剛完成的那個時間點，時間上更限定。「～てばかりいる」（老是～）是不同的句型。","summaryEn":"The た form + ばかり means \"have just ~\": not much time has passed since the action (この本は昨日買ったばかりです). What counts is that it feels recent to the speaker, so it need not be minutes ago: この町に来たばかりのころ means the period shortly after arriving in this town, which may itself have been months ago. Before a noun it is ～たばかりの (買ったばかりの靴). Compare ～たところだ, which marks the moment just after the action and is stricter about time. ～てばかりいる (\"do nothing but ~\") is a different pattern."}],
 ["SG000069","NO_CHANGE","Note confirms the draft",{}],
 ["SG000070","NO_CHANGE","Note confirms the draft",{}],
 ["SG000071","NO_CHANGE","Note confirms the draft",{}],
 ["HT000121","TEXT_REVISED","～ほど alone also proportional; repetition not obligatory (Claude completed the wording from the owner note; awaits confirmation)",{"summaryZhTW":"「～ば～ほど」表示一方的程度增加，另一方也跟著變化：「越～越～」（練習すればするほど上手になります）。同一個詞要說兩次：先用條件形「～ば」，再用辭書形加「ほど」（読めば読むほど、高ければ高いほど）。な形容詞用「～なら～なほど」（静かなら静かなほど）。練習時以這個完整的重複句型為目標；不過前半也可以省略，只用「～ほど」表示同樣的意思（練習するほど上手になる），所以並不是每個表示比例的「ほど」都必須重複。","summaryEn":"～ば～ほど means \"the more ~, the more ~\": as one thing increases, another changes with it (練習すればするほど上手になります). The same word appears twice: first in the ば conditional, then in the dictionary form + ほど (読めば読むほど, 高ければ高いほど). な-adjectives use ～なら～なほど (静かなら静かなほど). Practice targets this full repeated form, but the first half can also be left out, with ～ほど alone giving the same meaning (練習するほど上手になる), so repetition is not required in every proportional ほど expression."}],
 ["SG000072","NO_CHANGE","Note confirms the draft",{}],
 ["SG000073","NO_CHANGE","Note confirms the draft",{}],
 ["SG000074","NO_CHANGE","Note confirms the draft",{}],
 ["HT000122","TEXT_REVISED","が for the subject of a wished-for event (Claude completed the wording from the owner note; awaits confirmation)",{"summaryZhTW":"「動詞て形＋ほしい」表示希望別人做某件事，或希望某種狀態、事情發生（もっと早く来てほしい；早く春になってほしい）。希望別人做某件事時，做動作的人常用「に」表示（子供に野菜を食べてほしい），但常常省略，由上下文判斷；希望事情發生時，主語用「が」（雨が降ってほしい）。自己想做的事用「～たい」。直接對長輩說「～てほしい」可能顯得強硬，請求時用「～てもらえませんか」等說法比較委婉。否定說「～ないでほしい」（行かないでほしい）。","summaryEn":"The te-form + ほしい expresses a wish that someone else does something, or that a state or event comes about (もっと早く来てほしい; 早く春になってほしい). When you want someone to act, that person is marked with に (子供に野菜を食べてほしい), but is often left to context; for an event, its subject takes が (雨が降ってほしい). For what you want to do yourself, use ～たい. Said directly to a superior, ～てほしい can sound blunt; ～てもらえませんか is a softer request. The negative is ～ないでほしい (行かないでほしい)."}],
 ["SG000075","NO_CHANGE","Note confirms the draft",{}],
 ["SG000076","NO_CHANGE","Note confirms the draft",{}],
 ["HT000123","NO_CHANGE","Note confirms the draft",{}],
 ["SG000077","NO_CHANGE","Note confirms the draft",{}],
 ["SG000078","NO_CHANGE","Note confirms the draft",{}],
 ["SG000079","NO_CHANGE","Note confirms the draft",{}],
 ["HT000124","TEXT_REVISED","noun and な-adjective forms (というわけではない, であるわけではない, なわけではない) (Claude completed the wording from the owner note; awaits confirmation)",{"summaryZhTW":"「～わけではない」表示部分否定，或修正對方可能有的想法：「並不是～」「並非（全然）～」（嫌いなわけではありませんが、あまり食べません）。它不等於單純的否定：「行かない」是「不去」，「行かないわけではない」是「並不是不去」。常和「全部」「いつも」「みんな」「必ずしも」一起用（日本人がみんな刺身が好きなわけではない）。接續：動詞、い形容詞用普通形；な形容詞用「な」或「である」（嫌いなわけではない）；名詞常用「というわけではない」或「であるわけではない」（学生というわけではない），口語也說「なわけではない」。名詞加「の」在某些語境可以用，但不一定自然。口語說「～わけじゃない」。","summaryEn":"～わけではない gives a partial or qualified denial: \"it does not mean that ~\", \"not necessarily ~\" (嫌いなわけではありませんが、あまり食べません). It is not the same as a simple negative: 行かない is \"I won't go\", while 行かないわけではない is \"it is not that I won't go\". It often goes with 全部, いつも, みんな or 必ずしも (日本人がみんな刺身が好きなわけではない). Verbs and i-adjectives take the plain form; な-adjectives take な or である (嫌いなわけではない); nouns usually take というわけではない or であるわけではない (学生というわけではない), and in speech also なわけではない. Nの is possible in some contexts but is not always natural. In casual speech it is ～わけじゃない."}],
 ["SG000080","NO_CHANGE","Note confirms the draft",{}],
 ["SG000081","NO_CHANGE","Note confirms the draft",{}],
 ["SG000082","NO_CHANGE","Note confirms the draft",{}],
 ["HT000125","TEXT_REVISED","sentence-final ～せいだ forms (Claude completed the wording from the owner note; awaits confirmation)",{"summaryZhTW":"「～せいで」表示造成不好結果的原因，常帶有責怪的語氣：「都怪～」「因為～（才…）」（雨のせいで、試合が中止になりました）。接續：動詞、い形容詞用普通形，な形容詞加「な」，名詞加「の」。放在句尾時說「～せいだ」：名詞用「のせいだ」（私のせいです「是我的錯」），動詞、い形容詞用普通形＋「せいだ」，な形容詞用「なせいだ」。好結果用「～おかげで」。「～せいか」表示「也許是因為～」，用在原因不確定時（疲れているせいか、頭が痛い）。","summaryEn":"～せいで gives the cause of a bad result, often with a sense of blame: \"because of ~\", \"it is ~'s fault\" (雨のせいで、試合が中止になりました). Verbs and i-adjectives take the plain form, な-adjectives add な and nouns add の. At the end of a sentence it is ～せいだ: のせいだ after a noun (私のせいです, \"it is my fault\"), the plain form + せいだ after verbs and i-adjectives, and なせいだ after な-adjectives. For a good result use ～おかげで. ～せいか means \"perhaps because ~\", when the cause is uncertain (疲れているせいか、頭が痛い)."}],
 ["SG000083","NO_CHANGE","Note confirms the draft",{}],
 ["SG000084","NO_CHANGE","Note confirms the draft",{}],
 ["SG000085","TEXT_REVISED","English replaced with the owner's preferred translation",{"en":"It was my fault that everyone was inconvenienced."}],
 ["HT000126","NO_CHANGE","Note confirms the draft",{}],
 ["SG000086","NO_CHANGE","Note confirms the draft",{}],
 ["SG000087","NO_CHANGE","Note confirms the draft",{}],
 ["SG000088","NO_CHANGE","Note confirms the draft",{}],
 ["HT000127","NO_CHANGE","Note confirms the draft",{}],
 ["SG000089","NO_CHANGE","Note confirms the draft",{}],
 ["SG000090","TEXT_REVISED","English replaced with the owner's preferred translation",{"en":"The power went out right in the middle of cooking."}],
 ["SG000091","NO_CHANGE","Note confirms the draft",{}],
 ["GP000049-deliberateLimits","NO_CHANGE","Generation decision accepted; note: Accept with clarification; Use these as conservative default-generation safeguards, not hard grammar restrictions. 使役Vてください can request permission for someone else and ～ところだ can describe non-volitional events in a suitable context (雨が降るところ, 電車が着いたところ). The ようにする list is only an initial screen; require pattern-specific action/stage and sense checks. Keep the 36 new verbs excluded from these two generators until reviewed; commission the suggested targeted verb-limit review and temporarily exclude unreviewed verbs from the existing つもり／てみる／ことにする automatic pools rather than assume eligibility. Verify reported counts after applying filters.",{}],
 ["GP000049-scope","NO_CHANGE","Generation decision accepted; note: Accept; Approve conservative five-pattern generation scope and explanations/examples for the remaining 15. Do not imply the excluded patterns are ungrammatical; contextual prompts may be added separately after review.",{}],
 ["GP000052-zuNiForms","NO_CHANGE","Generation decision accepted; note: Accept; Correct する→せずに and 来る→来ずに（こずに）. Excluding ある is appropriate in ordinary modern learner generation. Retain negative harmful-act forms only as avoidance/non-action, with neutral context if applicable. Verify count against actual generator.",{}],
 ["GP000061-taBakariStative","NO_CHANGE","Generation decision accepted; note: Accept; Conservative exclusions appropriate; ～たばかり may describe non-volitional events or onset of a state when context supports it. Keep count as reported pending implementation verification.",{}],
 ["GP000063-teHoshiiScope","NO_CHANGE","Generation decision accepted; note: Accept; Approve conservative exclusions for both variants; ～ないでほしい can grammatically express a wish that harmful acts not occur, but exclusion from context-free automatic practice is acceptable. Ensure positive/negative prompts match the intended meaning and action/state subject. Verify count against implementation.",{}],
 ["GP000064-answerForms","NO_CHANGE","Generation decision accepted; note: Accept; Preserve target forms and default session settings. Accept valid kanji/kana variants only when the reading, target morphology and register match. Do not treat a different inflection as equivalent.",{}],
 ["GP000064-progressiveInstant","NO_CHANGE","Generation decision accepted; note: Accept with clarification; Keep proposed exclusions as conservative defaults because the ～ている form often indicates a resulting state. Some listed verbs can have ongoing/process readings in context (出発する、入る、着る、決める etc.); do not teach a categorical grammatical ban. Vる／Vた remain subject to separate suitability checks. Verify reported count against implementation.",{}]
]);
const CONFIRM=Object.freeze({
 "HT000108": "う→わせる, 来させる（こさせる）, lexical 見せる／知らせる vs causative 見させる",
 "HT000110": "reported clause can be negative or past",
 "HT000111": "only する is irregular; 来る→来ずに（こずに） follows the rule",
 "HT000116": "distance from ようだ as a tendency; indirect observation",
 "HT000118": "third sense: simultaneous events (とともに)",
 "HT000119": "clause forms of のに対して",
 "HT000120": "来たばかりのころ = the period shortly after arrival",
 "HT000121": "～ほど alone also proportional; repetition not obligatory",
 "HT000122": "が for the subject of a wished-for event",
 "HT000124": "noun and な-adjective forms (というわけではない, であるわけではない, なわけではない)",
 "HT000125": "sentence-final ～せいだ forms"
});
// Owner text from V230-GRAMMAR-CONFIRM-SHEET-001 replies (2026-12-11), applied over the confirmed wording. HT000122:
// "Replace 主語用「が」 with 主語常用「が」 and 'its subject takes が' with 'its subject is often marked with が'", verbatim.
// HT000110, HT000111 and HT000119 replies asked for clarifications that Claude worded: their REVISIONS rows changed, so
// they are re-confirmed on V230-GRAMMAR-CONFIRM-SHEET-002.
const AFTER_CONFIRM=Object.freeze({HT000122:{"summaryZhTW":"「動詞て形＋ほしい」表示希望別人做某件事，或希望某種狀態、事情發生（もっと早く来てほしい；早く春になってほしい）。希望別人做某件事時，做動作的人常用「に」表示（子供に野菜を食べてほしい），但常常省略，由上下文判斷；希望事情發生時，主語常用「が」（雨が降ってほしい）。自己想做的事用「～たい」。直接對長輩說「～てほしい」可能顯得強硬，請求時用「～てもらえませんか」等說法比較委婉。否定說「～ないでほしい」（行かないでほしい）。","summaryEn":"The te-form + ほしい expresses a wish that someone else does something, or that a state or event comes about (もっと早く来てほしい; 早く春になってほしい). When you want someone to act, that person is marked with に (子供に野菜を食べてほしい), but is often left to context; for an event, its subject is often marked with が (雨が降ってほしい). For what you want to do yourself, use ～たい. Said directly to a superior, ～てほしい can sound blunt; ～てもらえませんか is a softer request. The negative is ～ないでほしい (行かないでほしい)."}});
module.exports=Object.freeze({REVISIONS,CONFIRM,AFTER_CONFIRM});
