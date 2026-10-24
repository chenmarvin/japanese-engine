'use strict';
// Batch-17 GPT-6 AI recommendations; all original source/draft evidence and editorial decisions retained.
module.exports = [
  {
    "selectionId": "V170S005D000305",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 401,
      "selectionId": "V170S005D000305",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1272630",
      "sourceEntryId": "1272630",
      "japanese": "侯",
      "kana": "こう",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "侯",
        "correctedKana": "",
        "romaji": "kou",
        "baseForm": "侯",
        "meanings": {
          "en": "marquis; feudal lord",
          "zh-TW": "侯爵；諸侯"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "侯爵は城に住んでいました。",
        "coreExampleKana": "こうしゃくは しろに すんでいました。",
        "coreExampleTranslations": {
          "en": "The marquis lived in a castle.",
          "zh-TW": "侯爵曾住在城堡裡。"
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
      "sourceRef": "Source005:1272630",
      "sourceEntryId": "1272630",
      "japanese": "侯",
      "kana": "こう",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000305",
      "sourceId": "N4-SRC-005",
      "entryId": "1272630",
      "japanese": "侯",
      "kana": "こう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000305",
      "romaji": "kou",
      "baseForm": "侯",
      "canonicalHeadword": "侯",
      "meanings": {
        "en": "marquis; feudal lord",
        "zh-TW": "侯爵；諸侯"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
      "coreExampleJapanese": "侯爵は城に住んでいました。",
      "coreExampleKana": "こうしゃくは しろに すんでいました。",
      "coreExampleTranslations": {
        "en": "The marquis lived in a castle.",
        "zh-TW": "侯爵曾住在城堡裡。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "侯",
      "kana": "こう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000793"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000793",
        "japanese": "こう",
        "kana": "こう",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "這樣；如此",
          "en": "this way; like this"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000793"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "侯/こう has independently attested lord and marquis noun senses, distinct from Master こう V000793 this-way adverb. Historical title/suffix teaching and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "AI_EXAMPLE_LEXICAL_BOUNDARY_REQUIRES_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "侯/こう has independently attested lord and marquis noun senses, distinct from Master こう V000793 this-way adverb. Historical title/suffix teaching and curriculum remain pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kou compared with source こう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "Current 侯 is inside 侯爵/こうしゃく; こうしゃくはしろにすんでいました correctly reads a marquis living in a castle, but supplies no independent 侯 noun or name-attached 侯 suffix example. Raw n/n-suf stays unchanged. Raw n/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"marquis; feudal lord\",\"zh-TW\":\"侯爵；諸侯\"}. Marquis/feudal lord and 侯爵/諸侯 glosses are compatible. Both translations fit the compound title sentence and past residence; the example does not establish that every lord is a marquis."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "Current 侯 is inside 侯爵/こうしゃく; こうしゃくはしろにすんでいました correctly reads a marquis living in a castle, but supplies no independent 侯 noun or name-attached 侯 suffix example. Raw n/n-suf stays unchanged."
      },
      "exampleKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こうしゃくは しろに すんでいました。 Current 侯 is inside 侯爵/こうしゃく; こうしゃくはしろにすんでいました correctly reads a marquis living in a castle, but supplies no independent 侯 noun or name-attached 侯 suffix example. Raw n/n-suf stays unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Marquis/feudal lord and 侯爵/諸侯 glosses are compatible. Both translations fit the compound title sentence and past residence; the example does not establish that every lord is a marquis."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Marquis/feudal lord and 侯爵/諸侯 glosses are compatible. Both translations fit the compound title sentence and past residence; the example does not establish that every lord is a marquis."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Current 侯 is inside 侯爵/こうしゃく; こうしゃくはしろにすんでいました correctly reads a marquis living in a castle, but supplies no independent 侯 noun or name-attached 侯 suffix example. Raw n/n-suf stays unchanged. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/侯-493756",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "侯/こう has independently attested lord and marquis noun senses, distinct from Master こう V000793 this-way adverb. Historical title/suffix teaching and curriculum remain pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000793 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: Current 侯 is inside 侯爵/こうしゃく; こうしゃくはしろにすんでいました correctly reads a marquis living in a castle, but supplies no independent 侯 noun or name-attached 侯 suffix example. Raw n/n-suf stays unchanged. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000306",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 402,
      "selectionId": "V170S005D000306",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1273270",
      "sourceEntryId": "1273270",
      "japanese": "公苑",
      "kana": "こうえん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "公苑",
        "correctedKana": "",
        "romaji": "kouen",
        "baseForm": "公苑",
        "meanings": {
          "en": "public garden; park (uncommon spelling)",
          "zh-TW": "公園（罕見字形）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "古い地図には公苑と書かれています。",
        "coreExampleKana": "ふるい ちずには こうえんと かかれて います。",
        "coreExampleTranslations": {
          "en": "The old map uses the spelling 公苑.",
          "zh-TW": "舊地圖上寫著「公苑」。"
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
      "sourceRef": "Source005:1273270",
      "sourceEntryId": "1273270",
      "japanese": "公苑",
      "kana": "こうえん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000306",
      "sourceId": "N4-SRC-005",
      "entryId": "1273270",
      "japanese": "公苑",
      "kana": "こうえん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000306",
      "romaji": "kouen",
      "baseForm": "公苑",
      "canonicalHeadword": "公苑",
      "meanings": {
        "en": "public garden; park (uncommon spelling)",
        "zh-TW": "公園（罕見字形）"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "古い地図には公苑と書かれています。",
      "coreExampleKana": "ふるい ちずには こうえんと かかれて います。",
      "coreExampleTranslations": {
        "en": "The old map uses the spelling 公苑.",
        "zh-TW": "舊地圖上寫著「公苑」。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "公苑",
      "kana": "こうえん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000168"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000168",
        "japanese": "公園",
        "kana": "こうえん",
        "pos": "N",
        "meanings": {
          "zh-TW": "公園",
          "en": "park"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000168"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JapanDict JMdict-derived 公苑 entry lists public park, notes occurrence in park names and has sK search-only metadata. Selected park sense matches Master 公園 V000168, without invalidating independently used proper names. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JapanDict JMdict-derived 公苑 entry lists public park, notes occurrence in park names and has sK search-only metadata. Selected park sense matches Master 公園 V000168, without invalidating independently used proper names."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kouen compared with source こうえん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "古い地図には公苑と書かれています and ふるいちずにはこうえんとかかれています mention a written form on an old map. They do not demonstrate ordinary park-going usage or prove an actual historical map document exists. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"public garden; park (uncommon spelling)\",\"zh-TW\":\"公園（罕見字形）\"}. Both translations preserve spelling mention and old-map context. Uncommon-spelling labels and generic park sense do not create a separate additional lexical slot; no glyph change is applied."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "古い地図には公苑と書かれています and ふるいちずにはこうえんとかかれています mention a written form on an old map. They do not demonstrate ordinary park-going usage or prove an actual historical map document exists."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ふるい ちずには こうえんと かかれて います。 古い地図には公苑と書かれています and ふるいちずにはこうえんとかかれています mention a written form on an old map. They do not demonstrate ordinary park-going usage or prove an actual historical map document exists."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve spelling mention and old-map context. Uncommon-spelling labels and generic park sense do not create a separate additional lexical slot; no glyph change is applied."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve spelling mention and old-map context. Uncommon-spelling labels and generic park sense do not create a separate additional lexical slot; no glyph change is applied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "古い地図には公苑と書かれています and ふるいちずにはこうえんとかかれています mention a written form on an old map. They do not demonstrate ordinary park-going usage or prove an actual historical map document exists. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/公苑",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JapanDict JMdict-derived 公苑 entry lists public park, notes occurrence in park names and has sK search-only metadata. Selected park sense matches Master 公園 V000168, without invalidating independently used proper names."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000168 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK directs lookup-only use rather than regular display. It is distinct from rK rarity and sk kana metadata and does not invalidate source evidence or authorize promotion."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 古い地図には公苑と書かれています and ふるいちずにはこうえんとかかれています mention a written form on an old map. They do not demonstrate ordinary park-going usage or prove an actual historical map document exists. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1273270",
      "sourceForm": "公苑",
      "sourceKana": "こうえん",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/公苑",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000307",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 403,
      "selectionId": "V170S005D000307",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1273280",
      "sourceEntryId": "1273280",
      "japanese": "公演",
      "kana": "こうえん",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "公演",
        "correctedKana": "",
        "romaji": "kouen",
        "baseForm": "公演",
        "meanings": {
          "en": "public performance",
          "zh-TW": "公演；演出"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "劇団の公演を見ました。",
        "coreExampleKana": "げきだんの こうえんを みました。",
        "coreExampleTranslations": {
          "en": "I watched the theater troupe's performance.",
          "zh-TW": "我看了劇團的演出。"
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
      "sourceRef": "Source005:1273280",
      "sourceEntryId": "1273280",
      "japanese": "公演",
      "kana": "こうえん",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000307",
      "sourceId": "N4-SRC-005",
      "entryId": "1273280",
      "japanese": "公演",
      "kana": "こうえん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000307",
      "romaji": "kouen",
      "baseForm": "公演",
      "canonicalHeadword": "公演",
      "meanings": {
        "en": "public performance",
        "zh-TW": "公演；演出"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "劇団の公演を見ました。",
      "coreExampleKana": "げきだんの こうえんを みました。",
      "coreExampleTranslations": {
        "en": "I watched the theater troupe's performance.",
        "zh-TW": "我看了劇團的演出。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "公演",
      "kana": "こうえん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000168"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000168",
        "japanese": "公園",
        "kana": "こうえん",
        "pos": "N",
        "meanings": {
          "zh-TW": "公園",
          "en": "park"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000168"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "公演/こうえん is public performance, distinct from Master 公園 park. Related provisional 興行 describes staged entertainment events and business, so semantic/curricular linkage remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "公演/こうえん is public performance, distinct from Master 公園 park. Related provisional 興行 describes staged entertainment events and business, so semantic/curricular linkage remains pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kouen compared with source こうえん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "劇団の公演を見ました and げきだんのこうえんをみました select viewing a theatre troupe performance. Raw n/vs/vt is preserved; this noun example does not illustrate every する construction. Raw n/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"public performance\",\"zh-TW\":\"公演；演出\"}. Public performance/公演演出 and both translations align. I and singular performance are contextual subject/count inferences; no date, genre or venue is asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "劇団の公演を見ました and げきだんのこうえんをみました select viewing a theatre troupe performance. Raw n/vs/vt is preserved; this noun example does not illustrate every する construction."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: げきだんの こうえんを みました。 劇団の公演を見ました and げきだんのこうえんをみました select viewing a theatre troupe performance. Raw n/vs/vt is preserved; this noun example does not illustrate every する construction."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Public performance/公演演出 and both translations align. I and singular performance are contextual subject/count inferences; no date, genre or venue is asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Public performance/公演演出 and both translations align. I and singular performance are contextual subject/count inferences; no date, genre or venue is asserted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "劇団の公演を見ました and げきだんのこうえんをみました select viewing a theatre troupe performance. Raw n/vs/vt is preserved; this noun example does not illustrate every する construction. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/公演-494115",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "公演/こうえん is public performance, distinct from Master 公園 park. Related provisional 興行 describes staged entertainment events and business, so semantic/curricular linkage remains pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000168 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 劇団の公演を見ました and げきだんのこうえんをみました select viewing a theatre troupe performance. Raw n/vs/vt is preserved; this noun example does not illustrate every する construction. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000246",
        "sourceSnapshot": {
          "slot": 342,
          "selectionId": "V170S005D000246",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1238260",
          "sourceEntryId": "1238260",
          "japanese": "興行",
          "kana": "こうぎょう",
          "sourcePosEvidence": [
            "n",
            "vs",
            "vt"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "興行",
            "correctedKana": "",
            "romaji": "kougyou",
            "baseForm": "興行",
            "meanings": {
              "en": "performance; public entertainment",
              "zh-TW": "演出；公演"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "今夜の興行は人気があります。",
            "coreExampleKana": "こんやの こうぎょうは にんきが あります。",
            "coreExampleTranslations": {
              "en": "Tonight's performance is popular.",
              "zh-TW": "今晚的演出很受歡迎。"
            },
            "reviewerId": "",
            "reviewDate": "",
            "reviewEvidence": "",
            "exampleReviewEvidence": "",
            "draftReviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
            "reviewerApproved": false,
            "coreExampleReviewed": false
          },
          "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
          "eligibleForPromotion": false
        },
        "linguisticRisks": [],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "公演 public performance and 興行 staged entertainment events share performance scope; business/engagement versus public act and historical wording require separate curriculum/sense adjudication. This directed comparison neither updates the earlier report nor closes any decision.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000308",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 404,
      "selectionId": "V170S005D000308",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1273420",
      "sourceEntryId": "1273420",
      "japanese": "公害",
      "kana": "こうがい",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "公害",
        "correctedKana": "",
        "romaji": "kougai",
        "baseForm": "公害",
        "meanings": {
          "en": "pollution; public nuisance",
          "zh-TW": "公害；污染"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "公害を減らす努力が必要です。",
        "coreExampleKana": "こうがいを へらす どりょくが ひつようです。",
        "coreExampleTranslations": {
          "en": "Efforts to reduce pollution are necessary.",
          "zh-TW": "需要努力減少公害。"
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
      "sourceRef": "Source005:1273420",
      "sourceEntryId": "1273420",
      "japanese": "公害",
      "kana": "こうがい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000308",
      "sourceId": "N4-SRC-005",
      "entryId": "1273420",
      "japanese": "公害",
      "kana": "こうがい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000308",
      "romaji": "kougai",
      "baseForm": "公害",
      "canonicalHeadword": "公害",
      "meanings": {
        "en": "pollution; public nuisance",
        "zh-TW": "公害；污染"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "公害を減らす努力が必要です。",
      "coreExampleKana": "こうがいを へらす どりょくが ひつようです。",
      "coreExampleTranslations": {
        "en": "Efforts to reduce pollution are necessary.",
        "zh-TW": "需要努力減少公害。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "公害",
      "kana": "こうがい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000794"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000794",
        "japanese": "郊外",
        "kana": "こうがい",
        "pos": "N",
        "meanings": {
          "zh-TW": "郊外",
          "en": "suburbs"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000794"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "公害/こうがい covers human-caused harm to the public/environment including pollution, noise and related damage; distinct from Master 郊外 V000794 suburbs. Public nuisance can be broader in English legal usage and is not a one-to-one universal equivalent. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "公害/こうがい covers human-caused harm to the public/environment including pollution, noise and related damage; distinct from Master 郊外 V000794 suburbs. Public nuisance can be broader in English legal usage and is not a one-to-one universal equivalent."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kougai compared with source こうがい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "公害を減らす努力が必要です and こうがいをへらすどりょくがひつようです select efforts to reduce public/environmental harm. Generic necessity is conveyed; noun source evidence remains intact. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"pollution; public nuisance\",\"zh-TW\":\"公害；污染\"}. Pollution/公害 glosses and both effort-necessity translations fit, with English pollution narrower than full dictionary scope. This is lexical assessment, not advice about a particular environmental or legal case."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "公害を減らす努力が必要です and こうがいをへらすどりょくがひつようです select efforts to reduce public/environmental harm. Generic necessity is conveyed; noun source evidence remains intact."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こうがいを へらす どりょくが ひつようです。 公害を減らす努力が必要です and こうがいをへらすどりょくがひつようです select efforts to reduce public/environmental harm. Generic necessity is conveyed; noun source evidence remains intact."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Pollution/公害 glosses and both effort-necessity translations fit, with English pollution narrower than full dictionary scope. This is lexical assessment, not advice about a particular environmental or legal case."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Pollution/公害 glosses and both effort-necessity translations fit, with English pollution narrower than full dictionary scope. This is lexical assessment, not advice about a particular environmental or legal case."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "公害を減らす努力が必要です and こうがいをへらすどりょくがひつようです select efforts to reduce public/environmental harm. Generic necessity is conveyed; noun source evidence remains intact. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/公害-61511",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "公害/こうがい covers human-caused harm to the public/environment including pollution, noise and related damage; distinct from Master 郊外 V000794 suburbs. Public nuisance can be broader in English legal usage and is not a one-to-one universal equivalent."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000794 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 公害を減らす努力が必要です and こうがいをへらすどりょくがひつようです select efforts to reduce public/environmental harm. Generic necessity is conveyed; noun source evidence remains intact. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000309",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 405,
      "selectionId": "V170S005D000309",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1275320",
      "sourceEntryId": "1275320",
      "japanese": "篤い",
      "kana": "あつい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "篤い",
        "correctedKana": "",
        "romaji": "atsui",
        "baseForm": "篤い",
        "meanings": {
          "en": "sincere; cordial",
          "zh-TW": "熱忱的；深厚的"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "篤い信頼を寄せています。",
        "coreExampleKana": "あつい しんらいを よせて います。",
        "coreExampleTranslations": {
          "en": "I place deep trust in them.",
          "zh-TW": "我對他們寄予深厚信任。"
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
      "sourceRef": "Source005:1275320",
      "sourceEntryId": "1275320",
      "japanese": "篤い",
      "kana": "あつい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000309",
      "sourceId": "N4-SRC-005",
      "entryId": "1275320",
      "japanese": "篤い",
      "kana": "あつい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000309",
      "romaji": "atsui",
      "baseForm": "篤い",
      "canonicalHeadword": "篤い",
      "meanings": {
        "en": "sincere; cordial",
        "zh-TW": "熱忱的；深厚的"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "篤い信頼を寄せています。",
      "coreExampleKana": "あつい しんらいを よせて います。",
      "coreExampleTranslations": {
        "en": "I place deep trust in them.",
        "zh-TW": "我對他們寄予深厚信任。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "篤い",
      "kana": "あつい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000057",
        "V000059",
        "V000216"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000216",
        "japanese": "厚い",
        "kana": "あつい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "厚的",
          "en": "thick"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_POLYSEMOUS_SENSES",
      "masterIds": [
        "V000216"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "厚い/篤い entry includes deep heartfelt concern and serious illness alongside physical thickness. Selected sincere/deep-trust sense differs from Master 厚い V000216 physical thickness but is related polysemy; 暑い V000057 weather and 熱い V000059 object heat are separately compared. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "厚い/篤い entry includes deep heartfelt concern and serious illness alongside physical thickness. Selected sincere/deep-trust sense differs from Master 厚い V000216 physical thickness but is related polysemy; 暑い V000057 weather and 熱い V000059 object heat are separately compared."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "atsui compared with source あつい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "篤い信頼を寄せています and あついしんらいをよせています select deep trust, though 厚い信頼 is a more conventional written collocation. No serious-illness sense or literal thickness is illustrated; spelling/sense/register remain pending. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"sincere; cordial\",\"zh-TW\":\"熱忱的；深厚的\"}. Sincere/cordial and 熱忱深厚 span a related affective sense. Both translations capture deep trust; I/them are inferred participants absent from Japanese. No universal interchangeability of あつい spellings follows."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "篤い信頼を寄せています and あついしんらいをよせています select deep trust, though 厚い信頼 is a more conventional written collocation. No serious-illness sense or literal thickness is illustrated; spelling/sense/register remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あつい しんらいを よせて います。 篤い信頼を寄せています and あついしんらいをよせています select deep trust, though 厚い信頼 is a more conventional written collocation. No serious-illness sense or literal thickness is illustrated; spelling/sense/register remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Sincere/cordial and 熱忱深厚 span a related affective sense. Both translations capture deep trust; I/them are inferred participants absent from Japanese. No universal interchangeability of あつい spellings follows."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Sincere/cordial and 熱忱深厚 span a related affective sense. Both translations capture deep trust; I/them are inferred participants absent from Japanese. No universal interchangeability of あつい spellings follows."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "篤い信頼を寄せています and あついしんらいをよせています select deep trust, though 厚い信頼 is a more conventional written collocation. No serious-illness sense or literal thickness is illustrated; spelling/sense/register remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/厚い-425415",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "厚い/篤い entry includes deep heartfelt concern and serious illness alongside physical thickness. Selected sincere/deep-trust sense differs from Master 厚い V000216 physical thickness but is related polysemy; 暑い V000057 weather and 熱い V000059 object heat are separately compared."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000216 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 篤い信頼を寄せています and あついしんらいをよせています select deep trust, though 厚い信頼 is a more conventional written collocation. No serious-illness sense or literal thickness is illustrated; spelling/sense/register remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000057",
          "japanese": "暑い",
          "kana": "あつい",
          "pos": "A-i",
          "meanings": {
            "zh-TW": "炎熱的（天氣）",
            "en": "hot (weather)"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "SAME_KANA",
        "rationale": "Master 暑い describes weather heat, distinct from selected sincere/deep trust.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      },
      {
        "masterSnapshot": {
          "id": "V000059",
          "japanese": "熱い",
          "kana": "あつい",
          "pos": "A-i",
          "meanings": {
            "zh-TW": "熱的（物體）",
            "en": "hot (object)"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "SAME_KANA",
        "rationale": "Master 熱い selects object temperature, distinct from selected sincere/deep trust; historical/metaphorical families are not universally ruled out.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000310",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 406,
      "selectionId": "V170S005D000310",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1276370",
      "sourceEntryId": "1276370",
      "japanese": "口上",
      "kana": "こうじょう",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "口上",
        "correctedKana": "",
        "romaji": "koujou",
        "baseForm": "口上",
        "meanings": {
          "en": "formal speech; statement",
          "zh-TW": "口頭陳述；致詞"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "代表が口上を述べました。",
        "coreExampleKana": "だいひょうが こうじょうを のべました。",
        "coreExampleTranslations": {
          "en": "The representative delivered a formal statement.",
          "zh-TW": "代表發表了正式致詞。"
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
      "sourceRef": "Source005:1276370",
      "sourceEntryId": "1276370",
      "japanese": "口上",
      "kana": "こうじょう",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000310",
      "sourceId": "N4-SRC-005",
      "entryId": "1276370",
      "japanese": "口上",
      "kana": "こうじょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000310",
      "romaji": "koujou",
      "baseForm": "口上",
      "canonicalHeadword": "口上",
      "meanings": {
        "en": "formal speech; statement",
        "zh-TW": "口頭陳述；致詞"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "代表が口上を述べました。",
      "coreExampleKana": "だいひょうが こうじょうを のべました。",
      "coreExampleTranslations": {
        "en": "The representative delivered a formal statement.",
        "zh-TW": "代表發表了正式致詞。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "口上",
      "kana": "こうじょう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000799"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000799",
        "japanese": "工場",
        "kana": "こうじょう",
        "pos": "N",
        "meanings": {
          "zh-TW": "工廠",
          "en": "factory"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000799"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "口上/こうじょう covers oral statements and formal/theatrical greetings, distinct from Master 工場 V000799 factory. The bare representative context does not identify kabuki, sumo or a specific ceremonial function. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "口上/こうじょう covers oral statements and formal/theatrical greetings, distinct from Master 工場 V000799 factory. The bare representative context does not identify kabuki, sumo or a specific ceremonial function."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "koujou compared with source こうじょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "代表が口上を述べました and だいひょうがこうじょうをのべました align to a representative delivering a statement. Raw noun remains; register and event context require editorial selection. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"formal speech; statement\",\"zh-TW\":\"口頭陳述；致詞\"}. Formal speech/statement and 口頭陳述致詞 align with translations. Chinese 正式致詞 chooses a ceremonial interpretation and English formal a register inference; neither is dictionary certification of this particular sentence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "代表が口上を述べました and だいひょうがこうじょうをのべました align to a representative delivering a statement. Raw noun remains; register and event context require editorial selection."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: だいひょうが こうじょうを のべました。 代表が口上を述べました and だいひょうがこうじょうをのべました align to a representative delivering a statement. Raw noun remains; register and event context require editorial selection."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Formal speech/statement and 口頭陳述致詞 align with translations. Chinese 正式致詞 chooses a ceremonial interpretation and English formal a register inference; neither is dictionary certification of this particular sentence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Formal speech/statement and 口頭陳述致詞 align with translations. Chinese 正式致詞 chooses a ceremonial interpretation and English formal a register inference; neither is dictionary certification of this particular sentence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "代表が口上を述べました and だいひょうがこうじょうをのべました align to a representative delivering a statement. Raw noun remains; register and event context require editorial selection. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/口上-62288",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "口上/こうじょう covers oral statements and formal/theatrical greetings, distinct from Master 工場 V000799 factory. The bare representative context does not identify kabuki, sumo or a specific ceremonial function."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000799 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 代表が口上を述べました and だいひょうがこうじょうをのべました align to a representative delivering a statement. Raw noun remains; register and event context require editorial selection. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000311",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 407,
      "selectionId": "V170S005D000311",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1277250",
      "sourceEntryId": "1277250",
      "japanese": "向上",
      "kana": "こうじょう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "向上",
        "correctedKana": "",
        "romaji": "koujou",
        "baseForm": "向上",
        "meanings": {
          "en": "improvement; advancement",
          "zh-TW": "提升；進步"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "技術の向上を目指します。",
        "coreExampleKana": "ぎじゅつの こうじょうを めざします。",
        "coreExampleTranslations": {
          "en": "We aim to improve our skills.",
          "zh-TW": "我們以技術提升為目標。"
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
      "sourceRef": "Source005:1277250",
      "sourceEntryId": "1277250",
      "japanese": "向上",
      "kana": "こうじょう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000311",
      "sourceId": "N4-SRC-005",
      "entryId": "1277250",
      "japanese": "向上",
      "kana": "こうじょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000311",
      "romaji": "koujou",
      "baseForm": "向上",
      "canonicalHeadword": "向上",
      "meanings": {
        "en": "improvement; advancement",
        "zh-TW": "提升；進步"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "技術の向上を目指します。",
      "coreExampleKana": "ぎじゅつの こうじょうを めざします。",
      "coreExampleTranslations": {
        "en": "We aim to improve our skills.",
        "zh-TW": "我們以技術提升為目標。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "向上",
      "kana": "こうじょう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000799"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000799",
        "japanese": "工場",
        "kana": "こうじょう",
        "pos": "N",
        "meanings": {
          "zh-TW": "工廠",
          "en": "factory"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000799"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "向上/こうじょう denotes improvement/advancement, distinct from Master 工場 factory. Inspected entry also has specialized/historical senses, not selected by skill-improvement context; curriculum priority remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "向上/こうじょう denotes improvement/advancement, distinct from Master 工場 factory. Inspected entry also has specialized/historical senses, not selected by skill-improvement context; curriculum priority remains pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "koujou compared with source こうじょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "技術の向上を目指します and ぎじゅつのこうじょうをめざします select aiming at better technical skill/technology. Raw n/vi/vs is preserved; the example uses a noun object rather than a new inflection rule. Raw n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"improvement; advancement\",\"zh-TW\":\"提升；進步\"}. Improvement/提升進步 and translations agree broadly. English our skills interprets 技術 and supplies an omitted possessor/subject; Chinese retains technical improvement without specifying whose."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "技術の向上を目指します and ぎじゅつのこうじょうをめざします select aiming at better technical skill/technology. Raw n/vi/vs is preserved; the example uses a noun object rather than a new inflection rule."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ぎじゅつの こうじょうを めざします。 技術の向上を目指します and ぎじゅつのこうじょうをめざします select aiming at better technical skill/technology. Raw n/vi/vs is preserved; the example uses a noun object rather than a new inflection rule."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Improvement/提升進步 and translations agree broadly. English our skills interprets 技術 and supplies an omitted possessor/subject; Chinese retains technical improvement without specifying whose."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Improvement/提升進步 and translations agree broadly. English our skills interprets 技術 and supplies an omitted possessor/subject; Chinese retains technical improvement without specifying whose."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "技術の向上を目指します and ぎじゅつのこうじょうをめざします select aiming at better technical skill/technology. Raw n/vi/vs is preserved; the example uses a noun object rather than a new inflection rule. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/向上-495714",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "向上/こうじょう denotes improvement/advancement, distinct from Master 工場 factory. Inspected entry also has specialized/historical senses, not selected by skill-improvement context; curriculum priority remains pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000799 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 技術の向上を目指します and ぎじゅつのこうじょうをめざします select aiming at better technical skill/technology. Raw n/vi/vs is preserved; the example uses a noun object rather than a new inflection rule. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000312",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 408,
      "selectionId": "V170S005D000312",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1277420",
      "sourceEntryId": "1277420",
      "japanese": "垢",
      "kana": "あか",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "垢",
        "correctedKana": "",
        "romaji": "aka",
        "baseForm": "垢",
        "meanings": {
          "en": "dirt; grime",
          "zh-TW": "污垢"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "石鹸で垢を落とします。",
        "coreExampleKana": "せっけんで あかを おとします。",
        "coreExampleTranslations": {
          "en": "I wash away dirt with soap.",
          "zh-TW": "我用肥皂洗去污垢。"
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
      "sourceRef": "Source005:1277420",
      "sourceEntryId": "1277420",
      "japanese": "垢",
      "kana": "あか",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000312",
      "sourceId": "N4-SRC-005",
      "entryId": "1277420",
      "japanese": "垢",
      "kana": "あか",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000312",
      "romaji": "aka",
      "baseForm": "垢",
      "canonicalHeadword": "垢",
      "meanings": {
        "en": "dirt; grime",
        "zh-TW": "污垢"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "石鹸で垢を落とします。",
      "coreExampleKana": "せっけんで あかを おとします。",
      "coreExampleTranslations": {
        "en": "I wash away dirt with soap.",
        "zh-TW": "我用肥皂洗去污垢。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "垢",
      "kana": "あか",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000508"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000508",
        "japanese": "赤",
        "kana": "あか",
        "pos": "N",
        "meanings": {
          "zh-TW": "紅色",
          "en": "red"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000508"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "垢/あか includes grime on skin, deposits on things and figurative impurity, distinct from Master 赤 V000508 red. Current soap context selects dirt removal; precise introductory/domain scope remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "垢/あか includes grime on skin, deposits on things and figurative impurity, distinct from Master 赤 V000508 red. Current soap context selects dirt removal; precise introductory/domain scope remains pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "aka compared with source あか. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "石鹸で垢を落とします and せっけんであかをおとします align; 石鹸 has small っ and the correct けん ending. This is removal with soap, not the color red or a necessity for a particular cleaning method. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"dirt; grime\",\"zh-TW\":\"污垢\"}. Dirt/grime and 污垢 glosses and translations agree. English wash away is a natural contextual rendering of 落とす with soap; I/我 is an omitted-subject inference."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "石鹸で垢を落とします and せっけんであかをおとします align; 石鹸 has small っ and the correct けん ending. This is removal with soap, not the color red or a necessity for a particular cleaning method."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: せっけんで あかを おとします。 石鹸で垢を落とします and せっけんであかをおとします align; 石鹸 has small っ and the correct けん ending. This is removal with soap, not the color red or a necessity for a particular cleaning method."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Dirt/grime and 污垢 glosses and translations agree. English wash away is a natural contextual rendering of 落とす with soap; I/我 is an omitted-subject inference."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Dirt/grime and 污垢 glosses and translations agree. English wash away is a natural contextual rendering of 落とす with soap; I/我 is an omitted-subject inference."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "石鹸で垢を落とします and せっけんであかをおとします align; 石鹸 has small っ and the correct けん ending. This is removal with soap, not the color red or a necessity for a particular cleaning method. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/垢-54599",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "垢/あか includes grime on skin, deposits on things and figurative impurity, distinct from Master 赤 V000508 red. Current soap context selects dirt removal; precise introductory/domain scope remains pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000508 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 石鹸で垢を落とします and せっけんであかをおとします align; 石鹸 has small っ and the correct けん ending. This is removal with soap, not the color red or a necessity for a particular cleaning method. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000313",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 409,
      "selectionId": "V170S005D000313",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1277730",
      "sourceEntryId": "1277730",
      "japanese": "好調",
      "kana": "こうちょう",
      "sourcePosEvidence": [
        "adj-na",
        "adj-no",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "好調",
        "correctedKana": "",
        "romaji": "kouchou",
        "baseForm": "好調",
        "meanings": {
          "en": "favorable condition; doing well",
          "zh-TW": "順利；狀況良好"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "仕事は好調です。",
        "coreExampleKana": "しごとは こうちょうです。",
        "coreExampleTranslations": {
          "en": "Work is going well.",
          "zh-TW": "工作進展順利。"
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
      "sourceRef": "Source005:1277730",
      "sourceEntryId": "1277730",
      "japanese": "好調",
      "kana": "こうちょう",
      "sourcePosEvidence": [
        "adj-na",
        "adj-no",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000313",
      "sourceId": "N4-SRC-005",
      "entryId": "1277730",
      "japanese": "好調",
      "kana": "こうちょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "adj-no",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000313",
      "romaji": "kouchou",
      "baseForm": "好調",
      "canonicalHeadword": "好調",
      "meanings": {
        "en": "favorable condition; doing well",
        "zh-TW": "順利；狀況良好"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "仕事は好調です。",
      "coreExampleKana": "しごとは こうちょうです。",
      "coreExampleTranslations": {
        "en": "Work is going well.",
        "zh-TW": "工作進展順利。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "好調",
      "kana": "こうちょう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000800"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000800",
        "japanese": "校長",
        "kana": "こうちょう",
        "pos": "N",
        "meanings": {
          "zh-TW": "校長",
          "en": "school principal"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000800"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "好調/こうちょう denotes things going well/favorable condition, distinct from Master 校長 V000800 principal. Current work context does not select financial market or musical meanings; curriculum scope remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "好調/こうちょう denotes things going well/favorable condition, distinct from Master 校長 V000800 principal. Current work context does not select financial market or musical meanings; curriculum scope remains pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kouchou compared with source こうちょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "仕事は好調です and しごとはこうちょうです select adjectival-noun predication. Raw adj-na/adj-no/n alternatives are preserved without inferring every syntactic pattern from this predicate. Raw adj-na/adj-no/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"favorable condition; doing well\",\"zh-TW\":\"順利；狀況良好\"}. Favorable condition/doing well and 順利狀況良好 match both work-going-well translations. English going well makes the state idiomatic; no quantifiable success claim is added."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "仕事は好調です and しごとはこうちょうです select adjectival-noun predication. Raw adj-na/adj-no/n alternatives are preserved without inferring every syntactic pattern from this predicate."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: しごとは こうちょうです。 仕事は好調です and しごとはこうちょうです select adjectival-noun predication. Raw adj-na/adj-no/n alternatives are preserved without inferring every syntactic pattern from this predicate."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Favorable condition/doing well and 順利狀況良好 match both work-going-well translations. English going well makes the state idiomatic; no quantifiable success claim is added."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Favorable condition/doing well and 順利狀況良好 match both work-going-well translations. English going well makes the state idiomatic; no quantifiable success claim is added."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "仕事は好調です and しごとはこうちょうです select adjectival-noun predication. Raw adj-na/adj-no/n alternatives are preserved without inferring every syntactic pattern from this predicate. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/好調-496594",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "好調/こうちょう denotes things going well/favorable condition, distinct from Master 校長 V000800 principal. Current work context does not select financial market or musical meanings; curriculum scope remains pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000800 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 仕事は好調です and しごとはこうちょうです select adjectival-noun predication. Raw adj-na/adj-no/n alternatives are preserved without inferring every syntactic pattern from this predicate. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000314",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 410,
      "selectionId": "V170S005D000314",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1277880",
      "sourceEntryId": "1277880",
      "japanese": "孝行",
      "kana": "こうこう",
      "sourcePosEvidence": [
        "adj-na",
        "n",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "孝行",
        "correctedKana": "",
        "romaji": "koukou",
        "baseForm": "孝行",
        "meanings": {
          "en": "filial piety",
          "zh-TW": "孝順"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "親孝行は大切だと思います。",
        "coreExampleKana": "おやこうこうは たいせつだと おもいます。",
        "coreExampleTranslations": {
          "en": "I think being good to one's parents is important.",
          "zh-TW": "我認為孝順父母很重要。"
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
      "sourceRef": "Source005:1277880",
      "sourceEntryId": "1277880",
      "japanese": "孝行",
      "kana": "こうこう",
      "sourcePosEvidence": [
        "adj-na",
        "n",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000314",
      "sourceId": "N4-SRC-005",
      "entryId": "1277880",
      "japanese": "孝行",
      "kana": "こうこう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "n",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000314",
      "romaji": "koukou",
      "baseForm": "孝行",
      "canonicalHeadword": "孝行",
      "meanings": {
        "en": "filial piety",
        "zh-TW": "孝順"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "親孝行は大切だと思います。",
      "coreExampleKana": "おやこうこうは たいせつだと おもいます。",
      "coreExampleTranslations": {
        "en": "I think being good to one's parents is important.",
        "zh-TW": "我認為孝順父母很重要。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "孝行",
      "kana": "こうこう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000797"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000797",
        "japanese": "高校",
        "kana": "こうこう",
        "pos": "N",
        "meanings": {
          "zh-TW": "高中",
          "en": "high school"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000797"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected 漢字ペディア 孝行/こうこう defines caring for parents and broader caring-for-others compounds. Selected filial sense differs from Master 高校 V000797 high school; cultural/ethical register and teaching placement remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected 漢字ペディア 孝行/こうこう defines caring for parents and broader caring-for-others compounds. Selected filial sense differs from Master 高校 V000797 high school; cultural/ethical register and teaching placement remain pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "koukou compared with source こうこう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "親孝行は大切だと思います and おやこうこうはたいせつだとおもいます use 親孝行, explicitly attested by the dictionary's compound example. This illustrates the parent-qualified family, not all standalone 孝行/adjectival/suru patterns. Raw adj-na/n/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"filial piety\",\"zh-TW\":\"孝順\"}. Filial piety/孝順 and both translations fit the expressed opinion. I/我 is inferred from 思います; Japanese presents a speaker belief, not a project requirement about family conduct."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "親孝行は大切だと思います and おやこうこうはたいせつだとおもいます use 親孝行, explicitly attested by the dictionary's compound example. This illustrates the parent-qualified family, not all standalone 孝行/adjectival/suru patterns."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: おやこうこうは たいせつだと おもいます。 親孝行は大切だと思います and おやこうこうはたいせつだとおもいます use 親孝行, explicitly attested by the dictionary's compound example. This illustrates the parent-qualified family, not all standalone 孝行/adjectival/suru patterns."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Filial piety/孝順 and both translations fit the expressed opinion. I/我 is inferred from 思います; Japanese presents a speaker belief, not a project requirement about family conduct."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Filial piety/孝順 and both translations fit the expressed opinion. I/我 is inferred from 思います; Japanese presents a speaker belief, not a project requirement about family conduct."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "親孝行は大切だと思います and おやこうこうはたいせつだとおもいます use 親孝行, explicitly attested by the dictionary's compound example. This illustrates the parent-qualified family, not all standalone 孝行/adjectival/suru patterns. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kotoba/0002180600",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected 漢字ペディア 孝行/こうこう defines caring for parents and broader caring-for-others compounds. Selected filial sense differs from Master 高校 V000797 high school; cultural/ethical register and teaching placement remain pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000797 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 親孝行は大切だと思います and おやこうこうはたいせつだとおもいます use 親孝行, explicitly attested by the dictionary's compound example. This illustrates the parent-qualified family, not all standalone 孝行/adjectival/suru patterns. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000315",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 411,
      "selectionId": "V170S005D000315",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1278370",
      "sourceEntryId": "1278370",
      "japanese": "幸",
      "kana": "こう",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "幸",
        "correctedKana": "",
        "romaji": "kou",
        "baseForm": "幸",
        "meanings": {
          "en": "happiness; fortune (rare reading)",
          "zh-TW": "幸運；幸福（罕見讀音）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "幸運を祈っています。",
        "coreExampleKana": "こううんを いのっています。",
        "coreExampleTranslations": {
          "en": "I wish you good luck.",
          "zh-TW": "祝你好運。"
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
      "sourceRef": "Source005:1278370",
      "sourceEntryId": "1278370",
      "japanese": "幸",
      "kana": "こう",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000315",
      "sourceId": "N4-SRC-005",
      "entryId": "1278370",
      "japanese": "幸",
      "kana": "こう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000315",
      "romaji": "kou",
      "baseForm": "幸",
      "canonicalHeadword": "幸",
      "meanings": {
        "en": "happiness; fortune (rare reading)",
        "zh-TW": "幸運；幸福（罕見讀音）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
      "coreExampleJapanese": "幸運を祈っています。",
      "coreExampleKana": "こううんを いのっています。",
      "coreExampleTranslations": {
        "en": "I wish you good luck.",
        "zh-TW": "祝你好運。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "幸",
      "kana": "こう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000793"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000793",
        "japanese": "こう",
        "kana": "こう",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "這樣；如此",
          "en": "this way; like this"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000793"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The dictionary has an independent 幸/こう noun for happiness/good fortune, including 幸か不幸か. It differs from Master こう this-way. The current blanket rare-reading annotation is not established by a frequency study; source reading is not rejected. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "AI_EXAMPLE_LEXICAL_BOUNDARY_REQUIRES_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "happiness; good fortune (こう noun; usage requires context)",
        "zh-TW": "幸福；幸運（こう 名詞；須按語境判定）"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "The dictionary has an independent 幸/こう noun for happiness/good fortune, including 幸か不幸か. It differs from Master こう this-way. The current blanket rare-reading annotation is not established by a frequency study; source reading is not rejected."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kou compared with source こう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "Current 幸 appears only inside 幸運/こううん. こううんをいのっています correctly reads wishing for luck, but does not independently demonstrate noun 幸/こう; lexical boundary/register remain pending despite mechanical character containment. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"happiness; fortune (rare reading)\",\"zh-TW\":\"幸運；幸福（罕見讀音）\"}. Both translations fit wishing good luck but add a recipient you/你. Propose a context-qualified こう-noun gloss without claiming measured rarity or replacing the current compound example. Original source and all current content remain unchanged."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "Current 幸 appears only inside 幸運/こううん. こううんをいのっています correctly reads wishing for luck, but does not independently demonstrate noun 幸/こう; lexical boundary/register remain pending despite mechanical character containment."
      },
      "exampleKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こううんを いのっています。 Current 幸 appears only inside 幸運/こううん. こううんをいのっています correctly reads wishing for luck, but does not independently demonstrate noun 幸/こう; lexical boundary/register remain pending despite mechanical character containment."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations fit wishing good luck but add a recipient you/你. Propose a context-qualified こう-noun gloss without claiming measured rarity or replacing the current compound example. Original source and all current content remain unchanged."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations fit wishing good luck but add a recipient you/你. Propose a context-qualified こう-noun gloss without claiming measured rarity or replacing the current compound example. Original source and all current content remain unchanged."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Current 幸 appears only inside 幸運/こううん. こううんをいのっています correctly reads wishing for luck, but does not independently demonstrate noun 幸/こう; lexical boundary/register remain pending despite mechanical character containment. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/幸-493753",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "The dictionary has an independent 幸/こう noun for happiness/good fortune, including 幸か不幸か. It differs from Master こう this-way. The current blanket rare-reading annotation is not established by a frequency study; source reading is not rejected."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000793 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: Current 幸 appears only inside 幸運/こううん. こううんをいのっています correctly reads wishing for luck, but does not independently demonstrate noun 幸/こう; lexical boundary/register remain pending despite mechanical character containment. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000316",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 412,
      "selectionId": "V170S005D000316",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1278410",
      "sourceEntryId": "1278410",
      "japanese": "廣い",
      "kana": "ひろい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "廣い",
        "correctedKana": "",
        "romaji": "hiroi",
        "baseForm": "廣い",
        "meanings": {
          "en": "wide; spacious (historical spelling)",
          "zh-TW": "寬廣的（舊字形）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "廣い公園を散歩しました。",
        "coreExampleKana": "ひろい こうえんを さんぽしました。",
        "coreExampleTranslations": {
          "en": "I walked through a spacious park.",
          "zh-TW": "我在寬廣的公園散步。"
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
      "sourceRef": "Source005:1278410",
      "sourceEntryId": "1278410",
      "japanese": "廣い",
      "kana": "ひろい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000316",
      "sourceId": "N4-SRC-005",
      "entryId": "1278410",
      "japanese": "廣い",
      "kana": "ひろい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000316",
      "romaji": "hiroi",
      "baseForm": "廣い",
      "canonicalHeadword": "廣い",
      "meanings": {
        "en": "wide; spacious (historical spelling)",
        "zh-TW": "寬廣的（舊字形）"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "廣い公園を散歩しました。",
      "coreExampleKana": "ひろい こうえんを さんぽしました。",
      "coreExampleTranslations": {
        "en": "I walked through a spacious park.",
        "zh-TW": "我在寬廣的公園散步。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "廣い",
      "kana": "ひろい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000231"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000231",
        "japanese": "広い",
        "kana": "ひろい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "寬廣的；寬敞的",
          "en": "wide; spacious"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000231"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JapanDict JMdict-derived 廣い/ひろい has sK search-only metadata for 広い. Selected spacious-park adjective matches Master 広い V000231; old glyph does not imply a new lexical identity or invalid historical evidence. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JapanDict JMdict-derived 廣い/ひろい has sK search-only metadata for 広い. Selected spacious-park adjective matches Master 広い V000231; old glyph does not imply a new lexical identity or invalid historical evidence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hiroi compared with source ひろい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "廣い公園を散歩しました and ひろいこうえんをさんぽしました align; を marks walking through/around an area. Original 廣 is preserved and no automatic normalization is applied. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"wide; spacious (historical spelling)\",\"zh-TW\":\"寬廣的（舊字形）\"}. Wide/spacious and 寬廣 glosses and translations agree. English through and Chinese 在 are natural route/location renderings; I/我 is inferred and no distance is specified."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "廣い公園を散歩しました and ひろいこうえんをさんぽしました align; を marks walking through/around an area. Original 廣 is preserved and no automatic normalization is applied."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ひろい こうえんを さんぽしました。 廣い公園を散歩しました and ひろいこうえんをさんぽしました align; を marks walking through/around an area. Original 廣 is preserved and no automatic normalization is applied."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Wide/spacious and 寬廣 glosses and translations agree. English through and Chinese 在 are natural route/location renderings; I/我 is inferred and no distance is specified."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Wide/spacious and 寬廣 glosses and translations agree. English through and Chinese 在 are natural route/location renderings; I/我 is inferred and no distance is specified."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "廣い公園を散歩しました and ひろいこうえんをさんぽしました align; を marks walking through/around an area. Original 廣 is preserved and no automatic normalization is applied. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/廣い",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JapanDict JMdict-derived 廣い/ひろい has sK search-only metadata for 広い. Selected spacious-park adjective matches Master 広い V000231; old glyph does not imply a new lexical identity or invalid historical evidence."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000231 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK directs lookup-only use rather than regular display. It is distinct from rK rarity and sk kana metadata and does not invalidate source evidence or authorize promotion."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 廣い公園を散歩しました and ひろいこうえんをさんぽしました align; を marks walking through/around an area. Original 廣 is preserved and no automatic normalization is applied. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1278410",
      "sourceForm": "廣い",
      "sourceKana": "ひろい",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/廣い",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000317",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 413,
      "selectionId": "V170S005D000317",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1278760",
      "sourceEntryId": "1278760",
      "japanese": "恒常",
      "kana": "こうじょう",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "恒常",
        "correctedKana": "",
        "romaji": "koujou",
        "baseForm": "恒常",
        "meanings": {
          "en": "constancy; permanence",
          "zh-TW": "恆常；持續"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "恒常的な改善が必要です。",
        "coreExampleKana": "こうじょうてきな かいぜんが ひつようです。",
        "coreExampleTranslations": {
          "en": "Continuous improvement is necessary.",
          "zh-TW": "需要持續改善。"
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
      "sourceRef": "Source005:1278760",
      "sourceEntryId": "1278760",
      "japanese": "恒常",
      "kana": "こうじょう",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000317",
      "sourceId": "N4-SRC-005",
      "entryId": "1278760",
      "japanese": "恒常",
      "kana": "こうじょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000317",
      "romaji": "koujou",
      "baseForm": "恒常",
      "canonicalHeadword": "恒常",
      "meanings": {
        "en": "constancy; permanence",
        "zh-TW": "恆常；持續"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "恒常的な改善が必要です。",
      "coreExampleKana": "こうじょうてきな かいぜんが ひつようです。",
      "coreExampleTranslations": {
        "en": "Continuous improvement is necessary.",
        "zh-TW": "需要持續改善。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "恒常",
      "kana": "こうじょう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000799"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000799",
        "japanese": "工場",
        "kana": "こうじょう",
        "pos": "N",
        "meanings": {
          "zh-TW": "工廠",
          "en": "factory"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000799"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "恒常/こうじょう denotes constancy or an unchanging condition, distinct from Master 工場 factory. The current 的 derivative is attested; continuing improvement is a contextual recurring-policy interpretation, not the claim that improvement itself is unchanging. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "恒常/こうじょう denotes constancy or an unchanging condition, distinct from Master 工場 factory. The current 的 derivative is attested; continuing improvement is a contextual recurring-policy interpretation, not the claim that improvement itself is unchanging."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "koujou compared with source こうじょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "恒常的な改善が必要です and こうじょうてきなかいぜんがひつようです align with 的 plus な modifier. Raw noun stays unchanged; a derivative example does not settle standalone noun teaching or curricular priority. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"constancy; permanence\",\"zh-TW\":\"恆常；持續\"}. Constancy/permanence and 恆常持續 glosses overlap but 持續 can emphasize continuation rather than invariance. Continuous-improvement translations are plausible context readings; selected sense and register remain pending."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "恒常的な改善が必要です and こうじょうてきなかいぜんがひつようです align with 的 plus な modifier. Raw noun stays unchanged; a derivative example does not settle standalone noun teaching or curricular priority."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こうじょうてきな かいぜんが ひつようです。 恒常的な改善が必要です and こうじょうてきなかいぜんがひつようです align with 的 plus な modifier. Raw noun stays unchanged; a derivative example does not settle standalone noun teaching or curricular priority."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Constancy/permanence and 恆常持續 glosses overlap but 持續 can emphasize continuation rather than invariance. Continuous-improvement translations are plausible context readings; selected sense and register remain pending."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Constancy/permanence and 恆常持續 glosses overlap but 持續 can emphasize continuation rather than invariance. Continuous-improvement translations are plausible context readings; selected sense and register remain pending."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "恒常的な改善が必要です and こうじょうてきなかいぜんがひつようです align with 的 plus な modifier. Raw noun stays unchanged; a derivative example does not settle standalone noun teaching or curricular priority. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/恒常-495730",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "恒常/こうじょう denotes constancy or an unchanging condition, distinct from Master 工場 factory. The current 的 derivative is attested; continuing improvement is a contextual recurring-policy interpretation, not the claim that improvement itself is unchanging."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000799 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 恒常的な改善が必要です and こうじょうてきなかいぜんがひつようです align with 的 plus な modifier. Raw noun stays unchanged; a derivative example does not settle standalone noun teaching or curricular priority. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000318",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 414,
      "selectionId": "V170S005D000318",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1278860",
      "sourceEntryId": "1278860",
      "japanese": "抗議",
      "kana": "こうぎ",
      "sourcePosEvidence": [
        "adj-no",
        "n",
        "vi",
        "vs",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "抗議",
        "correctedKana": "",
        "romaji": "kougi",
        "baseForm": "抗議",
        "meanings": {
          "en": "protest; objection",
          "zh-TW": "抗議；反對"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "住民が計画に抗議しました。",
        "coreExampleKana": "じゅうみんが けいかくに こうぎしました。",
        "coreExampleTranslations": {
          "en": "Residents protested against the plan.",
          "zh-TW": "居民對這項計畫提出抗議。"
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
      "sourceRef": "Source005:1278860",
      "sourceEntryId": "1278860",
      "japanese": "抗議",
      "kana": "こうぎ",
      "sourcePosEvidence": [
        "adj-no",
        "n",
        "vi",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000318",
      "sourceId": "N4-SRC-005",
      "entryId": "1278860",
      "japanese": "抗議",
      "kana": "こうぎ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "n",
        "vi",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000318",
      "romaji": "kougi",
      "baseForm": "抗議",
      "canonicalHeadword": "抗議",
      "meanings": {
        "en": "protest; objection",
        "zh-TW": "抗議；反對"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "住民が計画に抗議しました。",
      "coreExampleKana": "じゅうみんが けいかくに こうぎしました。",
      "coreExampleTranslations": {
        "en": "Residents protested against the plan.",
        "zh-TW": "居民對這項計畫提出抗議。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "抗議",
      "kana": "こうぎ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000795"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000795",
        "japanese": "講義",
        "kana": "こうぎ",
        "pos": "N",
        "meanings": {
          "zh-TW": "講義；課程",
          "en": "lecture"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000795"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "抗議/こうぎ denotes objection/protest, distinct from Master 講義 V000795 lecture. Formal public, interpersonal and diplomatic uses exist; current plan-protest context selects ordinary objection, not all legal/diplomatic scope. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "抗議/こうぎ denotes objection/protest, distinct from Master 講義 V000795 lecture. Formal public, interpersonal and diplomatic uses exist; current plan-protest context selects ordinary objection, not all legal/diplomatic scope."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kougi compared with source こうぎ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "住民が計画に抗議しました and じゅうみんがけいかくにこうぎしました align to residents objecting to a plan. Raw adj-no/n/vi/vs/vt remains; current に complement does not adjudicate every transitivity label. Raw adj-no/n/vi/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"protest; objection\",\"zh-TW\":\"抗議；反對\"}. Protest/objection and 抗議反對 match both translations. English residents is a natural collective/plural rendering; no political stance or actual incident is inferred from the example."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "住民が計画に抗議しました and じゅうみんがけいかくにこうぎしました align to residents objecting to a plan. Raw adj-no/n/vi/vs/vt remains; current に complement does not adjudicate every transitivity label."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: じゅうみんが けいかくに こうぎしました。 住民が計画に抗議しました and じゅうみんがけいかくにこうぎしました align to residents objecting to a plan. Raw adj-no/n/vi/vs/vt remains; current に complement does not adjudicate every transitivity label."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Protest/objection and 抗議反對 match both translations. English residents is a natural collective/plural rendering; no political stance or actual incident is inferred from the example."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Protest/objection and 抗議反對 match both translations. English residents is a natural collective/plural rendering; no political stance or actual incident is inferred from the example."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "住民が計画に抗議しました and じゅうみんがけいかくにこうぎしました align to residents objecting to a plan. Raw adj-no/n/vi/vs/vt remains; current に complement does not adjudicate every transitivity label. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/抗議-494560",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "抗議/こうぎ denotes objection/protest, distinct from Master 講義 V000795 lecture. Formal public, interpersonal and diplomatic uses exist; current plan-protest context selects ordinary objection, not all legal/diplomatic scope."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000795 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 住民が計画に抗議しました and じゅうみんがけいかくにこうぎしました align to residents objecting to a plan. Raw adj-no/n/vi/vs/vt remains; current に complement does not adjudicate every transitivity label. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000319",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 415,
      "selectionId": "V170S005D000319",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1279860",
      "sourceEntryId": "1279860",
      "japanese": "江",
      "kana": "え",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "江",
        "correctedKana": "",
        "romaji": "e",
        "baseForm": "江",
        "meanings": {
          "en": "inlet; river (historical reading)",
          "zh-TW": "江河；水灣（古語讀法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "江戸時代の歴史を学びます。",
        "coreExampleKana": "えどじだいの れきしを まなびます。",
        "coreExampleTranslations": {
          "en": "I study the history of the Edo period.",
          "zh-TW": "我學習江戶時代的歷史。"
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
      "sourceRef": "Source005:1279860",
      "sourceEntryId": "1279860",
      "japanese": "江",
      "kana": "え",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000319",
      "sourceId": "N4-SRC-005",
      "entryId": "1279860",
      "japanese": "江",
      "kana": "え",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000319",
      "romaji": "e",
      "baseForm": "江",
      "canonicalHeadword": "江",
      "meanings": {
        "en": "inlet; river (historical reading)",
        "zh-TW": "江河；水灣（古語讀法）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
      "coreExampleJapanese": "江戸時代の歴史を学びます。",
      "coreExampleKana": "えどじだいの れきしを まなびます。",
      "coreExampleTranslations": {
        "en": "I study the history of the Edo period.",
        "zh-TW": "我學習江戶時代的歷史。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "江",
      "kana": "え",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000321"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000321",
        "japanese": "絵",
        "kana": "え",
        "pos": "N",
        "meanings": {
          "zh-TW": "圖畫；畫",
          "en": "picture; drawing"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000321"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "江/え dictionary independently denotes an inlet/cove and historically broader water features. Distinct from Master 絵 V000321 picture; modern inlet versus historical river gloss needs scope rather than invalidating the source reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "AI_EXAMPLE_LEXICAL_BOUNDARY_REQUIRES_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "inlet; cove (historically also waterways)",
        "zh-TW": "水灣；入江（古語亦泛指河川等）"
      },
      "coreExampleJapanese": "この江には船が泊まっています。",
      "coreExampleKana": "この えには ふねが とまって います。",
      "coreExampleTranslations": {
        "en": "Boats are moored in this inlet.",
        "zh-TW": "這個水灣裡停泊著船隻。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "江/え dictionary independently denotes an inlet/cove and historically broader water features. Distinct from Master 絵 V000321 picture; modern inlet versus historical river gloss needs scope rather than invalidating the source reading."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "e compared with source え. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "Current 江 is inside the proper name 江戸/えど. えどじだいのれきしをまなびます coherently reads Edo-period history, but does not demonstrate an inlet/river noun. This AI example-sense gap is separate from the existing three controlled compound-only production gaps. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"inlet; river (historical reading)\",\"zh-TW\":\"江河；水灣（古語讀法）\"}. Both translations fit the historical-period sentence rather than the target water-feature sense. Propose narrower inlet/historical-waterway glosses and an independent inlet example with complete kana/bilingual translations; keep all current/source evidence unchanged."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "Current 江 is inside the proper name 江戸/えど. えどじだいのれきしをまなびます coherently reads Edo-period history, but does not demonstrate an inlet/river noun. This AI example-sense gap is separate from the existing three controlled compound-only production gaps."
      },
      "exampleKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: えどじだいの れきしを まなびます。 Current 江 is inside the proper name 江戸/えど. えどじだいのれきしをまなびます coherently reads Edo-period history, but does not demonstrate an inlet/river noun. This AI example-sense gap is separate from the existing three controlled compound-only production gaps."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations fit the historical-period sentence rather than the target water-feature sense. Propose narrower inlet/historical-waterway glosses and an independent inlet example with complete kana/bilingual translations; keep all current/source evidence unchanged."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations fit the historical-period sentence rather than the target water-feature sense. Propose narrower inlet/historical-waterway glosses and an independent inlet example with complete kana/bilingual translations; keep all current/source evidence unchanged."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Current 江 is inside the proper name 江戸/えど. えどじだいのれきしをまなびます coherently reads Edo-period history, but does not demonstrate an inlet/river noun. This AI example-sense gap is separate from the existing three controlled compound-only production gaps. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/江-442792",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "江/え dictionary independently denotes an inlet/cove and historically broader water features. Distinct from Master 絵 V000321 picture; modern inlet versus historical river gloss needs scope rather than invalidating the source reading."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000321 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: Current 江 is inside the proper name 江戸/えど. えどじだいのれきしをまなびます coherently reads Edo-period history, but does not demonstrate an inlet/river noun. This AI example-sense gap is separate from the existing three controlled compound-only production gaps. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000320",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 416,
      "selectionId": "V170S005D000320",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1279990",
      "sourceEntryId": "1279990",
      "japanese": "湊",
      "kana": "みなと",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "湊",
        "correctedKana": "",
        "romaji": "minato",
        "baseForm": "湊",
        "meanings": {
          "en": "harbor; port (variant character)",
          "zh-TW": "港口；港灣"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "船が湊に入りました。",
        "coreExampleKana": "ふねが みなとに はいりました。",
        "coreExampleTranslations": {
          "en": "The ship entered the harbor.",
          "zh-TW": "船進入了港口。"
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
      "sourceRef": "Source005:1279990",
      "sourceEntryId": "1279990",
      "japanese": "湊",
      "kana": "みなと",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000320",
      "sourceId": "N4-SRC-005",
      "entryId": "1279990",
      "japanese": "湊",
      "kana": "みなと",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000320",
      "romaji": "minato",
      "baseForm": "湊",
      "canonicalHeadword": "湊",
      "meanings": {
        "en": "harbor; port (variant character)",
        "zh-TW": "港口；港灣"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "船が湊に入りました。",
      "coreExampleKana": "ふねが みなとに はいりました。",
      "coreExampleTranslations": {
        "en": "The ship entered the harbor.",
        "zh-TW": "船進入了港口。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "湊",
      "kana": "みなと",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001101"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001101",
        "japanese": "港",
        "kana": "みなと",
        "pos": "N",
        "meanings": {
          "zh-TW": "待審：harbor",
          "en": "harbor"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001101"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001101",
          "locale": "zh-TW",
          "value": "待審：harbor",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "港/みなと lexical entry explicitly includes 湊 and harbor/port sense. Selected ship-entry harbor matches Master 港 V001101; its Chinese 待審 placeholder remains unverified and prevents a complete bilingual-equivalence claim. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "港/みなと lexical entry explicitly includes 湊 and harbor/port sense. Selected ship-entry harbor matches Master 港 V001101; its Chinese 待審 placeholder remains unverified and prevents a complete bilingual-equivalence claim."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "minato compared with source みなと. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "船が湊に入りました and ふねがみなとにはいりました align to a ship entering a harbor, not metaphorical destination or every historical water-gate use. Variant glyph/register remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"harbor; port (variant character)\",\"zh-TW\":\"港口；港灣\"}. Harbor/port and 港口港灣 plus both translations agree at selected sense. English the ship supplies definiteness; number is unspecified in Japanese and Chinese."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "船が湊に入りました and ふねがみなとにはいりました align to a ship entering a harbor, not metaphorical destination or every historical water-gate use. Variant glyph/register remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ふねが みなとに はいりました。 船が湊に入りました and ふねがみなとにはいりました align to a ship entering a harbor, not metaphorical destination or every historical water-gate use. Variant glyph/register remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Harbor/port and 港口港灣 plus both translations agree at selected sense. English the ship supplies definiteness; number is unspecified in Japanese and Chinese."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Harbor/port and 港口港灣 plus both translations agree at selected sense. English the ship supplies definiteness; number is unspecified in Japanese and Chinese."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "船が湊に入りました and ふねがみなとにはいりました align to a ship entering a harbor, not metaphorical destination or every historical water-gate use. Variant glyph/register remain pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/港-139101",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "港/みなと lexical entry explicitly includes 湊 and harbor/port sense. Selected ship-entry harbor matches Master 港 V001101; its Chinese 待審 placeholder remains unverified and prevents a complete bilingual-equivalence claim."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V001101 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 船が湊に入りました and ふねがみなとにはいりました align to a ship entering a harbor, not metaphorical destination or every historical water-gate use. Variant glyph/register remain pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000321",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 417,
      "selectionId": "V170S005D000321",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1280660",
      "sourceEntryId": "1280660",
      "japanese": "稿",
      "kana": "こう",
      "sourcePosEvidence": [
        "n",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "稿",
        "correctedKana": "",
        "romaji": "kou",
        "baseForm": "稿",
        "meanings": {
          "en": "draft; manuscript",
          "zh-TW": "稿件；草稿"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "原稿の稿を直しました。",
        "coreExampleKana": "げんこうの こうを なおしました。",
        "coreExampleTranslations": {
          "en": "I corrected part of the manuscript draft.",
          "zh-TW": "我修改了稿件的一部分。"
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
      "sourceRef": "Source005:1280660",
      "sourceEntryId": "1280660",
      "japanese": "稿",
      "kana": "こう",
      "sourcePosEvidence": [
        "n",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000321",
      "sourceId": "N4-SRC-005",
      "entryId": "1280660",
      "japanese": "稿",
      "kana": "こう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000321",
      "romaji": "kou",
      "baseForm": "稿",
      "canonicalHeadword": "稿",
      "meanings": {
        "en": "draft; manuscript",
        "zh-TW": "稿件；草稿"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "原稿の稿を直しました。",
      "coreExampleKana": "げんこうの こうを なおしました。",
      "coreExampleTranslations": {
        "en": "I corrected part of the manuscript draft.",
        "zh-TW": "我修改了稿件的一部分。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "稿",
      "kana": "こう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000793"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000793",
        "japanese": "こう",
        "kana": "こう",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "這樣；如此",
          "en": "this way; like this"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000793"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "稿/こう is independently attested as a draft/manuscript, distinct from Master こう adverb. Raw n/vs evidence remains; formal written register and curriculum priority are unresolved. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "coreExampleJapanese": "稿をもう一度読み直しました。",
      "coreExampleKana": "こうを もう いちど よみなおしました。",
      "coreExampleTranslations": {
        "en": "I reread the draft once more.",
        "zh-TW": "我再次重讀了草稿。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "稿/こう is independently attested as a draft/manuscript, distinct from Master こう adverb. Raw n/vs evidence remains; formal written register and curriculum priority are unresolved."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kou compared with source こう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "原稿の稿を直しました and げんこうのこうをなおしました contain an actual separate 稿 after の, so are not compound-only. The phrase is tautological/unclear and does not expressly say part of the draft. Raw n/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"draft; manuscript\",\"zh-TW\":\"稿件；草稿\"}. Draft/manuscript and 稿件草稿 glosses fit. Current English part and Chinese 一部分 add an unexpressed partition; propose a clearer rereading-draft example with full kana/translations instead of certifying the tautology."
      },
      "japaneseExample": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "原稿の稿を直しました and げんこうのこうをなおしました contain an actual separate 稿 after の, so are not compound-only. The phrase is tautological/unclear and does not expressly say part of the draft."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: げんこうの こうを なおしました。 原稿の稿を直しました and げんこうのこうをなおしました contain an actual separate 稿 after の, so are not compound-only. The phrase is tautological/unclear and does not expressly say part of the draft."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Draft/manuscript and 稿件草稿 glosses fit. Current English part and Chinese 一部分 add an unexpressed partition; propose a clearer rereading-draft example with full kana/translations instead of certifying the tautology."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Draft/manuscript and 稿件草稿 glosses fit. Current English part and Chinese 一部分 add an unexpressed partition; propose a clearer rereading-draft example with full kana/translations instead of certifying the tautology."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "原稿の稿を直しました and げんこうのこうをなおしました contain an actual separate 稿 after の, so are not compound-only. The phrase is tautological/unclear and does not expressly say part of the draft. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/稿-493768",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "稿/こう is independently attested as a draft/manuscript, distinct from Master こう adverb. Raw n/vs evidence remains; formal written register and curriculum priority are unresolved."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000793 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 原稿の稿を直しました and げんこうのこうをなおしました contain an actual separate 稿 after の, so are not compound-only. The phrase is tautological/unclear and does not expressly say part of the draft. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000322",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 418,
      "selectionId": "V170S005D000322",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1280820",
      "sourceEntryId": "1280820",
      "japanese": "絞める",
      "kana": "しめる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "絞める",
        "correctedKana": "",
        "romaji": "shimeru",
        "baseForm": "絞める",
        "meanings": {
          "en": "to strangle; tighten",
          "zh-TW": "勒緊；束緊"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "紐を強く絞める必要はありません。",
        "coreExampleKana": "ひもを つよく しめる ひつようは ありません。",
        "coreExampleTranslations": {
          "en": "There is no need to tighten the cord hard.",
          "zh-TW": "不需要把繩子勒得很緊。"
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
      "sourceRef": "Source005:1280820",
      "sourceEntryId": "1280820",
      "japanese": "絞める",
      "kana": "しめる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000322",
      "sourceId": "N4-SRC-005",
      "entryId": "1280820",
      "japanese": "絞める",
      "kana": "しめる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000322",
      "romaji": "shimeru",
      "baseForm": "絞める",
      "canonicalHeadword": "絞める",
      "meanings": {
        "en": "to strangle; tighten",
        "zh-TW": "勒緊；束緊"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "紐を強く絞める必要はありません。",
      "coreExampleKana": "ひもを つよく しめる ひつようは ありません。",
      "coreExampleTranslations": {
        "en": "There is no need to tighten the cord hard.",
        "zh-TW": "不需要把繩子勒得很緊。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "絞める",
      "kana": "しめる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000136",
        "V000407"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000407",
        "japanese": "締める",
        "kana": "しめる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "繫緊；扣緊",
          "en": "tighten; fasten"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_POLYSEMOUS_SENSES",
      "masterIds": [
        "V000407"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "絞める/しめる is forceful compression/winding including strangling; the dictionary relates it etymologically to 締める. Selected meaning overlaps but differs in emphasis from Master 締める V000407 tightening/fastening; Master 閉める V000136 closing is separately distinct. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "絞める/しめる is forceful compression/winding including strangling; the dictionary relates it etymologically to 締める. Selected meaning overlaps but differs in emphasis from Master 締める V000407 tightening/fastening; Master 閉める V000136 closing is separately distinct."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "shimeru compared with source しめる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "紐を強く絞める必要はありません and ひもをつよくしめるひつようはありません read correctly, but ordinary cord fastening typically favors 締める. The example does not clearly demonstrate the specialized compression/strangling sense; defer sense/example/curriculum adjudication. Raw v1/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to strangle; tighten\",\"zh-TW\":\"勒緊；束緊\"}. Current gloss strangle/tighten versus Chinese 勒緊束緊 is not fully symmetrical for the strangling sense. Both sentence translations choose cord tightening, underrepresenting the specialized headword sense; no broad equivalence or violent narrative is inferred."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "紐を強く絞める必要はありません and ひもをつよくしめるひつようはありません read correctly, but ordinary cord fastening typically favors 締める. The example does not clearly demonstrate the specialized compression/strangling sense; defer sense/example/curriculum adjudication."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ひもを つよく しめる ひつようは ありません。 紐を強く絞める必要はありません and ひもをつよくしめるひつようはありません read correctly, but ordinary cord fastening typically favors 締める. The example does not clearly demonstrate the specialized compression/strangling sense; defer sense/example/curriculum adjudication."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current gloss strangle/tighten versus Chinese 勒緊束緊 is not fully symmetrical for the strangling sense. Both sentence translations choose cord tightening, underrepresenting the specialized headword sense; no broad equivalence or violent narrative is inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current gloss strangle/tighten versus Chinese 勒緊束緊 is not fully symmetrical for the strangling sense. Both sentence translations choose cord tightening, underrepresenting the specialized headword sense; no broad equivalence or violent narrative is inferred."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "紐を強く絞める必要はありません and ひもをつよくしめるひつようはありません read correctly, but ordinary cord fastening typically favors 締める. The example does not clearly demonstrate the specialized compression/strangling sense; defer sense/example/curriculum adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/絞める-524083",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "絞める/しめる is forceful compression/winding including strangling; the dictionary relates it etymologically to 締める. Selected meaning overlaps but differs in emphasis from Master 締める V000407 tightening/fastening; Master 閉める V000136 closing is separately distinct."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000407 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 紐を強く絞める必要はありません and ひもをつよくしめるひつようはありません read correctly, but ordinary cord fastening typically favors 締める. The example does not clearly demonstrate the specialized compression/strangling sense; defer sense/example/curriculum adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000136",
          "japanese": "閉める",
          "kana": "しめる",
          "pos": "V2",
          "meanings": {
            "zh-TW": "關閉",
            "en": "close"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "SAME_KANA",
        "rationale": "Master 閉める closing differs from selected compression/strangling, while separately compared 締める tightening/fastening is a related polysemous family. Preserve both same-kana identity comparisons.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000323",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 419,
      "selectionId": "V170S005D000323",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1281020",
      "sourceEntryId": "1281020",
      "japanese": "勘える",
      "kana": "かんがえる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "勘える",
        "correctedKana": "",
        "romaji": "kangaeru",
        "baseForm": "勘える",
        "meanings": {
          "en": "to think (nonstandard orthography)",
          "zh-TW": "思考（非標準字形）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "「勘える」は表記の確認が必要です。",
        "coreExampleKana": "「かんえる」という ひょうきは かくにんが ひつようです。",
        "coreExampleTranslations": {
          "en": "The spelling 勘える requires verification.",
          "zh-TW": "「勘える」的寫法需要核對。"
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
      "sourceRef": "Source005:1281020",
      "sourceEntryId": "1281020",
      "japanese": "勘える",
      "kana": "かんがえる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000323",
      "sourceId": "N4-SRC-005",
      "entryId": "1281020",
      "japanese": "勘える",
      "kana": "かんがえる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000323",
      "romaji": "kangaeru",
      "baseForm": "勘える",
      "canonicalHeadword": "勘える",
      "meanings": {
        "en": "to think (nonstandard orthography)",
        "zh-TW": "思考（非標準字形）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
      "coreExampleJapanese": "「勘える」は表記の確認が必要です。",
      "coreExampleKana": "「かんえる」という ひょうきは かくにんが ひつようです。",
      "coreExampleTranslations": {
        "en": "The spelling 勘える requires verification.",
        "zh-TW": "「勘える」的寫法需要核對。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "NONSTANDARD_ORTHOGRAPHY"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "勘える",
      "kana": "かんがえる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000739"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000739",
        "japanese": "考える",
        "kana": "かんがえる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "思考；考慮",
          "en": "think; consider"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000739"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JapanDict JMdict-derived entry 1281020 lists 勘える/かんがえる specifically as rK rarely used spelling of 考える, not sK or an unattested form. Selected thinking sense matches Master 考える V000739; preserve NONSTANDARD_ORTHOGRAPHY as pending production evidence. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "RETAINED_QUOTED_EXAMPLE_READING_MISMATCH",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "coreExampleJapanese": "「勘える」という表記を確認します。",
      "coreExampleKana": "「かんがえる」という ひょうきを かくにんします。",
      "coreExampleTranslations": {
        "en": "I will check the spelling 勘える.",
        "zh-TW": "我會確認「勘える」這個寫法。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected JapanDict JMdict-derived entry 1281020 lists 勘える/かんがえる specifically as rK rarely used spelling of 考える, not sK or an unattested form. Selected thinking sense matches Master 考える V000739; preserve NONSTANDARD_ORTHOGRAPHY as pending production evidence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kangaeru compared with source かんがえる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "Current romanization kangaeru matches source かんがえる, but quoted example kana かんえる omits が. It also adds という absent from current Japanese wording. The metalinguistic example is not ordinary thinking usage; propose complete aligned quotation wording/kana without applying a repair. Raw v1/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to think (nonstandard orthography)\",\"zh-TW\":\"思考（非標準字形）\"}. Both translations convey verification of a spelling, not a thinking act. Proposed quotation text preserves 勘える and neutral verification meaning; dictionary rarity does not certify the current incomplete reading or invalidate the source."
      },
      "japaneseExample": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "Current romanization kangaeru matches source かんがえる, but quoted example kana かんえる omits が. It also adds という absent from current Japanese wording. The metalinguistic example is not ordinary thinking usage; propose complete aligned quotation wording/kana without applying a repair."
      },
      "exampleKana": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: 「かんえる」という ひょうきは かくにんが ひつようです。 Current romanization kangaeru matches source かんがえる, but quoted example kana かんえる omits が. It also adds という absent from current Japanese wording. The metalinguistic example is not ordinary thinking usage; propose complete aligned quotation wording/kana without applying a repair."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations convey verification of a spelling, not a thinking act. Proposed quotation text preserves 勘える and neutral verification meaning; dictionary rarity does not certify the current incomplete reading or invalidate the source."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations convey verification of a spelling, not a thinking act. Proposed quotation text preserves 勘える and neutral verification meaning; dictionary rarity does not certify the current incomplete reading or invalidate the source."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Current romanization kangaeru matches source かんがえる, but quoted example kana かんえる omits が. It also adds という absent from current Japanese wording. The metalinguistic example is not ordinary thinking usage; propose complete aligned quotation wording/kana without applying a repair. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/勘える",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JapanDict JMdict-derived entry 1281020 lists 勘える/かんがえる specifically as rK rarely used spelling of 考える, not sK or an unattested form. Selected thinking sense matches Master 考える V000739; preserve NONSTANDARD_ORTHOGRAPHY as pending production evidence."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000739 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: Current romanization kangaeru matches source かんがえる, but quoted example kana かんえる omits が. It also adds という absent from current Japanese wording. The metalinguistic example is not ordinary thinking usage; propose complete aligned quotation wording/kana without applying a repair. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: NONSTANDARD_ORTHOGRAPHY. AI evidence does not close them.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000324",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 420,
      "selectionId": "V170S005D000324",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1281390",
      "sourceEntryId": "1281390",
      "japanese": "航行",
      "kana": "こうこう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "航行",
        "correctedKana": "",
        "romaji": "koukou",
        "baseForm": "航行",
        "meanings": {
          "en": "navigation; sailing",
          "zh-TW": "航行"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "船の航行を確認します。",
        "coreExampleKana": "ふねの こうこうを かくにんします。",
        "coreExampleTranslations": {
          "en": "We confirm the ship's navigation.",
          "zh-TW": "我們確認船舶航行情況。"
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
      "sourceRef": "Source005:1281390",
      "sourceEntryId": "1281390",
      "japanese": "航行",
      "kana": "こうこう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000324",
      "sourceId": "N4-SRC-005",
      "entryId": "1281390",
      "japanese": "航行",
      "kana": "こうこう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000324",
      "romaji": "koukou",
      "baseForm": "航行",
      "canonicalHeadword": "航行",
      "meanings": {
        "en": "navigation; sailing",
        "zh-TW": "航行"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "船の航行を確認します。",
      "coreExampleKana": "ふねの こうこうを かくにんします。",
      "coreExampleTranslations": {
        "en": "We confirm the ship's navigation.",
        "zh-TW": "我們確認船舶航行情況。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "航行",
      "kana": "こうこう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000797"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000797",
        "japanese": "高校",
        "kana": "こうこう",
        "pos": "N",
        "meanings": {
          "zh-TW": "高中",
          "en": "high school"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000797"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "航行/こうこう covers ships or aircraft proceeding along a route, distinct from Master 高校 high school. Shipping/navigation register and broader aircraft scope require curriculum/sense decisions. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "航行/こうこう covers ships or aircraft proceeding along a route, distinct from Master 高校 high school. Shipping/navigation register and broader aircraft scope require curriculum/sense decisions."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "koukou compared with source こうこう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "船の航行を確認します and ふねのこうこうをかくにんします use nominal sailing/navigation as object of checking. Raw n/vi/vs/vt remains; no universal transitivity or route-detail decision is derived. Raw n/vi/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"navigation; sailing\",\"zh-TW\":\"航行\"}. Navigation/sailing and 航行 glosses fit ship context. Confirm the ship's navigation is broad English and Chinese 航行情況 adds natural status interpretation; We/我們 is an inferred subject."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "船の航行を確認します and ふねのこうこうをかくにんします use nominal sailing/navigation as object of checking. Raw n/vi/vs/vt remains; no universal transitivity or route-detail decision is derived."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ふねの こうこうを かくにんします。 船の航行を確認します and ふねのこうこうをかくにんします use nominal sailing/navigation as object of checking. Raw n/vi/vs/vt remains; no universal transitivity or route-detail decision is derived."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Navigation/sailing and 航行 glosses fit ship context. Confirm the ship's navigation is broad English and Chinese 航行情況 adds natural status interpretation; We/我們 is an inferred subject."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Navigation/sailing and 航行 glosses fit ship context. Confirm the ship's navigation is broad English and Chinese 航行情況 adds natural status interpretation; We/我們 is an inferred subject."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "船の航行を確認します and ふねのこうこうをかくにんします use nominal sailing/navigation as object of checking. Raw n/vi/vs/vt remains; no universal transitivity or route-detail decision is derived. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/航行-495060",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "航行/こうこう covers ships or aircraft proceeding along a route, distinct from Master 高校 high school. Shipping/navigation register and broader aircraft scope require curriculum/sense decisions."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000797 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 船の航行を確認します and ふねのこうこうをかくにんします use nominal sailing/navigation as object of checking. Raw n/vi/vs/vt remains; no universal transitivity or route-detail decision is derived. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000325",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 421,
      "selectionId": "V170S005D000325",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1282240",
      "sourceEntryId": "1282240",
      "japanese": "講演",
      "kana": "こうえん",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "講演",
        "correctedKana": "",
        "romaji": "kouen",
        "baseForm": "講演",
        "meanings": {
          "en": "lecture; talk",
          "zh-TW": "演講；講演"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "先生の講演を聞きました。",
        "coreExampleKana": "せんせいの こうえんを ききました。",
        "coreExampleTranslations": {
          "en": "I attended the teacher's lecture.",
          "zh-TW": "我聽了老師的演講。"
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
      "sourceRef": "Source005:1282240",
      "sourceEntryId": "1282240",
      "japanese": "講演",
      "kana": "こうえん",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000325",
      "sourceId": "N4-SRC-005",
      "entryId": "1282240",
      "japanese": "講演",
      "kana": "こうえん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000325",
      "romaji": "kouen",
      "baseForm": "講演",
      "canonicalHeadword": "講演",
      "meanings": {
        "en": "lecture; talk",
        "zh-TW": "演講；講演"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "先生の講演を聞きました。",
      "coreExampleKana": "せんせいの こうえんを ききました。",
      "coreExampleTranslations": {
        "en": "I attended the teacher's lecture.",
        "zh-TW": "我聽了老師的演講。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "講演",
      "kana": "こうえん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000168"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000168",
        "japanese": "公園",
        "kana": "こうえん",
        "pos": "N",
        "meanings": {
          "zh-TW": "公園",
          "en": "park"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000168"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "講演/こうえん denotes a public lecture/talk, distinct from Master 公園 park. Related Master 講義/こうぎ lecture has different teaching/public-address scope and needs explicit semantic/curriculum comparison. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "coreExampleTranslations": {
        "en": "I listened to the teacher's lecture.",
        "zh-TW": "我聽了老師的演講。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "講演/こうえん denotes a public lecture/talk, distinct from Master 公園 park. Related Master 講義/こうぎ lecture has different teaching/public-address scope and needs explicit semantic/curriculum comparison."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kouen compared with source こうえん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "先生の講演を聞きました and せんせいのこうえんをききました select listening to a teacher's lecture, not necessarily attending physically. Historical religious subentries are not the selected context. Raw n/vi/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"lecture; talk\",\"zh-TW\":\"演講；講演\"}. Lecture/talk and 演講講演 align. Propose English listened to the teacher's lecture instead of attended, which adds in-person participation not entailed by 聞く; Chinese already uses 聽了."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "先生の講演を聞きました and せんせいのこうえんをききました select listening to a teacher's lecture, not necessarily attending physically. Historical religious subentries are not the selected context."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: せんせいの こうえんを ききました。 先生の講演を聞きました and せんせいのこうえんをききました select listening to a teacher's lecture, not necessarily attending physically. Historical religious subentries are not the selected context."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Lecture/talk and 演講講演 align. Propose English listened to the teacher's lecture instead of attended, which adds in-person participation not entailed by 聞く; Chinese already uses 聽了."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Lecture/talk and 演講講演 align. Propose English listened to the teacher's lecture instead of attended, which adds in-person participation not entailed by 聞く; Chinese already uses 聽了."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "先生の講演を聞きました and せんせいのこうえんをききました select listening to a teacher's lecture, not necessarily attending physically. Historical religious subentries are not the selected context. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/講演-494129",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "講演/こうえん denotes a public lecture/talk, distinct from Master 公園 park. Related Master 講義/こうぎ lecture has different teaching/public-address scope and needs explicit semantic/curriculum comparison."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000168 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 先生の講演を聞きました and せんせいのこうえんをききました select listening to a teacher's lecture, not necessarily attending physically. Historical religious subentries are not the selected context. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000795",
          "japanese": "講義",
          "kana": "こうぎ",
          "pos": "N",
          "meanings": {
            "zh-TW": "講義；課程",
            "en": "lecture"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 講義/こうぎ lecture is semantically related to 講演/こうえん public talk. Classroom/systematic exposition versus public-address distinctions and curriculum family granularity remain pending despite different readings.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000326",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 422,
      "selectionId": "V170S005D000326",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1282560",
      "sourceEntryId": "1282560",
      "japanese": "鉱業",
      "kana": "こうぎょう",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "鉱業",
        "correctedKana": "",
        "romaji": "kougyou",
        "baseForm": "鉱業",
        "meanings": {
          "en": "mining industry",
          "zh-TW": "礦業"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この町では鉱業が盛んです。",
        "coreExampleKana": "この まちでは こうぎょうが さかんです。",
        "coreExampleTranslations": {
          "en": "Mining is active in this town.",
          "zh-TW": "這座城鎮的礦業很興盛。"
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
      "sourceRef": "Source005:1282560",
      "sourceEntryId": "1282560",
      "japanese": "鉱業",
      "kana": "こうぎょう",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000326",
      "sourceId": "N4-SRC-005",
      "entryId": "1282560",
      "japanese": "鉱業",
      "kana": "こうぎょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000326",
      "romaji": "kougyou",
      "baseForm": "鉱業",
      "canonicalHeadword": "鉱業",
      "meanings": {
        "en": "mining industry",
        "zh-TW": "礦業"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "この町では鉱業が盛んです。",
      "coreExampleKana": "この まちでは こうぎょうが さかんです。",
      "coreExampleTranslations": {
        "en": "Mining is active in this town.",
        "zh-TW": "這座城鎮的礦業很興盛。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "鉱業",
      "kana": "こうぎょう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000796"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000796",
        "japanese": "工業",
        "kana": "こうぎょう",
        "pos": "N",
        "meanings": {
          "zh-TW": "工業",
          "en": "manufacturing industry"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_DOMAIN_SENSES",
      "masterIds": [
        "V000796"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "鉱業/こうぎょう denotes mineral exploration/extraction and associated processing. Related-domain Master 工業 V000796 manufacturing industry is not automatically the same selected industrial sector; sector granularity/curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "鉱業/こうぎょう denotes mineral exploration/extraction and associated processing. Related-domain Master 工業 V000796 manufacturing industry is not automatically the same selected industrial sector; sector granularity/curriculum remain pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kougyou compared with source こうぎょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この町では鉱業が盛んです and このまちではこうぎょうがさかんです align to mining activity in a town. Raw noun is retained; no resource type, policy or economic measurement is added. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"mining industry\",\"zh-TW\":\"礦業\"}. Mining industry/礦業 and both translations agree. English active and Chinese 興盛 render 盛ん naturally without quantified output; current selected sector is distinct within an overlapping industry domain."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この町では鉱業が盛んです and このまちではこうぎょうがさかんです align to mining activity in a town. Raw noun is retained; no resource type, policy or economic measurement is added."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この まちでは こうぎょうが さかんです。 この町では鉱業が盛んです and このまちではこうぎょうがさかんです align to mining activity in a town. Raw noun is retained; no resource type, policy or economic measurement is added."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Mining industry/礦業 and both translations agree. English active and Chinese 興盛 render 盛ん naturally without quantified output; current selected sector is distinct within an overlapping industry domain."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Mining industry/礦業 and both translations agree. English active and Chinese 興盛 render 盛ん naturally without quantified output; current selected sector is distinct within an overlapping industry domain."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この町では鉱業が盛んです and このまちではこうぎょうがさかんです align to mining activity in a town. Raw noun is retained; no resource type, policy or economic measurement is added. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/鉱業-61731",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "鉱業/こうぎょう denotes mineral exploration/extraction and associated processing. Related-domain Master 工業 V000796 manufacturing industry is not automatically the same selected industrial sector; sector granularity/curriculum remain pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000796 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この町では鉱業が盛んです and このまちではこうぎょうがさかんです align to mining activity in a town. Raw noun is retained; no resource type, policy or economic measurement is added. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000327",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 423,
      "selectionId": "V170S005D000327",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1282680",
      "sourceEntryId": "1282680",
      "japanese": "鋼",
      "kana": "こう",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "鋼",
        "correctedKana": "",
        "romaji": "kou",
        "baseForm": "鋼",
        "meanings": {
          "en": "steel",
          "zh-TW": "鋼；鋼鐵"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "鋼は建物にも使われます。",
        "coreExampleKana": "こうは たてものにも つかわれます。",
        "coreExampleTranslations": {
          "en": "Steel is also used in buildings.",
          "zh-TW": "鋼也用於建築物。"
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
      "sourceRef": "Source005:1282680",
      "sourceEntryId": "1282680",
      "japanese": "鋼",
      "kana": "こう",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000327",
      "sourceId": "N4-SRC-005",
      "entryId": "1282680",
      "japanese": "鋼",
      "kana": "こう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000327",
      "romaji": "kou",
      "baseForm": "鋼",
      "canonicalHeadword": "鋼",
      "meanings": {
        "en": "steel",
        "zh-TW": "鋼；鋼鐵"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "鋼は建物にも使われます。",
      "coreExampleKana": "こうは たてものにも つかわれます。",
      "coreExampleTranslations": {
        "en": "Steel is also used in buildings.",
        "zh-TW": "鋼也用於建築物。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "鋼",
      "kana": "こう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000793"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000793",
        "japanese": "こう",
        "kana": "こう",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "這樣；如此",
          "en": "this way; like this"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000793"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "鋼/こう has an independent steel noun subentry as well as はがね reading, distinct from Master こう adverb. Material/engineering register and relative reading priority require curriculum review; こう is not rejected as unattested. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "鋼/こう has an independent steel noun subentry as well as はがね reading, distinct from Master こう adverb. Material/engineering register and relative reading priority require curriculum review; こう is not rejected as unattested."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kou compared with source こう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "鋼は建物にも使われます and こうはたてものにもつかわれます align to passive material use, with にも also/in buildings. This is an independent noun occurrence, not only a compound reading. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"steel\",\"zh-TW\":\"鋼；鋼鐵\"}. Steel/鋼鋼鐵 and both passive translations align. No exact alloy composition, structural guarantee or construction recommendation is inferred from the lexical sentence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "鋼は建物にも使われます and こうはたてものにもつかわれます align to passive material use, with にも also/in buildings. This is an independent noun occurrence, not only a compound reading."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こうは たてものにも つかわれます。 鋼は建物にも使われます and こうはたてものにもつかわれます align to passive material use, with にも also/in buildings. This is an independent noun occurrence, not only a compound reading."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Steel/鋼鋼鐵 and both passive translations align. No exact alloy composition, structural guarantee or construction recommendation is inferred from the lexical sentence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Steel/鋼鋼鐵 and both passive translations align. No exact alloy composition, structural guarantee or construction recommendation is inferred from the lexical sentence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "鋼は建物にも使われます and こうはたてものにもつかわれます align to passive material use, with にも also/in buildings. This is an independent noun occurrence, not only a compound reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/鋼-493771",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "鋼/こう has an independent steel noun subentry as well as はがね reading, distinct from Master こう adverb. Material/engineering register and relative reading priority require curriculum review; こう is not rejected as unattested."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000793 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 鋼は建物にも使われます and こうはたてものにもつかわれます align to passive material use, with にも also/in buildings. This is an independent noun occurrence, not only a compound reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000328",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 424,
      "selectionId": "V170S005D000328",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1283190",
      "sourceEntryId": "1283190",
      "japanese": "高価い",
      "kana": "たかい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "高価い",
        "correctedKana": "",
        "romaji": "takai",
        "baseForm": "高価い",
        "meanings": {
          "en": "expensive (nonstandard orthography)",
          "zh-TW": "昂貴（非標準字形）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "「高価い」は普通の表記ではありません。",
        "coreExampleKana": "「こうかい」という ひょうきは ふつうでは ありません。",
        "coreExampleTranslations": {
          "en": "高価い is not the usual spelling.",
          "zh-TW": "「高価い」不是一般寫法。"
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
      "sourceRef": "Source005:1283190",
      "sourceEntryId": "1283190",
      "japanese": "高価い",
      "kana": "たかい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000328",
      "sourceId": "N4-SRC-005",
      "entryId": "1283190",
      "japanese": "高価い",
      "kana": "たかい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000328",
      "romaji": "takai",
      "baseForm": "高価い",
      "canonicalHeadword": "高価い",
      "meanings": {
        "en": "expensive (nonstandard orthography)",
        "zh-TW": "昂貴（非標準字形）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
      "coreExampleJapanese": "「高価い」は普通の表記ではありません。",
      "coreExampleKana": "「こうかい」という ひょうきは ふつうでは ありません。",
      "coreExampleTranslations": {
        "en": "高価い is not the usual spelling.",
        "zh-TW": "「高価い」不是一般寫法。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "NONSTANDARD_ORTHOGRAPHY"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "高価い",
      "kana": "たかい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000055"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000055",
        "japanese": "高い",
        "kana": "たかい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "高的；昂貴的",
          "en": "high; tall; expensive"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000055"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JapanDict JMdict-derived entry 1283190 lists 高価い/たかい with sK search-only kanji metadata. Selected expensive sense matches Master 高い V000055, without treating every 高い height/price sense as identical or rejecting the source as unattested. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "RETAINED_QUOTED_EXAMPLE_READING_MISMATCH",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "coreExampleJapanese": "「高価い」という表記を確認します。",
      "coreExampleKana": "「たかい」という ひょうきを かくにんします。",
      "coreExampleTranslations": {
        "en": "I will check the spelling 高価い.",
        "zh-TW": "我會確認「高価い」這個寫法。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected JapanDict JMdict-derived entry 1283190 lists 高価い/たかい with sK search-only kanji metadata. Selected expensive sense matches Master 高い V000055, without treating every 高い height/price sense as identical or rejecting the source as unattested."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "takai compared with source たかい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "Current romaji takai matches source たかい, while quoted example kana こうかい conflicts. The kana also inserts という absent from current Japanese. Propose neutral quoted-form verification wording with complete たかい reading; retain NONSTANDARD_ORTHOGRAPHY and original glyphs. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"expensive (nonstandard orthography)\",\"zh-TW\":\"昂貴（非標準字形）\"}. Expensive/昂貴 glosses fit selected dictionary sense; current sentence translations discuss an unusual spelling rather than expense. Proposed neutral verification text avoids inventing a blanket invalidity claim while leaving display/editorial decisions pending."
      },
      "japaneseExample": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "Current romaji takai matches source たかい, while quoted example kana こうかい conflicts. The kana also inserts という absent from current Japanese. Propose neutral quoted-form verification wording with complete たかい reading; retain NONSTANDARD_ORTHOGRAPHY and original glyphs."
      },
      "exampleKana": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: 「こうかい」という ひょうきは ふつうでは ありません。 Current romaji takai matches source たかい, while quoted example kana こうかい conflicts. The kana also inserts という absent from current Japanese. Propose neutral quoted-form verification wording with complete たかい reading; retain NONSTANDARD_ORTHOGRAPHY and original glyphs."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Expensive/昂貴 glosses fit selected dictionary sense; current sentence translations discuss an unusual spelling rather than expense. Proposed neutral verification text avoids inventing a blanket invalidity claim while leaving display/editorial decisions pending."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Expensive/昂貴 glosses fit selected dictionary sense; current sentence translations discuss an unusual spelling rather than expense. Proposed neutral verification text avoids inventing a blanket invalidity claim while leaving display/editorial decisions pending."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Current romaji takai matches source たかい, while quoted example kana こうかい conflicts. The kana also inserts という absent from current Japanese. Propose neutral quoted-form verification wording with complete たかい reading; retain NONSTANDARD_ORTHOGRAPHY and original glyphs. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/高価い",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JapanDict JMdict-derived entry 1283190 lists 高価い/たかい with sK search-only kanji metadata. Selected expensive sense matches Master 高い V000055, without treating every 高い height/price sense as identical or rejecting the source as unattested."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000055 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK directs lookup-only use rather than regular display. It is distinct from rK rarity and sk kana metadata and does not invalidate source evidence or authorize promotion."
      }
    ],
    "rationale": "GPT-6 AI recommendation: Current romaji takai matches source たかい, while quoted example kana こうかい conflicts. The kana also inserts という absent from current Japanese. Propose neutral quoted-form verification wording with complete たかい reading; retain NONSTANDARD_ORTHOGRAPHY and original glyphs. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: NONSTANDARD_ORTHOGRAPHY. AI evidence does not close them.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1283190",
      "sourceForm": "高価い",
      "sourceKana": "たかい",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/高価い",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000329",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 425,
      "selectionId": "V170S005D000329",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1288810",
      "sourceEntryId": "1288810",
      "japanese": "此処",
      "kana": "ここ",
      "sourcePosEvidence": [
        "pn"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "此処",
        "correctedKana": "",
        "romaji": "koko",
        "baseForm": "此処",
        "meanings": {
          "en": "here (kanji spelling)",
          "zh-TW": "這裡（漢字寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "此処で待ってください。",
        "coreExampleKana": "ここで まって ください。",
        "coreExampleTranslations": {
          "en": "Please wait here.",
          "zh-TW": "請在這裡等候。"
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
      "sourceRef": "Source005:1288810",
      "sourceEntryId": "1288810",
      "japanese": "此処",
      "kana": "ここ",
      "sourcePosEvidence": [
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000329",
      "sourceId": "N4-SRC-005",
      "entryId": "1288810",
      "japanese": "此処",
      "kana": "ここ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000329",
      "romaji": "koko",
      "baseForm": "此処",
      "canonicalHeadword": "此処",
      "meanings": {
        "en": "here (kanji spelling)",
        "zh-TW": "這裡（漢字寫法）"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "此処で待ってください。",
      "coreExampleKana": "ここで まって ください。",
      "coreExampleTranslations": {
        "en": "Please wait here.",
        "zh-TW": "請在這裡等候。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "此処",
      "kana": "ここ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000348"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000348",
        "japanese": "ここ",
        "kana": "ここ",
        "pos": "N",
        "meanings": {
          "zh-TW": "這裡",
          "en": "here"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000348"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JapanDict lists 此処/ここ as rK and usually kana-written, with pronoun here/this place. Selected location matches Master ここ V000348; source pn and Master N classification remain separately preserved rather than silently normalized. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JapanDict lists 此処/ここ as rK and usually kana-written, with pronoun here/this place. Selected location matches Master ここ V000348; source pn and Master N classification remain separately preserved rather than silently normalized."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "koko compared with source ここ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "此処で待ってください and ここでまってください select waiting at this place, with complete te-form request reading. Kanji display and POS-granularity reconciliation remain editorial matters. Raw pn evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"here (kanji spelling)\",\"zh-TW\":\"這裡（漢字寫法）\"}. Here/這裡 glosses and please-wait-here translations align. No particular location or waiting duration is supplied; polite request and source kana stay unchanged."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "此処で待ってください and ここでまってください select waiting at this place, with complete te-form request reading. Kanji display and POS-granularity reconciliation remain editorial matters."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ここで まって ください。 此処で待ってください and ここでまってください select waiting at this place, with complete te-form request reading. Kanji display and POS-granularity reconciliation remain editorial matters."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Here/這裡 glosses and please-wait-here translations align. No particular location or waiting duration is supplied; polite request and source kana stay unchanged."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Here/這裡 glosses and please-wait-here translations align. No particular location or waiting duration is supplied; polite request and source kana stay unchanged."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "此処で待ってください and ここでまってください select waiting at this place, with complete te-form request reading. Kanji display and POS-granularity reconciliation remain editorial matters. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/此処",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JapanDict lists 此処/ここ as rK and usually kana-written, with pronoun here/this place. Selected location matches Master ここ V000348; source pn and Master N classification remain separately preserved rather than silently normalized."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
        "summary": "Current V000348 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 此処で待ってください and ここでまってください select waiting at this place, with complete te-form request reading. Kanji display and POS-granularity reconciliation remain editorial matters. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  }
];
