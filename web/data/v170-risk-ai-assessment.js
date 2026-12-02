'use strict';
// AI assessment of the 24 linguistic risks that remain on live (new-word) entries. Owner choice 2026-12-02:
// risks close by real dictionary evidence + owner ratification on a risk sheet. Assessed by Claude Opus 5.5
// (claude-opus-5-5) on 2026-12-02 from the lookups stored in v170-risk-jmdict-evidence.json (JMdict via
// jisho.org API); no other source was consulted and no citation is invented. Not an editorial decision.
// The effective text judged is the learner-facing text after owner REVISE, note and identity overlays.
// [selectionId, lookup key, recommendation, rationale]
const V='VERIFIED_AS_IS',C='CORRECTED';
module.exports=Object.freeze([
['V170S005D000077','移す',V,'Example 机を窓の近くに移しました uses the regular godan past form 移しました／うつしました of the JMdict headword 移す (common; "to move (something)"). Surface, kana and translations agree.'],
['V170S005D000093','依る',V,'Example 結果は努力に依ります uses the polite form 依ります／よります of 依る (JMdict: "to depend on"). JMdict marks this sense "usually written using kana alone"; the kanji form is valid but a kana-first display could be considered later.'],
['V170S005D000102','映る',V,'Example 湖に山が映っています uses the te-iru form 映って／うつって of 映る (JMdict common; "to be reflected"). Surface, kana and translations agree.'],
['V170S005D000105','詠む',V,'Example 祖母は春の歌を詠みました uses 詠みました／よみました of 詠む (JMdict: "to compose (a Japanese poem)"). Surface and sense agree.'],
['V170S005D000136','花鳥',V,'JMdict 花鳥 is かちょう "flowers and birds". The example reading 描かれて＝えがかれて is supported by JMdict 描く (readings えがく／かく). The owner also confirmed this reading in the sheet 012 note.'],
['V170S005D000144','我',V,'JMdict 我 lists われ first (also わ, あれ, あ…; "I, me; oneself"). The source reading あれ is a listed but rarer reading; the draft uses われ, and the owner replaced the metalinguistic example (我は何者なのか／われは なにものなのか).'],
['V170S005D000151','改定',V,'JMdict 改定 lists かいてい first and かいじょう as a further reading ("revision (of a rule, price, etc.)"). The draft uses かいてい; the source reading is a listed but less common reading.'],
['V170S005D000155','空ける',C,'The original example 窓を空けて (open a window) belongs to 開ける. JMdict 空ける includes "to empty, to remove, to make space". The owner note on sheet 012 already corrected the sense and example to 部屋を空けてください／へやを あけて ください／Please vacate the room.'],
['V170S005D000176','破れる',V,'JMdict has two words written 破れる: やぶれる (common; "to get torn, to tear") and われる ("to break, to be smashed"). The source reading われる is the other word; the draft やぶれる matches the example 紙が破れる音 and its translations.'],
['V170S005D000217','鬼',V,'JMdict 鬼 lists おに first and き as a further reading ("ogre, demon"). The draft uses おに, matching the example 昔話には鬼が出てきます.'],
['V170S005D000219','義兄',V,'JMdict 義兄 lists ぎけい first and あに as a further reading ("brother-in-law; older stepbrother"). The draft uses ぎけい; the owner-revised example makes the reading unambiguous.'],
['V170S005D000220','義姉',V,'JMdict 義姉 lists ぎし first and あね as a further reading ("sister-in-law; older stepsister"). The draft uses ぎし; the owner-revised example makes the reading unambiguous.'],
['V170S005D000221','義弟',V,'JMdict 義弟 lists ぎてい first and おとうと as a further reading ("brother-in-law; younger stepbrother"). The draft uses ぎてい; the owner-revised example makes the reading unambiguous.'],
['V170S005D000222','義母',V,'JMdict 義母 lists ぎぼ first and はは as a further reading ("mother-in-law; foster mother; stepmother"). The draft uses ぎぼ; the owner-revised gloss lists the same senses.'],
['V170S005D000223','義妹',V,'JMdict 義妹 lists ぎまい first and いもうと as a further reading ("sister-in-law; younger stepsister"). The draft uses ぎまい; the owner-revised example makes the reading unambiguous.'],
['V170S005D000230','弓',V,'JMdict 弓 lists ゆみ first and ゆ as a further reading ("bow (weapon); archery"). The draft uses ゆみ, matching the example.'],
['V170S005D000238','境',V,'JMdict 境 lists さかい first and きょう as a further reading ("border, boundary"). The draft uses さかい, matching the owner-revised example 県と県の境に川があります.'],
['V170S005D000273','結う',V,'JMdict 結う lists ゆう first and いう as a further reading ("to do up (hair); to tie"). The draft uses ゆう, matching the owner-revised example 髪を結うのが得意です.'],
['V170S005D000290','門',V,'JMdict has two words written 門: もん (common; "gate") and と ("door (esp. Japanese-style)", archaic use). The source reading と is the other word; the draft もん matches the example 大きな門を通りました and the owner-revised gloss "gate".'],
['V170S005D000333','左右',V,'JMdict 左右 lists さゆう first and そう as a further reading ("left and right; control, influence"). The draft uses さゆう. On closure, the owner note (sheet 015 #19) removes the source-dispute wording from the learner gloss.'],
['V170S005D000366','酸味',V,'JMdict 酸味 lists さんみ first and すみ as a further reading ("sourness, acidity"). The draft uses さんみ. On closure, the owner note (sheet 016 #1) sets the gloss to sourness; sour taste / 酸味.'],
['V170S005D000391','飼う',V,'Example 家で猫を飼うことにしました uses the dictionary form 飼う／かう (JMdict common; "to keep (a pet or other animal)"). The owner note removed the child-rearing sense from the Chinese gloss.'],
['V170S005D000396','事由',V,'JMdict 事由 is じゆう "reason, cause"; the draft reading じゆう matches. The entry is formal register (owner note: 理由 for everyday production).'],
['V170S005D000402','次点',V,'JMdict 次点 is じてん "runner-up". The draft gloss (next-highest score; highest-ranked unsuccessful candidate in an election) is the runner-up sense in its common election context, matching the example 選挙で次点となりました.']
]);
