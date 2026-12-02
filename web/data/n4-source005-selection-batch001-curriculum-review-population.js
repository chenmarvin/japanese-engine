
'use strict';

const baseReview=require(
  './n4-source005-selection-batch001-curriculum-review.js'
);

const selectionBatch=require(
  './n4-source005-selection-batch001.js'
);

const populationRules=require(
  './n4-source005-selection-batch001-population.js'
);

const pairLayer=require(
  './n4-source005-pair-metadata.js'
);

const reviewableEvidence=require(
  './n4-source005-reviewable-evidence.js'
);

const master=require(
  './v170-master-baseline.js'
);

const populationId=
  'N4-SRC-005-SELECTION-BATCH-001-CURRICULUM-REVIEW-POPULATION';

const normalize=value=>
  String(value)
    .normalize('NFKC')
    .trim();

const lexicalKey=(japanese,kana)=>
  `${normalize(japanese)}|${normalize(kana)}`;

const curated=[
  {
    "reviewSlotId": "N4S005B001R-001",
    "evidenceKey": "ずっと|ずっと",
    "entryId": "1006380",
    "japanese": "ずっと",
    "kana": "ずっと",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "adv",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "continuously; the whole time; all the way; throughout; much (more); (by) far; far and away; a lot; a great deal; far (away); long (ago, before, after); straight; directly",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-002",
    "evidenceKey": "ぶつかる|ぶつかる",
    "entryId": "1011180",
    "japanese": "ぶつかる",
    "kana": "ぶつかる",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "v5r,vi",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "to bump into; to run into; to collide with; to hit; to strike; to encounter; to meet with; to come upon; to face; to run up against; to be confronted with; to clash (of opinions, people, etc.); to conflict; to be at odds (with); to clash (of events); to fall (on); to occur at the same time (as); to tackle head-on (a difficulty); to confront boldly",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-003",
    "evidenceKey": "ぶら下がる|ぶらさがる",
    "entryId": "1011240",
    "japanese": "ぶら下がる",
    "kana": "ぶらさがる",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "v5r,vi",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "to hang down (from); to dangle; to swing; to be suspended; to be within one's reach; to dangle (before one's eyes); to be completely reliant on; to be entirely dependent on",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-004",
    "evidenceKey": "ぶら下げる|ぶらさげる",
    "entryId": "1011250",
    "japanese": "ぶら下げる",
    "kana": "ぶらさげる",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "v1,vt",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "to hang; to suspend; to dangle; to swing; to carry",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-005",
    "evidenceKey": "ぼやける|ぼやける",
    "entryId": "1011860",
    "japanese": "ぼやける",
    "kana": "ぼやける",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "v1,vi",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "to become dim; to become blurred",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-006",
    "evidenceKey": "めっきり|めっきり",
    "entryId": "1012470",
    "japanese": "めっきり",
    "kana": "めっきり",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "adv,adv-to",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "remarkably; noticeably; visibly; considerably; perceptibly; appreciably; very much",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-007",
    "evidenceKey": "もっと|もっと",
    "entryId": "1012620",
    "japanese": "もっと",
    "kana": "もっと",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "adv",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "(some) more; even more; longer; further",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-008",
    "evidenceKey": "ややこしい|ややこしい",
    "entryId": "1012870",
    "japanese": "ややこしい",
    "kana": "ややこしい",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "adj-i",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "complicated; complex; intricate; confusing; difficult; troublesome",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-009",
    "evidenceKey": "やり方|やりかた",
    "entryId": "1012960",
    "japanese": "やり方",
    "kana": "やりかた",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "way (of doing); manner; method; means",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-010",
    "evidenceKey": "ゆとり|ゆとり",
    "entryId": "1013070",
    "japanese": "ゆとり",
    "kana": "ゆとり",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "adj-f,n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "elbowroom; leeway; room; reserve; margin; allowance; latitude; time (to spare)",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-011",
    "evidenceKey": "アイデア|アイデア",
    "entryId": "1014210",
    "japanese": "アイデア",
    "kana": "アイデア",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "idea",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-012",
    "evidenceKey": "アルバム|アルバム",
    "entryId": "1019450",
    "japanese": "アルバム",
    "kana": "アルバム",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "album",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-013",
    "evidenceKey": "ウイルス|ウイルス",
    "entryId": "1025450",
    "japanese": "ウイルス",
    "kana": "ウイルス",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "virus",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-014",
    "evidenceKey": "リットル|リットル",
    "entryId": "1141870",
    "japanese": "リットル",
    "kana": "リットル",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "litre; liter",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-015",
    "evidenceKey": "安否|あんぴ",
    "entryId": "1154230",
    "japanese": "安否",
    "kana": "あんぴ",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "safety; welfare; well-being",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-016",
    "evidenceKey": "一口|ひとくち",
    "entryId": "1162370",
    "japanese": "一口",
    "kana": "ひとくち",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "mouthful; morsel; bite; gulp; sip; draft; draught; one word; in short; one share; one stock; one contribution",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-017",
    "evidenceKey": "園内|えんない",
    "entryId": "1613610",
    "japanese": "園内",
    "kana": "えんない",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "inside the kindergarten; inside the zoo; inside the garden; inside the park",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-018",
    "evidenceKey": "押し付ける|おしつける",
    "entryId": "1180360",
    "japanese": "押し付ける",
    "kana": "おしつける",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "v1,vt",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "to press against; to push against; to force against; to foist on (task, responsibility); to impose (one's will)",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-019",
    "evidenceKey": "花だん|かだん",
    "entryId": "1590460",
    "japanese": "花だん",
    "kana": "かだん",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "flower bed",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-020",
    "evidenceKey": "学習|がくしゅう",
    "entryId": "1206820",
    "japanese": "学習",
    "kana": "がくしゅう",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n,vs,vt",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "learning; study",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-021",
    "evidenceKey": "甘える|あまえる",
    "entryId": "1213440",
    "japanese": "甘える",
    "kana": "あまえる",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "v1,vi",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "to behave like a spoiled child; to fawn on; to take advantage of; to presume upon (e.g. another's benevolence); to depend on",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-022",
    "evidenceKey": "宮殿|きゅうでん",
    "entryId": "1228470",
    "japanese": "宮殿",
    "kana": "きゅうでん",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "palace",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-023",
    "evidenceKey": "漁船|ぎょせん",
    "entryId": "1233050",
    "japanese": "漁船",
    "kana": "ぎょせん",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "fishing boat",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-024",
    "evidenceKey": "恐ろしい|おそろしい",
    "entryId": "1236690",
    "japanese": "恐ろしい",
    "kana": "おそろしい",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "adj-i",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "terrible; dreadful; terrifying; frightening; surprising; startling; tremendous; amazing",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-025",
    "evidenceKey": "勤め先|つとめさき",
    "entryId": "1240910",
    "japanese": "勤め先",
    "kana": "つとめさき",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "place of work",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-026",
    "evidenceKey": "見詰める|みつめる",
    "entryId": "1604580",
    "japanese": "見詰める",
    "kana": "みつめる",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "v1,vt",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "to stare (at); to gaze (at); to look hard (at); to watch intently; to fix one's eyes (on)",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-027",
    "evidenceKey": "言葉つかい|ことばづかい",
    "entryId": "1264560",
    "japanese": "言葉つかい",
    "kana": "ことばづかい",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "speech; expression; wording; language",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-028",
    "evidenceKey": "交代|こうだい",
    "entryId": "1592990",
    "japanese": "交代",
    "kana": "こうだい",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n,vi,vs,vt",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "change; alternation; rotation; replacement; substitution; shift; relief; taking turns",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-029",
    "evidenceKey": "更衣室|こういしつ",
    "entryId": "1279330",
    "japanese": "更衣室",
    "kana": "こういしつ",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "locker room; changing room; dressing room",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-030",
    "evidenceKey": "合言葉|あいことば",
    "entryId": "1586060",
    "japanese": "合言葉",
    "kana": "あいことば",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "password; watchword; motto; slogan",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-031",
    "evidenceKey": "作者|さくしゃ",
    "entryId": "1297710",
    "japanese": "作者",
    "kana": "さくしゃ",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "creator (of a work); author; writer; artist; composer; playwright; dramatist",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-032",
    "evidenceKey": "子守唄|こもりうた",
    "entryId": "1307950",
    "japanese": "子守唄",
    "kana": "こもりうた",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "lullaby",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-033",
    "evidenceKey": "時代劇|じだいげき",
    "entryId": "1316310",
    "japanese": "時代劇",
    "kana": "じだいげき",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "historical play; period drama",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-034",
    "evidenceKey": "書き直す|かきなおす",
    "entryId": "1343830",
    "japanese": "書き直す",
    "kana": "かきなおす",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "v5s,vt",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "to write out; to make a fair copy; to rewrite",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-035",
    "evidenceKey": "商社|しょうしゃ",
    "entryId": "1347080",
    "japanese": "商社",
    "kana": "しょうしゃ",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "trading company",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-036",
    "evidenceKey": "真夜中|まよなか",
    "entryId": "1364380",
    "japanese": "真夜中",
    "kana": "まよなか",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "adv,n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "dead of night; midnight",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-037",
    "evidenceKey": "図書室|としょしつ",
    "entryId": "1370440",
    "japanese": "図書室",
    "kana": "としょしつ",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "library (usu. single-room); small library",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-038",
    "evidenceKey": "成年|せいねん",
    "entryId": "1375830",
    "japanese": "成年",
    "kana": "せいねん",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "adult age; majority",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-039",
    "evidenceKey": "生後|せいご",
    "entryId": "1378950",
    "japanese": "生後",
    "kana": "せいご",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "adv,n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "post-natal; since birth",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-040",
    "evidenceKey": "草原|くさわら",
    "entryId": "1401970",
    "japanese": "草原",
    "kana": "くさわら",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "grassy field; grassland; meadow",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-041",
    "evidenceKey": "大雨|おおあめ",
    "entryId": "1413070",
    "japanese": "大雨",
    "kana": "おおあめ",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "heavy rain; torrential rainfall; downpour",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-042",
    "evidenceKey": "短編|たんぺん",
    "entryId": "1597300",
    "japanese": "短編",
    "kana": "たんぺん",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "short story; short film; short poem",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-043",
    "evidenceKey": "地道|じみち",
    "entryId": "1421400",
    "japanese": "地道",
    "kana": "じみち",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "adj-na,n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "steady; honest; sober; straightforward; reliable",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-044",
    "evidenceKey": "通貨|つうか",
    "entryId": "1433050",
    "japanese": "通貨",
    "kana": "つうか",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "currency",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-045",
    "evidenceKey": "提案|ていあん",
    "entryId": "1436320",
    "japanese": "提案",
    "kana": "ていあん",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n,vs,vt",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "proposal; proposition; suggestion",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-046",
    "evidenceKey": "日本人|にほんじん",
    "entryId": "1464700",
    "japanese": "日本人",
    "kana": "にほんじん",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "Japanese person",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-047",
    "evidenceKey": "廃棄物|はいきぶつ",
    "entryId": "1472040",
    "japanese": "廃棄物",
    "kana": "はいきぶつ",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "waste matter; waste; garbage; trash",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-048",
    "evidenceKey": "班長|はんちょう",
    "entryId": "1481650",
    "japanese": "班長",
    "kana": "はんちょう",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "squad leader; group leader; team leader",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-049",
    "evidenceKey": "飛びだす|とびだす",
    "entryId": "1485350",
    "japanese": "飛びだす",
    "kana": "とびだす",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "v5s,vi",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "to jump out; to leap out; to fly out; to run out; to rush out; to bolt out; to appear (suddenly); to emerge; to come out; to protrude; to project; to jut out; to stick out; to leave (a company, one's hometown, etc.); to run away (from home); to cut ties with; to start flying",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-050",
    "evidenceKey": "不十分|ふじゅうぶん",
    "entryId": "1492740",
    "japanese": "不十分",
    "kana": "ふじゅうぶん",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "adj-na,n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "insufficient; inadequate; imperfect",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-051",
    "evidenceKey": "編集者|へんしゅうしゃ",
    "entryId": "1512010",
    "japanese": "編集者",
    "kana": "へんしゅうしゃ",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "editor (in publishing, etc.)",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-052",
    "evidenceKey": "冷え込む|ひえこむ",
    "entryId": "1556640",
    "japanese": "冷え込む",
    "kana": "ひえこむ",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "v5m,vi",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "to get (very) cold; to get (much) colder; to feel very cold (of the body); to be chilled to the bone; to worsen (of relations, economic conditions, etc.); to decline",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-053",
    "evidenceKey": "枠組み|わくぐみ",
    "entryId": "1606690",
    "japanese": "枠組み",
    "kana": "わくぐみ",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "frame (physical structure); framework; framework (of a plan, system, etc.); structure; outline",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-054",
    "evidenceKey": "乱用|らんよう",
    "entryId": "1549120",
    "japanese": "乱用",
    "kana": "らんよう",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n,vs,vt",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "abuse; misuse; misappropriation; using to excess",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-055",
    "evidenceKey": "模索|もさく",
    "entryId": "1533660",
    "japanese": "模索",
    "kana": "もさく",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n,vs,vt",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "groping (for); fumbling around (for); searching (for an answer, solution, etc.); trying to find",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-056",
    "evidenceKey": "憂い|うれい",
    "entryId": "1540740",
    "japanese": "憂い",
    "kana": "うれい",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "n",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "sorrow; grief; anguish; distress; anxiety; worry; trouble; affliction; fear; misgivings",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-057",
    "evidenceKey": "やり直す|やりなおす",
    "entryId": "1605620",
    "japanese": "やり直す",
    "kana": "やりなおす",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "v5s,vt",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "to do over again; to redo; to start over; to remake; to resume; to recommence",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-058",
    "evidenceKey": "取り入れる|とりいれる",
    "entryId": "1326880",
    "japanese": "取り入れる",
    "kana": "とりいれる",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "v1,vt",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "to take in; to gather in; to adopt (e.g. an idea); to accept (e.g. advice); to introduce (e.g. technology); to borrow (e.g. a word); to harvest; to reap",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-059",
    "evidenceKey": "待ち望む|まちのぞむ",
    "entryId": "1410580",
    "japanese": "待ち望む",
    "kana": "まちのぞむ",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "v5m,vt",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "to wait eagerly for; to look forward to",
    "curationBasis": "explicit-manual-evidence-review-workload"
  },
  {
    "reviewSlotId": "N4S005B001R-060",
    "evidenceKey": "見つめる|みつめる",
    "entryId": "1604580",
    "japanese": "見つめる",
    "kana": "みつめる",
    "reconciliationCategory": "additional-exact-new",
    "pairPos": "v1,vt",
    "misc": "",
    "field": "",
    "dialect": "",
    "metadataDiffers": "no",
    "gloss": "to stare (at); to gaze (at); to look hard (at); to watch intently; to fix one's eyes (on)",
    "curationBasis": "explicit-manual-evidence-review-workload"
  }
];

