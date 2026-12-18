'use strict';
// v2.60 F26-003 — AI-drafted usage notes from the v2.50 guidance (v2.60 OD-5 a): the 7 notes recorded on the v2.50
// vocabulary sheets (web/data/v250-effective-entries.js prepare().guidance) and the conjugation-sheet notes that name
// something to teach (web/data/v250-conjugation-review.js NOTE_DISPOSITIONS whose summary records "Guidance").
// Drafted 2026-12-12 by Claude Opus 5.5 (claude-opus-5-5). Drafts only: nothing here is learner-facing until the owner
// ratifies it on a V260-USAGE-SHEET.
// [masterId, type, partner headwords, zh-TW text, English text, guidance refs]
// Partners not in Master stay text only and are listed as unresolved (AC-F26-003-01).
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-12'});
const C='V250-CONJUGATION-SHEET-001:';
const DRAFTS=[
['V005264','CONTRAST',[],
 '「いい加減」最常見的是負面的意思：敷衍、馬虎、不負責任，例如「いい加減な返事」（敷衍的回答）、「仕事がいい加減だ」（工作做得很馬虎）。「いい加減にして」是要對方停止的強烈說法，意思是「夠了、適可而止」。「いい加減」也可以表示剛好、適度，例如「ちょうどいい加減に焼けた」（烤得剛剛好）；這個意思要依語境判斷。',
 'いい加減 most often has a negative meaning: careless, sloppy or irresponsible, as in いい加減な返事 (a halfhearted answer) and 仕事がいい加減だ (the work is sloppy). いい加減にして is a strong way of telling someone to stop: "That\'s enough." The word can also mean just right or moderate, as in ちょうどいい加減に焼けた (grilled just right); that sense depends on context.',
 ['V250-REVIEW-SHEET-001#14']],
['V005313','CONTRAST',['持つ'],
 '「もてる」表示受歡迎、有人緣，最常用於受異性或戀愛對象歡迎：「兄は学生のころ、とてももてたそうです」。不過不是所有的受歡迎都和戀愛有關，例如「子どもにもてる」（很受小孩歡迎）。這個意思通常寫成平假名。「持てる」則常是「持つ」的可能形，表示拿得動、能夠持有：「重くて持てない」（太重了拿不動）。',
 'もてる means to be popular or well liked, most often romantically: 兄は学生のころ、とてももてたそうです. Not all popularity is romantic, though: 子どもにもてる (to be popular with children). In this sense the word is usually written in kana. 持てる is usually the potential form of 持つ (can hold, can have): 重くて持てない (it is too heavy to hold).',
 ['V250-REVIEW-SHEET-002#23']],
['V005422','CONTRAST',[],
 '「しみる」有好幾個意思，不同的意思可以寫成不同的漢字。液體滲入時常寫「染みる」或「浸みる」：「服に油が染みる」（油滲進衣服）。傷口或眼睛刺痛時可寫「染みる」或「沁みる」：「傷に薬がしみる」（藥抹在傷口上會刺痛）。深深打動人心時常寫「沁みる」：「心に沁みる」。「滲みる」也用於滲出、滲透。因為漢字依意思而不同，本教材以平假名「しみる」為主。',
 'しみる has several senses, and different kanji can be used for them. For a liquid soaking in, 染みる or 浸みる is common: 服に油が染みる (oil soaks into the clothes). For stinging, as of a wound or the eyes, 染みる or 沁みる: 傷に薬がしみる (the medicine stings the cut). For being deeply moved, 沁みる is common: 心に沁みる. 滲みる is also used for seeping. Because the spelling depends on the sense, this course uses the kana しみる.',
 ['V250-REVIEW-SHEET-005#12']],
['V005515','REGISTER',['頂戴する','ください'],
 '「ちょうだい」有兩種用法。一是謙讓語「頂戴する」，表示領受，用於正式場合：「お手紙を頂戴しました」（收到您的來信）。二是口語的請求「～ちょうだい」，意思是「給我、幫我」，多用於家人、朋友之間，或大人對小孩：「それ、ちょうだい」「早く来てちょうだい」。後者語氣親暱，不適合對陌生人、長輩或上司使用；禮貌的請求要用「ください」。',
 'ちょうだい has two uses. One is the humble 頂戴する (to receive), used in formal situations: お手紙を頂戴しました (I received your letter). The other is the casual request ～ちょうだい (give me; please do), used with family and friends, or by adults to children: それ、ちょうだい; 早く来てちょうだい. The casual request is familiar in tone and is not used with strangers or superiors; for a polite request, use ください.',
 ['V250-REVIEW-SHEET-007#25']],
['V005596','CONTRAST',['抱擁','ハグ'],
 '「抱っこ」是把小孩抱在懷裡或抱起來，是對小孩說話或談到小孩時常用的口語：「赤ちゃんを抱っこする」（抱嬰兒）、「抱っこして」（抱我）。成人之間的擁抱不說「抱っこ」，而說「ハグ」，或較正式、書面的「抱擁」。',
 '抱っこ means holding or carrying a child in one\'s arms, or picking a child up. It is an everyday word used to or about children: 赤ちゃんを抱っこする (to hold a baby), 抱っこして (pick me up). A hug between adults is not 抱っこ but ハグ, or the more formal, written 抱擁.',
 ['V250-REVIEW-SHEET-009#26']],
['V005611','PATTERN',[],
 '「ただいま」最常見的是回到家時說的「我回來了」，家人通常回答「おかえり（なさい）」。作副詞時表示「現在、目前」或「馬上」，語氣比「今」正式，常見於商店或廣播：「ただいま準備中です」（目前準備中）、「ただいま参ります」（馬上就來）。「剛才」不是這個副詞的主要意思。',
 'ただいま is most often said on coming home: "I\'m home." The family usually replies おかえり(なさい). As an adverb it means now, at present, or immediately, and is more formal than 今; it is common in shops and announcements: ただいま準備中です (we are getting ready now), ただいま参ります (I\'ll be right there). "Just now" is not its main adverb meaning.',
 ['V250-REVIEW-SHEET-010#1']],
['V005732','CONTRAST',[],
 '「だって」有兩種用法，要分開學。放在句首的連接詞「だって」用來說明理由或辯解，意思是「可是、因為」，屬於口語：「どうして食べないの？」「だって、辛いんだもん」。句尾的「んだもん」語氣很親暱，不是正式的說法。接在名詞後的助詞「だって」則表示「連～也、就算是～也」：「私だってできる」（我也做得到）。',
 'だって has two uses to keep apart. At the start of a sentence, the conjunction だって gives a reason or an excuse ("but; because") and is conversational: どうして食べないの？ — だって、辛いんだもん. The ending んだもん is familiar and casual, not formal. After a noun, the particle だって means "even; also": 私だってできる (even I can do it).',
 ['V250-REVIEW-SHEET-013#2']],
['V000769','REGISTER',['ください'],
 '「くださる」是「くれる」的尊敬語，表示別人給我：「先生が本をくださいました」。它的命令形「ください」是禮貌的請求：「水をください」「待ってください」。「ください」在形態上是命令形，但它是固定的請求說法，不當作一般生硬的命令形來練習。',
 'くださる is the honorific of くれる: someone gives something to me: 先生が本をくださいました. Its imperative form ください is a polite request: 水をください, 待ってください. Although ください is an imperative in form, it is a fixed way of making requests and is not practised as a blunt imperative.',
 [C+'くださる:masu-imperative']],
['V005254','REGISTER',[],
 '「なさる」是「する」的尊敬語：「先生は毎朝散歩をなさいます」。它的命令形「～なさい」帶有指示的語氣，常用於父母對小孩、老師對學生：「早く寝なさい」；它不是對上司或長輩的禮貌請求，對長輩要用「～てください」等說法。表示「能夠」時，一般用「おできになる」，而不用「なさる」的可能形。另外，「実験がなされた」的「なされる」是「なす」的被動，和「なさる」要區分。',
 'なさる is the honorific of する: 先生は毎朝散歩をなさいます. Its imperative ～なさい has directive force and is typical of parents to children or teachers to students: 早く寝なさい. It is not a polite request to a superior; with a superior, use forms such as ～てください. For ability, おできになる is generally used rather than a potential of なさる. なされる in 実験がなされた is the passive of なす, a different verb.',
 [C+'なさる:masu-imperative',C+'なさる:CF010']],
['V005252','PATTERN',[],
 '「連れてくる」的可能形和被動形都是「連れてこられる」，要靠語境區分。可能：「明日は弟を連れてこられる」（明天能帶弟弟來）。被動：「友人にここへ連れてこられた」（被朋友帶到這裡來）。',
 'The potential and the passive of 連れてくる are both 連れてこられる; context tells them apart. Potential: 明日は弟を連れてこられる (I can bring my brother tomorrow). Passive: 友人にここへ連れてこられた (I was brought here by a friend).',
 [C+'連れてくる:paradigm']],
['V005253','PATTERN',[],
 '「やってくる」的可能形和被動形都是「やってこられる」。可能：「一人でもここまでやってこられた」（一個人也能走到今天這一步）。被動多是表示受到困擾的間接被動：「友人に急にやってこられて困った」（朋友突然跑來，讓我很困擾）。',
 'The potential and the passive of やってくる are both やってこられる. Potential: 一人でもここまでやってこられた (I was able to make it this far on my own). The passive is mostly the indirect passive of being inconvenienced: 友人に急にやってこられて困った (a friend turned up suddenly, which was a nuisance).',
 [C+'やってくる:paradigm']]];
// Guidance notes that are not drafted, with the reason.
const NOT_DRAFTED=Object.freeze({
 [C+'いらっしゃる:masu-imperative']:'Guidance on which exercises honorific forms license, not content to teach; applied through V260-KEIGO-SHEET-001 (F26-001).'
});
module.exports=Object.freeze({drafter,DRAFTS:Object.freeze(DRAFTS.map(Object.freeze)),NOT_DRAFTED});
