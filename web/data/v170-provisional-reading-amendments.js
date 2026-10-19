'use strict';
// Dictionary-backed draft authorship, not independent editorial sign-off.
// Source identities/readings and all review gates remain unchanged.
const data = [
  [144, '我', 'あれ', 'are', 'われ', 'ware',
    '「我」という字の読み方を調べます。', '「われ」という じの よみかたを しらべます。',
    'https://kotobank.jp/word/%E6%88%91-456341', 'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',
    'Align the pronoun reading with われ explicitly quoted in the example; the bilingual gloss is I/self, not the demonstrative that. The dictionary also documents the historical first-person あれ reading.'],
  [151, '改定', 'かいじょう', 'kaijou', 'かいてい', 'kaitei',
    '規則の改定について話し合いました。', 'きそくの かいていについて はなしあいました。',
    'https://kotobank.jp/word/%E6%94%B9%E5%AE%9A-458041', 'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',
    'Use the contemporary revision reading in this rules example; the dictionary also documents historical かいじょう.'],
  [176, '破れる', 'われる', 'wareru', 'やぶれる', 'yabureru',
    '紙が破れる音がしました。', 'かみが やぶれる おとが しました。',
    'https://kotobank.jp/word/%E7%A0%B4%E3%82%8C%E3%82%8B-649020', 'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',
    'Use the intransitive tearing reading for paper in the supplied example.'],
  [198, '机', 'つき', 'tsuki', 'つくえ', 'tsukue',
    '机の上に本があります。', 'つくえの うえに ほんが あります。',
    'https://www.kanjipedia.jp/kotoba/0001184800', '漢字ペディア（日本漢字能力検定協会）',
    'Use the standalone desk reading that matches the example and gloss.'],
  [217, '鬼', 'き', 'ki', 'おに', 'oni',
    '昔話には鬼が出てきます。', 'むかしばなしには おにが でてきます。',
    'https://www.kanjipedia.jp/kotoba/0001230200', '漢字ペディア（日本漢字能力検定協会）',
    'Use the standalone ogre reading in the folktale example; キ remains a valid compound reading.'],
  [219, '義兄', 'あに', 'ani', 'ぎけい', 'gikei',
    '義兄は東京に住んでいます。', 'ぎけいは とうきょうに すんでいます。',
    'https://kotobank.jp/word/%E7%BE%A9%E5%85%84-473096', 'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',
    'Align romanization to the dictionary headword reading already used in this brother-in-law example; source alternatives remain pending adjudication.'],
  [220, '義姉', 'あね', 'ane', 'ぎし', 'gishi',
    '義姉は料理が上手です。', 'ぎしは りょうりが じょうずです。',
    'https://kotobank.jp/word/%E7%BE%A9%E5%A7%89-473470', 'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',
    'Align romanization to the dictionary headword reading already used in this sister-in-law example; source alternatives remain pending adjudication.'],
  [221, '義弟', 'おとうと', 'otouto', 'ぎてい', 'gitei',
    '義弟は大学生です。', 'ぎていは だいがくせいです。',
    'https://kotobank.jp/word/%E7%BE%A9%E5%BC%9F-474878', 'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',
    'Align romanization to the dictionary headword reading already used in this brother-in-law example; source alternatives remain pending adjudication.'],
  [222, '義母', 'はは', 'haha', 'ぎぼ', 'gibo',
    '義母に手紙を書きました。', 'ぎぼに てがみを かきました。',
    'https://kotobank.jp/word/%E7%BE%A9%E6%AF%8D-475582', 'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',
    'Align romanization to the dictionary headword reading already used in this mother-in-law example; source alternatives remain pending adjudication.'],
  [223, '義妹', 'いもうと', 'imouto', 'ぎまい', 'gimai',
    '義妹は音楽が好きです。', 'ぎまいは おんがくが すきです。',
    'https://kotobank.jp/word/%E7%BE%A9%E5%A6%B9-475672', 'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',
    'Align romanization to the dictionary headword reading already used in this sister-in-law example; source alternatives remain pending adjudication.'],
  [225, '客', 'かく', 'kaku', 'きゃく', 'kyaku',
    'お客さんが来ました。', 'おきゃくさんが きました。',
    'https://kotobank.jp/word/%E5%AE%A2-459984', 'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',
    'Align the guest reading with おきゃくさん in the example; かく is also a dictionary-attested literary reading, not declared invalid.'],
  [230, '弓', 'ゆ', 'yu', 'ゆみ', 'yumi',
    '弓を使う競技を見ました。', 'ゆみを つかう きょうぎを みました。',
    'https://kotobank.jp/word/%E5%BC%93-145366', 'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',
    'Use the standalone archery noun reading ゆみ in this example; the dictionary also documents ゆ chiefly as a compound-forming reading.'],
  [238, '境', 'きょう', 'kyou', 'さかい', 'sakai',
    '国と国の境について調べます。', 'くにと くにの さかいについて しらべます。',
    'https://www.kanjipedia.jp/sakuin/doukunigi/items/0002556100', '漢字ペディア（日本漢字能力検定協会）',
    'Use the standalone boundary reading in this sentence; do not generalize to compounds such as 境界.'],
  [272, '極める', 'きめる', 'kimeru', 'きわめる', 'kiwameru',
    '一つのことを極めるには時間がかかります。', 'ひとつの ことを きわめるには じかんが かかります。',
    'https://www.kanjipedia.jp/kotoba/0001580300', '漢字ペディア（日本漢字能力検定協会）',
    'Use the reading for reaching mastery or an extreme in the supplied context; other senses need separate adjudication.'],
  [273, '結う', 'いう', 'iu', 'ゆう', 'yuu',
    '髪を結う仕事をしています。', 'かみを ゆう しごとを しています。',
    'https://kotobank.jp/word/%E7%B5%90%E3%81%86-650165', 'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',
    'Use the dictionary headword reading ゆう for tying hair in this contemporary example; the dictionary also documents the alternative いう form.'],
  [290, '門', 'と', 'to', 'もん', 'mon',
    '大きな門を通りました。', 'おおきな もんを とおりました。',
    'https://kotobank.jp/word/%E9%96%80-143120', 'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',
    'Use the dictionary gate reading もん in this passage-through-a-gate example; preserve source と for separate contextual adjudication.'],
  [333, '左右', 'そう', 'sou', 'さゆう', 'sayuu',
    '左右をよく見てください。', 'さゆうを よく みてください。',
    'https://kotobank.jp/word/%E5%B7%A6%E5%8F%B3-508717', 'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',
    'Prefer the contemporary left-and-right reading here; そう is also a documented older reading.'],
  [366, '酸味', 'すみ', 'sumi', 'さんみ', 'sanmi',
    'この果物には酸味があります。', 'この くだものには さんみが あります。',
    'https://kotobank.jp/word/%E9%85%B8%E5%91%B3-514910', 'デジタル大辞泉・精選版 日本国語大辞典（コトバンク）',
    'Align the headword romanization to さんみ already used in the example; すみ is also a dictionary-attested reading.']
];
const records = Object.freeze(data.map(([number, sourceHeadword, sourceKana, sourceRomaji,
  correctedKana, romaji, exampleJapanese, exampleKana, url, dictionary, rationale]) => Object.freeze({
  selectionId: 'V170S005D' + String(number).padStart(6, '0'),
  sourceHeadword, sourceKana, sourceRomaji, correctedKana, romaji,
  exampleJapanese, exampleKana,
  citation: Object.freeze({url, dictionary, accessedOn: '2026-10-19'}), rationale,
  status: 'PROVISIONAL_AMENDMENT_PENDING_REVIEW', reviewerApproved: false, eligibleForPromotion: false
})));
const byId = new Map(records.map(record => [record.selectionId, record]));
function applyToDraft(draft) {
  const amendment = byId.get(draft.selectionId);
  if (!amendment) return Object.freeze(draft);
  if (draft.japanese !== amendment.sourceHeadword || draft.kana !== amendment.sourceKana ||
      draft.romaji !== amendment.sourceRomaji || draft.coreExampleJapanese !== amendment.exampleJapanese) {
    throw new Error('Provisional reading amendment source/context mismatch: ' + draft.selectionId);
  }
  if (draft.status !== 'Draft' || draft.eligibleForPromotion !== false ||
      draft.romajiValidated !== false || draft.bilingualReviewed !== false || draft.coreExampleReviewed !== false) {
    throw new Error('Reading amendments apply only to unapproved drafts');
  }
  return Object.freeze({...draft, correctedKana: amendment.correctedKana, romaji: amendment.romaji,
    coreExampleKana: amendment.exampleKana,
    reviewNote: draft.reviewNote + ' Provisional contextual reading amendment: ' + amendment.rationale +
      ' Dictionary evidence (' + amendment.citation.accessedOn + '): ' + amendment.citation.url +
      ' Independent editorial review remains pending.'});
}
module.exports = Object.freeze({records, applyToDraft, approvalImplied: false, promotionPerformed: false});