if(curated.length!==60){
  throw new Error(
    'Source005 Batch001 curriculum-review population must contain exactly 60 records'
  );
}

const curatedKeys=curated.map(
  row=>lexicalKey(
    row.japanese,
    row.kana
  )
);

if(new Set(curatedKeys).size!==60){
  throw new Error(
    'Source005 Batch001 curriculum-review population contains duplicate lexical identities'
  );
}

const reviewableByKey=new Map(
  reviewableEvidence.reviewable.map(
    record=>[
      lexicalKey(
        record.japanese,
        record.kana
      ),
      record
    ]
  )
);

const pairByKey=new Map(
  pairLayer.reviewableRecords.map(
    record=>[
      lexicalKey(
        record.japanese,
        record.kana
      ),
      record
    ]
  )
);

const slots=curated.map(
  (curatedRecord,index)=>{
    const evidenceKey=lexicalKey(
      curatedRecord.japanese,
      curatedRecord.kana
    );

    const evidenceRecord=
      reviewableByKey.get(evidenceKey);

    const pairRecord=
      pairByKey.get(evidenceKey);

    if(!evidenceRecord){
      throw new Error(
        `Missing reviewable evidence: ${evidenceKey}`
      );
    }

    if(!pairRecord){
      throw new Error(
        `Missing pair metadata: ${evidenceKey}`
      );
    }

    if(
      String(evidenceRecord.entryId)!==
      String(curatedRecord.entryId)
    ){
      throw new Error(
        `Reviewable entryId mismatch: ${evidenceKey}`
      );
    }

    if(
      String(pairRecord.entryId)!==
      String(curatedRecord.entryId)
    ){
      throw new Error(
        `Pair entryId mismatch: ${evidenceKey}`
      );
    }

    const expectedSlotId=
      `N4S005B001R-${String(index+1).padStart(3,'0')}`;

    if(
      curatedRecord.reviewSlotId!==
      expectedSlotId
    ){
      throw new Error(
        `Unexpected curated slot ID: ${curatedRecord.reviewSlotId}`
      );
    }

    return Object.freeze({
      reviewSlotId:expectedSlotId,
      evidenceKey,
      entryId:pairRecord.entryId,
      japanese:pairRecord.japanese,
      kana:pairRecord.kana,
      pairPos:Object.freeze(
        [...pairRecord.pairPos]
      ),
      misc:Object.freeze(
        [...pairRecord.pairMisc]
      ),
      field:Object.freeze(
        [...pairRecord.pairField]
      ),
      dialect:Object.freeze(
        [...pairRecord.pairDialect]
      ),
      gloss:curatedRecord.gloss,
      curriculumRationale:null,
      canonicalSurfaceReview:null,
      controlledPosReview:null,
      lexicalVsConstructionReview:null,
      registerDomainReview:null,
      sameKanaReview:null,
      orthographicReview:null,
      decision:'pending',
      reviewNote:null
    });
  }
);

