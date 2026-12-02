'use strict';
// Authored practice-batch-2 AI assessments and fixed evidence snapshots. No production decisions.
module.exports = [
  {
    "selectionId": "N4S005B003-233",
    "selectionSourcePath": "./n4-source005-selection-batch003.js",
    "expectedSource": {
      "sourceRef": "Source005:1240200",
      "sourceEntryId": "1240200",
      "japanese": "極めて",
      "kana": "きわめて",
      "sourcePosEvidence": [
        "ADV"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "selectionId": "N4S005B003-233",
      "reviewSlotId": "N4S005B003-R447",
      "entryId": "1240200",
      "japanese": "極めて",
      "kana": "きわめて",
      "controlledPos": "ADV",
      "canonicalHeadword": "極めて",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION",
      "sourceEvidenceRef": {
        "sourceId": "Source005",
        "entryId": "1240200",
        "japanese": "極めて",
        "kana": "きわめて",
        "reconciliationCategory": "additional-exact-new",
        "rawPos": [
          "adv"
        ],
        "commonEvidence": [
          "spelling-common",
          "reading-common"
        ],
        "misc": [],
        "field": [],
        "dialect": []
      },
      "decision": "RETAIN"
    },
    "expectedDraft": {
      "selectionId": "N4S005B003-233",
      "romaji": "kiwamete",
      "baseForm": "極めて",
      "canonicalHeadword": "極めて",
      "meanings": {
        "en": "extremely; exceedingly",
        "zh-TW": "極其；非常"
      },
      "reviewNote": "Provisional: linguistic, orthographic, curriculum and example review pending.",
      "coreExampleJapanese": "これは極めて重要な問題です。",
      "coreExampleKana": "これは きわめて じゅうような もんだいです。",
      "coreExampleTranslations": {
        "en": "This is an extremely important issue.",
        "zh-TW": "這是極其重要的問題。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "極めて",
      "kana": "きわめて",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "極めて is the extreme-degree adverb here, not the historical certainly sense."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kiwamete matches きわめて under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain 極めて / きわめて and source ADV. The selected lexical entry and prefixed spelling are attested; no source rewrite is proposed."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "極めて is the extreme-degree adverb here, not the historical certainly sense. Extremely important / 極其重要 and the two degree glosses agree."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "極めて重要な問題 uses adverb plus na-adjective naturally."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: これは きわめて じゅうような もんだいです。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Extremely important / 極其重要 and the two degree glosses agree."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Extremely important / 極其重要 and the two degree glosses agree."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful degree emphasis in explanations; fairly formal compared with とても.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%A5%B5%E3%82%81%E3%81%A6-480681",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "極めて is the extreme-degree adverb here, not the historical certainly sense."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch003.js",
        "entryId": "1240200",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "極めて is the extreme-degree adverb here, not the historical certainly sense. 極めて重要な問題 uses adverb plus na-adjective naturally. Extremely important / 極其重要 and the two degree glosses agree. Useful degree emphasis in explanations; fairly formal compared with とても."
  },
  {
    "selectionId": "N4S005B003-234",
    "selectionSourcePath": "./n4-source005-selection-batch003.js",
    "expectedSource": {
      "sourceRef": "Source005:1240510",
      "sourceEntryId": "1240510",
      "japanese": "極力",
      "kana": "きょくりょく",
      "sourcePosEvidence": [
        "ADV"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "selectionId": "N4S005B003-234",
      "reviewSlotId": "N4S005B003-R448",
      "entryId": "1240510",
      "japanese": "極力",
      "kana": "きょくりょく",
      "controlledPos": "ADV",
      "canonicalHeadword": "極力",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION",
      "sourceEvidenceRef": {
        "sourceId": "Source005",
        "entryId": "1240510",
        "japanese": "極力",
        "kana": "きょくりょく",
        "reconciliationCategory": "additional-exact-new",
        "rawPos": [
          "adv"
        ],
        "commonEvidence": [
          "spelling-common",
          "reading-common"
        ],
        "misc": [],
        "field": [],
        "dialect": []
      },
      "decision": "RETAIN"
    },
    "expectedDraft": {
      "selectionId": "N4S005B003-234",
      "romaji": "kyokuryoku",
      "baseForm": "極力",
      "canonicalHeadword": "極力",
      "meanings": {
        "en": "as much as possible",
        "zh-TW": "盡可能；竭盡全力"
      },
      "reviewNote": "Provisional: linguistic, orthographic, curriculum and example review pending.",
      "coreExampleJapanese": "無駄を極力減らしてください。",
      "coreExampleKana": "むだを きょくりょく へらして ください。",
      "coreExampleTranslations": {
        "en": "Please reduce waste as much as possible.",
        "zh-TW": "請盡可能減少浪費。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "極力",
      "kana": "きょくりょく",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "極力 means using the utmost effort or as far as possible."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kyokuryoku matches きょくりょく under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain 極力 / きょくりょく and source ADV. The selected lexical entry and prefixed spelling are attested; no source rewrite is proposed."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "極力 means using the utmost effort or as far as possible. Reduce waste as much as possible / 盡可能減少浪費 preserves effort rather than a guarantee of eliminating all waste."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "無駄を極力減らす is a natural effort-oriented request."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: むだを きょくりょく へらして ください。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Reduce waste as much as possible / 盡可能減少浪費 preserves effort rather than a guarantee of eliminating all waste."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Reduce waste as much as possible / 盡可能減少浪費 preserves effort rather than a guarantee of eliminating all waste."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful requests and effort descriptions; contrast degree 極めて with effort 極力.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%A5%B5%E5%8A%9B-479557",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "極力 means using the utmost effort or as far as possible."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch003.js",
        "entryId": "1240510",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "極力 means using the utmost effort or as far as possible. 無駄を極力減らす is a natural effort-oriented request. Reduce waste as much as possible / 盡可能減少浪費 preserves effort rather than a guarantee of eliminating all waste. Useful requests and effort descriptions; contrast degree 極めて with effort 極力."
  },
  {
    "selectionId": "N4S005B003-235",
    "selectionSourcePath": "./n4-source005-selection-batch003.js",
    "expectedSource": {
      "sourceRef": "Source005:1951150",
      "sourceEntryId": "1951150",
      "japanese": "決まって",
      "kana": "きまって",
      "sourcePosEvidence": [
        "ADV"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "selectionId": "N4S005B003-235",
      "reviewSlotId": "N4S005B003-R449",
      "entryId": "1951150",
      "japanese": "決まって",
      "kana": "きまって",
      "controlledPos": "ADV",
      "canonicalHeadword": "決まって",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION",
      "sourceEvidenceRef": {
        "sourceId": "Source005",
        "entryId": "1951150",
        "japanese": "決まって",
        "kana": "きまって",
        "reconciliationCategory": "additional-exact-new",
        "rawPos": [
          "adv"
        ],
        "commonEvidence": [
          "spelling-common",
          "reading-common"
        ],
        "misc": [],
        "field": [],
        "dialect": []
      },
      "decision": "RETAIN"
    },
    "expectedDraft": {
      "selectionId": "N4S005B003-235",
      "romaji": "kimatte",
      "baseForm": "決まって",
      "canonicalHeadword": "決まって",
      "meanings": {
        "en": "invariably; always",
        "zh-TW": "總是；必定"
      },
      "reviewNote": "Provisional: linguistic, orthographic, curriculum and example review pending.",
      "coreExampleJapanese": "彼は決まって朝七時に起きます。",
      "coreExampleKana": "かれは きまって あさ しちじに おきます。",
      "coreExampleTranslations": {
        "en": "He invariably gets up at seven in the morning.",
        "zh-TW": "他總是在早上七點起床。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "決まって",
      "kana": "きまって",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "決まって is an attested habitual adverb, not just the verb 決まる in te-form."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kimatte matches きまって under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain 決まって / きまって and source ADV. The selected lexical entry and prefixed spelling are attested; no source rewrite is proposed."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "決まって is an attested habitual adverb, not just the verb 決まる in te-form. Invariably / 總是 and seven in the morning agree; 必定 should be interpreted as regularity here."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "決まって朝七時に起きます expresses a recurring fixed habit; 七時 is read しちじ."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: かれは きまって あさ しちじに おきます。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Invariably / 總是 and seven in the morning agree; 必定 should be interpreted as regularity here."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Invariably / 總是 and seven in the morning agree; 必定 should be interpreted as regularity here."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful habit narratives; preserve distinction between lexical habitual use and a resulting decision.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%B1%BA%E3%81%A4%E3%81%A6-3209707",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "決まって is an attested habitual adverb, not just the verb 決まる in te-form."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch003.js",
        "entryId": "1951150",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "決まって is an attested habitual adverb, not just the verb 決まる in te-form. 決まって朝七時に起きます expresses a recurring fixed habit; 七時 is read しちじ. Invariably / 總是 and seven in the morning agree; 必定 should be interpreted as regularity here. Useful habit narratives; preserve distinction between lexical habitual use and a resulting decision."
  },
  {
    "selectionId": "N4S005B003-236",
    "selectionSourcePath": "./n4-source005-selection-batch003.js",
    "expectedSource": {
      "sourceRef": "Source005:1261080",
      "sourceEntryId": "1261080",
      "japanese": "元来",
      "kana": "がんらい",
      "sourcePosEvidence": [
        "ADV"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "selectionId": "N4S005B003-236",
      "reviewSlotId": "N4S005B003-R450",
      "entryId": "1261080",
      "japanese": "元来",
      "kana": "がんらい",
      "controlledPos": "ADV",
      "canonicalHeadword": "元来",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION",
      "sourceEvidenceRef": {
        "sourceId": "Source005",
        "entryId": "1261080",
        "japanese": "元来",
        "kana": "がんらい",
        "reconciliationCategory": "additional-exact-new",
        "rawPos": [
          "adv"
        ],
        "commonEvidence": [
          "spelling-common",
          "reading-common"
        ],
        "misc": [],
        "field": [],
        "dialect": []
      },
      "decision": "RETAIN"
    },
    "expectedDraft": {
      "selectionId": "N4S005B003-236",
      "romaji": "ganrai",
      "baseForm": "元来",
      "canonicalHeadword": "元来",
      "meanings": {
        "en": "originally; by nature",
        "zh-TW": "原本；本來"
      },
      "reviewNote": "Provisional: linguistic, orthographic, curriculum and example review pending.",
      "coreExampleJapanese": "この地域は元来静かな場所でした。",
      "coreExampleKana": "この ちいきは がんらい しずかな ばしょでした。",
      "coreExampleTranslations": {
        "en": "This area was originally a quiet place.",
        "zh-TW": "這個地區原本是個安靜的地方。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "元来",
      "kana": "がんらい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "元来 marks an original state or inherent character; the original-state sense is selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ganrai matches がんらい under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain 元来 / がんらい and source ADV. The selected lexical entry and prefixed spelling are attested; no source rewrite is proposed."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "元来 marks an original state or inherent character; the original-state sense is selected. Originally / 原本 preserves the past state without asserting that a later change actually occurred."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この地域は元来静かな場所でした is a natural statement about the area originally being quiet."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: この ちいきは がんらい しずかな ばしょでした。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Originally / 原本 preserves the past state without asserting that a later change actually occurred."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Originally / 原本 preserves the past state without asserting that a later change actually occurred."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful explanations of origins; the discourse-opening sense is not illustrated by this example.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%85%83%E6%9D%A5-471682",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "元来 marks an original state or inherent character; the original-state sense is selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch003.js",
        "entryId": "1261080",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "元来 marks an original state or inherent character; the original-state sense is selected. この地域は元来静かな場所でした is a natural statement about the area originally being quiet. Originally / 原本 preserves the past state without asserting that a later change actually occurred. Useful explanations of origins; the discourse-opening sense is not illustrated by this example."
  },
  {
    "selectionId": "N4S005B004R007",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1001420",
      "sourceEntryId": "1001420",
      "japanese": "おなら",
      "kana": "おなら",
      "sourcePosEvidence": [
        "N"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R007",
      "japanese": "おなら",
      "kana": "おなら",
      "controlledPos": "N",
      "canonicalHeadword": "おなら",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1001420",
      "sourceGloss": "wind / gas / fart",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R007",
      "romaji": "onara",
      "baseForm": "おなら",
      "canonicalHeadword": "おなら",
      "meanings": {
        "en": "gas; flatulence",
        "zh-TW": "屁；腸胃氣體"
      },
      "reviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
      "coreExampleJapanese": "おならが出ました。",
      "coreExampleKana": "おならが でました。",
      "coreExampleTranslations": {
        "en": "I passed gas.",
        "zh-TW": "我放屁了。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "おなら",
      "kana": "おなら",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "おなら denotes intestinal gas or passing wind; general gas here does not mean fuel."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "onara matches おなら under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain おなら / おなら and source N. The selected lexical entry and prefixed spelling are attested; no source rewrite is proposed."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "おなら denotes intestinal gas or passing wind; general gas here does not mean fuel. I passed gas / 我放屁了 is a natural personal-context rendering of the subject-omitted Japanese."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "おならが出ました naturally reports passing gas; the grammatical subject differs from the idiomatic English subject."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: おならが でました。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I passed gas / 我放屁了 is a natural personal-context rendering of the subject-omitted Japanese."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I passed gas / 我放屁了 is a natural personal-context rendering of the subject-omitted Japanese."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful everyday body vocabulary; label familiar subject matter rather than introducing a medical diagnosis.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%8A%E3%81%AA%E3%82%89-453633",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "おなら denotes intestinal gas or passing wind; general gas here does not mean fuel."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1001420",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "おなら denotes intestinal gas or passing wind; general gas here does not mean fuel. おならが出ました naturally reports passing gas; the grammatical subject differs from the idiomatic English subject. I passed gas / 我放屁了 is a natural personal-context rendering of the subject-omitted Japanese. Useful everyday body vocabulary; label familiar subject matter rather than introducing a medical diagnosis."
  },
  {
    "selectionId": "N4S005B004R010",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1001670",
      "sourceEntryId": "1001670",
      "japanese": "お化け",
      "kana": "おばけ",
      "sourcePosEvidence": [
        "N"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R010",
      "japanese": "お化け",
      "kana": "おばけ",
      "controlledPos": "N",
      "canonicalHeadword": "お化け",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1001670",
      "sourceGloss": "ghost / apparition / goblin / monster / demon / something unusually large",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R010",
      "romaji": "obake",
      "baseForm": "お化け",
      "canonicalHeadword": "お化け",
      "meanings": {
        "en": "ghost; apparition",
        "zh-TW": "鬼怪；幽靈"
      },
      "reviewNote": "Draft: verify curriculum fit, lexical sense and usage before acceptance.",
      "coreExampleJapanese": "子どもはお化けの話を聞きました。",
      "coreExampleKana": "こどもは おばけの はなしを ききました。",
      "coreExampleTranslations": {
        "en": "The child listened to a ghost story.",
        "zh-TW": "孩子聽了一個鬼故事。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お化け",
      "kana": "おばけ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "お化け covers ghosts and apparitions, with monster and unusually-large extensions outside this example."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "obake matches おばけ under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain お化け / おばけ and source N. The selected lexical entry and prefixed spelling are attested; no source rewrite is proposed."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "お化け covers ghosts and apparitions, with monster and unusually-large extensions outside this example. Ghost story / 鬼故事 and the ghost/apparition glosses align."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "お化けの話を聞きました naturally denotes listening to a ghost story."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: こどもは おばけの はなしを ききました。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Ghost story / 鬼故事 and the ghost/apparition glosses align."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Ghost story / 鬼故事 and the ghost/apparition glosses align."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful narrative/cultural vocabulary; teach ghost rather than every dictionary extension at once.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E5%8C%96%E3%81%91-453893",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "お化け covers ghosts and apparitions, with monster and unusually-large extensions outside this example."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1001670",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "お化け covers ghosts and apparitions, with monster and unusually-large extensions outside this example. お化けの話を聞きました naturally denotes listening to a ghost story. Ghost story / 鬼故事 and the ghost/apparition glosses align. Useful narrative/cultural vocabulary; teach ghost rather than every dictionary extension at once."
  },
  {
    "selectionId": "N4S005B004R013",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1001770",
      "sourceEntryId": "1001770",
      "japanese": "お客様",
      "kana": "おきゃくさま",
      "sourcePosEvidence": [
        "N"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R013",
      "japanese": "お客様",
      "kana": "おきゃくさま",
      "controlledPos": "N",
      "canonicalHeadword": "お客様",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1001770",
      "sourceGloss": "guest / visitor / customer / client / shopper / spectator / audience / tourist / sightseer / passenger",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R013",
      "romaji": "okyakusama",
      "baseForm": "お客様",
      "canonicalHeadword": "お客様",
      "meanings": {
        "en": "guest; customer (polite)",
        "zh-TW": "客人；顧客（敬稱）"
      },
      "reviewNote": "Draft: verify honorific register and suitability as a separate curriculum headword.",
      "coreExampleJapanese": "お客様が店に来ました。",
      "coreExampleKana": "おきゃくさまが みせに きました。",
      "coreExampleTranslations": {
        "en": "A customer came to the shop.",
        "zh-TW": "有一位客人來到店裡。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お客様",
      "kana": "おきゃくさま",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000758",
        "japanese": "客",
        "kana": "きゃく",
        "pos": "N",
        "meanings": {
          "zh-TW": "客人；顧客",
          "en": "guest; customer"
        }
      }
    ],
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HONORIFIC_FAMILY_CURRICULUM_OVERLAP",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "お客様 is an attested respectful form of 客, not an unattested spelling."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "okyakusama matches おきゃくさま under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain お客様 / おきゃくさま and source N. The selected lexical entry and prefixed spelling are attested; no source rewrite is proposed."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "お客様 is an attested respectful form of 客, not an unattested spelling. A customer / 一位客人 matches the shop context; the polite/honorific glosses preserve register."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "お客様が店に来ました naturally describes a customer arriving; it need not be customer-facing honorific narration."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: おきゃくさまが みせに きました。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "A customer / 一位客人 matches the shop context; the polite/honorific glosses preserve register."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "A customer / 一位客人 matches the shop context; the polite/honorific glosses preserve register."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Separate-slot curriculum value remains unresolved against existing 客 V000758; exact noncollision does not settle honorific-family overlap.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E5%AE%A2%E6%A7%98-451636",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "お客様 is an attested respectful form of 客, not an unattested spelling."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1001770",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [
      "Adjudicate whether this honorific/polite form merits an additional vocabulary slot or belongs with the existing Master family; preserve all source records.",
      "Keep the attested form and bilingual example pending that curriculum decision."
    ],
    "rationale": "お客様 is an attested respectful form of 客, not an unattested spelling. お客様が店に来ました naturally describes a customer arriving; it need not be customer-facing honorific narration. A customer / 一位客人 matches the shop context; the polite/honorific glosses preserve register. Separate-slot curriculum value remains unresolved against existing 客 V000758; exact noncollision does not settle honorific-family overlap."
  },
  {
    "selectionId": "N4S005B004R017",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1001890",
      "sourceEntryId": "1001890",
      "japanese": "お好み焼き",
      "kana": "おこのみやき",
      "sourcePosEvidence": [
        "N"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R017",
      "japanese": "お好み焼き",
      "kana": "おこのみやき",
      "controlledPos": "N",
      "canonicalHeadword": "お好み焼き",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1001890",
      "sourceGloss": "okonomiyaki / savoury pancake fried on an iron griddle with vegetables, meat and/or seafood and topped with various sauces and condiments",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R017",
      "romaji": "okonomiyaki",
      "baseForm": "お好み焼き",
      "canonicalHeadword": "お好み焼き",
      "meanings": {
        "en": "okonomiyaki; Japanese savory pancake",
        "zh-TW": "大阪燒；日式鹹煎餅"
      },
      "reviewNote": "Draft: verify food terminology, register, and curriculum level.",
      "coreExampleJapanese": "昼ご飯にお好み焼きを食べました。",
      "coreExampleKana": "ひるごはんに おこのみやきを たべました。",
      "coreExampleTranslations": {
        "en": "I ate okonomiyaki for lunch.",
        "zh-TW": "我午餐吃了大阪燒。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お好み焼き",
      "kana": "おこのみやき",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "お好み焼き is a savory griddle-cooked dish with Kansai and Hiroshima variants in the dictionary."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "okonomiyaki matches おこのみやき under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain お好み焼き / おこのみやき and source N. The selected lexical entry and prefixed spelling are attested; no source rewrite is proposed."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "お好み焼き is a savory griddle-cooked dish with Kansai and Hiroshima variants in the dictionary. Okonomiyaki / 大阪燒 is a conventional Taiwanese rendering; 日式鹹煎餅 supplies a descriptive gloss. The Japanese is not a claim of Osaka-only origin."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "昼ご飯にお好み焼きを食べました naturally describes a lunch choice."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: ひるごはんに おこのみやきを たべました。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Okonomiyaki / 大阪燒 is a conventional Taiwanese rendering; 日式鹹煎餅 supplies a descriptive gloss. The Japanese is not a claim of Osaka-only origin."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Okonomiyaki / 大阪燒 is a conventional Taiwanese rendering; 日式鹹煎餅 supplies a descriptive gloss. The Japanese is not a claim of Osaka-only origin."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful food/cultural vocabulary; acknowledge regional variants rather than treating 大阪燒 as a geographical restriction.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E5%A5%BD%E3%81%BF%E7%84%BC-452047",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "お好み焼き is a savory griddle-cooked dish with Kansai and Hiroshima variants in the dictionary."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1001890",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "お好み焼き is a savory griddle-cooked dish with Kansai and Hiroshima variants in the dictionary. 昼ご飯にお好み焼きを食べました naturally describes a lunch choice. Okonomiyaki / 大阪燒 is a conventional Taiwanese rendering; 日式鹹煎餅 supplies a descriptive gloss. The Japanese is not a claim of Osaka-only origin. Useful food/cultural vocabulary; acknowledge regional variants rather than treating 大阪燒 as a geographical restriction."
  },
  {
    "selectionId": "N4S005B004R023",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1001910",
      "sourceEntryId": "1001910",
      "japanese": "お絞り",
      "kana": "おしぼり",
      "sourcePosEvidence": [
        "N"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R023",
      "japanese": "お絞り",
      "kana": "おしぼり",
      "controlledPos": "N",
      "canonicalHeadword": "お絞り",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1001910",
      "sourceGloss": "wet towel (supplied at table) / hot, moistened hand towel",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R023",
      "romaji": "oshibori",
      "baseForm": "お絞り",
      "canonicalHeadword": "お絞り",
      "meanings": {
        "en": "moistened hand towel served at a restaurant",
        "zh-TW": "濕毛巾；餐前擦手巾"
      },
      "reviewNote": "Draft: verify restaurant-context usage and orthographic form.",
      "coreExampleJapanese": "店員がお絞りを持ってきました。",
      "coreExampleKana": "てんいんが おしぼりを もってきました。",
      "coreExampleTranslations": {
        "en": "The server brought a hand towel.",
        "zh-TW": "店員拿來了擦手巾。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お絞り",
      "kana": "おしぼり",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "お絞り is a wrung damp towel for hands or face; restaurant use is a valid selected context."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "oshibori matches おしぼり under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain お絞り / おしぼり and source N. The selected lexical entry and prefixed spelling are attested; no source rewrite is proposed."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "お絞り is a wrung damp towel for hands or face; restaurant use is a valid selected context. The server brought a hand towel / 店員拿來了擦手巾 agrees; moisture is supplied by the gloss, not repeated in each translation."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "店員がお絞りを持ってきました naturally depicts restaurant service."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: てんいんが おしぼりを もってきました。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The server brought a hand towel / 店員拿來了擦手巾 agrees; moisture is supplied by the gloss, not repeated in each translation."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The server brought a hand towel / 店員拿來了擦手巾 agrees; moisture is supplied by the gloss, not repeated in each translation."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful restaurant vocabulary; the gloss is contextual and should not imply towels exist only in restaurants.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E7%B5%9E%E3%82%8A-452461",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "お絞り is a wrung damp towel for hands or face; restaurant use is a valid selected context."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1001910",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "お絞り is a wrung damp towel for hands or face; restaurant use is a valid selected context. 店員がお絞りを持ってきました naturally depicts restaurant service. The server brought a hand towel / 店員拿來了擦手巾 agrees; moisture is supplied by the gloss, not repeated in each translation. Useful restaurant vocabulary; the gloss is contextual and should not imply towels exist only in restaurants."
  },
  {
    "selectionId": "N4S005B004R025",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1001960",
      "sourceEntryId": "1001960",
      "japanese": "お産",
      "kana": "おさん",
      "sourcePosEvidence": [
        "N"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R025",
      "japanese": "お産",
      "kana": "おさん",
      "controlledPos": "N",
      "canonicalHeadword": "お産",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1001960",
      "sourceGloss": "(giving) birth / childbirth / delivery",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R025",
      "romaji": "osan",
      "baseForm": "お産",
      "canonicalHeadword": "お産",
      "meanings": {
        "en": "childbirth; giving birth",
        "zh-TW": "分娩；生產"
      },
      "reviewNote": "Draft: verify lexical register and whether this sense fits the curriculum.",
      "coreExampleJapanese": "お産のために病院へ行きました。",
      "coreExampleKana": "おさんの ために びょういんへ いきました。",
      "coreExampleTranslations": {
        "en": "She went to the hospital to give birth.",
        "zh-TW": "她為了生產去了醫院。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お産",
      "kana": "おさん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "お産 denotes childbirth, with the everyday prefixed form attested."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "osan matches おさん under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain お産 / おさん and source N. The selected lexical entry and prefixed spelling are attested; no source rewrite is proposed."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "お産 denotes childbirth, with the everyday prefixed form attested. She went... / 她... agrees across locales. Japanese leaves the person implicit; she is a context inference rather than an explicit source pronoun."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "お産のために病院へ行きました is natural purpose-plus-motion phrasing."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: おさんの ために びょういんへ いきました。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "She went... / 她... agrees across locales. Japanese leaves the person implicit; she is a context inference rather than an explicit source pronoun."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "She went... / 她... agrees across locales. Japanese leaves the person implicit; she is a context inference rather than an explicit source pronoun."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful family/life-event vocabulary; distinguish the ordinary lexical meaning from medical advice.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E7%94%A3-452224",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "お産 denotes childbirth, with the everyday prefixed form attested."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1001960",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "お産 denotes childbirth, with the everyday prefixed form attested. お産のために病院へ行きました is natural purpose-plus-motion phrasing. She went... / 她... agrees across locales. Japanese leaves the person implicit; she is a context inference rather than an explicit source pronoun. Useful family/life-event vocabulary; distinguish the ordinary lexical meaning from medical advice."
  },
  {
    "selectionId": "N4S005B004R033",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1001980",
      "sourceEntryId": "1001980",
      "japanese": "お使い",
      "kana": "おつかい",
      "sourcePosEvidence": [
        "N"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R033",
      "japanese": "お使い",
      "kana": "おつかい",
      "controlledPos": "N",
      "canonicalHeadword": "お使い",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1001980",
      "sourceGloss": "errand / mission / going on an errand / messenger / bearer / errand boy / errand girl / familiar spirit",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R033",
      "romaji": "otsukai",
      "baseForm": "お使い",
      "canonicalHeadword": "お使い",
      "meanings": {
        "en": "errand; going on an errand",
        "zh-TW": "跑腿；辦事"
      },
      "reviewNote": "Draft: distinguish errand sense from messenger and other dictionary senses.",
      "coreExampleJapanese": "母に頼まれてお使いに行きました。",
      "coreExampleKana": "ははに たのまれて おつかいに いきました。",
      "coreExampleTranslations": {
        "en": "I went on an errand for my mother.",
        "zh-TW": "我受媽媽所託出去跑腿。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お使い",
      "kana": "おつかい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "お使い has an errand sense distinct from messenger or divine-messenger senses."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "otsukai matches おつかい under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain お使い / おつかい and source N. The selected lexical entry and prefixed spelling are attested; no source rewrite is proposed."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "お使い has an errand sense distinct from messenger or divine-messenger senses. For my mother / 受媽媽所託 preserves the request context; both glosses select errands."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "母に頼まれてお使いに行く naturally expresses an errand at the mother's request."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: ははに たのまれて おつかいに いきました。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "For my mother / 受媽媽所託 preserves the request context; both glosses select errands."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "For my mother / 受媽媽所託 preserves the request context; both glosses select errands."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful everyday tasks; the selected lexical sense differs from merely using an object.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E4%BD%BF%E3%81%84-453027",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "お使い has an errand sense distinct from messenger or divine-messenger senses."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1001980",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "お使い has an errand sense distinct from messenger or divine-messenger senses. 母に頼まれてお使いに行く naturally expresses an errand at the mother's request. For my mother / 受媽媽所託 preserves the request context; both glosses select errands. Useful everyday tasks; the selected lexical sense differs from merely using an object."
  },
  {
    "selectionId": "N4S005B004R040",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1002010",
      "sourceEntryId": "1002010",
      "japanese": "お子様",
      "kana": "おこさま",
      "sourcePosEvidence": [
        "N"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R040",
      "japanese": "お子様",
      "kana": "おこさま",
      "controlledPos": "N",
      "canonicalHeadword": "お子様",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1002010",
      "sourceGloss": "(another's) child / child / kid",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R040",
      "romaji": "okosama",
      "baseForm": "お子様",
      "canonicalHeadword": "お子様",
      "meanings": {
        "en": "child (polite reference to someone else's child)",
        "zh-TW": "孩子（敬稱）"
      },
      "reviewNote": "Draft: Check respectful reference and distinction from 子ども.",
      "coreExampleJapanese": "お子様は何歳ですか。",
      "coreExampleKana": "おこさまは なんさいですか。",
      "coreExampleTranslations": {
        "en": "How old is your child?",
        "zh-TW": "請問您的孩子幾歲？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お子様",
      "kana": "おこさま",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000111",
        "japanese": "子供",
        "kana": "こども",
        "pos": "N",
        "meanings": {
          "zh-TW": "孩子；兒童",
          "en": "child"
        }
      },
      {
        "id": "V000792",
        "japanese": "子",
        "kana": "こ",
        "pos": "N",
        "meanings": {
          "zh-TW": "孩子",
          "en": "child"
        }
      }
    ],
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HONORIFIC_FAMILY_CURRICULUM_OVERLAP",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "お子様 respectfully refers to someone else's child, with other child-related commercial uses also attested."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "okosama matches おこさま under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain お子様 / おこさま and source N. The selected lexical entry and prefixed spelling are attested; no source rewrite is proposed."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "お子様 respectfully refers to someone else's child, with other child-related commercial uses also attested. How old is your child / 您的孩子幾歲 preserves respectful reference, not the speaker's own child."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "お子様は何歳ですか naturally asks about the addressee's child; kana なんさい is correct."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: おこさまは なんさいですか。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "How old is your child / 您的孩子幾歲 preserves respectful reference, not the speaker's own child."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "How old is your child / 您的孩子幾歲 preserves respectful reference, not the speaker's own child."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Separate-slot curriculum value remains unresolved against 子供 V000111 and 子 V000792; dictionary attestation alone does not settle family overlap.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E5%AD%90%E6%A7%98-451998",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "お子様 respectfully refers to someone else's child, with other child-related commercial uses also attested."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1002010",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [
      "Adjudicate whether this honorific/polite form merits an additional vocabulary slot or belongs with the existing Master family; preserve all source records.",
      "Keep the attested form and bilingual example pending that curriculum decision."
    ],
    "rationale": "お子様 respectfully refers to someone else's child, with other child-related commercial uses also attested. お子様は何歳ですか naturally asks about the addressee's child; kana なんさい is correct. How old is your child / 您的孩子幾歲 preserves respectful reference, not the speaker's own child. Separate-slot curriculum value remains unresolved against 子供 V000111 and 子 V000792; dictionary attestation alone does not settle family overlap."
  },
  {
    "selectionId": "N4S005B004R051",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1002290",
      "sourceEntryId": "1002290",
      "japanese": "お前",
      "kana": "おまえ",
      "sourcePosEvidence": [
        "N"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R051",
      "japanese": "お前",
      "kana": "おまえ",
      "controlledPos": "N",
      "canonicalHeadword": "お前",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1002290",
      "sourceGloss": "you / before (a god, nobleman, etc.) / in front of",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R051",
      "romaji": "omae",
      "baseForm": "お前",
      "canonicalHeadword": "お前",
      "meanings": {
        "en": "you (very informal; potentially rude)",
        "zh-TW": "你（非常隨便，可能失禮）"
      },
      "reviewNote": "Draft: Register-sensitive; may be rude outside close relationships or fictional dialogue.",
      "coreExampleJapanese": "お前も来るのか。",
      "coreExampleKana": "おまえも くるのか。",
      "coreExampleTranslations": {
        "en": "Are you coming too? (very informal)",
        "zh-TW": "你也要來嗎？（非常隨便的說法）"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お前",
      "kana": "おまえ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "お前 is a second-person pronoun with familiar or downward-address force; old respectful senses do not license modern polite use."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "omae matches おまえ under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain お前 / おまえ and source N. Function is pronominal; engine N is the source-controlled nominal category."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "お前 is a second-person pronoun with familiar or downward-address force; old respectful senses do not license modern polite use. You coming too / 你也要來 preserves the question; explicit very-informal/rudeness notes prevent a neutral-you reading."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "お前も来るのか is a natural rough/familiar question; のか and も are preserved."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: おまえも くるのか。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "You coming too / 你也要來 preserves the question; explicit very-informal/rudeness notes prevent a neutral-you reading."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "You coming too / 你也要來 preserves the question; explicit very-informal/rudeness notes prevent a neutral-you reading."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful recognition of dialogue and close-relationship speech; do not recommend it as a default way to address strangers. Source N is the engine's coarse nominal classification, not denial of pronoun function.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E5%89%8D-138469",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "お前 is a second-person pronoun with familiar or downward-address force; old respectful senses do not license modern polite use."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1002290",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "お前 is a second-person pronoun with familiar or downward-address force; old respectful senses do not license modern polite use. お前も来るのか is a natural rough/familiar question; のか and も are preserved. You coming too / 你也要來 preserves the question; explicit very-informal/rudeness notes prevent a neutral-you reading. Useful recognition of dialogue and close-relationship speech; do not recommend it as a default way to address strangers. Source N is the engine's coarse nominal classification, not denial of pronoun function."
  },
  {
    "selectionId": "N4S005B004R054",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1002370",
      "sourceEntryId": "1002370",
      "japanese": "お袋",
      "kana": "おふくろ",
      "sourcePosEvidence": [
        "N"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R054",
      "japanese": "お袋",
      "kana": "おふくろ",
      "controlledPos": "N",
      "canonicalHeadword": "お袋",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1002370",
      "sourceGloss": "(one's) mother",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R054",
      "romaji": "ofukuro",
      "baseForm": "お袋",
      "canonicalHeadword": "お袋",
      "meanings": {
        "en": "my mother (informal)",
        "zh-TW": "我媽（非正式說法）"
      },
      "reviewNote": "Draft: Check familiar register and speaker-specific nuance.",
      "coreExampleJapanese": "お袋は元気です。",
      "coreExampleKana": "おふくろは げんきです。",
      "coreExampleTranslations": {
        "en": "My mom is doing well.",
        "zh-TW": "我媽身體很好。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お袋",
      "kana": "おふくろ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000024",
        "japanese": "母",
        "kana": "はは",
        "pos": "N",
        "meanings": {
          "zh-TW": "母親；媽媽（自己的）",
          "en": "mother; my mother"
        }
      },
      {
        "id": "V000526",
        "japanese": "お母さん",
        "kana": "おかあさん",
        "pos": "N",
        "meanings": {
          "zh-TW": "母親；媽媽（敬稱）",
          "en": "mother; mom (respectful/familiar)"
        }
      }
    ],
    "recommendation": "AI_RECOMMEND_CORRECT",
    "issueCategory": "REGISTER_QUALIFICATION",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "my mother (informal; chiefly male speech)",
        "zh-TW": "我媽（非正式；現代多為男性用語）"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "お袋 is familiar reference to one's own mother; 大辞泉 notes chiefly male speakers in present-day use, not exclusively men."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ofukuro matches おふくろ under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain お袋 / おふくろ and source N. The selected lexical entry and prefixed spelling are attested; no source rewrite is proposed."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "お袋 is familiar reference to one's own mother; 大辞泉 notes chiefly male speakers in present-day use, not exclusively men. My mom is doing well / 我媽身體很好 agrees. Add chiefly-male usage qualification to both glosses instead of implying a universally interchangeable mother term."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "お袋は元気です is a natural informal report about the speaker's mother."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: おふくろは げんきです。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "My mom is doing well / 我媽身體很好 agrees. Add chiefly-male usage qualification to both glosses instead of implying a universally interchangeable mother term."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "My mom is doing well / 我媽身體很好 agrees. Add chiefly-male usage qualification to both glosses instead of implying a universally interchangeable mother term."
      },
      "curriculumRegister": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful register contrast with 母 V000024 and お母さん V000526; the chiefly-male qualification is a usage tendency, not a prohibition.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E8%A2%8B-454143",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "お袋 is familiar reference to one's own mother; 大辞泉 notes chiefly male speakers in present-day use, not exclusively men."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1002370",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [
      "Review the proposed chiefly-male qualification in both locales before applying it; avoid converting a usage tendency into an exclusive gender rule."
    ],
    "rationale": "お袋 is familiar reference to one's own mother; 大辞泉 notes chiefly male speakers in present-day use, not exclusively men. お袋は元気です is a natural informal report about the speaker's mother. My mom is doing well / 我媽身體很好 agrees. Add chiefly-male usage qualification to both glosses instead of implying a universally interchangeable mother term. Useful register contrast with 母 V000024 and お母さん V000526; the chiefly-male qualification is a usage tendency, not a prohibition."
  },
  {
    "selectionId": "N4S005B004R058",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1002470",
      "sourceEntryId": "1002470",
      "japanese": "お天気",
      "kana": "おてんき",
      "sourcePosEvidence": [
        "N"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R058",
      "japanese": "お天気",
      "kana": "おてんき",
      "controlledPos": "N",
      "canonicalHeadword": "お天気",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1002470",
      "sourceGloss": "weather / mood / temper",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R058",
      "romaji": "otenki",
      "baseForm": "お天気",
      "canonicalHeadword": "お天気",
      "meanings": {
        "en": "weather (polite or familiar form)",
        "zh-TW": "天氣（較客氣或親切的說法）"
      },
      "reviewNote": "Draft: Review relationship with 天気 and natural conversational usage.",
      "coreExampleJapanese": "今日はお天気がいいですね。",
      "coreExampleKana": "きょうは おてんきが いいですね。",
      "coreExampleTranslations": {
        "en": "The weather is nice today, isn't it?",
        "zh-TW": "今天天氣真好，對吧？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お天気",
      "kana": "おてんき",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000161",
        "japanese": "天気",
        "kana": "てんき",
        "pos": "N",
        "meanings": {
          "zh-TW": "天氣",
          "en": "weather"
        }
      }
    ],
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HONORIFIC_FAMILY_CURRICULUM_OVERLAP",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "お天気 politely/familiarly names the weather; the mood sense is not selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "otenki matches おてんき under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain お天気 / おてんき and source N. The selected lexical entry and prefixed spelling are attested; no source rewrite is proposed."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "お天気 politely/familiarly names the weather; the mood sense is not selected. Weather is nice today, isn't it / 今天天氣真好，對吧 preserves evaluative いい and conversational ね."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "今日はお天気がいいですね is a natural conversational weather remark."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: きょうは おてんきが いいですね。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Weather is nice today, isn't it / 今天天氣真好，對吧 preserves evaluative いい and conversational ね."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Weather is nice today, isn't it / 今天天氣真好，對吧 preserves evaluative いい and conversational ね."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Separate-slot value remains unresolved against existing 天気 V000161; semantic identity plus polite prefix requires explicit curriculum adjudication.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E5%A4%A9%E6%B0%97-453228",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "お天気 politely/familiarly names the weather; the mood sense is not selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1002470",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [
      "Adjudicate whether this honorific/polite form merits an additional vocabulary slot or belongs with the existing Master family; preserve all source records.",
      "Keep the attested form and bilingual example pending that curriculum decision."
    ],
    "rationale": "お天気 politely/familiarly names the weather; the mood sense is not selected. 今日はお天気がいいですね is a natural conversational weather remark. Weather is nice today, isn't it / 今天天氣真好，對吧 preserves evaluative いい and conversational ね. Separate-slot value remains unresolved against existing 天気 V000161; semantic identity plus polite prefix requires explicit curriculum adjudication."
  },
  {
    "selectionId": "N4S005B004R068",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1005500",
      "sourceEntryId": "1005500",
      "japanese": "しくじる",
      "kana": "しくじる",
      "sourcePosEvidence": [
        "V1"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R068",
      "japanese": "しくじる",
      "kana": "しくじる",
      "controlledPos": "V1",
      "canonicalHeadword": "しくじる",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1005500",
      "sourceGloss": "to fail / to blunder / to mess up / to screw up / to be dismissed / to be fired",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R068",
      "romaji": "shikujiru",
      "baseForm": "しくじる",
      "canonicalHeadword": "しくじる",
      "meanings": {
        "en": "to blunder; to mess up",
        "zh-TW": "搞砸；失誤"
      },
      "reviewNote": "Draft: Verify colloquial tone and verb conjugation class.",
      "coreExampleJapanese": "大事な試験でしくじるのはつらいです。",
      "coreExampleKana": "だいじな しけんで しくじるのは つらいです。",
      "coreExampleTranslations": {
        "en": "It's painful to mess up on an important exam.",
        "zh-TW": "在重要的考試中失誤令人難受。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "しくじる",
      "kana": "しくじる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "しくじる is a godan ru-verb for blundering/failing, with job-loss extensions outside the example."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "shikujiru matches しくじる under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain しくじる / しくじる and source V1. This selected verb is godan (V1)."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "しくじる is a godan ru-verb for blundering/failing, with job-loss extensions outside the example. Mess up on an important exam / 在重要的考試中失誤 and pain/distress wording align."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "試験でしくじるのはつらいです naturally nominalizes failing in an exam."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: だいじな しけんで しくじるのは つらいです。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Mess up on an important exam / 在重要的考試中失誤 and pain/distress wording align."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Mess up on an important exam / 在重要的考試中失誤 and pain/distress wording align."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful colloquial failure vocabulary; do not classify as ichidan solely because it ends in る.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%97%E3%81%8F%E3%81%98%E3%82%8B-280626",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "しくじる is a godan ru-verb for blundering/failing, with job-loss extensions outside the example."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1005500",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "しくじる is a godan ru-verb for blundering/failing, with job-loss extensions outside the example. 試験でしくじるのはつらいです naturally nominalizes failing in an exam. Mess up on an important exam / 在重要的考試中失誤 and pain/distress wording align. Useful colloquial failure vocabulary; do not classify as ichidan solely because it ends in る."
  },
  {
    "selectionId": "N4S005B004R069",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1005630",
      "sourceEntryId": "1005630",
      "japanese": "しゃがむ",
      "kana": "しゃがむ",
      "sourcePosEvidence": [
        "V1"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R069",
      "japanese": "しゃがむ",
      "kana": "しゃがむ",
      "controlledPos": "V1",
      "canonicalHeadword": "しゃがむ",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1005630",
      "sourceGloss": "to squat / to crouch",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R069",
      "romaji": "shagamu",
      "baseForm": "しゃがむ",
      "canonicalHeadword": "しゃがむ",
      "meanings": {
        "en": "to squat; to crouch",
        "zh-TW": "蹲下"
      },
      "reviewNote": "Draft: Verify physical-posture sense and verb class.",
      "coreExampleJapanese": "子どもは道でしゃがむことがあります。",
      "coreExampleKana": "こどもは みちで しゃがむことが あります。",
      "coreExampleTranslations": {
        "en": "Children sometimes crouch down on the road.",
        "zh-TW": "孩子有時會在路上蹲下來。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "しゃがむ",
      "kana": "しゃがむ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "しゃがむ is a godan mu-verb meaning lowering the body into a squat/crouch."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "shagamu matches しゃがむ under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain しゃがむ / しゃがむ and source V1. This selected verb is godan (V1)."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "しゃがむ is a godan mu-verb meaning lowering the body into a squat/crouch. Children sometimes crouch down on the road / 孩子有時會在路上蹲下來 aligns with the habitual construction."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "しゃがむことがあります naturally describes occasional posture; 道で supplies place."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: こどもは みちで しゃがむことが あります。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Children sometimes crouch down on the road / 孩子有時會在路上蹲下來 aligns with the habitual construction."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Children sometimes crouch down on the road / 孩子有時會在路上蹲下來 aligns with the habitual construction."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful physical actions; it is a description, not instruction to stand in a roadway.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%97%E3%82%84%E3%81%8C%E3%82%80-3212003",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "しゃがむ is a godan mu-verb meaning lowering the body into a squat/crouch."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1005630",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "しゃがむ is a godan mu-verb meaning lowering the body into a squat/crouch. しゃがむことがあります naturally describes occasional posture; 道で supplies place. Children sometimes crouch down on the road / 孩子有時會在路上蹲下來 aligns with the habitual construction. Useful physical actions; it is a description, not instruction to stand in a roadway."
  },
  {
    "selectionId": "N4S005B004R070",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1006420",
      "sourceEntryId": "1006420",
      "japanese": "ずらす",
      "kana": "ずらす",
      "sourcePosEvidence": [
        "V1"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R070",
      "japanese": "ずらす",
      "kana": "ずらす",
      "controlledPos": "V1",
      "canonicalHeadword": "ずらす",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1006420",
      "sourceGloss": "to shift / to move / to slide / to move (an appointment, meeting, etc.) / to bring forward / to put back / to put off / to delay / to postpone / to stagger (e.g. working hours)",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R070",
      "romaji": "zurasu",
      "baseForm": "ずらす",
      "canonicalHeadword": "ずらす",
      "meanings": {
        "en": "to shift; to move out of position",
        "zh-TW": "挪動；錯開"
      },
      "reviewNote": "Draft: Contrast transitive ずらす with intransitive ずれる.",
      "coreExampleJapanese": "椅子を少しずらす必要があります。",
      "coreExampleKana": "いすを すこし ずらす ひつようが あります。",
      "coreExampleTranslations": {
        "en": "We need to move the chair a little.",
        "zh-TW": "需要把椅子稍微挪一下。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "ずらす",
      "kana": "ずらす",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "ずらす is transitive physical shifting or rescheduling; the chair sense is selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "zurasu matches ずらす under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain ずらす / ずらす and source V1. This selected verb is godan (V1)."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "ずらす is transitive physical shifting or rescheduling; the chair sense is selected. Move the chair a little / 把椅子稍微挪一下 preserves transitivity; 錯開 belongs to temporal/positional extension."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "椅子を少しずらす必要があります correctly marks the moved object with を."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: いすを すこし ずらす ひつようが あります。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Move the chair a little / 把椅子稍微挪一下 preserves transitivity; 錯開 belongs to temporal/positional extension."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Move the chair a little / 把椅子稍微挪一下 preserves transitivity; 錯開 belongs to temporal/positional extension."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful object movement; contrast intransitive ずれる without deriving a new morphology rule.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%9A%E3%82%89%E3%81%99-304202",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "ずらす is transitive physical shifting or rescheduling; the chair sense is selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1006420",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "ずらす is transitive physical shifting or rescheduling; the chair sense is selected. 椅子を少しずらす必要があります correctly marks the moved object with を. Move the chair a little / 把椅子稍微挪一下 preserves transitivity; 錯開 belongs to temporal/positional extension. Useful object movement; contrast intransitive ずれる without deriving a new morphology rule."
  },
  {
    "selectionId": "N4S005B004R071",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1006490",
      "sourceEntryId": "1006490",
      "japanese": "せがむ",
      "kana": "せがむ",
      "sourcePosEvidence": [
        "V1"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R071",
      "japanese": "せがむ",
      "kana": "せがむ",
      "controlledPos": "V1",
      "canonicalHeadword": "せがむ",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1006490",
      "sourceGloss": "to badger / to pester / to beg",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R071",
      "romaji": "segamu",
      "baseForm": "せがむ",
      "canonicalHeadword": "せがむ",
      "meanings": {
        "en": "to pester; to beg repeatedly",
        "zh-TW": "央求；纏著要求"
      },
      "reviewNote": "Draft: Verify request intensity and context.",
      "coreExampleJapanese": "子どもがお菓子をせがむことがあります。",
      "coreExampleKana": "こどもが おかしを せがむことが あります。",
      "coreExampleTranslations": {
        "en": "Children sometimes beg for sweets.",
        "zh-TW": "孩子有時會纏著要糖果。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "せがむ",
      "kana": "せがむ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "せがむ means pressing or repeatedly begging for something; older blame senses are excluded."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "segamu matches せがむ under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain せがむ / せがむ and source V1. This selected verb is godan (V1)."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "せがむ means pressing or repeatedly begging for something; older blame senses are excluded. Beg for sweets / 纏著要糖果 and pester / 央求 capture insistent requests; generic politeness is not implied."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "子どもがお菓子をせがむ naturally marks the requested sweets as object."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: こどもが おかしを せがむことが あります。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Beg for sweets / 纏著要糖果 and pester / 央求 capture insistent requests; generic politeness is not implied."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Beg for sweets / 纏著要糖果 and pester / 央求 capture insistent requests; generic politeness is not implied."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful family interactions; teach persistence rather than an ordinary one-time request.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%9B%E3%81%8C%E3%82%80-307080",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "せがむ means pressing or repeatedly begging for something; older blame senses are excluded."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1006490",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "せがむ means pressing or repeatedly begging for something; older blame senses are excluded. 子どもがお菓子をせがむ naturally marks the requested sweets as object. Beg for sweets / 纏著要糖果 and pester / 央求 capture insistent requests; generic politeness is not implied. Useful family interactions; teach persistence rather than an ordinary one-time request."
  },
  {
    "selectionId": "N4S005B004R084",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1057580",
      "sourceEntryId": "1057580",
      "japanese": "サボる",
      "kana": "サボる",
      "sourcePosEvidence": [
        "V1"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R084",
      "japanese": "サボる",
      "kana": "サボる",
      "controlledPos": "V1",
      "canonicalHeadword": "サボる",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1057580",
      "sourceGloss": "to be truant / to slack off / to play hooky / to skip school / to cut class / to skip out",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R084",
      "romaji": "saboru",
      "baseForm": "サボる",
      "canonicalHeadword": "サボる",
      "meanings": {
        "en": "to slack off; to skip work or class",
        "zh-TW": "偷懶；翹課"
      },
      "reviewNote": "Draft: Colloquial verb with katakana stem; check usage and conjugation.",
      "coreExampleJapanese": "授業をサボるのはよくありません。",
      "coreExampleKana": "じゅぎょうを サボるのは よくありません。",
      "coreExampleTranslations": {
        "en": "Skipping class is not good.",
        "zh-TW": "翹課是不好的。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "サボる",
      "kana": "サボる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "サボる is an attested godan ru-verb for slacking off or skipping duties; mixed script is retained."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "saboru matches サボる under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain サボる / サボる and source V1. This selected verb is godan (V1)."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "サボる is an attested godan ru-verb for slacking off or skipping duties; mixed script is retained. Skipping class is not good / 翹課是不好的 and glosses align."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "授業をサボるのはよくありません correctly marks the skipped class with を and negates approval."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: じゅぎょうを サボるのは よくありません。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Skipping class is not good / 翹課是不好的 and glosses align."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Skipping class is not good / 翹課是不好的 and glosses align."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful colloquial recognition; source kana itself contains サボる, so kana-only Hiragana normalization would erase source evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%95%E3%81%BC%E3%82%8B-3211362",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "サボる is an attested godan ru-verb for slacking off or skipping duties; mixed script is retained."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1057580",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "サボる is an attested godan ru-verb for slacking off or skipping duties; mixed script is retained. 授業をサボるのはよくありません correctly marks the skipped class with を and negates approval. Skipping class is not good / 翹課是不好的 and glosses align. Useful colloquial recognition; source kana itself contains サボる, so kana-only Hiragana normalization would erase source evidence."
  },
  {
    "selectionId": "N4S005B004R085",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1150140",
      "sourceEntryId": "1150140",
      "japanese": "哀れむ",
      "kana": "あわれむ",
      "sourcePosEvidence": [
        "V1"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R085",
      "japanese": "哀れむ",
      "kana": "あわれむ",
      "controlledPos": "V1",
      "canonicalHeadword": "哀れむ",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1150140",
      "sourceGloss": "to pity / to feel sympathy for / to sympathize with / to sympathise with / to commiserate with / to have mercy on / to enjoy the beauty of / to appreciate / to admire",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R085",
      "romaji": "awaremu",
      "baseForm": "哀れむ",
      "canonicalHeadword": "哀れむ",
      "meanings": {
        "en": "to pity; to feel compassion for",
        "zh-TW": "憐憫；同情"
      },
      "reviewNote": "Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.",
      "coreExampleJapanese": "人を哀れむだけでは十分ではありません。",
      "coreExampleKana": "ひとを あわれむだけでは じゅうぶんでは ありません。",
      "coreExampleTranslations": {
        "en": "Simply pitying someone is not enough.",
        "zh-TW": "光是同情別人還不夠。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "哀れむ",
      "kana": "あわれむ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "哀れむ means pitying/feeling compassion; the selected spelling and あわれむ reading are attested."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "awaremu matches あわれむ under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain 哀れむ / あわれむ and source V1. This selected verb is godan (V1)."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "哀れむ means pitying/feeling compassion; the selected spelling and あわれむ reading are attested. Simply pitying someone is not enough / 光是同情別人還不夠 preserves the limiting だけ."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "人を哀れむだけでは十分ではありません naturally contrasts mere pity with sufficient action."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: ひとを あわれむだけでは じゅうぶんでは ありません。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Simply pitying someone is not enough / 光是同情別人還不夠 preserves the limiting だけ."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Simply pitying someone is not enough / 光是同情別人還不夠 preserves the limiting だけ."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful emotions/evaluation vocabulary; note possible condescending force depending on context.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kotoba/0000017400",
        "dictionary": "漢字ペディア（日本漢字能力検定協会）",
        "verifiedOn": "2026-10-23",
        "summary": "哀れむ means pitying/feeling compassion; the selected spelling and あわれむ reading are attested."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1150140",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "哀れむ means pitying/feeling compassion; the selected spelling and あわれむ reading are attested. 人を哀れむだけでは十分ではありません naturally contrasts mere pity with sufficient action. Simply pitying someone is not enough / 光是同情別人還不夠 preserves the limiting だけ. Useful emotions/evaluation vocabulary; note possible condescending force depending on context."
  },
  {
    "selectionId": "N4S005B004R089",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1153440",
      "sourceEntryId": "1153440",
      "japanese": "扱う",
      "kana": "あつかう",
      "sourcePosEvidence": [
        "V1"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R089",
      "japanese": "扱う",
      "kana": "あつかう",
      "controlledPos": "V1",
      "canonicalHeadword": "扱う",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1153440",
      "sourceGloss": "to deal with (a person) / to treat / to handle / to take care of / to entertain / to deal with (a problem) / to manage / to operate (e.g. a machine) / to work / to deal in / to sell / to cover (a topic) / to discuss / to take up / to treat A as B / to mediate (an argument) / to be too much for one / to find unmanageable / to gossip",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R089",
      "romaji": "atsukau",
      "baseForm": "扱う",
      "canonicalHeadword": "扱う",
      "meanings": {
        "en": "to handle; to deal with",
        "zh-TW": "處理；對待"
      },
      "reviewNote": "Draft: Check business-use sense and conjugation.",
      "coreExampleJapanese": "この店は古い本を扱う店です。",
      "coreExampleKana": "この みせは ふるい ほんを あつかう みせです。",
      "coreExampleTranslations": {
        "en": "This shop deals in old books.",
        "zh-TW": "這是一家經營舊書的店。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "扱う",
      "kana": "あつかう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "扱う covers handling, processing, dealing in goods and treating people; selling/dealing in old books is selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "atsukau matches あつかう under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain 扱う / あつかう and source V1. This selected verb is godan (V1)."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "扱う covers handling, processing, dealing in goods and treating people; selling/dealing in old books is selected. Deals in old books / 經營舊書 matches the business sense, not physical carrying."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この店は古い本を扱う店です is grammatical, though repeating 店 is stylistically redundant rather than a linguistic error."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: この みせは ふるい ほんを あつかう みせです。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Deals in old books / 經營舊書 matches the business sense, not physical carrying."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Deals in old books / 經營舊書 matches the business sense, not physical carrying."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful business and object-handling polysemy; teach selected sense and allow later stylistic tightening.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%89%B1%E3%81%86-425433",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "扱う covers handling, processing, dealing in goods and treating people; selling/dealing in old books is selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1153440",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "扱う covers handling, processing, dealing in goods and treating people; selling/dealing in old books is selected. この店は古い本を扱う店です is grammatical, though repeating 店 is stylistically redundant rather than a linguistic error. Deals in old books / 經營舊書 matches the business sense, not physical carrying. Useful business and object-handling polysemy; teach selected sense and allow later stylistic tightening."
  },
  {
    "selectionId": "N4S005B004R090",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1155960",
      "sourceEntryId": "1155960",
      "japanese": "囲う",
      "kana": "かこう",
      "sourcePosEvidence": [
        "V1"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R090",
      "japanese": "囲う",
      "kana": "かこう",
      "controlledPos": "V1",
      "canonicalHeadword": "囲う",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1155960",
      "sourceGloss": "to enclose / to surround / to encircle / to fence / to wall in / to shelter (e.g. a criminal) / to shield / to hide / to protect / to keep (e.g. a mistress) / to store (vegetables, fruit, etc.) / to preserve",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R090",
      "romaji": "kakou",
      "baseForm": "囲う",
      "canonicalHeadword": "囲う",
      "meanings": {
        "en": "to enclose; to surround",
        "zh-TW": "圍住；圈起來"
      },
      "reviewNote": "Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.",
      "coreExampleJapanese": "庭を囲うために柵を作りました。",
      "coreExampleKana": "にわを かこうために さくを つくりました。",
      "coreExampleTranslations": {
        "en": "We built a fence to enclose the garden.",
        "zh-TW": "我們為了圍住庭院而做了柵欄。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "囲う",
      "kana": "かこう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001334",
        "japanese": "囲む",
        "kana": "かこむ",
        "pos": "V1",
        "meanings": {
          "zh-TW": "包圍；圍住",
          "en": "to surround; enclose"
        }
      }
    ],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "囲う encloses with a protective boundary; dictionary gives fencing/property uses distinct from hiding or keeping a partner."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kakou matches かこう under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain 囲う / かこう and source V1. This selected verb is godan (V1)."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "囲う encloses with a protective boundary; dictionary gives fencing/property uses distinct from hiding or keeping a partner. Built a fence to enclose the garden / 為了圍住庭院而做了柵欄 preserves means and purpose."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "庭を囲うために柵を作る naturally describes constructing a fence to enclose a garden."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: にわを かこうために さくを つくりました。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Built a fence to enclose the garden / 為了圍住庭院而做了柵欄 preserves means and purpose."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Built a fence to enclose the garden / 為了圍住庭院而做了柵欄 preserves means and purpose."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful boundaries/protection. Existing 囲む V001334 overlaps semantically but is a separate attested verb; compare senses rather than rejecting as an exact duplicate.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%9B%B2%E3%81%86-461390",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "囲う encloses with a protective boundary; dictionary gives fencing/property uses distinct from hiding or keeping a partner."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1155960",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "囲う encloses with a protective boundary; dictionary gives fencing/property uses distinct from hiding or keeping a partner. 庭を囲うために柵を作る naturally describes constructing a fence to enclose a garden. Built a fence to enclose the garden / 為了圍住庭院而做了柵欄 preserves means and purpose. Useful boundaries/protection. Existing 囲む V001334 overlaps semantically but is a separate attested verb; compare senses rather than rejecting as an exact duplicate."
  },
  {
    "selectionId": "N4S005B004R095",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1157130",
      "sourceEntryId": "1157130",
      "japanese": "成す",
      "kana": "なす",
      "sourcePosEvidence": [
        "V1"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R095",
      "japanese": "成す",
      "kana": "なす",
      "controlledPos": "V1",
      "canonicalHeadword": "成す",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1157130",
      "sourceGloss": "to form / to make / to constitute / to build up (e.g. a fortune) / to create / to establish / to accomplish / to achieve / to win (fame) / to gain / to change (into) / to convert / to do / to commit / to carry out / to bring about / to do intentionally",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R095",
      "romaji": "nasu",
      "baseForm": "成す",
      "canonicalHeadword": "成す",
      "meanings": {
        "en": "to accomplish; to form",
        "zh-TW": "完成；構成"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "大きな仕事を成すには時間が必要です。",
      "coreExampleKana": "おおきな しごとを なすには じかんが ひつようです。",
      "coreExampleTranslations": {
        "en": "Accomplishing a major task takes time.",
        "zh-TW": "完成大事業需要時間。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "成す",
      "kana": "なす",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "成す means accomplishing or forming; a major-task accomplishment is selected, not arbitrary replacement of every する."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "nasu matches なす under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain 成す / なす and source V1. This selected verb is godan (V1)."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "成す means accomplishing or forming; a major-task accomplishment is selected, not arbitrary replacement of every する. Accomplishing a major task takes time / 完成大事業需要時間 aligns; Chinese emphasizes a major undertaking."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "大きな仕事を成すには時間が必要です naturally expresses a requirement for accomplishing a major task."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: おおきな しごとを なすには じかんが ひつようです。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Accomplishing a major task takes time / 完成大事業需要時間 aligns; Chinese emphasizes a major undertaking."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Accomplishing a major task takes time / 完成大事業需要時間 aligns; Chinese emphasizes a major undertaking."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful task-completion and somewhat formal narrative vocabulary; keep accomplishment distinct from simply doing.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%88%90%E3%81%99-588735",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "成す means accomplishing or forming; a major-task accomplishment is selected, not arbitrary replacement of every する."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1157130",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "成す means accomplishing or forming; a major-task accomplishment is selected, not arbitrary replacement of every する. 大きな仕事を成すには時間が必要です naturally expresses a requirement for accomplishing a major task. Accomplishing a major task takes time / 完成大事業需要時間 aligns; Chinese emphasizes a major undertaking. Useful task-completion and somewhat formal narrative vocabulary; keep accomplishment distinct from simply doing."
  },
  {
    "selectionId": "N4S005B004R099",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1006460",
      "sourceEntryId": "1006460",
      "japanese": "ずれる",
      "kana": "ずれる",
      "sourcePosEvidence": [
        "V2"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R099",
      "japanese": "ずれる",
      "kana": "ずれる",
      "controlledPos": "V2",
      "canonicalHeadword": "ずれる",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1006460",
      "sourceGloss": "to slide / to slip off / to get dislocated / to be out of alignment / to get dislodged / to deviate / to shift (position) / to be out of sync / to be slightly off / to be off-point",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R099",
      "romaji": "zureru",
      "baseForm": "ずれる",
      "canonicalHeadword": "ずれる",
      "meanings": {
        "en": "to slip out of position; to be misaligned",
        "zh-TW": "偏移；錯位"
      },
      "reviewNote": "Draft: Contrast intransitive ずれる with transitive ずらす.",
      "coreExampleJapanese": "時計の針がずれることがあります。",
      "coreExampleKana": "とけいの はりが ずれることが あります。",
      "coreExampleTranslations": {
        "en": "Clock hands sometimes become misaligned.",
        "zh-TW": "時鐘的指針有時會偏移。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "ずれる",
      "kana": "ずれる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "ずれる is ichidan and intransitive, for displacement or misalignment; the clock-hand sense is selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "zureru matches ずれる under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Retain ずれる / ずれる and source V2. ずれる is ichidan (V2)."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "ずれる is ichidan and intransitive, for displacement or misalignment; the clock-hand sense is selected. Clock hands sometimes become misaligned / 時鐘的指針有時會偏移 agrees without implying an agent moves them."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "時計の針がずれることがあります uses が for the displaced item and an occasional-event construction."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: とけいの はりが ずれることが あります。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Clock hands sometimes become misaligned / 時鐘的指針有時會偏移 agrees without implying an agent moves them."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Clock hands sometimes become misaligned / 時鐘的指針有時會偏移 agrees without implying an agent moves them."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful position/schedule contrasts with transitive ずらす; source V2 distinguishes it from godan verbs in this batch.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%9A%E3%82%8C%E3%82%8B-304457",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "ずれる is ichidan and intransitive, for displacement or misalignment; the clock-hand sense is selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1006460",
        "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
      }
    ],
    "remainingEvidence": [],
    "rationale": "ずれる is ichidan and intransitive, for displacement or misalignment; the clock-hand sense is selected. 時計の針がずれることがあります uses が for the displaced item and an occasional-event construction. Clock hands sometimes become misaligned / 時鐘的指針有時會偏移 agrees without implying an agent moves them. Useful position/schedule contrasts with transitive ずらす; source V2 distinguishes it from godan verbs in this batch."
  }
];
