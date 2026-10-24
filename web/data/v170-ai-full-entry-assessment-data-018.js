'use strict';
// Individually authored GPT-6 AI recommendations; source/draft snapshots and pending editorial decisions preserved.
module.exports = [
  {
    "selectionId": "V170S005D000330",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 426,
      "selectionId": "V170S005D000330",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1289210",
      "sourceEntryId": "1289210",
      "japanese": "今秋",
      "kana": "こんしゅう",
      "sourcePosEvidence": [
        "adv",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "今秋",
        "correctedKana": "",
        "romaji": "konshuu",
        "baseForm": "今秋",
        "meanings": {
          "en": "this autumn",
          "zh-TW": "今年秋天"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "今秋は旅行に行く予定です。",
        "coreExampleKana": "こんしゅうは りょこうに いく よていです。",
        "coreExampleTranslations": {
          "en": "I plan to travel this autumn.",
          "zh-TW": "我打算今年秋天去旅行。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1289210",
      "sourceEntryId": "1289210",
      "japanese": "今秋",
      "kana": "こんしゅう",
      "sourcePosEvidence": [
        "adv",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000330",
      "sourceId": "N4-SRC-005",
      "entryId": "1289210",
      "japanese": "今秋",
      "kana": "こんしゅう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000330",
      "romaji": "konshuu",
      "baseForm": "今秋",
      "canonicalHeadword": "今秋",
      "meanings": {
        "en": "this autumn",
        "zh-TW": "今年秋天"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "今秋は旅行に行く予定です。",
      "coreExampleKana": "こんしゅうは りょこうに いく よていです。",
      "coreExampleTranslations": {
        "en": "I plan to travel this autumn.",
        "zh-TW": "我打算今年秋天去旅行。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "今秋",
      "kana": "こんしゅう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000352"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000352",
        "japanese": "今週",
        "kana": "こんしゅう",
        "pos": "N",
        "meanings": {
          "zh-TW": "本週；這星期",
          "en": "this week"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000352"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "今秋/こんしゅう means this autumn, distinct from Master 今週 this week. Dictionary supports the temporal noun/adverb; relative-season and curriculum placement remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "今秋/こんしゅう means this autumn, distinct from Master 今週 this week. Dictionary supports the temporal noun/adverb; relative-season and curriculum placement remain pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "konshuu compared with source こんしゅう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "今秋は旅行に行く予定です and full こんしゅうはりょこうにいくよていです select a planned autumn trip. Raw adv/n stays unchanged; no specific year or destination is established. Raw adv/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"this autumn\",\"zh-TW\":\"今年秋天\"}. This autumn/今年秋天 and both translations align. I/我 is an omitted-subject inference; intention is preserved rather than asserted completed travel."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "今秋は旅行に行く予定です and full こんしゅうはりょこうにいくよていです select a planned autumn trip. Raw adv/n stays unchanged; no specific year or destination is established."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こんしゅうは りょこうに いく よていです。 今秋は旅行に行く予定です and full こんしゅうはりょこうにいくよていです select a planned autumn trip. Raw adv/n stays unchanged; no specific year or destination is established."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This autumn/今年秋天 and both translations align. I/我 is an omitted-subject inference; intention is preserved rather than asserted completed travel."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This autumn/今年秋天 and both translations align. I/我 is an omitted-subject inference; intention is preserved rather than asserted completed travel."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "今秋は旅行に行く予定です and full こんしゅうはりょこうにいくよていです select a planned autumn trip. Raw adv/n stays unchanged; no specific year or destination is established. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/今秋-506144",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "今秋/こんしゅう means this autumn, distinct from Master 今週 this week. Dictionary supports the temporal noun/adverb; relative-season and curriculum placement remain pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000352 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 今秋は旅行に行く予定です and full こんしゅうはりょこうにいくよていです select a planned autumn trip. Raw adv/n stays unchanged; no specific year or destination is established. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000331",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 427,
      "selectionId": "V170S005D000331",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1289400",
      "sourceEntryId": "1289400",
      "japanese": "今日は",
      "kana": "こんにちは",
      "sourcePosEvidence": [
        "int"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "今日は",
        "correctedKana": "",
        "romaji": "konnichiwa",
        "baseForm": "今日は",
        "meanings": {
          "en": "hello; good afternoon",
          "zh-TW": "你好；午安"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "今日は、と笑顔で挨拶しました。",
        "coreExampleKana": "こんにちはと えがおで あいさつしました。",
        "coreExampleTranslations": {
          "en": "I greeted them with a smile, saying hello.",
          "zh-TW": "我微笑著說「你好」。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1289400",
      "sourceEntryId": "1289400",
      "japanese": "今日は",
      "kana": "こんにちは",
      "sourcePosEvidence": [
        "int"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000331",
      "sourceId": "N4-SRC-005",
      "entryId": "1289400",
      "japanese": "今日は",
      "kana": "こんにちは",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "int"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000331",
      "romaji": "konnichiwa",
      "baseForm": "今日は",
      "canonicalHeadword": "今日は",
      "meanings": {
        "en": "hello; good afternoon",
        "zh-TW": "你好；午安"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "今日は、と笑顔で挨拶しました。",
      "coreExampleKana": "こんにちはと えがおで あいさつしました。",
      "coreExampleTranslations": {
        "en": "I greeted them with a smile, saying hello.",
        "zh-TW": "我微笑著說「你好」。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "今日は",
      "kana": "こんにちは",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000092"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000092",
        "japanese": "こんにちは",
        "kana": "こんにちは",
        "pos": "EXP",
        "meanings": {
          "zh-TW": "你好；午安",
          "en": "hello; good afternoon"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000092"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "今日は/こんにちは is an attested greeting spelling, matching Master こんにちは greeting. This does not make every 今日は sequence a greeting rather than 今日 plus topic は. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "今日は/こんにちは is an attested greeting spelling, matching Master こんにちは greeting. This does not make every 今日は sequence a greeting rather than 今日 plus topic は."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "konnichiwa compared with source こんにちは. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "今日は、と笑顔で挨拶しました and こんにちはとえがおであいさつしました select quoted hello with a smile; greeting は and romaji konnichiwa align. Punctuation does not change the reading. Raw int evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"hello; good afternoon\",\"zh-TW\":\"你好；午安\"}. Hello/good afternoon and 你好/午安 match the selected greeting. English them and I, Chinese 我 supply contextual participants; no particular recipient is stated."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "今日は、と笑顔で挨拶しました and こんにちはとえがおであいさつしました select quoted hello with a smile; greeting は and romaji konnichiwa align. Punctuation does not change the reading."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こんにちはと えがおで あいさつしました。 今日は、と笑顔で挨拶しました and こんにちはとえがおであいさつしました select quoted hello with a smile; greeting は and romaji konnichiwa align. Punctuation does not change the reading."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Hello/good afternoon and 你好/午安 match the selected greeting. English them and I, Chinese 我 supply contextual participants; no particular recipient is stated."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Hello/good afternoon and 你好/午安 match the selected greeting. English them and I, Chinese 我 supply contextual participants; no particular recipient is stated."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "今日は、と笑顔で挨拶しました and こんにちはとえがおであいさつしました select quoted hello with a smile; greeting は and romaji konnichiwa align. Punctuation does not change the reading. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/今日は-506350",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "今日は/こんにちは is an attested greeting spelling, matching Master こんにちは greeting. This does not make every 今日は sequence a greeting rather than 今日 plus topic は."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000092 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 今日は、と笑顔で挨拶しました and こんにちはとえがおであいさつしました select quoted hello with a smile; greeting は and romaji konnichiwa align. Punctuation does not change the reading. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000332",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 428,
      "selectionId": "V170S005D000332",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1289480",
      "sourceEntryId": "1289480",
      "japanese": "今晩は",
      "kana": "こんばんは",
      "sourcePosEvidence": [
        "int"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "今晩は",
        "correctedKana": "",
        "romaji": "konbanwa",
        "baseForm": "今晩は",
        "meanings": {
          "en": "good evening",
          "zh-TW": "晚上好"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "今晩は、と先生に挨拶しました。",
        "coreExampleKana": "こんばんはと せんせいに あいさつしました。",
        "coreExampleTranslations": {
          "en": "I greeted the teacher, saying good evening.",
          "zh-TW": "我向老師問候「晚上好」。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1289480",
      "sourceEntryId": "1289480",
      "japanese": "今晩は",
      "kana": "こんばんは",
      "sourcePosEvidence": [
        "int"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000332",
      "sourceId": "N4-SRC-005",
      "entryId": "1289480",
      "japanese": "今晩は",
      "kana": "こんばんは",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "int"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000332",
      "romaji": "konbanwa",
      "baseForm": "今晩は",
      "canonicalHeadword": "今晩は",
      "meanings": {
        "en": "good evening",
        "zh-TW": "晚上好"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "今晩は、と先生に挨拶しました。",
      "coreExampleKana": "こんばんはと せんせいに あいさつしました。",
      "coreExampleTranslations": {
        "en": "I greeted the teacher, saying good evening.",
        "zh-TW": "我向老師問候「晚上好」。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "今晩は",
      "kana": "こんばんは",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000093"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000093",
        "japanese": "こんばんは",
        "kana": "こんばんは",
        "pos": "EXP",
        "meanings": {
          "zh-TW": "晚上好",
          "en": "good evening"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000093"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "今晩は/こんばんは greeting matches Master こんばんは. Attested written greeting is not an additional lexical slot; contemporary display choice remains editorial. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "今晩は/こんばんは greeting matches Master こんばんは. Attested written greeting is not an additional lexical slot; contemporary display choice remains editorial."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "konbanwa compared with source こんばんは. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "今晩は、と先生に挨拶しました and こんばんはとせんせいにあいさつしました select good-evening greeting to a teacher. Final は is pronounced わ and romaji konbanwa is consistent. Raw int evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"good evening\",\"zh-TW\":\"晚上好\"}. Good evening/晚上好 and both translations align to the teacher greeting, with I/我 inferred rather than present in Japanese."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "今晩は、と先生に挨拶しました and こんばんはとせんせいにあいさつしました select good-evening greeting to a teacher. Final は is pronounced わ and romaji konbanwa is consistent."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こんばんはと せんせいに あいさつしました。 今晩は、と先生に挨拶しました and こんばんはとせんせいにあいさつしました select good-evening greeting to a teacher. Final は is pronounced わ and romaji konbanwa is consistent."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Good evening/晚上好 and both translations align to the teacher greeting, with I/我 inferred rather than present in Japanese."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Good evening/晚上好 and both translations align to the teacher greeting, with I/我 inferred rather than present in Japanese."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "今晩は、と先生に挨拶しました and こんばんはとせんせいにあいさつしました select good-evening greeting to a teacher. Final は is pronounced わ and romaji konbanwa is consistent. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/今晩は-506576",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "今晩は/こんばんは greeting matches Master こんばんは. Attested written greeting is not an additional lexical slot; contemporary display choice remains editorial."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000093 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 今晩は、と先生に挨拶しました and こんばんはとせんせいにあいさつしました select good-evening greeting to a teacher. Final は is pronounced わ and romaji konbanwa is consistent. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000333",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 429,
      "selectionId": "V170S005D000333",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1290810",
      "sourceEntryId": "1290810",
      "japanese": "左右",
      "kana": "そう",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "左右",
        "correctedKana": "さゆう",
        "romaji": "sayuu",
        "baseForm": "左右",
        "meanings": {
          "en": "left and right; both sides (source reading disputed)",
          "zh-TW": "左右兩側（來源讀音待核）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "左右をよく見てください。",
        "coreExampleKana": "さゆうを よく みてください。",
        "coreExampleTranslations": {
          "en": "Please look carefully to your left and right.",
          "zh-TW": "請仔細看看左右兩側。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Prefer the contemporary left-and-right reading here; そう is also a documented older reading. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E5%B7%A6%E5%8F%B3-508717 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1290810",
      "sourceEntryId": "1290810",
      "japanese": "左右",
      "kana": "そう",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000333",
      "sourceId": "N4-SRC-005",
      "entryId": "1290810",
      "japanese": "左右",
      "kana": "そう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000333",
      "romaji": "sayuu",
      "baseForm": "左右",
      "canonicalHeadword": "左右",
      "meanings": {
        "en": "left and right; both sides (source reading disputed)",
        "zh-TW": "左右兩側（來源讀音待核）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Prefer the contemporary left-and-right reading here; そう is also a documented older reading. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E5%B7%A6%E5%8F%B3-508717 Independent editorial review remains pending.",
      "coreExampleJapanese": "左右をよく見てください。",
      "coreExampleKana": "さゆうを よく みてください。",
      "coreExampleTranslations": {
        "en": "Please look carefully to your left and right.",
        "zh-TW": "請仔細看看左右兩側。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "さゆう"
    },
    "expectedCollision": {
      "headword": "左右",
      "kana": "さゆう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "masterComparison": {
      "relationship": "NO_CURRENT_SAME_KANA_MATCH",
      "masterIds": [],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "左右 has dictionary subentries さゆう and historical そう. Current contextual さゆう amendment is considered without invalidating original そう. No effective same-kana Master match; original-source Master そう adverb is separately distinct. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "左右 has dictionary subentries さゆう and historical そう. Current contextual さゆう amendment is considered without invalidating original そう. No effective same-kana Master match; original-source Master そう adverb is separately distinct."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sayuu compared with source そう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "左右をよく見てください and さゆうをよくみてください use looking left and right, not influencing/controlling. sayuu follows the retained amendment, not source sou; SOURCE_READING_CONFLICT remains pending. Raw n/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"left and right; both sides (source reading disputed)\",\"zh-TW\":\"左右兩側（來源讀音待核）\"}. Both sides/左右兩側 glosses and both requests align. English your is an inferred possessor. The disputed-reading annotation is provenance, not a dictionary judgment that そう is impossible."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "左右をよく見てください and さゆうをよくみてください use looking left and right, not influencing/controlling. sayuu follows the retained amendment, not source sou; SOURCE_READING_CONFLICT remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: さゆうを よく みてください。 左右をよく見てください and さゆうをよくみてください use looking left and right, not influencing/controlling. sayuu follows the retained amendment, not source sou; SOURCE_READING_CONFLICT remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both sides/左右兩側 glosses and both requests align. English your is an inferred possessor. The disputed-reading annotation is provenance, not a dictionary judgment that そう is impossible."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both sides/左右兩側 glosses and both requests align. English your is an inferred possessor. The disputed-reading annotation is provenance, not a dictionary judgment that そう is impossible."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "左右をよく見てください and さゆうをよくみてください use looking left and right, not influencing/controlling. sayuu follows the retained amendment, not source sou; SOURCE_READING_CONFLICT remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/左右-508717",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "左右 has dictionary subentries さゆう and historical そう. Current contextual さゆう amendment is considered without invalidating original そう. No effective same-kana Master match; original-source Master そう adverb is separately distinct."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current  identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 左右をよく見てください and さゆうをよくみてください use looking left and right, not influencing/controlling. sayuu follows the retained amendment, not source sou; SOURCE_READING_CONFLICT remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them.",
      "All original Source005 evidence, existing amendments and pending flags survive; AI assessment is not editorial ACCEPT."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000906",
          "japanese": "そう",
          "kana": "そう",
          "pos": "ADV",
          "meanings": {
            "zh-TW": "那樣；是的",
            "en": "so; really"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original source そう is independently attested for 左右, while Master そう is an adverb/interjection. Current さゆう has no same-kana Master match; preserve both scopes and pending source-reading flag.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000334",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 430,
      "selectionId": "V170S005D000334",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1290860",
      "sourceEntryId": "1290860",
      "japanese": "左記",
      "kana": "さき",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "左記",
        "correctedKana": "",
        "romaji": "saki",
        "baseForm": "左記",
        "meanings": {
          "en": "listed on the left (formal document reference)",
          "zh-TW": "左列所示（正式文件用語）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "左記の住所をご確認ください。",
        "coreExampleKana": "さきの じゅうしょを ごかくにんください。",
        "coreExampleTranslations": {
          "en": "Please confirm the address shown on the left.",
          "zh-TW": "請確認左列所示的地址。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1290860",
      "sourceEntryId": "1290860",
      "japanese": "左記",
      "kana": "さき",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000334",
      "sourceId": "N4-SRC-005",
      "entryId": "1290860",
      "japanese": "左記",
      "kana": "さき",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000334",
      "romaji": "saki",
      "baseForm": "左記",
      "canonicalHeadword": "左記",
      "meanings": {
        "en": "listed on the left (formal document reference)",
        "zh-TW": "左列所示（正式文件用語）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
      "coreExampleJapanese": "左記の住所をご確認ください。",
      "coreExampleKana": "さきの じゅうしょを ごかくにんください。",
      "coreExampleTranslations": {
        "en": "Please confirm the address shown on the left.",
        "zh-TW": "請確認左列所示的地址。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "左記",
      "kana": "さき",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000391"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000391",
        "japanese": "先",
        "kana": "さき",
        "pos": "N",
        "meanings": {
          "zh-TW": "前面；前方；先",
          "en": "ahead; front; earlier"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000391"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "左記/さき refers to a document's left-hand/following listed material, distinct from Master 先 ahead/earlier. Vertical-document layout and formal register matter; not a generic conversational left direction. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "左記/さき refers to a document's left-hand/following listed material, distinct from Master 先 ahead/earlier. Vertical-document layout and formal register matter; not a generic conversational left direction."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "saki compared with source さき. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "左記の住所をご確認ください and さきのじゅうしょをごかくにんください align to a polite request to check a referenced address. No actual document layout is supplied, so reference adequacy remains pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"listed on the left (formal document reference)\",\"zh-TW\":\"左列所示（正式文件用語）\"}. Listed on the left/左列所示 and both address translations align in the assumed layout. They do not certify that the application's display actually puts an address on the left."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "左記の住所をご確認ください and さきのじゅうしょをごかくにんください align to a polite request to check a referenced address. No actual document layout is supplied, so reference adequacy remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: さきの じゅうしょを ごかくにんください。 左記の住所をご確認ください and さきのじゅうしょをごかくにんください align to a polite request to check a referenced address. No actual document layout is supplied, so reference adequacy remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Listed on the left/左列所示 and both address translations align in the assumed layout. They do not certify that the application's display actually puts an address on the left."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Listed on the left/左列所示 and both address translations align in the assumed layout. They do not certify that the application's display actually puts an address on the left."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "左記の住所をご確認ください and さきのじゅうしょをごかくにんください align to a polite request to check a referenced address. No actual document layout is supplied, so reference adequacy remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/左記-509269",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "左記/さき refers to a document's left-hand/following listed material, distinct from Master 先 ahead/earlier. Vertical-document layout and formal register matter; not a generic conversational left direction."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000391 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 左記の住所をご確認ください and さきのじゅうしょをごかくにんください align to a polite request to check a referenced address. No actual document layout is supplied, so reference adequacy remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000335",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 431,
      "selectionId": "V170S005D000335",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1291270",
      "sourceEntryId": "1291270",
      "japanese": "差上げる",
      "kana": "さしあげる",
      "sourcePosEvidence": [
        "aux-v",
        "v1",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "差上げる",
        "correctedKana": "",
        "romaji": "sashiageru",
        "baseForm": "差上げる",
        "meanings": {
          "en": "to give (humble)",
          "zh-TW": "奉送；給予（謙讓語）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "お客様に資料を差上げる予定です。",
        "coreExampleKana": "おきゃくさまに しりょうを さしあげる よていです。",
        "coreExampleTranslations": {
          "en": "I plan to give the customer the materials.",
          "zh-TW": "我打算將資料奉送給客戶。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1291270",
      "sourceEntryId": "1291270",
      "japanese": "差上げる",
      "kana": "さしあげる",
      "sourcePosEvidence": [
        "aux-v",
        "v1",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000335",
      "sourceId": "N4-SRC-005",
      "entryId": "1291270",
      "japanese": "差上げる",
      "kana": "さしあげる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "aux-v",
        "v1",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000335",
      "romaji": "sashiageru",
      "baseForm": "差上げる",
      "canonicalHeadword": "差上げる",
      "meanings": {
        "en": "to give (humble)",
        "zh-TW": "奉送；給予（謙讓語）"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "お客様に資料を差上げる予定です。",
      "coreExampleKana": "おきゃくさまに しりょうを さしあげる よていです。",
      "coreExampleTranslations": {
        "en": "I plan to give the customer the materials.",
        "zh-TW": "我打算將資料奉送給客戶。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "差上げる",
      "kana": "さしあげる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000813"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000813",
        "japanese": "差し上げる",
        "kana": "さしあげる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "給予（自謙語）",
          "en": "give (humble)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000813"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "差上げる humble giving matches Master 差し上げる. Source aux-v/v1/vt is retained; selected giving sense is not a separate slot created by omitted okurigana. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "差上げる humble giving matches Master 差し上げる. Source aux-v/v1/vt is retained; selected giving sense is not a separate slot created by omitted okurigana."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sashiageru compared with source さしあげる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "お客様に資料を差上げる予定です and おきゃくさまにしりょうをさしあげるよていです select planned humble giving to a customer. The lexical example does not illustrate a て差し上げる auxiliary construction. Raw aux-v/v1/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to give (humble)\",\"zh-TW\":\"奉送；給予（謙讓語）\"}. Both humble-give glosses and translations fit. English give does not overtly encode Japanese deference; Chinese 奉送 makes it explicit. Subject I/我 is inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "お客様に資料を差上げる予定です and おきゃくさまにしりょうをさしあげるよていです select planned humble giving to a customer. The lexical example does not illustrate a て差し上げる auxiliary construction."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: おきゃくさまに しりょうを さしあげる よていです。 お客様に資料を差上げる予定です and おきゃくさまにしりょうをさしあげるよていです select planned humble giving to a customer. The lexical example does not illustrate a て差し上げる auxiliary construction."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both humble-give glosses and translations fit. English give does not overtly encode Japanese deference; Chinese 奉送 makes it explicit. Subject I/我 is inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both humble-give glosses and translations fit. English give does not overtly encode Japanese deference; Chinese 奉送 makes it explicit. Subject I/我 is inferred."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "お客様に資料を差上げる予定です and おきゃくさまにしりょうをさしあげるよていです select planned humble giving to a customer. The lexical example does not illustrate a て差し上げる auxiliary construction. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/差上げる-510306",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "差上げる humble giving matches Master 差し上げる. Source aux-v/v1/vt is retained; selected giving sense is not a separate slot created by omitted okurigana."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000813 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: お客様に資料を差上げる予定です and おきゃくさまにしりょうをさしあげるよていです select planned humble giving to a customer. The lexical example does not illustrate a て差し上げる auxiliary construction. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000336",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 432,
      "selectionId": "V170S005D000336",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1291340",
      "sourceEntryId": "1291340",
      "japanese": "差異",
      "kana": "さい",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "差異",
        "correctedKana": "",
        "romaji": "sai",
        "baseForm": "差異",
        "meanings": {
          "en": "difference; discrepancy",
          "zh-TW": "差異；差別"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "二つの結果には差異があります。",
        "coreExampleKana": "ふたつの けっかには さいが あります。",
        "coreExampleTranslations": {
          "en": "There is a difference between the two results.",
          "zh-TW": "兩個結果之間有差異。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1291340",
      "sourceEntryId": "1291340",
      "japanese": "差異",
      "kana": "さい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000336",
      "sourceId": "N4-SRC-005",
      "entryId": "1291340",
      "japanese": "差異",
      "kana": "さい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000336",
      "romaji": "sai",
      "baseForm": "差異",
      "canonicalHeadword": "差異",
      "meanings": {
        "en": "difference; discrepancy",
        "zh-TW": "差異；差別"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "二つの結果には差異があります。",
      "coreExampleKana": "ふたつの けっかには さいが あります。",
      "coreExampleTranslations": {
        "en": "There is a difference between the two results.",
        "zh-TW": "兩個結果之間有差異。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "差異",
      "kana": "さい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000388"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000388",
        "japanese": "歳",
        "kana": "さい",
        "pos": "N",
        "meanings": {
          "zh-TW": "歲（年齡）",
          "en": "years old; age"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000388"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "差異/さい means difference/discrepancy, distinct from Master 歳 age. Formal comparison register and curriculum fit remain pending rather than inferred from equal kana. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "差異/さい means difference/discrepancy, distinct from Master 歳 age. Formal comparison register and curriculum fit remain pending rather than inferred from equal kana."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sai compared with source さい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "二つの結果には差異があります and ふたつのけっかにはさいがあります align. 二つ is ふたつ and 結果 けっか; the noun selects differences between two results. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"difference; discrepancy\",\"zh-TW\":\"差異；差別\"}. Difference/discrepancy and 差異/差別 plus both translations align. No numerical magnitude or cause of the discrepancy is invented."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "二つの結果には差異があります and ふたつのけっかにはさいがあります align. 二つ is ふたつ and 結果 けっか; the noun selects differences between two results."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ふたつの けっかには さいが あります。 二つの結果には差異があります and ふたつのけっかにはさいがあります align. 二つ is ふたつ and 結果 けっか; the noun selects differences between two results."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Difference/discrepancy and 差異/差別 plus both translations align. No numerical magnitude or cause of the discrepancy is invented."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Difference/discrepancy and 差異/差別 plus both translations align. No numerical magnitude or cause of the discrepancy is invented."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "二つの結果には差異があります and ふたつのけっかにはさいがあります align. 二つ is ふたつ and 結果 けっか; the noun selects differences between two results. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/差異-67678",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "差異/さい means difference/discrepancy, distinct from Master 歳 age. Formal comparison register and curriculum fit remain pending rather than inferred from equal kana."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000388 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 二つの結果には差異があります and ふたつのけっかにはさいがあります align. 二つ is ふたつ and 結果 けっか; the noun selects differences between two results. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000337",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 433,
      "selectionId": "V170S005D000337",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1291500",
      "sourceEntryId": "1291500",
      "japanese": "沙",
      "kana": "すな",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "沙",
        "correctedKana": "",
        "romaji": "suna",
        "baseForm": "沙",
        "meanings": {
          "en": "sand (uncommon character)",
          "zh-TW": "沙；沙子"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "海辺の沙が白いです。",
        "coreExampleKana": "うみべの すなが しろいです。",
        "coreExampleTranslations": {
          "en": "The sand by the sea is white.",
          "zh-TW": "海邊的沙子是白色的。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1291500",
      "sourceEntryId": "1291500",
      "japanese": "沙",
      "kana": "すな",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000337",
      "sourceId": "N4-SRC-005",
      "entryId": "1291500",
      "japanese": "沙",
      "kana": "すな",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000337",
      "romaji": "suna",
      "baseForm": "沙",
      "canonicalHeadword": "沙",
      "meanings": {
        "en": "sand (uncommon character)",
        "zh-TW": "沙；沙子"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "海辺の沙が白いです。",
      "coreExampleKana": "うみべの すなが しろいです。",
      "coreExampleTranslations": {
        "en": "The sand by the sea is white.",
        "zh-TW": "海邊的沙子是白色的。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "沙",
      "kana": "すな",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000888"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000888",
        "japanese": "砂",
        "kana": "すな",
        "pos": "N",
        "meanings": {
          "zh-TW": "沙",
          "en": "sand"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000888"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Publisher 砂／沙 entry explicitly attests すな and sand. Selected sand sense matches Master 砂; an uncommon glyph does not establish a distinct lexical identity. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Publisher 砂／沙 entry explicitly attests すな and sand. Selected sand sense matches Master 砂; an uncommon glyph does not establish a distinct lexical identity."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "suna compared with source すな. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "海辺の沙が白いです and うみべのすながしろいです align to white seaside sand. Other 沙 readings and proper names are not selected; source glyph stays intact. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"sand (uncommon character)\",\"zh-TW\":\"沙；沙子\"}. Sand/沙子 and both translations agree. 白い is white rather than a claim about cleanliness; no specific beach is named."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "海辺の沙が白いです and うみべのすながしろいです align to white seaside sand. Other 沙 readings and proper names are not selected; source glyph stays intact."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: うみべの すなが しろいです。 海辺の沙が白いです and うみべのすながしろいです align to white seaside sand. Other 沙 readings and proper names are not selected; source glyph stays intact."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Sand/沙子 and both translations agree. 白い is white rather than a claim about cleanliness; no specific beach is named."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Sand/沙子 and both translations agree. 白い is white rather than a claim about cleanliness; no specific beach is named."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "海辺の沙が白いです and うみべのすながしろいです align to white seaside sand. Other 沙 readings and proper names are not selected; source glyph stays intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/砂-84480",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Publisher 砂／沙 entry explicitly attests すな and sand. Selected sand sense matches Master 砂; an uncommon glyph does not establish a distinct lexical identity."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000888 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 海辺の沙が白いです and うみべのすながしろいです align to white seaside sand. Other 沙 readings and proper names are not selected; source glyph stays intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000338",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 434,
      "selectionId": "V170S005D000338",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1291800",
      "sourceEntryId": "1291800",
      "japanese": "坐る",
      "kana": "すわる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "坐る",
        "correctedKana": "",
        "romaji": "suwaru",
        "baseForm": "坐る",
        "meanings": {
          "en": "to sit",
          "zh-TW": "坐下"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "椅子に坐る前に手を洗います。",
        "coreExampleKana": "いすに すわる まえに てを あらいます。",
        "coreExampleTranslations": {
          "en": "I wash my hands before sitting down.",
          "zh-TW": "我坐下前先洗手。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1291800",
      "sourceEntryId": "1291800",
      "japanese": "坐る",
      "kana": "すわる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000338",
      "sourceId": "N4-SRC-005",
      "entryId": "1291800",
      "japanese": "坐る",
      "kana": "すわる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000338",
      "romaji": "suwaru",
      "baseForm": "坐る",
      "canonicalHeadword": "坐る",
      "meanings": {
        "en": "to sit",
        "zh-TW": "坐下"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "椅子に坐る前に手を洗います。",
      "coreExampleKana": "いすに すわる まえに てを あらいます。",
      "coreExampleTranslations": {
        "en": "I wash my hands before sitting down.",
        "zh-TW": "我坐下前先洗手。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "坐る",
      "kana": "すわる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000129"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000129",
        "japanese": "座る",
        "kana": "すわる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "坐",
          "en": "sit"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000129"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 坐る/すわる entry supports sitting, matching Master 座る. Variant orthography and dictionary family do not establish universal glyph interchangeability. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "coreExampleTranslations": {
        "en": "I wash my hands before sitting down on a chair.",
        "zh-TW": "我坐到椅子上之前先洗手。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected JMdict-derived 坐る/すわる entry supports sitting, matching Master 座る. Variant orthography and dictionary family do not establish universal glyph interchangeability."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "suwaru compared with source すわる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "椅子に坐る前に手を洗います and いすにすわるまえにてをあらいます align. Raw godan-r/intransitive evidence stays separate from the transitive hand-washing clause. Raw v5r/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to sit\",\"zh-TW\":\"坐下\"}. Sit/坐下 glosses fit. Both translations omit the explicit chair in 椅子に, so selected action aligns but full literal detail is incomplete; do not certify complete translation equivalence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "椅子に坐る前に手を洗います and いすにすわるまえにてをあらいます align. Raw godan-r/intransitive evidence stays separate from the transitive hand-washing clause."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いすに すわる まえに てを あらいます。 椅子に坐る前に手を洗います and いすにすわるまえにてをあらいます align. Raw godan-r/intransitive evidence stays separate from the transitive hand-washing clause."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Sit/坐下 glosses fit. Both translations omit the explicit chair in 椅子に, so selected action aligns but full literal detail is incomplete; do not certify complete translation equivalence."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Sit/坐下 glosses fit. Both translations omit the explicit chair in 椅子に, so selected action aligns but full literal detail is incomplete; do not certify complete translation equivalence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "椅子に坐る前に手を洗います and いすにすわるまえにてをあらいます align. Raw godan-r/intransitive evidence stays separate from the transitive hand-washing clause. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/坐る",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 坐る/すわる entry supports sitting, matching Master 座る. Variant orthography and dictionary family do not establish universal glyph interchangeability."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000129 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 椅子に坐る前に手を洗います and いすにすわるまえにてをあらいます align. Raw godan-r/intransitive evidence stays separate from the transitive hand-washing clause. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied AI proposal against current content before a later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000339",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 435,
      "selectionId": "V170S005D000339",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1292050",
      "sourceEntryId": "1292050",
      "japanese": "債",
      "kana": "さい",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "債",
        "correctedKana": "",
        "romaji": "sai",
        "baseForm": "債",
        "meanings": {
          "en": "debt; liability",
          "zh-TW": "債；債務"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "債を返す計画を立てました。",
        "coreExampleKana": "さいを かえす けいかくを たてました。",
        "coreExampleTranslations": {
          "en": "I made a plan to repay the debt.",
          "zh-TW": "我訂了償還債務的計畫。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1292050",
      "sourceEntryId": "1292050",
      "japanese": "債",
      "kana": "さい",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000339",
      "sourceId": "N4-SRC-005",
      "entryId": "1292050",
      "japanese": "債",
      "kana": "さい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000339",
      "romaji": "sai",
      "baseForm": "債",
      "canonicalHeadword": "債",
      "meanings": {
        "en": "debt; liability",
        "zh-TW": "債；債務"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "債を返す計画を立てました。",
      "coreExampleKana": "さいを かえす けいかくを たてました。",
      "coreExampleTranslations": {
        "en": "I made a plan to repay the debt.",
        "zh-TW": "我訂了償還債務的計畫。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "債",
      "kana": "さい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000388"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000388",
        "japanese": "歳",
        "kana": "さい",
        "pos": "N",
        "meanings": {
          "zh-TW": "歲（年齡）",
          "en": "years old; age"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000388"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "債/さい has an independent debt noun and suffix uses, distinct from Master 歳 age. Formal financial/legal register and narrower liability sense require scope, not a blanket everyday-equivalence claim. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "債/さい has an independent debt noun and suffix uses, distinct from Master 歳 age. Formal financial/legal register and narrower liability sense require scope, not a blanket everyday-equivalence claim."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sai compared with source さい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "債を返す計画を立てました and さいをかえすけいかくをたてました select a debt-repayment plan. Raw n/n-suf remains; this independent noun does not illustrate a suffix or a completed repayment. Raw n/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"debt; liability\",\"zh-TW\":\"債；債務\"}. Debt/liability and 債務 plus both plan translations broadly align. The sentence selects debt, not every legal sense of liability or advice about a real debt."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "債を返す計画を立てました and さいをかえすけいかくをたてました select a debt-repayment plan. Raw n/n-suf remains; this independent noun does not illustrate a suffix or a completed repayment."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: さいを かえす けいかくを たてました。 債を返す計画を立てました and さいをかえすけいかくをたてました select a debt-repayment plan. Raw n/n-suf remains; this independent noun does not illustrate a suffix or a completed repayment."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Debt/liability and 債務 plus both plan translations broadly align. The sentence selects debt, not every legal sense of liability or advice about a real debt."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Debt/liability and 債務 plus both plan translations broadly align. The sentence selects debt, not every legal sense of liability or advice about a real debt."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "債を返す計画を立てました and さいをかえすけいかくをたてました select a debt-repayment plan. Raw n/n-suf remains; this independent noun does not illustrate a suffix or a completed repayment. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/債-507091",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "債/さい has an independent debt noun and suffix uses, distinct from Master 歳 age. Formal financial/legal register and narrower liability sense require scope, not a blanket everyday-equivalence claim."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000388 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 債を返す計画を立てました and さいをかえすけいかくをたてました select a debt-repayment plan. Raw n/n-suf remains; this independent noun does not illustrate a suffix or a completed repayment. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000340",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 436,
      "selectionId": "V170S005D000340",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1292290",
      "sourceEntryId": "1292290",
      "japanese": "再",
      "kana": "さい",
      "sourcePosEvidence": [
        "pref"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "再",
        "correctedKana": "",
        "romaji": "sai",
        "baseForm": "再",
        "meanings": {
          "en": "again; re-",
          "zh-TW": "再；再次"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "再という漢字の使い方を学びます。",
        "coreExampleKana": "さいという かんじの つかいかたを まなびます。",
        "coreExampleTranslations": {
          "en": "I study how the kanji 再 is used.",
          "zh-TW": "我學習漢字「再」的用法。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1292290",
      "sourceEntryId": "1292290",
      "japanese": "再",
      "kana": "さい",
      "sourcePosEvidence": [
        "pref"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000340",
      "sourceId": "N4-SRC-005",
      "entryId": "1292290",
      "japanese": "再",
      "kana": "さい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "pref"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000340",
      "romaji": "sai",
      "baseForm": "再",
      "canonicalHeadword": "再",
      "meanings": {
        "en": "again; re-",
        "zh-TW": "再；再次"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "再という漢字の使い方を学びます。",
      "coreExampleKana": "さいという かんじの つかいかたを まなびます。",
      "coreExampleTranslations": {
        "en": "I study how the kanji 再 is used.",
        "zh-TW": "我學習漢字「再」的用法。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "再",
      "kana": "さい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000388"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000388",
        "japanese": "歳",
        "kana": "さい",
        "pos": "N",
        "meanings": {
          "zh-TW": "歲（年齡）",
          "en": "years old; age"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000388"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "再/さい is an attested re-/again prefix, distinct from Master 歳 age. Raw pref must remain bound usage evidence, not an independently approved noun. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "coreExampleJapanese": "住所を再確認します。",
      "coreExampleKana": "じゅうしょを さいかくにんします。",
      "coreExampleTranslations": {
        "en": "I will check the address again.",
        "zh-TW": "我會再次確認地址。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "再/さい is an attested re-/again prefix, distinct from Master 歳 age. Raw pref must remain bound usage evidence, not an independently approved noun."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sai compared with source さい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "Current 再という漢字の使い方を学びます and さいというかんじのつかいかたをまなびます are a character mention, not productive prefix use. Proposed-only 住所を再確認します／じゅうしょをさいかくにんします illustrates 再確認; original example remains unchanged. Raw pref evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"again; re-\",\"zh-TW\":\"再；再次\"}. Again/re- and 再/再次 align. Current translations correctly discuss studying a character. The unapplied proposal conveys checking an address again in both locales, without pretending it is current content."
      },
      "japaneseExample": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "Current 再という漢字の使い方を学びます and さいというかんじのつかいかたをまなびます are a character mention, not productive prefix use. Proposed-only 住所を再確認します／じゅうしょをさいかくにんします illustrates 再確認; original example remains unchanged."
      },
      "exampleKana": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: さいという かんじの つかいかたを まなびます。 Current 再という漢字の使い方を学びます and さいというかんじのつかいかたをまなびます are a character mention, not productive prefix use. Proposed-only 住所を再確認します／じゅうしょをさいかくにんします illustrates 再確認; original example remains unchanged."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Again/re- and 再/再次 align. Current translations correctly discuss studying a character. The unapplied proposal conveys checking an address again in both locales, without pretending it is current content."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Again/re- and 再/再次 align. Current translations correctly discuss studying a character. The unapplied proposal conveys checking an address again in both locales, without pretending it is current content."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Current 再という漢字の使い方を学びます and さいというかんじのつかいかたをまなびます are a character mention, not productive prefix use. Proposed-only 住所を再確認します／じゅうしょをさいかくにんします illustrates 再確認; original example remains unchanged. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/再-506854",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "再/さい is an attested re-/again prefix, distinct from Master 歳 age. Raw pref must remain bound usage evidence, not an independently approved noun."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000388 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: Current 再という漢字の使い方を学びます and さいというかんじのつかいかたをまなびます are a character mention, not productive prefix use. Proposed-only 住所を再確認します／じゅうしょをさいかくにんします illustrates 再確認; original example remains unchanged. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied AI proposal against current content before a later amendment.",
      "Current retained example is a character mention; bound-prefix evidence belongs only to the unapplied replacement proposal."
    ],
    "targetUsageEvidence": {
      "kind": "BOUND_PREFIX_IN_EXAMPLE",
      "sourceHeadword": "再",
      "sourceKana": "さい",
      "sourcePos": "pref",
      "exampleJapaneseSegment": "再確認",
      "exampleKanaSegment": "さいかくにん",
      "exampleScope": "PROPOSED_EXAMPLE_ONLY",
      "standaloneEvidenceClaimed": false,
      "adjudicated": false,
      "dictionaryUrl": "https://kotobank.jp/word/再-506854",
      "rationale": "Current 再という漢字の使い方を学びます and さいというかんじのつかいかたをまなびます are a character mention, not productive prefix use. Proposed-only 住所を再確認します／じゅうしょをさいかくにんします illustrates 再確認; original example remains unchanged. Evidence scope is PROPOSED_EXAMPLE_ONLY; no content application, productive morphology or editorial approval."
    }
  },
  {
    "selectionId": "V170S005D000341",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 437,
      "selectionId": "V170S005D000341",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1293640",
      "sourceEntryId": "1293640",
      "japanese": "さ来月",
      "kana": "さらいげつ",
      "sourcePosEvidence": [
        "adv",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "さ来月",
        "correctedKana": "",
        "romaji": "saraigetsu",
        "baseForm": "さ来月",
        "meanings": {
          "en": "month after next",
          "zh-TW": "下下個月"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "さ来月に引っ越す予定です。",
        "coreExampleKana": "さらいげつに ひっこす よていです。",
        "coreExampleTranslations": {
          "en": "I plan to move the month after next.",
          "zh-TW": "我預計下下個月搬家。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1293640",
      "sourceEntryId": "1293640",
      "japanese": "さ来月",
      "kana": "さらいげつ",
      "sourcePosEvidence": [
        "adv",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000341",
      "sourceId": "N4-SRC-005",
      "entryId": "1293640",
      "japanese": "さ来月",
      "kana": "さらいげつ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000341",
      "romaji": "saraigetsu",
      "baseForm": "さ来月",
      "canonicalHeadword": "さ来月",
      "meanings": {
        "en": "month after next",
        "zh-TW": "下下個月"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "さ来月に引っ越す予定です。",
      "coreExampleKana": "さらいげつに ひっこす よていです。",
      "coreExampleTranslations": {
        "en": "I plan to move the month after next.",
        "zh-TW": "我預計下下個月搬家。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "さ来月",
      "kana": "さらいげつ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000816"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000816",
        "japanese": "再来月",
        "kana": "さらいげつ",
        "pos": "N",
        "meanings": {
          "zh-TW": "下下個月",
          "en": "month after next"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000816"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived さ来月 has sK lookup-only metadata and month-after-next sense, matching Master 再来月. Mixed kana/kanji form is preserved as source evidence, not recommended regular display. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected JMdict-derived さ来月 has sK lookup-only metadata and month-after-next sense, matching Master 再来月. Mixed kana/kanji form is preserved as source evidence, not recommended regular display."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "saraigetsu compared with source さらいげつ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "さ来月に引っ越す予定です and さらいげつにひっこすよていです align, including small っ in 引っ越す. Raw adv/n stays unchanged; no actual move date is fixed. Raw adv/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"month after next\",\"zh-TW\":\"下下個月\"}. Month after next/下下個月 and both intended-move translations agree. I/我 is inferred and planned rather than completed relocation is retained."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "さ来月に引っ越す予定です and さらいげつにひっこすよていです align, including small っ in 引っ越す. Raw adv/n stays unchanged; no actual move date is fixed."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: さらいげつに ひっこす よていです。 さ来月に引っ越す予定です and さらいげつにひっこすよていです align, including small っ in 引っ越す. Raw adv/n stays unchanged; no actual move date is fixed."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Month after next/下下個月 and both intended-move translations agree. I/我 is inferred and planned rather than completed relocation is retained."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Month after next/下下個月 and both intended-move translations agree. I/我 is inferred and planned rather than completed relocation is retained."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "さ来月に引っ越す予定です and さらいげつにひっこすよていです align, including small っ in 引っ越す. Raw adv/n stays unchanged; no actual move date is fixed. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/さ来月",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived さ来月 has sK lookup-only metadata and month-after-next sense, matching Master 再来月. Mixed kana/kanji form is preserved as source evidence, not recommended regular display."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000816 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK lookup-only form metadata is distinct from rK rarity; no original glyph or editorial state is changed."
      }
    ],
    "rationale": "GPT-6 AI recommendation: さ来月に引っ越す予定です and さらいげつにひっこすよていです align, including small っ in 引っ越す. Raw adv/n stays unchanged; no actual move date is fixed. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1293640",
      "sourceForm": "さ来月",
      "sourceKana": "さらいげつ",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/さ来月",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000342",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 438,
      "selectionId": "V170S005D000342",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1293650",
      "sourceEntryId": "1293650",
      "japanese": "さ来週",
      "kana": "さらいしゅう",
      "sourcePosEvidence": [
        "adv",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "さ来週",
        "correctedKana": "",
        "romaji": "saraishuu",
        "baseForm": "さ来週",
        "meanings": {
          "en": "week after next",
          "zh-TW": "下下週"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "さ来週に試験があります。",
        "coreExampleKana": "さらいしゅうに しけんが あります。",
        "coreExampleTranslations": {
          "en": "I have an exam the week after next.",
          "zh-TW": "我下下週有考試。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1293650",
      "sourceEntryId": "1293650",
      "japanese": "さ来週",
      "kana": "さらいしゅう",
      "sourcePosEvidence": [
        "adv",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000342",
      "sourceId": "N4-SRC-005",
      "entryId": "1293650",
      "japanese": "さ来週",
      "kana": "さらいしゅう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000342",
      "romaji": "saraishuu",
      "baseForm": "さ来週",
      "canonicalHeadword": "さ来週",
      "meanings": {
        "en": "week after next",
        "zh-TW": "下下週"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "さ来週に試験があります。",
      "coreExampleKana": "さらいしゅうに しけんが あります。",
      "coreExampleTranslations": {
        "en": "I have an exam the week after next.",
        "zh-TW": "我下下週有考試。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "さ来週",
      "kana": "さらいしゅう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000817"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000817",
        "japanese": "再来週",
        "kana": "さらいしゅう",
        "pos": "N",
        "meanings": {
          "zh-TW": "下下週",
          "en": "week after next"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000817"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived さ来週 has sK metadata and week-after-next sense, matching Master 再来週. This selected variant slot recommendation neither erases source nor approves display. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected JMdict-derived さ来週 has sK metadata and week-after-next sense, matching Master 再来週. This selected variant slot recommendation neither erases source nor approves display."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "saraishuu compared with source さらいしゅう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "さ来週に試験があります and さらいしゅうにしけんがあります select an exam in the week after next. Source raw adv/n and exact mixed spelling remain intact. Raw adv/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"week after next\",\"zh-TW\":\"下下週\"}. Week after next/下下週 and translations align. English I have and Chinese 我 infer the participant; Japanese only states that an exam exists."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "さ来週に試験があります and さらいしゅうにしけんがあります select an exam in the week after next. Source raw adv/n and exact mixed spelling remain intact."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: さらいしゅうに しけんが あります。 さ来週に試験があります and さらいしゅうにしけんがあります select an exam in the week after next. Source raw adv/n and exact mixed spelling remain intact."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Week after next/下下週 and translations align. English I have and Chinese 我 infer the participant; Japanese only states that an exam exists."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Week after next/下下週 and translations align. English I have and Chinese 我 infer the participant; Japanese only states that an exam exists."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "さ来週に試験があります and さらいしゅうにしけんがあります select an exam in the week after next. Source raw adv/n and exact mixed spelling remain intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/さ来週",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived さ来週 has sK metadata and week-after-next sense, matching Master 再来週. This selected variant slot recommendation neither erases source nor approves display."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000817 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK lookup-only form metadata is distinct from rK rarity; no original glyph or editorial state is changed."
      }
    ],
    "rationale": "GPT-6 AI recommendation: さ来週に試験があります and さらいしゅうにしけんがあります select an exam in the week after next. Source raw adv/n and exact mixed spelling remain intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1293650",
      "sourceForm": "さ来週",
      "sourceKana": "さらいしゅう",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/さ来週",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000343",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 439,
      "selectionId": "V170S005D000343",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1293660",
      "sourceEntryId": "1293660",
      "japanese": "さ来年",
      "kana": "さらいねん",
      "sourcePosEvidence": [
        "adv",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "さ来年",
        "correctedKana": "",
        "romaji": "sarainen",
        "baseForm": "さ来年",
        "meanings": {
          "en": "year after next",
          "zh-TW": "後年；下下年"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "さ来年に卒業する予定です。",
        "coreExampleKana": "さらいねんに そつぎょうする よていです。",
        "coreExampleTranslations": {
          "en": "I plan to graduate the year after next.",
          "zh-TW": "我預計後年畢業。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1293660",
      "sourceEntryId": "1293660",
      "japanese": "さ来年",
      "kana": "さらいねん",
      "sourcePosEvidence": [
        "adv",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000343",
      "sourceId": "N4-SRC-005",
      "entryId": "1293660",
      "japanese": "さ来年",
      "kana": "さらいねん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000343",
      "romaji": "sarainen",
      "baseForm": "さ来年",
      "canonicalHeadword": "さ来年",
      "meanings": {
        "en": "year after next",
        "zh-TW": "後年；下下年"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "さ来年に卒業する予定です。",
      "coreExampleKana": "さらいねんに そつぎょうする よていです。",
      "coreExampleTranslations": {
        "en": "I plan to graduate the year after next.",
        "zh-TW": "我預計後年畢業。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "さ来年",
      "kana": "さらいねん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000395"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000395",
        "japanese": "再来年",
        "kana": "さらいねん",
        "pos": "N",
        "meanings": {
          "zh-TW": "後年；明年之後的一年",
          "en": "the year after next"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000395"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived さ来年 has sK metadata and year-after-next sense, matching Master 再来年. Look-up-only spelling does not supply a distinct additional word. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected JMdict-derived さ来年 has sK metadata and year-after-next sense, matching Master 再来年. Look-up-only spelling does not supply a distinct additional word."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sarainen compared with source さらいねん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "さ来年に卒業する予定です and さらいねんにそつぎょうするよていです select planned graduation two calendar-year positions ahead, without fixing an absolute date. Raw adv/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"year after next\",\"zh-TW\":\"後年；下下年\"}. Year after next/後年 and both graduation-plan translations align. Future intention and inferred speaker are preserved; no external JLPT claim is adopted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "さ来年に卒業する予定です and さらいねんにそつぎょうするよていです select planned graduation two calendar-year positions ahead, without fixing an absolute date."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: さらいねんに そつぎょうする よていです。 さ来年に卒業する予定です and さらいねんにそつぎょうするよていです select planned graduation two calendar-year positions ahead, without fixing an absolute date."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Year after next/後年 and both graduation-plan translations align. Future intention and inferred speaker are preserved; no external JLPT claim is adopted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Year after next/後年 and both graduation-plan translations align. Future intention and inferred speaker are preserved; no external JLPT claim is adopted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "さ来年に卒業する予定です and さらいねんにそつぎょうするよていです select planned graduation two calendar-year positions ahead, without fixing an absolute date. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/さ来年",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived さ来年 has sK metadata and year-after-next sense, matching Master 再来年. Look-up-only spelling does not supply a distinct additional word."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000395 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK lookup-only form metadata is distinct from rK rarity; no original glyph or editorial state is changed."
      }
    ],
    "rationale": "GPT-6 AI recommendation: さ来年に卒業する予定です and さらいねんにそつぎょうするよていです select planned graduation two calendar-year positions ahead, without fixing an absolute date. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1293660",
      "sourceForm": "さ来年",
      "sourceKana": "さらいねん",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/さ来年",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000344",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 440,
      "selectionId": "V170S005D000344",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1293700",
      "sourceEntryId": "1293700",
      "japanese": "最も",
      "kana": "もっとも",
      "sourcePosEvidence": [
        "adv"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "最も",
        "correctedKana": "",
        "romaji": "mottomo",
        "baseForm": "最も",
        "meanings": {
          "en": "most; extremely",
          "zh-TW": "最；最為"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この方法が最も簡単です。",
        "coreExampleKana": "この ほうほうが もっとも かんたんです。",
        "coreExampleTranslations": {
          "en": "This method is the simplest.",
          "zh-TW": "這個方法最簡單。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1293700",
      "sourceEntryId": "1293700",
      "japanese": "最も",
      "kana": "もっとも",
      "sourcePosEvidence": [
        "adv"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000344",
      "sourceId": "N4-SRC-005",
      "entryId": "1293700",
      "japanese": "最も",
      "kana": "もっとも",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000344",
      "romaji": "mottomo",
      "baseForm": "最も",
      "canonicalHeadword": "最も",
      "meanings": {
        "en": "most; extremely",
        "zh-TW": "最；最為"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "この方法が最も簡単です。",
      "coreExampleKana": "この ほうほうが もっとも かんたんです。",
      "coreExampleTranslations": {
        "en": "This method is the simplest.",
        "zh-TW": "這個方法最簡單。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "最も",
      "kana": "もっとも",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001116"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001116",
        "japanese": "もっとも",
        "kana": "もっとも",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "待審：extremely; most",
          "en": "extremely; most"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001116"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001116",
          "locale": "zh-TW",
          "value": "待審：extremely; most",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "最も/もっとも adverb most/extremely matches Master もっとも at the selected superlative sense, distinct from discourse 尤も. Existing Master Chinese 待審 placeholder remains unverified. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "最も/もっとも adverb most/extremely matches Master もっとも at the selected superlative sense, distinct from discourse 尤も. Existing Master Chinese 待審 placeholder remains unverified."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "mottomo compared with source もっとも. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この方法が最も簡単です and このほうほうがもっともかんたんです align to the simplest method. Raw adv is retained; this does not establish every emphatic/extreme sense. Raw adv evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"most; extremely\",\"zh-TW\":\"最；最為\"}. Most/extremely and 最/最為 fit the selected superlative, and both translations agree. Complete bilingual Master equivalence cannot be claimed from its unreviewed Chinese placeholder."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この方法が最も簡単です and このほうほうがもっともかんたんです align to the simplest method. Raw adv is retained; this does not establish every emphatic/extreme sense."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この ほうほうが もっとも かんたんです。 この方法が最も簡単です and このほうほうがもっともかんたんです align to the simplest method. Raw adv is retained; this does not establish every emphatic/extreme sense."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Most/extremely and 最/最為 fit the selected superlative, and both translations agree. Complete bilingual Master equivalence cannot be claimed from its unreviewed Chinese placeholder."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Most/extremely and 最/最為 fit the selected superlative, and both translations agree. Complete bilingual Master equivalence cannot be claimed from its unreviewed Chinese placeholder."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この方法が最も簡単です and このほうほうがもっともかんたんです align to the simplest method. Raw adv is retained; this does not establish every emphatic/extreme sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/最も",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "最も/もっとも adverb most/extremely matches Master もっとも at the selected superlative sense, distinct from discourse 尤も. Existing Master Chinese 待審 placeholder remains unverified."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V001116 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この方法が最も簡単です and このほうほうがもっともかんたんです align to the simplest method. Raw adv is retained; this does not establish every emphatic/extreme sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000345",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 441,
      "selectionId": "V170S005D000345",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1293760",
      "sourceEntryId": "1293760",
      "japanese": "最期",
      "kana": "さいご",
      "sourcePosEvidence": [
        "adv",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "最期",
        "correctedKana": "",
        "romaji": "saigo",
        "baseForm": "最期",
        "meanings": {
          "en": "final moment; end of life",
          "zh-TW": "臨終；最後時刻"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "最期まで希望を持ちました。",
        "coreExampleKana": "さいごまで きぼうを もちました。",
        "coreExampleTranslations": {
          "en": "They kept hope until the very end.",
          "zh-TW": "他們直到生命最後仍抱持希望。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1293760",
      "sourceEntryId": "1293760",
      "japanese": "最期",
      "kana": "さいご",
      "sourcePosEvidence": [
        "adv",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000345",
      "sourceId": "N4-SRC-005",
      "entryId": "1293760",
      "japanese": "最期",
      "kana": "さいご",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000345",
      "romaji": "saigo",
      "baseForm": "最期",
      "canonicalHeadword": "最期",
      "meanings": {
        "en": "final moment; end of life",
        "zh-TW": "臨終；最後時刻"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "最期まで希望を持ちました。",
      "coreExampleKana": "さいごまで きぼうを もちました。",
      "coreExampleTranslations": {
        "en": "They kept hope until the very end.",
        "zh-TW": "他們直到生命最後仍抱持希望。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "最期",
      "kana": "さいご",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000806"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000806",
        "japanese": "最後",
        "kana": "さいご",
        "pos": "N",
        "meanings": {
          "zh-TW": "最後；結尾",
          "en": "last; end"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_DOMAIN_SENSES",
      "masterIds": [
        "V000806"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "最期/さいご selects death's final moment/end of life, related but narrower than Master 最後 generic last/end. End-of-life scope and curricular separation require adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "最期/さいご selects death's final moment/end of life, related but narrower than Master 最後 generic last/end. End-of-life scope and curricular separation require adjudication."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "saigo compared with source さいご. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "最期まで希望を持ちました and さいごまできぼうをもちました align to hope retained until death's end. This is not generic final-position 最後, nor evidence of an actual person's death. Raw adv/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"final moment; end of life\",\"zh-TW\":\"臨終；最後時刻\"}. Final moment/end of life and 臨終 fit. English very end omits explicit death scope while Chinese 生命最後 supplies it; both add plural participants absent from Japanese. Register and translation specificity remain pending."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "最期まで希望を持ちました and さいごまできぼうをもちました align to hope retained until death's end. This is not generic final-position 最後, nor evidence of an actual person's death."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: さいごまで きぼうを もちました。 最期まで希望を持ちました and さいごまできぼうをもちました align to hope retained until death's end. This is not generic final-position 最後, nor evidence of an actual person's death."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Final moment/end of life and 臨終 fit. English very end omits explicit death scope while Chinese 生命最後 supplies it; both add plural participants absent from Japanese. Register and translation specificity remain pending."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Final moment/end of life and 臨終 fit. English very end omits explicit death scope while Chinese 生命最後 supplies it; both add plural participants absent from Japanese. Register and translation specificity remain pending."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "最期まで希望を持ちました and さいごまできぼうをもちました align to hope retained until death's end. This is not generic final-position 最後, nor evidence of an actual person's death. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/最期-507494",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "最期/さいご selects death's final moment/end of life, related but narrower than Master 最後 generic last/end. End-of-life scope and curricular separation require adjudication."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000806 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 最期まで希望を持ちました and さいごまできぼうをもちました align to hope retained until death's end. This is not generic final-position 最後, nor evidence of an actual person's death. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000346",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 442,
      "selectionId": "V170S005D000346",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1293810",
      "sourceEntryId": "1293810",
      "japanese": "最后",
      "kana": "さいご",
      "sourcePosEvidence": [
        "adj-no",
        "exp",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "最后",
        "correctedKana": "",
        "romaji": "saigo",
        "baseForm": "最后",
        "meanings": {
          "en": "last; final (variant spelling)",
          "zh-TW": "最後；末尾（異體字）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "最后の一人が到着しました。",
        "coreExampleKana": "さいごの ひとりが とうちゃくしました。",
        "coreExampleTranslations": {
          "en": "The last person arrived.",
          "zh-TW": "最後一個人到了。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1293810",
      "sourceEntryId": "1293810",
      "japanese": "最后",
      "kana": "さいご",
      "sourcePosEvidence": [
        "adj-no",
        "exp",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000346",
      "sourceId": "N4-SRC-005",
      "entryId": "1293810",
      "japanese": "最后",
      "kana": "さいご",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "exp",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000346",
      "romaji": "saigo",
      "baseForm": "最后",
      "canonicalHeadword": "最后",
      "meanings": {
        "en": "last; final (variant spelling)",
        "zh-TW": "最後；末尾（異體字）"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "最后の一人が到着しました。",
      "coreExampleKana": "さいごの ひとりが とうちゃくしました。",
      "coreExampleTranslations": {
        "en": "The last person arrived.",
        "zh-TW": "最後一個人到了。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "最后",
      "kana": "さいご",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000806"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000806",
        "japanese": "最後",
        "kana": "さいご",
        "pos": "N",
        "meanings": {
          "zh-TW": "最後；結尾",
          "en": "last; end"
        }
      }
    ],
    "masterComparison": {
      "relationship": "AMBIGUOUS_SOURCE_SENSE",
      "masterIds": [
        "V000806"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Source 最后/さいご is retained. Exact dictionary form retrieval failed; its proposed relationship to Master 最後 is an AI hypothesis, not inspected spelling evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Source 最后/さいご is retained. Exact dictionary form retrieval failed; its proposed relationship to Master 最後 is an AI hypothesis, not inspected spelling evidence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "saigo compared with source さいご. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "最后の一人が到着しました and さいごのひとりがとうちゃくしました select the last arriving person. 一人 is ひとり; exact source spelling is preserved without automatic glyph normalization. Raw adj-no/exp/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"last; final (variant spelling)\",\"zh-TW\":\"最後；末尾（異體字）\"}. Last/final and 最後/末尾 plus both translations align. No death meaning or actual event identity is inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "最后の一人が到着しました and さいごのひとりがとうちゃくしました select the last arriving person. 一人 is ひとり; exact source spelling is preserved without automatic glyph normalization."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: さいごの ひとりが とうちゃくしました。 最后の一人が到着しました and さいごのひとりがとうちゃくしました select the last arriving person. 一人 is ひとり; exact source spelling is preserved without automatic glyph normalization."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Last/final and 最後/末尾 plus both translations align. No death meaning or actual event identity is inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Last/final and 最後/末尾 plus both translations align. No death meaning or actual event identity is inferred."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "GPT-6 AI recommendation: defer exact-form licensing and selected-sense identity; preserve source/current last-person example. No additional-slot rejection or unattested-form claim.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "UNVERIFIED",
        "url": "https://www.japandict.com/最后",
        "dictionary": "JapanDict exact-form retrieval unavailable",
        "verifiedOn": null,
        "summary": "Exact 最后 page and numeric-entry retrieval failed on 2026-10-24. Source retains 最后/さいご; similarity to Master 最後 is an AI hypothesis requiring exact-form licensing evidence."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000806 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "PRIMARY_TEXT_TRANSCRIPTION",
        "url": "https://www.aozora.gr.jp/cards/000081/files/50766_40548.html",
        "dictionary": "青空文庫・宮沢賢治「イギリス海岸」digital transcription",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected exact 最后（さいご）の一人 occurrence in the digital transcription. Footer reports base edition イーハトーボ農学校の春, 角川文庫／角川書店, 1996-03-25; the printed edition itself was not inspected. Not a modern dictionary or original Source005 licensing verification."
      }
    ],
    "rationale": "GPT-6 AI recommendation: defer exact-form licensing and selected-sense identity; preserve source/current last-person example. No additional-slot rejection or unattested-form claim.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Obtain independently inspectable exact 最后/さいご spelling/sense evidence; failed retrieval is not proof of invalidity.",
      "Historical 最后/さいご occurrence is now attested in an inspected Aozora transcription. Exact modern dictionary spelling/sense licensing, source-version applicability, regular display, curriculum and editorial decisions remain pending; do not erase the earlier failed lookup."
    ],
    "historicalUsageEvidence": {
      "kind": "EXACT_FORM_READING_TEXT_ATTESTATION",
      "scope": "SINGLE_AOZORA_TRANSCRIPTION_OCCURRENCE",
      "sourceEntryId": "1293810",
      "sourceForm": "最后",
      "sourceKana": "さいご",
      "workTitle": "イギリス海岸",
      "author": "宮沢賢治",
      "quoteWithReading": "最后（さいご）の一人",
      "sourceUrl": "https://www.aozora.gr.jp/cards/000081/files/50766_40548.html",
      "evidenceStatus": "ATTESTED_IN_DIGITAL_TRANSCRIPTION",
      "evidenceAddedAgainstCommit": "490a6f2f30c3f9b86569d0b30862835e21f1e8a3",
      "inspectedOn": "2026-10-24",
      "transcriptionReportedBaseEdition": {
        "title": "イーハトーボ農学校の春",
        "publisher": "角川文庫、角川書店",
        "publicationDate": "1996-03-25"
      },
      "printedEditionInspected": false,
      "originalSource005Licensing": "NOT_RECONSTRUCTED",
      "modernUseFrequency": "UNVERIFIED",
      "regularDisplayApproved": false,
      "currentDraftChangeApplied": false,
      "sourcePreserved": true,
      "adjudicated": false,
      "rationale": "The inspected Aozora transcription explicitly pairs 最后 with ruby さいご in 最后の一人, selecting the last person in a group. This is historical literary occurrence evidence, not direct inspection of an autograph/printed base edition, modern frequency or original Source005/JMdict sense licensing. The existing failed JapanDict lookup remains UNVERIFIED and all editorial/variant/curriculum decisions stay pending."
    }
  },
  {
    "selectionId": "V170S005D000347",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 443,
      "selectionId": "V170S005D000347",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1294330",
      "sourceEntryId": "1294330",
      "japanese": "具",
      "kana": "つま",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "具",
        "correctedKana": "",
        "romaji": "tsuma",
        "baseForm": "具",
        "meanings": {
          "en": "source gloss: spouse (character and reading require verification)",
          "zh-TW": "來源釋義：配偶（字形與讀音均待核）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "「具」という字の意味を調べます。",
        "coreExampleKana": "「ぐ」という じの いみを しらべます。",
        "coreExampleTranslations": {
          "en": "I will check the meaning of the character 具.",
          "zh-TW": "我將查詢「具」字的意思。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1294330",
      "sourceEntryId": "1294330",
      "japanese": "具",
      "kana": "つま",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000347",
      "sourceId": "N4-SRC-005",
      "entryId": "1294330",
      "japanese": "具",
      "kana": "つま",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000347",
      "romaji": "tsuma",
      "baseForm": "具",
      "canonicalHeadword": "具",
      "meanings": {
        "en": "source gloss: spouse (character and reading require verification)",
        "zh-TW": "來源釋義：配偶（字形與讀音均待核）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
      "coreExampleJapanese": "「具」という字の意味を調べます。",
      "coreExampleKana": "「ぐ」という じの いみを しらべます。",
      "coreExampleTranslations": {
        "en": "I will check the meaning of the character 具.",
        "zh-TW": "我將查詢「具」字的意思。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "具",
      "kana": "つま",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000963"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000963",
        "japanese": "妻",
        "kana": "つま",
        "pos": "N",
        "meanings": {
          "zh-TW": "妻子",
          "en": "wife"
        }
      }
    ],
    "masterComparison": {
      "relationship": "AMBIGUOUS_SOURCE_SENSE",
      "masterIds": [
        "V000963"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "漢字ペディア attests 具 character reading つま, while historical spouse material under ぐ does not establish 具/つま spouse. Takoboto JMdict-derived ID 1294330 explicitly restricts wife sense to 妻; garnish/accompaniment senses are separate. Original Source005 sense licensing remains unreconstructed. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "SOURCE_FORM_SENSE_RESTRICTION_REQUIRES_ADJUDICATION",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "漢字ペディア attests 具 character reading つま, while historical spouse material under ぐ does not establish 具/つま spouse. Takoboto JMdict-derived ID 1294330 explicitly restricts wife sense to 妻; garnish/accompaniment senses are separate. Original Source005 sense licensing remains unreconstructed."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tsuma compared with source つま. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "Current 「具」という字の意味を調べます and 「ぐ」というじのいみをしらべます mention the character with ぐ, not a つま spouse or garnish example. Romaji tsuma follows original kana; SOURCE_READING_CONFLICT stays pending. No automatic 妻 substitution or reading amendment is proposed. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"source gloss: spouse (character and reading require verification)\",\"zh-TW\":\"來源釋義：配偶（字形與讀音均待核）\"}. Both current glosses explicitly flag the source spouse claim as requiring verification, rather than assert a licensed 具/つま spouse sense. Both translations accurately describe checking the character. Master 妻/つま wife overlap is ambiguous pending original source restrictions; mirror evidence is not direct-primary or historical-snapshot proof."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "Current 「具」という字の意味を調べます and 「ぐ」というじのいみをしらべます mention the character with ぐ, not a つま spouse or garnish example. Romaji tsuma follows original kana; SOURCE_READING_CONFLICT stays pending. No automatic 妻 substitution or reading amendment is proposed."
      },
      "exampleKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: 「ぐ」という じの いみを しらべます。 Current 「具」という字の意味を調べます and 「ぐ」というじのいみをしらべます mention the character with ぐ, not a つま spouse or garnish example. Romaji tsuma follows original kana; SOURCE_READING_CONFLICT stays pending. No automatic 妻 substitution or reading amendment is proposed."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both current glosses explicitly flag the source spouse claim as requiring verification, rather than assert a licensed 具/つま spouse sense. Both translations accurately describe checking the character. Master 妻/つま wife overlap is ambiguous pending original source restrictions; mirror evidence is not direct-primary or historical-snapshot proof."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both current glosses explicitly flag the source spouse claim as requiring verification, rather than assert a licensed 具/つま spouse sense. Both translations accurately describe checking the character. Master 妻/つま wife overlap is ambiguous pending original source restrictions; mirror evidence is not direct-primary or historical-snapshot proof."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Current 「具」という字の意味を調べます and 「ぐ」というじのいみをしらべます mention the character with ぐ, not a つま spouse or garnish example. Romaji tsuma follows original kana; SOURCE_READING_CONFLICT stays pending. No automatic 妻 substitution or reading amendment is proposed. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kanji/0001673700/",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-24",
        "summary": "漢字ペディア attests 具 character reading つま, while historical spouse material under ぐ does not establish 具/つま spouse. Takoboto JMdict-derived ID 1294330 explicitly restricts wife sense to 妻; garnish/accompaniment senses are separate. Original Source005 sense licensing remains unreconstructed."
      },
      {
        "type": "UNVERIFIED",
        "url": "https://www.edrdg.org/jmwsgi/entr.py?q=1294330&sid=&svc=jmdict",
        "dictionary": "JMdictDB direct primary entry",
        "verifiedOn": null,
        "summary": "Attempted 2026-10-24; site-access/password page returned, entry not inspected. Original Source005 licensing and direct-primary restriction verification remain UNVERIFIED."
      },
      {
        "type": "DICTIONARY",
        "url": "https://takoboto.jp/?w=1294330",
        "dictionary": "Takoboto / JMdict-derived mirror",
        "verifiedOn": "2026-10-24",
        "summary": "ID 1294330 shows 具 rare form and つま, but explicitly restricts wife sense to 妻. Other garnish/accompaniment senses do not license the selected spouse gloss. Mirror inspection does not reconstruct original Source005 sense restrictions."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/具-482058",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Historical spouse/companion material under ぐ does not establish current 具/つま spouse licensing."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000963 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: Current 「具」という字の意味を調べます and 「ぐ」というじのいみをしらべます mention the character with ぐ, not a つま spouse or garnish example. Romaji tsuma follows original kana; SOURCE_READING_CONFLICT stays pending. No automatic 妻 substitution or reading amendment is proposed. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them.",
      "All original Source005 evidence, existing amendments and pending flags survive; AI assessment is not editorial ACCEPT."
    ],
    "sourceSenseRestrictionEvidence": {
      "kind": "MIRROR_SELECTED_SENSE_FORM_RESTRICTION",
      "scope": "CURRENT_MIRROR_SELECTED_SENSE_ONLY",
      "dictionary": "JMdict",
      "access": "TAKOBOTO_MIRROR",
      "sourceEntryId": "1294330",
      "sourceForm": "具",
      "sourceKana": "つま",
      "restrictedSenseGloss": "wife",
      "senseRestrictedToForms": [
        "妻"
      ],
      "sourceFormLicensedForSelectedSense": false,
      "originalSource005Restrictions": "NOT_RECONSTRUCTED",
      "primaryVerification": "UNVERIFIED_SITE_ACCESS",
      "mirrorUrl": "https://takoboto.jp/?w=1294330",
      "primaryUrl": "https://www.edrdg.org/jmwsgi/entr.py?q=1294330&sid=&svc=jmdict",
      "sourcePreserved": true,
      "adjudicated": false,
      "rationale": "漢字ペディア attests 具 character reading つま, while historical spouse material under ぐ does not establish 具/つま spouse. Takoboto JMdict-derived ID 1294330 explicitly restricts wife sense to 妻; garnish/accompaniment senses are separate. Original Source005 sense licensing remains unreconstructed."
    }
  },
  {
    "selectionId": "V170S005D000348",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 444,
      "selectionId": "V170S005D000348",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1294940",
      "sourceEntryId": "1294940",
      "japanese": "才",
      "kana": "さい",
      "sourcePosEvidence": [
        "ctr",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "才",
        "correctedKana": "",
        "romaji": "sai",
        "baseForm": "才",
        "meanings": {
          "en": "years old; age counter",
          "zh-TW": "歲（年齡）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "十才の子どもがいます。",
        "coreExampleKana": "じゅっさいの こどもが います。",
        "coreExampleTranslations": {
          "en": "There is a ten-year-old child.",
          "zh-TW": "有一位十歲的小朋友。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1294940",
      "sourceEntryId": "1294940",
      "japanese": "才",
      "kana": "さい",
      "sourcePosEvidence": [
        "ctr",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000348",
      "sourceId": "N4-SRC-005",
      "entryId": "1294940",
      "japanese": "才",
      "kana": "さい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "ctr",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000348",
      "romaji": "sai",
      "baseForm": "才",
      "canonicalHeadword": "才",
      "meanings": {
        "en": "years old; age counter",
        "zh-TW": "歲（年齡）"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "十才の子どもがいます。",
      "coreExampleKana": "じゅっさいの こどもが います。",
      "coreExampleTranslations": {
        "en": "There is a ten-year-old child.",
        "zh-TW": "有一位十歲的小朋友。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "才",
      "kana": "さい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000388"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000388",
        "japanese": "歳",
        "kana": "さい",
        "pos": "N",
        "meanings": {
          "zh-TW": "歲（年齡）",
          "en": "years old; age"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_DOMAIN_SENSES",
      "masterIds": [
        "V000388"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "才/さい is attested as a replacement age counter for 歳, overlapping Master 歳 selected age sense. A separate counter slot, display and curriculum decision remains pending despite selected-sense duplication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "才/さい is attested as a replacement age counter for 歳, overlapping Master 歳 selected age sense. A separate counter slot, display and curriculum decision remains pending despite selected-sense duplication."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sai compared with source さい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "十才の子どもがいます and じゅっさいのこどもがいます demonstrate numeral-attached age counting, not a standalone age noun or talent reading. The current じゅっさい is an AI reading judgment; no productive assimilation rule or exclusion of じっさい is asserted. Raw ctr/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"years old; age counter\",\"zh-TW\":\"歲（年齡）\"}. Years old/歲 and both ten-year-old-child translations align. There is expresses existence; a personal parental relationship is not supplied. Numeral counter evidence does not approve a duplicate curricular slot."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "十才の子どもがいます and じゅっさいのこどもがいます demonstrate numeral-attached age counting, not a standalone age noun or talent reading. The current じゅっさい is an AI reading judgment; no productive assimilation rule or exclusion of じっさい is asserted."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: じゅっさいの こどもが います。 十才の子どもがいます and じゅっさいのこどもがいます demonstrate numeral-attached age counting, not a standalone age noun or talent reading. The current じゅっさい is an AI reading judgment; no productive assimilation rule or exclusion of じっさい is asserted."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Years old/歲 and both ten-year-old-child translations align. There is expresses existence; a personal parental relationship is not supplied. Numeral counter evidence does not approve a duplicate curricular slot."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Years old/歲 and both ten-year-old-child translations align. There is expresses existence; a personal parental relationship is not supplied. Numeral counter evidence does not approve a duplicate curricular slot."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "十才の子どもがいます and じゅっさいのこどもがいます demonstrate numeral-attached age counting, not a standalone age noun or talent reading. The current じゅっさい is an AI reading judgment; no productive assimilation rule or exclusion of じっさい is asserted. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/才-464784",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "才/さい is attested as a replacement age counter for 歳, overlapping Master 歳 selected age sense. A separate counter slot, display and curriculum decision remains pending despite selected-sense duplication."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000388 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 十才の子どもがいます and じゅっさいのこどもがいます demonstrate numeral-attached age counting, not a standalone age noun or talent reading. The current じゅっさい is an AI reading judgment; no productive assimilation rule or exclusion of じっさい is asserted. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "targetUsageEvidence": {
      "kind": "COUNTER_IN_NUMERAL_EXAMPLE",
      "sourceHeadword": "才",
      "sourceKana": "さい",
      "sourcePos": "ctr",
      "exampleJapaneseSegment": "十才",
      "exampleKanaSegment": "じゅっさい",
      "exampleScope": "CURRENT_DRAFT_EXAMPLE_ONLY",
      "standaloneEvidenceClaimed": false,
      "adjudicated": false,
      "dictionaryUrl": "https://kotobank.jp/word/才-464784",
      "rationale": "十才の子どもがいます and じゅっさいのこどもがいます demonstrate numeral-attached age counting, not a standalone age noun or talent reading. The current じゅっさい is an AI reading judgment; no productive assimilation rule or exclusion of じっさい is asserted. Evidence scope is CURRENT_DRAFT_EXAMPLE_ONLY; no content application, productive morphology or editorial approval."
    }
  },
  {
    "selectionId": "V170S005D000349",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 445,
      "selectionId": "V170S005D000349",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1295060",
      "sourceEntryId": "1295060",
      "japanese": "済みません",
      "kana": "すみません",
      "sourcePosEvidence": [
        "exp",
        "int"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "済みません",
        "correctedKana": "",
        "romaji": "sumimasen",
        "baseForm": "済みません",
        "meanings": {
          "en": "excuse me; sorry",
          "zh-TW": "不好意思；對不起"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "済みません、駅はどこですか。",
        "coreExampleKana": "すみません えきは どこですか。",
        "coreExampleTranslations": {
          "en": "Excuse me, where is the station?",
          "zh-TW": "不好意思，車站在哪裡？"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1295060",
      "sourceEntryId": "1295060",
      "japanese": "済みません",
      "kana": "すみません",
      "sourcePosEvidence": [
        "exp",
        "int"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000349",
      "sourceId": "N4-SRC-005",
      "entryId": "1295060",
      "japanese": "済みません",
      "kana": "すみません",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "exp",
        "int"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000349",
      "romaji": "sumimasen",
      "baseForm": "済みません",
      "canonicalHeadword": "済みません",
      "meanings": {
        "en": "excuse me; sorry",
        "zh-TW": "不好意思；對不起"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "済みません、駅はどこですか。",
      "coreExampleKana": "すみません えきは どこですか。",
      "coreExampleTranslations": {
        "en": "Excuse me, where is the station?",
        "zh-TW": "不好意思，車站在哪裡？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "済みません",
      "kana": "すみません",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000095"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000095",
        "japanese": "すみません",
        "kana": "すみません",
        "pos": "EXP",
        "meanings": {
          "zh-TW": "不好意思；對不起；勞駕",
          "en": "excuse me; sorry"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000095"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "済みません/すみません apology/attention-getting expression matches Master すみません. The selected formula is not a new ordinary negative-conjugation teaching rule. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "済みません/すみません apology/attention-getting expression matches Master すみません. The selected formula is not a new ordinary negative-conjugation teaching rule."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sumimasen compared with source すみません. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "済みません、駅はどこですか and すみませんえきはどこですか select polite attention before asking the station location. Raw exp/int and complete kana remain intact. Raw exp/int evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"excuse me; sorry\",\"zh-TW\":\"不好意思；對不起\"}. Excuse me/sorry and 不好意思/對不起 span the formula; current translations correctly choose excuse me/不好意思 for attention getting, not an asserted apology for wrongdoing."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "済みません、駅はどこですか and すみませんえきはどこですか select polite attention before asking the station location. Raw exp/int and complete kana remain intact."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: すみません えきは どこですか。 済みません、駅はどこですか and すみませんえきはどこですか select polite attention before asking the station location. Raw exp/int and complete kana remain intact."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Excuse me/sorry and 不好意思/對不起 span the formula; current translations correctly choose excuse me/不好意思 for attention getting, not an asserted apology for wrongdoing."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Excuse me/sorry and 不好意思/對不起 span the formula; current translations correctly choose excuse me/不好意思 for attention getting, not an asserted apology for wrongdoing."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "済みません、駅はどこですか and すみませんえきはどこですか select polite attention before asking the station location. Raw exp/int and complete kana remain intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/済みません-543626",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "済みません/すみません apology/attention-getting expression matches Master すみません. The selected formula is not a new ordinary negative-conjugation teaching rule."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000095 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 済みません、駅はどこですか and すみませんえきはどこですか select polite attention before asking the station location. Raw exp/int and complete kana remain intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000350",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 446,
      "selectionId": "V170S005D000350",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1295070",
      "sourceEntryId": "1295070",
      "japanese": "濟む",
      "kana": "すむ",
      "sourcePosEvidence": [
        "v5m",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "濟む",
        "correctedKana": "",
        "romaji": "sumu",
        "baseForm": "濟む",
        "meanings": {
          "en": "to finish; be settled (old character)",
          "zh-TW": "結束；解決（舊字形）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "話が濟むまで待ちます。",
        "coreExampleKana": "はなしが すむまで まちます。",
        "coreExampleTranslations": {
          "en": "I will wait until the discussion is finished.",
          "zh-TW": "我會等到談話結束。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1295070",
      "sourceEntryId": "1295070",
      "japanese": "濟む",
      "kana": "すむ",
      "sourcePosEvidence": [
        "v5m",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000350",
      "sourceId": "N4-SRC-005",
      "entryId": "1295070",
      "japanese": "濟む",
      "kana": "すむ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5m",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000350",
      "romaji": "sumu",
      "baseForm": "濟む",
      "canonicalHeadword": "濟む",
      "meanings": {
        "en": "to finish; be settled (old character)",
        "zh-TW": "結束；解決（舊字形）"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "話が濟むまで待ちます。",
      "coreExampleKana": "はなしが すむまで まちます。",
      "coreExampleTranslations": {
        "en": "I will wait until the discussion is finished.",
        "zh-TW": "我會等到談話結束。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "濟む",
      "kana": "すむ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000157"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000157",
        "japanese": "住む",
        "kana": "すむ",
        "pos": "V1",
        "meanings": {
          "zh-TW": "居住",
          "en": "live; reside"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000157"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 濟む is sK lookup-only old-form evidence for completion/settlement, distinct from Master 住む residing. Semantic overlap with Master 終わる finishing is compared separately; curriculum and display remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected JMdict-derived 濟む is sK lookup-only old-form evidence for completion/settlement, distinct from Master 住む residing. Semantic overlap with Master 終わる finishing is compared separately; curriculum and display remain pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sumu compared with source すむ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "話が濟むまで待ちます and はなしがすむまでまちます select waiting until a discussion finishes. Raw godan-m/intransitive is retained; neither residence nor every debt-settlement sense is illustrated. Raw v5m/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to finish; be settled (old character)\",\"zh-TW\":\"結束；解決（舊字形）\"}. Finish/be settled and 結束/解決 fit selected completion. Both translations align to waiting for discussion's end with inferred speaker; no resolution of the discussion's substantive disagreement is implied."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "話が濟むまで待ちます and はなしがすむまでまちます select waiting until a discussion finishes. Raw godan-m/intransitive is retained; neither residence nor every debt-settlement sense is illustrated."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: はなしが すむまで まちます。 話が濟むまで待ちます and はなしがすむまでまちます select waiting until a discussion finishes. Raw godan-m/intransitive is retained; neither residence nor every debt-settlement sense is illustrated."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Finish/be settled and 結束/解決 fit selected completion. Both translations align to waiting for discussion's end with inferred speaker; no resolution of the discussion's substantive disagreement is implied."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Finish/be settled and 結束/解決 fit selected completion. Both translations align to waiting for discussion's end with inferred speaker; no resolution of the discussion's substantive disagreement is implied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "話が濟むまで待ちます and はなしがすむまでまちます select waiting until a discussion finishes. Raw godan-m/intransitive is retained; neither residence nor every debt-settlement sense is illustrated. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/濟む",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 濟む is sK lookup-only old-form evidence for completion/settlement, distinct from Master 住む residing. Semantic overlap with Master 終わる finishing is compared separately; curriculum and display remain pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000157 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK lookup-only form metadata is distinct from rK rarity; no original glyph or editorial state is changed."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 話が濟むまで待ちます and はなしがすむまでまちます select waiting until a discussion finishes. Raw godan-m/intransitive is retained; neither residence nor every debt-settlement sense is illustrated. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000159",
          "japanese": "終わる",
          "kana": "おわる",
          "pos": "V1",
          "meanings": {
            "zh-TW": "結束",
            "en": "finish; end"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "濟む/すむ selected finishing overlaps Master 終わる/おわる ending. Completion/result and curriculum granularity remain unadjudicated; differing kana is not absence of synonym overlap.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1295070",
      "sourceForm": "濟む",
      "sourceKana": "すむ",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/濟む",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000351",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 447,
      "selectionId": "V170S005D000351",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1295590",
      "sourceEntryId": "1295590",
      "japanese": "細菌",
      "kana": "さいきん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "細菌",
        "correctedKana": "",
        "romaji": "saikin",
        "baseForm": "細菌",
        "meanings": {
          "en": "bacteria",
          "zh-TW": "細菌"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "手を洗って細菌を減らします。",
        "coreExampleKana": "てを あらって さいきんを へらします。",
        "coreExampleTranslations": {
          "en": "I wash my hands to reduce bacteria.",
          "zh-TW": "我洗手以減少細菌。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1295590",
      "sourceEntryId": "1295590",
      "japanese": "細菌",
      "kana": "さいきん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000351",
      "sourceId": "N4-SRC-005",
      "entryId": "1295590",
      "japanese": "細菌",
      "kana": "さいきん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000351",
      "romaji": "saikin",
      "baseForm": "細菌",
      "canonicalHeadword": "細菌",
      "meanings": {
        "en": "bacteria",
        "zh-TW": "細菌"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "手を洗って細菌を減らします。",
      "coreExampleKana": "てを あらって さいきんを へらします。",
      "coreExampleTranslations": {
        "en": "I wash my hands to reduce bacteria.",
        "zh-TW": "我洗手以減少細菌。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "細菌",
      "kana": "さいきん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000805"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000805",
        "japanese": "最近",
        "kana": "さいきん",
        "pos": "N",
        "meanings": {
          "zh-TW": "最近；近來",
          "en": "recently; nowadays"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000805"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "細菌/さいきん bacteria is distinct from Master 最近 recently. Biological domain and introductory curriculum placement remain pending; not all bacteria are harmful. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "細菌/さいきん bacteria is distinct from Master 最近 recently. Biological domain and introductory curriculum placement remain pending; not all bacteria are harmful."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "saikin compared with source さいきん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "手を洗って細菌を減らします and てをあらってさいきんをへらします align, including 洗って gemination and 減らす transitive object. This is a generic lexical example, not measured disinfection efficacy. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"bacteria\",\"zh-TW\":\"細菌\"}. Bacteria/細菌 and both purpose-oriented handwashing translations fit. No universal elimination, health guarantee or actual experiment is claimed."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "手を洗って細菌を減らします and てをあらってさいきんをへらします align, including 洗って gemination and 減らす transitive object. This is a generic lexical example, not measured disinfection efficacy."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: てを あらって さいきんを へらします。 手を洗って細菌を減らします and てをあらってさいきんをへらします align, including 洗って gemination and 減らす transitive object. This is a generic lexical example, not measured disinfection efficacy."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Bacteria/細菌 and both purpose-oriented handwashing translations fit. No universal elimination, health guarantee or actual experiment is claimed."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Bacteria/細菌 and both purpose-oriented handwashing translations fit. No universal elimination, health guarantee or actual experiment is claimed."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "手を洗って細菌を減らします and てをあらってさいきんをへらします align, including 洗って gemination and 減らす transitive object. This is a generic lexical example, not measured disinfection efficacy. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/細菌-14211",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "細菌/さいきん bacteria is distinct from Master 最近 recently. Biological domain and introductory curriculum placement remain pending; not all bacteria are harmful."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000805 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 手を洗って細菌を減らします and てをあらってさいきんをへらします align, including 洗って gemination and 減らす transitive object. This is a generic lexical example, not measured disinfection efficacy. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000352",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 448,
      "selectionId": "V170S005D000352",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1296050",
      "sourceEntryId": "1296050",
      "japanese": "裁つ",
      "kana": "たつ",
      "sourcePosEvidence": [
        "v5t",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "裁つ",
        "correctedKana": "",
        "romaji": "tatsu",
        "baseForm": "裁つ",
        "meanings": {
          "en": "to cut cloth",
          "zh-TW": "裁剪"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "布を裁つ前に長さを測ります。",
        "coreExampleKana": "ぬのを たつ まえに ながさを はかります。",
        "coreExampleTranslations": {
          "en": "I measure the length before cutting the cloth.",
          "zh-TW": "裁布前我先量長度。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1296050",
      "sourceEntryId": "1296050",
      "japanese": "裁つ",
      "kana": "たつ",
      "sourcePosEvidence": [
        "v5t",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000352",
      "sourceId": "N4-SRC-005",
      "entryId": "1296050",
      "japanese": "裁つ",
      "kana": "たつ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5t",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000352",
      "romaji": "tatsu",
      "baseForm": "裁つ",
      "canonicalHeadword": "裁つ",
      "meanings": {
        "en": "to cut cloth",
        "zh-TW": "裁剪"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "布を裁つ前に長さを測ります。",
      "coreExampleKana": "ぬのを たつ まえに ながさを はかります。",
      "coreExampleTranslations": {
        "en": "I measure the length before cutting the cloth.",
        "zh-TW": "裁布前我先量長度。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "裁つ",
      "kana": "たつ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000128"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000128",
        "japanese": "立つ",
        "kana": "たつ",
        "pos": "V1",
        "meanings": {
          "zh-TW": "站立",
          "en": "stand"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000128"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "裁つ/たつ is cutting cloth or paper to a required size, distinct from Master 立つ standing and semantically narrower than separately compared 切る generic cutting. Specialized activity/curriculum needs adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "裁つ/たつ is cutting cloth or paper to a required size, distinct from Master 立つ standing and semantically narrower than separately compared 切る generic cutting. Specialized activity/curriculum needs adjudication."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tatsu compared with source たつ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "布を裁つ前に長さを測ります and ぬのをたつまえにながさをはかります align to measuring before cloth cutting. Raw godan-t/transitive stays unchanged; no generated forms are invented. Raw v5t/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to cut cloth\",\"zh-TW\":\"裁剪\"}. Cut cloth/裁剪 and both translations agree, including length measurement before cutting. This selected specialization does not establish all uses as interchangeable with 切る."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "布を裁つ前に長さを測ります and ぬのをたつまえにながさをはかります align to measuring before cloth cutting. Raw godan-t/transitive stays unchanged; no generated forms are invented."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ぬのを たつ まえに ながさを はかります。 布を裁つ前に長さを測ります and ぬのをたつまえにながさをはかります align to measuring before cloth cutting. Raw godan-t/transitive stays unchanged; no generated forms are invented."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Cut cloth/裁剪 and both translations agree, including length measurement before cutting. This selected specialization does not establish all uses as interchangeable with 切る."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Cut cloth/裁剪 and both translations agree, including length measurement before cutting. This selected specialization does not establish all uses as interchangeable with 切る."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "布を裁つ前に長さを測ります and ぬのをたつまえにながさをはかります align to measuring before cloth cutting. Raw godan-t/transitive stays unchanged; no generated forms are invented. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/裁つ-561162",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "裁つ/たつ is cutting cloth or paper to a required size, distinct from Master 立つ standing and semantically narrower than separately compared 切る generic cutting. Specialized activity/curriculum needs adjudication."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000128 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 布を裁つ前に長さを測ります and ぬのをたつまえにながさをはかります align to measuring before cloth cutting. Raw godan-t/transitive stays unchanged; no generated forms are invented. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000138",
          "japanese": "切る",
          "kana": "きる",
          "pos": "V1",
          "meanings": {
            "zh-TW": "切",
            "en": "cut"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "裁つ cutting cloth to size overlaps Master 切る generic cutting. Specialization, distinct reading and curriculum need a separate-slot decision.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000353",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 449,
      "selectionId": "V170S005D000353",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1296300",
      "sourceEntryId": "1296300",
      "japanese": "際",
      "kana": "さい",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "際",
        "correctedKana": "",
        "romaji": "sai",
        "baseForm": "際",
        "meanings": {
          "en": "occasion; time",
          "zh-TW": "時候；之際"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "出発の際に連絡してください。",
        "coreExampleKana": "しゅっぱつの さいに れんらくして ください。",
        "coreExampleTranslations": {
          "en": "Please contact me when you depart.",
          "zh-TW": "出發時請聯絡我。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1296300",
      "sourceEntryId": "1296300",
      "japanese": "際",
      "kana": "さい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000353",
      "sourceId": "N4-SRC-005",
      "entryId": "1296300",
      "japanese": "際",
      "kana": "さい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000353",
      "romaji": "sai",
      "baseForm": "際",
      "canonicalHeadword": "際",
      "meanings": {
        "en": "occasion; time",
        "zh-TW": "時候；之際"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "出発の際に連絡してください。",
      "coreExampleKana": "しゅっぱつの さいに れんらくして ください。",
      "coreExampleTranslations": {
        "en": "Please contact me when you depart.",
        "zh-TW": "出發時請聯絡我。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "際",
      "kana": "さい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000388"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000388",
        "japanese": "歳",
        "kana": "さい",
        "pos": "N",
        "meanings": {
          "zh-TW": "歲（年齡）",
          "en": "years old; age"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000388"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "際/さい has occasion/time sense among edge/juncture senses, distinct from Master 歳 age. The formal circumstance construction noun の際に needs curriculum/register choice. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "際/さい has occasion/time sense among edge/juncture senses, distinct from Master 歳 age. The formal circumstance construction noun の際に needs curriculum/register choice."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sai compared with source さい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "出発の際に連絡してください and しゅっぱつのさいにれんらくしてください align to a request at departure. 出発 includes small っ; context selects occasion, not a physical edge. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"occasion; time\",\"zh-TW\":\"時候；之際\"}. Occasion/time and 時候/之際 fit, and both translations preserve departure/contact request. Me/我 is an inferred recipient, not explicitly stated in Japanese."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "出発の際に連絡してください and しゅっぱつのさいにれんらくしてください align to a request at departure. 出発 includes small っ; context selects occasion, not a physical edge."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: しゅっぱつの さいに れんらくして ください。 出発の際に連絡してください and しゅっぱつのさいにれんらくしてください align to a request at departure. 出発 includes small っ; context selects occasion, not a physical edge."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Occasion/time and 時候/之際 fit, and both translations preserve departure/contact request. Me/我 is an inferred recipient, not explicitly stated in Japanese."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Occasion/time and 時候/之際 fit, and both translations preserve departure/contact request. Me/我 is an inferred recipient, not explicitly stated in Japanese."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "出発の際に連絡してください and しゅっぱつのさいにれんらくしてください align to a request at departure. 出発 includes small っ; context selects occasion, not a physical edge. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/際",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "際/さい has occasion/time sense among edge/juncture senses, distinct from Master 歳 age. The formal circumstance construction noun の際に needs curriculum/register choice."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000388 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 出発の際に連絡してください and しゅっぱつのさいにれんらくしてください align to a request at departure. 出発 includes small っ; context selects occasion, not a physical edge. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000354",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 450,
      "selectionId": "V170S005D000354",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1296400",
      "sourceEntryId": "1296400",
      "japanese": "有る",
      "kana": "ある",
      "sourcePosEvidence": [
        "aux-v",
        "v5r-i",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "有る",
        "correctedKana": "",
        "romaji": "aru",
        "baseForm": "有る",
        "meanings": {
          "en": "to exist; to have",
          "zh-TW": "有；存在"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "時間が有るときに読書します。",
        "coreExampleKana": "じかんが あるときに どくしょします。",
        "coreExampleTranslations": {
          "en": "I read when I have time.",
          "zh-TW": "有時間時我會閱讀。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1296400",
      "sourceEntryId": "1296400",
      "japanese": "有る",
      "kana": "ある",
      "sourcePosEvidence": [
        "aux-v",
        "v5r-i",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000354",
      "sourceId": "N4-SRC-005",
      "entryId": "1296400",
      "japanese": "有る",
      "kana": "ある",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "aux-v",
        "v5r-i",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000354",
      "romaji": "aru",
      "baseForm": "有る",
      "canonicalHeadword": "有る",
      "meanings": {
        "en": "to exist; to have",
        "zh-TW": "有；存在"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "時間が有るときに読書します。",
      "coreExampleKana": "じかんが あるときに どくしょします。",
      "coreExampleTranslations": {
        "en": "I read when I have time.",
        "zh-TW": "有時間時我會閱讀。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "有る",
      "kana": "ある",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000151"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000151",
        "japanese": "ある",
        "kana": "ある",
        "pos": "V1",
        "meanings": {
          "zh-TW": "有；存在（無生命）",
          "en": "exist; have (inanimate)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000151"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 有る/ある supports inanimate existence/having, matching Master ある. Selected possession-of-time sense is not a separate extra slot created by kanji display. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected JMdict-derived 有る/ある supports inanimate existence/having, matching Master ある. Selected possession-of-time sense is not a separate extra slot created by kanji display."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "aru compared with source ある. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "時間が有るときに読書します and じかんがあるときにどくしょします align to reading when time is available. Raw aux-v/v5r-i/vi is preserved; example does not demonstrate てある or negative morphology. Raw aux-v/v5r-i/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to exist; to have\",\"zh-TW\":\"有；存在\"}. Exist/have and 有/存在 fit time availability. Both translations align, with English I inferred and Chinese subject omitted; animate いる scope is not folded into this entry."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "時間が有るときに読書します and じかんがあるときにどくしょします align to reading when time is available. Raw aux-v/v5r-i/vi is preserved; example does not demonstrate てある or negative morphology."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: じかんが あるときに どくしょします。 時間が有るときに読書します and じかんがあるときにどくしょします align to reading when time is available. Raw aux-v/v5r-i/vi is preserved; example does not demonstrate てある or negative morphology."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Exist/have and 有/存在 fit time availability. Both translations align, with English I inferred and Chinese subject omitted; animate いる scope is not folded into this entry."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Exist/have and 有/存在 fit time availability. Both translations align, with English I inferred and Chinese subject omitted; animate いる scope is not folded into this entry."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "時間が有るときに読書します and じかんがあるときにどくしょします align to reading when time is available. Raw aux-v/v5r-i/vi is preserved; example does not demonstrate てある or negative morphology. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/有る",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 有る/ある supports inanimate existence/having, matching Master ある. Selected possession-of-time sense is not a separate extra slot created by kanji display."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000151 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 時間が有るときに読書します and じかんがあるときにどくしょします align to reading when time is available. Raw aux-v/v5r-i/vi is preserved; example does not demonstrate てある or negative morphology. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  }
];
