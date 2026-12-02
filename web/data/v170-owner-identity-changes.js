'use strict';
// Implementation of owner-accepted identity changes (V170-IDENTITY-SHEET-001, owner ACCEPT ×48, 2026-12-02,
// owner comments treated as binding). Each change is keyed by the owner note it implements and only takes
// effect while the owner's identity decision is ACCEPT. Draft files, AI reports and source records are not
// edited: the original source identity stays traceable (sourceRef / original headword) as the owner asked.
// Types:
//  DISPLAY_KANA - same word; learner-facing headword in kana, kanji spelling(s) kept as also-written;
//  RESPELL      - same slot and sense; normalised headword and/or reading;
//  REPLACE_WORD - the slot now holds a different, owner-chosen word (full bilingual content and its own POS);
//  DROP         - the entry leaves the 2,000 path; its slot is refilled from accepted replacement words.
//                 linkTo makes the dropped spelling an also-written form of a Master word (owner-scoped).
// Text changes (c) use the short keys of v170-owner-note-changes.js and apply on top of note text changes.
const M='V170-OWNER-SHEET-0',R='V170-REPLACEMENT-SHEET-00';
const K=(headword,alsoWritten,c)=>({type:'DISPLAY_KANA',headword,alsoWritten,c});
const W=(headword,kana,romaji,c,note,pos='N')=>({type:'REPLACE_WORD',headword,kana,romaji,pos,c,note}); // pos: the new word's controlled Master POS
const D=(reason,linkTo)=>({type:'DROP',reason,...(linkTo?{linkTo}:{})});
const CHANGES=Object.freeze({
// ---- main 500-entry workbook ----
[M+'17#4']:K('しおれる',['萎れる'],{ja:'花がしおれる前に水をあげましょう。',zh:'（花草）萎垂；失去水分而枯萎',xzh:'在花朵枯萎之前，先澆水吧。'}),
[M+'17#6']:K('くすぐったい',['擽ったい'],{ja:'足の裏がくすぐったいです。',zh:'怕癢的；被搔癢時感到癢的'}),
[M+'12#14']:D('Abbreviation of Master 火曜日 (V000197, confirmed present); not counted as separate core vocabulary.',
 {masterId:'V000197',note:'short form of 火曜日'}),
[M+'12#29']:{type:'RESPELL',headword:'みんな',kana:'みんな',romaji:'minna',
 c:{en:'everyone; all',zh:'大家；所有人',ja:'みんなで歌いましょう。'},
 note:'Checked: Master has 皆（みな） V001100 (more formal reading) and no みんな; みんな is kept as its own, more colloquial entry. Source 皆んな/みな retained in traceability.'},
[M+'12#33']:D('Archaic reading と; 外（そと） is Master V000416. Source traceability retained.'),
[M+'13#5']:K('かつ',['且つ'],{ja:'この方法は簡単でかつ便利です。'}),
[M+'13#6']:D('干る is rare/literary; 乾く is Master V000736.'),
[M+'13#11']:W('手短','てみじか','temijika',{en:'brief; concise',zh:'簡短的；扼要的',ja:'手短に説明してください。',ka:'てみじかに せつめいして ください。',xen:'Please explain briefly.',xzh:'請簡短說明。'},
 'Checked: 手短 not in Master, the workbook or replacements.','A-na'),
[M+'13#14']:W('もたれる','もたれる','motareru',{en:'to lean against',zh:'倚靠；靠著',ja:'壁にもたれないでください。',ka:'かべに もたれないで ください。',xen:'Please do not lean against the wall.',xzh:'請不要靠在牆上。'},
 'Checked: もたれる not in Master, the workbook or replacements.','V2'),
[M+'13#15']:D('Bound element 幾～ is taught through compounds in reference material; 幾つ is Master V000269.'),
[M+'13#21']:{type:'RESPELL',headword:'気',kana:'き',romaji:'ki',c:{zh:'精神；心情；注意力（依語境）',ja:'気をつけて帰ってください。'},
 note:'Checked: 気 is not in Master or the workbook (Master 木 and workbook 鬼（き） are different words), so it is normalised in place, not linked. Source 氣 retained.'},
[M+'14#4']:D('Historical title; recognition reference only. Slot refilled with a surplus replacement word.'),
[M+'14#7']:D('Formal and uncommon; recognition reference only. Slot refilled with a surplus replacement word.'),
[M+'14#10']:D('Specialised term; kept in the source record only. Slot refilled with a surplus replacement word.'),
[M+'14#12']:K('そば',['蕎麦'],{zh:'蕎麥麵；蕎麥',ja:'昼ご飯にそばを食べました。'}),
[M+'14#16']:W('虚偽','きょぎ','kyogi',{en:'falsehood; false statement',zh:'虛假；不實陳述',ja:'彼の話には虚偽がありました。',ka:'かれの はなしには きょぎが ありました。',xen:'His account contained falsehoods.',xzh:'他的說法中有不實之處。'},
 'Checked: 虚偽 not in Master, the workbook or replacements.'),
[M+'14#18']:W('公','おおやけ','ooyake',{en:'public sphere; public knowledge',zh:'公眾；公開（公になる）',ja:'その事実が公になりました。',ka:'その じじつが おおやけに なりました。',xen:'That fact became public.',xzh:'那項事實已公開。'},
 'Checked: 公（おおやけ） not in Master or the workbook; replaces the literary reading きみ in this slot.'),
[M+'14#22']:{type:'RESPELL',kana:'にわとり',romaji:'niwatori',c:{en:'chicken (domestic fowl)',zh:'雞；家雞',ka:'にわで にわとりを かって います。'},
 note:'Source reading とり retained in traceability.'},
[M+'14#30']:W('歌詞','かし','kashi',{en:'lyrics',zh:'歌詞',ja:'歌詞をノートに書きました。',ka:'かしを ノートに かきました。',xen:'I wrote the song lyrics in my notebook.',xzh:'我把歌詞寫在筆記本裡。'},
 'Checked: 歌詞 not in Master, the workbook or replacements.'),
[M+'14#33']:D('五（いつ） is archaic standalone; 五（ご） V000556 and 五つ V000521 are already Master.'),
[M+'14#39']:W('侯爵','こうしゃく','koushaku',{en:'marquis',zh:'侯爵',ja:'侯爵は城に住んでいました。',ka:'こうしゃくは しろに すんでいました。',xen:'The marquis lived in a castle.',xzh:'侯爵住在城堡裡。'},
 'Checked: 侯爵 not in Master, the workbook or replacements. Lower priority than everyday vocabulary (owner).'),
[M+'15#7']:W('親孝行','おやこうこう','oyakoukou',{en:"filial devotion; being good to one's parents",zh:'孝順父母',ja:'親孝行は大切だと思います。',ka:'おやこうこうは たいせつだと おもいます。',xen:"I think being good to one's parents is important.",xzh:'我認為孝順父母很重要。'},
 'Checked: 親孝行 not in Master, the workbook or replacements.'),
[M+'15#8']:W('幸運','こううん','kouun',{en:'good luck; good fortune',zh:'好運；幸運',ja:'幸運を祈っています。',ka:'こううんを いのっています。',xen:'I wish you good luck.',xzh:'祝你好運。'},
 'Checked: 幸運 not in Master, the workbook or replacements.'),
[M+'15#11']:W('入り江','いりえ','irie',{en:'inlet; cove',zh:'小海灣；水灣',ja:'船が入り江に入ります。',ka:'ふねが いりえに はいります。',xen:'The boat enters the inlet.',xzh:'船駛入海灣。'},
 'Checked: 入り江 not in Master, the workbook or replacements.'),
[M+'15#12']:W('初稿','しょこう','shokou',{en:'first draft',zh:'初稿',ja:'初稿を直しました。',ka:'しょこうを なおしました。',xen:'I revised the first draft.',xzh:'我修改了初稿。'},
 'Checked: 初稿 not in Master, the workbook or replacements.'),
[M+'15#17']:{type:'RESPELL',kana:'はがね',romaji:'hagane',c:{ka:'はがねは たてものにも つかわれます。'},
 note:'こう remains the compound reading (reference material).'},
[M+'15#22']:W('債務','さいむ','saimu',{en:'debt; financial obligation',zh:'債務',ja:'債務を返済する計画を立てました。',ka:'さいむを へんさいする けいかくを たてました。',xen:'I made a plan to repay the debt.',xzh:'我擬定了償還債務的計畫。'},
 'Checked: 債務 not in Master, the workbook or replacements.'),
[M+'15#25']:D('最后 is not a normal modern spelling; 最後 is Master V000806. Kept as a source spelling only, not as a learner-facing variant (owner).'),
[M+'15#26']:W('具','ぐ','gu',{en:'ingredient; filling',zh:'配料；餡料',ja:'スープに具を入れます。',ka:'スープに ぐを いれます。',xen:'I add ingredients to the soup.',xzh:'我把配料放入湯中。'},
 'Checked: 具（ぐ） not in Master or the workbook. Katakana スープ follows the kana-line convention (e.g. ノート, クリップ). Source 具（つま）, which can denote a garnish, is retained for verification.'),
[M+'15#27']:D('Age counter 才 is an informal writing of 歳 (Master V000388).',{masterId:'V000388',note:'informal writing of the age counter only; 才 meaning talent is a different word'}),
[M+'15#28']:{type:'RESPELL',headword:'済む',c:{ja:'話が済むまで待ちます。'},
 note:'Checked: 済む not in Master or the workbook (Master 住む is a different word). Source 濟む retained.'},
[M+'16#5']:W('幼児','ようじ','youji',{en:'young child; infant',zh:'幼兒',ja:'幼児が公園で遊んでいます。',ka:'ようじが こうえんで あそんで います。',xen:'Young children are playing in the park.',xzh:'幼兒正在公園玩耍。'},
 'Checked: 幼児 not in Master or the workbook (Master 用事 is a different word).'),
// ---- risk sheet 001 note (owner-approved kana-first change, chat 2026-12-02) ----
['V170-RISK-SHEET-001#2']:K('よる',['依る'],{ja:'結果は努力によります。',xen:'The result depends on the effort.',xzh:'結果取決於努力程度。'}),
// ---- replacement words ----
[R+'1#27']:K('かゆい',['痒い'],{ja:'蚊に刺されて、腕がかゆいです。'}),
[R+'1#28']:K('まずい',['不味い (bad taste only)'],{ja:'この料理は少しまずいです。',en:'bad-tasting; bad (of a situation)',xen:"This dish doesn't taste very good."}),
[R+'1#29']:K('ありがたい',['有難い','有り難い'],{ja:'手伝ってくれて、本当にありがたいです。',zh:'令人感激的；值得感謝的'}),
[R+'1#37']:K('なくす',['無くす','失くす (losing a possession)'],{ja:'駅で財布をなくしました。'}),
[R+'2#37']:K('たびたび',['度々'],{ja:'たびたびご迷惑をおかけしました。',xzh:'多次給您添麻煩了。'}),
[R+'2#38']:K('もともと',['元々'],{ja:'この建物はもともと学校でした。'}),
[R+'3#8']:K('おそらく',['恐らく'],{ja:'明日はおそらく雨でしょう。'}),
[R+'3#16']:{type:'RESPELL',headword:'思いつく',alsoWritten:['思い付く'],c:{ja:'いい名前を思いつきました。'}},
[R+'4#2']:K('たとえる',['例える'],{ja:'人生を旅にたとえることがあります。',xzh:'人生有時會被比喻成一趟旅程。'}),
[R+'4#36']:K('おとなしい',['大人しい'],{ja:'この犬はとてもおとなしいです。',zh:'文靜的；溫順的；乖巧的'}),
[R+'5#10']:K('かっこいい',['格好いい'],{ja:'あの選手はとてもかっこいいです。',xen:'That athlete is really cool.'}),
[R+'5#16']:K('そのうえ',['その上'],{ja:'この店は安くて、そのうえおいしいです。'}),
[R+'5#17']:K('そのうち',['その内'],{ja:'そのうちまた会いましょう。',xen:"Let's meet again sometime."}),
[R+'5#20']:D('Duplicate: 一気に is already workbook entry N4S005B003-220 (confirmed).'),
[R+'5#29']:K('いまさら',['今更'],{ja:'いまさら謝っても遅いです。'}),
[R+'6#22']:K('むしろ',['寧ろ'],{ja:'夏よりむしろ冬のほうが好きです。',zh:'反而；倒不如；與其……不如……',xen:'I prefer winter to summer.',xzh:'比起夏天，我更喜歡冬天。'})
});
module.exports=CHANGES;
