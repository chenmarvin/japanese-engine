'use strict';
// v2.90 F29-005: dispositions of the owner notes on V290-USAGE-SHEET-001 (an ACCEPT with a note is binding).
// Row: [usageId, kind ('TEXT_REVISED'|'NO_CHANGE'), summary, zh-TW, en]; null keeps the draft text in that language.
// 2026-12-17: V290-USAGE-SHEET-001 returned, all 24 ACCEPT with notes. Every correction gives its replacement text, which is
// applied verbatim: UN000698 (ピアス) and UN000705 (ボウリング) both texts; UN000699, UN000708, UN000710, UN000714, UN000718
// and UN000720 the English. No wording was completed by Claude, so nothing waits on a confirmation sheet. The other notes
// confirm the draft.
const REVISIONS=Object.freeze([
 ['UN000697','NO_CHANGE','Owner accepts; 通常/usually keeps the ピーマン／パプリカ contrast from being absolute.',null,null],
 ['UN000698','TEXT_REVISED','Owner correction applied verbatim: a usual-use qualifier, so the contrast is not absolute.',
  '「ピアス」通常指需穿耳洞佩戴的耳環，也可以指其他穿孔飾品。在日本，夾式、不需要耳洞的耳環通常叫「イヤリング」。',
  'In Japanese, ピアス usually refers to earrings for pierced ears, or to other body-piercing jewelry. Clip-on or non-pierced earrings are usually called イヤリング.'],
 ['UN000699','TEXT_REVISED','Owner correction applied verbatim: English improved; the examples are not all possible uses; unlimited drinks are not necessarily free of charge.',
  null,
  'フリー is often used in fixed expressions: フリーのカメラマン (a freelance photographer), フリードリンク (unlimited drinks, depending on the arrangement). It does not stand in for every sense of English “free”: “free of charge” is usually 無料, and “free (not busy)” is usually 暇. Unlimited drinks are not necessarily free of charge.'],
 ['UN000700','NO_CHANGE','Owner accepts; the note avoids implying solid hardwood.',null,null],
 ['UN000701','NO_CHANGE','Owner accepts the typical custard-pudding sense.',null,null],
 ['UN000702','NO_CHANGE','Owner accepts the healthful versus light/mild contrast.',null,null],
 ['UN000703','NO_CHANGE','Owner accepts; short-term child care, commonly at the child’s home; nursery childcare workers are typically 保育士, and not all babysitting takes place at home.',null,null],
 ['UN000704','NO_CHANGE','Owner accepts; ホストファミリー is the family itself.',null,null],
 ['UN000705','TEXT_REVISED','Owner correction applied verbatim: the spelling point is about usual writing, not 口語.',
  '保齡球這項運動的標準常用寫法是「ボウリング」。「ボーリング」通常指鑽孔、鑽探，不過有時也可見用「ボーリング」表示保齡球。',
  'The usual recommended spelling for the sport is ボウリング. ボーリング usually means drilling or boring, although it is also sometimes used for the sport.'],
 ['UN000706','NO_CHANGE','Owner accepts the ボス／上司 register note.',null,null],
 ['UN000707','NO_CHANGE','Owner accepts the two loanword senses of ポーズ.',null,null],
 ['UN000708','TEXT_REVISED','Owner correction applied verbatim: マジックを見せる translated more precisely.',
  null,
  'マジック has two separate senses: magic or magic tricks (マジックを見せる: show someone a magic trick), and a felt-tip marker (from a brand name). Context tells them apart.'],
 ['UN000709','NO_CHANGE','Owner accepts; 洋菇 is appropriate Taiwan Traditional Chinese.',null,null],
 ['UN000710','TEXT_REVISED','Owner correction applied verbatim: English phrasing smoothed.',
  null,
  'In Japanese, マニキュア usually means nail polish or applying nail polish, rather than the full nail-care treatment referred to by English “manicure.” Nail care is ネイルケア.'],
 ['UN000711','NO_CHANGE','Owner accepts the kitchen blender sense; 果汁機 is natural Taiwanese usage.',null,null],
 ['UN000712','NO_CHANGE','Owner accepts the メロン／スイカ distinction.',null,null],
 ['UN000713','NO_CHANGE','Owner accepts the live performance versus live broadcast contrast.',null,null],
 ['UN000714','TEXT_REVISED','Owner correction applied verbatim: idiomatic English for the example.',
  null,
  'ライン is a general “line” or threshold: 合格ラインは70点です (the passing mark is 70 points). It sounds the same as the messaging service LINE, but they are different things.'],
 ['UN000715','NO_CHANGE','Owner accepts the Japanese 新聞 versus Taiwan Chinese 新聞 false-friend distinction.',null,null],
 ['UN000716','NO_CHANGE','Owner accepts the 閉める／閉まる and ている／てある contrasts.',null,null],
 ['UN000717','NO_CHANGE','Owner accepts; 電気が消してあります when the deliberate left-off state is relevant, 電気が消えています for the ordinary state.',null,null],
 ['UN000718','TEXT_REVISED','Owner correction applied verbatim: final English wording smoothed.',
  null,
  '布団が干してあります means the futon has been put out to air and is still out; it does not necessarily mean it is dry yet. Here てある describes the state resulting from a deliberate action (putting it out to air), not the completion of drying.'],
 ['UN000719','NO_CHANGE','Owner accepts; 友人 is somewhat more formal than 友達 and suits と共に.',null,null],
 ['UN000720','TEXT_REVISED','Owner correction applied verbatim: English naturalness; age alone is not equated with rank.',
  null,
  '目上（の人） refers to someone regarded as senior to you because of age, seniority or social/professional rank, not only your boss or older relatives: 目上の人には敬語を使います (use keigo with people senior to you).']
]);
const CONFIRM=Object.freeze([]);
module.exports=Object.freeze({REVISIONS,CONFIRM});