const note=
  'This layer populates exactly 60 explicit manually curated Source005 evidence records into the Batch001 curriculum-review workload. ' +
  'Population preserves NFKC-trimmed Japanese+kana lexical identity, pair-applicable JMdict metadata, source gloss evidence, and traceability. ' +
  'The 60 records were curated for manual review and are not selected by source order, diagnostic rank, diagnostic score, common evidence, raw POS, mechanical POS mapping, or gloss keywords. ' +
  'All curriculum, canonical-surface, controlled-POS, lexical-vs-construction, register/domain, same-kana, and orthographic decisions remain pending. ' +
  'Population does not mean N4 membership, does not accept any vocabulary item, does not select any item for promotion, assigns no candidate ID or Vocabulary ID, does not mutate Master Vocabulary, and does not promote any record.';

module.exports=Object.freeze({
  populationId,
  reviewId:baseReview.reviewId,
  sourceId:'N4-SRC-005',
  role:'explicit-manual-review-workload-population',
  level:'N4',

  masterBoundary:'V001170',
  masterCount:1170,

  reviewableReservoirCount:32365,
  batchTarget:60,

  populationMode:
    'explicit-curated-evidence-population',

  sourceOrderDeterminesPopulation:false,
  diagnosticRankDeterminesPopulation:false,
  diagnosticScoreDeterminesPopulation:false,
  commonEvidenceDeterminesPopulation:false,
  rawPosDeterminesPopulation:false,
  mechanicalPosMappingDeterminesPopulation:false,
  glossKeywordDeterminesPopulation:false,

  populationImpliesN4Membership:false,
  populationImpliesAcceptance:false,
  populationImpliesSelection:false,
  populationImpliesPromotion:false,

  curriculumDecisionPerformed:false,
  controlledPosDecisionPerformed:false,
  canonicalSurfaceDecisionPerformed:false,
  lexicalVsConstructionDecisionPerformed:false,
  registerDomainDecisionPerformed:false,
  sameKanaDecisionPerformed:false,
  orthographicDecisionPerformed:false,

  candidateAssignmentPerformed:false,
  vocabularyIdAssignmentPerformed:false,
  masterMutationPerformed:false,
  promotionPerformed:false,

  populationPerformed:true,
  populatedCount:slots.length,

  slots:Object.freeze(slots),

  nextStage:
    'perform-explicit-record-by-record-curriculum-review',

  note
});
