'use strict';
// Batch-15 GPT-6 AI recommendations only; no editorial decisions or source changes.
module.exports = [
  {
    "selectionId": "V170S005D000255",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 351,
      "selectionId": "V170S005D000255",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1244720",
      "sourceEntryId": "1244720",
      "japanese": "駆ける",
      "kana": "かける",
      "sourcePosEvidence": [
        "v1",
        "v5r",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "駆ける",
        "correctedKana": "",
        "romaji": "kakeru",
        "baseForm": "駆ける",
        "meanings": {
          "en": "to run; dash",
          "zh-TW": "奔跑；疾走"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "駅まで駆ける必要はありません。",
        "coreExampleKana": "えきまで かける ひつようは ありません。",
        "coreExampleTranslations": {
          "en": "There is no need to run to the station.",
          "zh-TW": "不必跑去車站。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1244720",
      "sourceEntryId": "1244720",
      "japanese": "駆ける",
      "kana": "かける",
      "sourcePosEvidence": [
        "v1",
        "v5r",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000255",
      "sourceId": "N4-SRC-005",
      "entryId": "1244720",
      "japanese": "駆ける",
      "kana": "かける",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "v5r",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000255",
      "romaji": "kakeru",
      "baseForm": "駆ける",
      "canonicalHeadword": "駆ける",
      "meanings": {
        "en": "to run; dash",
        "zh-TW": "奔跑；疾走"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "駅まで駆ける必要はありません。",
      "coreExampleKana": "えきまで かける ひつようは ありません。",
      "coreExampleTranslations": {
        "en": "There is no need to run to the station.",
        "zh-TW": "不必跑去車站。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "駆ける",
      "kana": "かける",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000538"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000538",
        "japanese": "かける",
        "kana": "かける",
        "pos": "V2",
        "meanings": {
          "zh-TW": "掛；戴；打（電話）",
          "en": "to hang; to put on; to make (a call)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000538"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "駆ける/かける denotes running or dashing; inspected lexical entry distinguishes running from Master かける hanging/calling. Master 走る is a related running verb, so synonym/curriculum overlap remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "駆ける/かける denotes running or dashing; inspected lexical entry distinguishes running from Master かける hanging/calling. Master 走る is a related running verb, so synonym/curriculum overlap remains pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kakeru compared with source かける. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "駅まで駆ける uses the dictionary-form running verb before 必要; えき/かける/ひつよう and the complete negative necessity reading align. Retain raw v1/v5r/vi alternatives; the selected modern example does not adjudicate historical conjugation classes. Raw v1/v5r/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to run; dash\",\"zh-TW\":\"奔跑；疾走\"}. Both glosses select running; both translations convey no need to run to the station. Subject is omitted and correctly left unspecified."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "駅まで駆ける uses the dictionary-form running verb before 必要; えき/かける/ひつよう and the complete negative necessity reading align. Retain raw v1/v5r/vi alternatives; the selected modern example does not adjudicate historical conjugation classes."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: えきまで かける ひつようは ありません。 駅まで駆ける uses the dictionary-form running verb before 必要; えき/かける/ひつよう and the complete negative necessity reading align. Retain raw v1/v5r/vi alternatives; the selected modern example does not adjudicate historical conjugation classes."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both glosses select running; both translations convey no need to run to the station. Subject is omitted and correctly left unspecified."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both glosses select running; both translations convey no need to run to the station. Subject is omitted and correctly left unspecified."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "駅まで駆ける uses the dictionary-form running verb before 必要; えき/かける/ひつよう and the complete negative necessity reading align. Retain raw v1/v5r/vi alternatives; the selected modern example does not adjudicate historical conjugation classes. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/駆ける-461289",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "駆ける/かける denotes running or dashing; inspected lexical entry distinguishes running from Master かける hanging/calling. Master 走る is a related running verb, so synonym/curriculum overlap remains pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000538 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 駅まで駆ける uses the dictionary-form running verb before 必要; えき/かける/ひつよう and the complete negative necessity reading align. Retain raw v1/v5r/vi alternatives; the selected modern example does not adjudicate historical conjugation classes. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000228",
          "japanese": "走る",
          "kana": "はしる",
          "pos": "V1",
          "meanings": {
            "zh-TW": "跑",
            "en": "run"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 走る running overlaps 駆ける running/dashing; narrower style/register and curriculum synonym linkage require adjudication. Different reading does not eliminate selected semantic overlap.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000256",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 352,
      "selectionId": "V170S005D000256",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1245290",
      "sourceEntryId": "1245290",
      "japanese": "虚",
      "kana": "そら",
      "sourcePosEvidence": [
        "n",
        "n-pref"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "虚",
        "correctedKana": "",
        "romaji": "sora",
        "baseForm": "虚",
        "meanings": {
          "en": "empty; void (unusual writing)",
          "zh-TW": "空；虛（罕見寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "彼の話には虚偽がありました。",
        "coreExampleKana": "かれの はなしには きょぎが ありました。",
        "coreExampleTranslations": {
          "en": "His account contained falsehoods.",
          "zh-TW": "他的說法中有虛假內容。"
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
      "sourceRef": "Source005:1245290",
      "sourceEntryId": "1245290",
      "japanese": "虚",
      "kana": "そら",
      "sourcePosEvidence": [
        "n",
        "n-pref"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000256",
      "sourceId": "N4-SRC-005",
      "entryId": "1245290",
      "japanese": "虚",
      "kana": "そら",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "n-pref"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000256",
      "romaji": "sora",
      "baseForm": "虚",
      "canonicalHeadword": "虚",
      "meanings": {
        "en": "empty; void (unusual writing)",
        "zh-TW": "空；虛（罕見寫法）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
      "coreExampleJapanese": "彼の話には虚偽がありました。",
      "coreExampleKana": "かれの はなしには きょぎが ありました。",
      "coreExampleTranslations": {
        "en": "His account contained falsehoods.",
        "zh-TW": "他的說法中有虛假內容。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "虚",
      "kana": "そら",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000164"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000164",
        "japanese": "空",
        "kana": "そら",
        "pos": "N",
        "meanings": {
          "zh-TW": "天空",
          "en": "sky"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_POLYSEMOUS_SENSES",
      "masterIds": [
        "V000164"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected 空/そら entry includes emptiness and false/pretended uses associated with 虚; this is related polysemy with Master 空 sky, not evidence that every sense is identical. Dictionary lexical scope does not validate current 虚偽 as a そら example. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "COMPOUND_ONLY_EXAMPLE_REQUIRES_ADJUDICATION",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected 空/そら entry includes emptiness and false/pretended uses associated with 虚; this is related polysemy with Master 空 sky, not evidence that every sense is identical. Dictionary lexical scope does not validate current 虚偽 as a そら example."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sora compared with source そら. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "The only 虚 occurs inside 虚偽/きょぎ. The complete sentence reading is coherent for falsehoods, but neither a standalone 虚/そら noun nor a そら prefix is demonstrated. Preserve the compound-only gap and HEADWORD_SURFACE_REQUIRES_INSPECTION. Raw n/n-pref evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"empty; void (unusual writing)\",\"zh-TW\":\"空；虛（罕見寫法）\"}. English/Chinese translations fit the falsehood sentence, while empty/void glosses select different scope. Resolve the target sense and a standalone or explicitly bound example before any correction; no replacement is proposed here."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "The only 虚 occurs inside 虚偽/きょぎ. The complete sentence reading is coherent for falsehoods, but neither a standalone 虚/そら noun nor a そら prefix is demonstrated. Preserve the compound-only gap and HEADWORD_SURFACE_REQUIRES_INSPECTION."
      },
      "exampleKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かれの はなしには きょぎが ありました。 The only 虚 occurs inside 虚偽/きょぎ. The complete sentence reading is coherent for falsehoods, but neither a standalone 虚/そら noun nor a そら prefix is demonstrated. Preserve the compound-only gap and HEADWORD_SURFACE_REQUIRES_INSPECTION."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English/Chinese translations fit the falsehood sentence, while empty/void glosses select different scope. Resolve the target sense and a standalone or explicitly bound example before any correction; no replacement is proposed here."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English/Chinese translations fit the falsehood sentence, while empty/void glosses select different scope. Resolve the target sense and a standalone or explicitly bound example before any correction; no replacement is proposed here."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "The only 虚 occurs inside 虚偽/きょぎ. The complete sentence reading is coherent for falsehoods, but neither a standalone 虚/そら noun nor a そら prefix is demonstrated. Preserve the compound-only gap and HEADWORD_SURFACE_REQUIRES_INSPECTION. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/空-54809",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected 空/そら entry includes emptiness and false/pretended uses associated with 虚; this is related polysemy with Master 空 sky, not evidence that every sense is identical. Dictionary lexical scope does not validate current 虚偽 as a そら example."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000164 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: The only 虚 occurs inside 虚偽/きょぎ. The complete sentence reading is coherent for falsehoods, but neither a standalone 虚/そら noun nor a そら prefix is demonstrated. Preserve the compound-only gap and HEADWORD_SURFACE_REQUIRES_INSPECTION. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ],
    "expectedCompoundExampleEvidence": {
      "surfaceEvidence": {
        "valid": false,
        "kind": "COMPOUND_ONLY_REQUIRES_REVIEW"
      },
      "controlledCases": [
        {
          "headword": "虚",
          "kana": "そら",
          "compound": "虚偽"
        }
      ],
      "exampleJapanese": "彼の話には虚偽がありました。",
      "exampleKana": "かれの はなしには きょぎが ありました。"
    }
  },
  {
    "selectionId": "V170S005D000257",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 353,
      "selectionId": "V170S005D000257",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1246440",
      "sourceEntryId": "1246440",
      "japanese": "角",
      "kana": "すみ",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "角",
        "correctedKana": "",
        "romaji": "sumi",
        "baseForm": "角",
        "meanings": {
          "en": "corner",
          "zh-TW": "角落"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "部屋の角に机があります。",
        "coreExampleKana": "へやの すみに つくえが あります。",
        "coreExampleTranslations": {
          "en": "There is a desk in the corner of the room.",
          "zh-TW": "房間角落有一張桌子。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1246440",
      "sourceEntryId": "1246440",
      "japanese": "角",
      "kana": "すみ",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000257",
      "sourceId": "N4-SRC-005",
      "entryId": "1246440",
      "japanese": "角",
      "kana": "すみ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000257",
      "romaji": "sumi",
      "baseForm": "角",
      "canonicalHeadword": "角",
      "meanings": {
        "en": "corner",
        "zh-TW": "角落"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "部屋の角に机があります。",
      "coreExampleKana": "へやの すみに つくえが あります。",
      "coreExampleTranslations": {
        "en": "There is a desk in the corner of the room.",
        "zh-TW": "房間角落有一張桌子。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "角",
      "kana": "すみ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000891"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000891",
        "japanese": "隅",
        "kana": "すみ",
        "pos": "N",
        "meanings": {
          "zh-TW": "角落",
          "en": "corner"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000891"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The inspected 隅/すみ lexical entry includes 角 spelling for a corner. The selected room-corner noun matches Master 隅/すみ V000891; recommend rejecting the additional selected-sense spelling slot, without declaring all 角 readings duplicates. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "The inspected 隅/すみ lexical entry includes 角 spelling for a corner. The selected room-corner noun matches Master 隅/すみ V000891; recommend rejecting the additional selected-sense spelling slot, without declaring all 角 readings duplicates."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sumi compared with source すみ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "部屋の角に机があります and へやのすみにつくえがあります select an interior corner with an existential desk clause. Raw n/n-suf is preserved; this example supports noun use only. Raw n/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"corner\",\"zh-TW\":\"角落\"}. Corner/角落 glosses and both desk-in-room-corner translations align. English article and Chinese 一張 are natural contextual choices, not Japanese explicit number evidence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "部屋の角に机があります and へやのすみにつくえがあります select an interior corner with an existential desk clause. Raw n/n-suf is preserved; this example supports noun use only."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: へやの すみに つくえが あります。 部屋の角に机があります and へやのすみにつくえがあります select an interior corner with an existential desk clause. Raw n/n-suf is preserved; this example supports noun use only."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Corner/角落 glosses and both desk-in-room-corner translations align. English article and Chinese 一張 are natural contextual choices, not Japanese explicit number evidence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Corner/角落 glosses and both desk-in-room-corner translations align. English article and Chinese 一張 are natural contextual choices, not Japanese explicit number evidence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "部屋の角に机があります and へやのすみにつくえがあります select an interior corner with an existential desk clause. Raw n/n-suf is preserved; this example supports noun use only. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/隅-482280",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "The inspected 隅/すみ lexical entry includes 角 spelling for a corner. The selected room-corner noun matches Master 隅/すみ V000891; recommend rejecting the additional selected-sense spelling slot, without declaring all 角 readings duplicates."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000891 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 部屋の角に机があります and へやのすみにつくえがあります select an interior corner with an existential desk clause. Raw n/n-suf is preserved; this example supports noun use only. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000258",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 354,
      "selectionId": "V170S005D000258",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1246700",
      "sourceEntryId": "1246700",
      "japanese": "沓",
      "kana": "くつ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "沓",
        "correctedKana": "",
        "romaji": "kutsu",
        "baseForm": "沓",
        "meanings": {
          "en": "shoes (archaic spelling)",
          "zh-TW": "鞋子（舊字形）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "玄関に沓をそろえます。",
        "coreExampleKana": "げんかんに くつを そろえます。",
        "coreExampleTranslations": {
          "en": "I arrange the shoes at the entrance.",
          "zh-TW": "我把鞋子在玄關擺整齊。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1246700",
      "sourceEntryId": "1246700",
      "japanese": "沓",
      "kana": "くつ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000258",
      "sourceId": "N4-SRC-005",
      "entryId": "1246700",
      "japanese": "沓",
      "kana": "くつ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000258",
      "romaji": "kutsu",
      "baseForm": "沓",
      "canonicalHeadword": "沓",
      "meanings": {
        "en": "shoes (archaic spelling)",
        "zh-TW": "鞋子（舊字形）"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "玄関に沓をそろえます。",
      "coreExampleKana": "げんかんに くつを そろえます。",
      "coreExampleTranslations": {
        "en": "I arrange the shoes at the entrance.",
        "zh-TW": "我把鞋子在玄關擺整齊。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "沓",
      "kana": "くつ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000119"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000119",
        "japanese": "靴",
        "kana": "くつ",
        "pos": "N",
        "meanings": {
          "zh-TW": "鞋子",
          "en": "shoes"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000119"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The 沓/くつ entry covers footwear including the modern shoe sense; the selected ordinary-shoes sense matches Master 靴/くつ V000119. Archaic-spelling labels require scoped editorial judgment and do not establish all 沓 uses obsolete. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "The 沓/くつ entry covers footwear including the modern shoe sense; the selected ordinary-shoes sense matches Master 靴/くつ V000119. Archaic-spelling labels require scoped editorial judgment and do not establish all 沓 uses obsolete."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kutsu compared with source くつ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "玄関に沓をそろえます uses footwear as the object of arranging neatly; げんかん/くつ/そろえます align throughout. Variant display and selected-slot reconciliation remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"shoes (archaic spelling)\",\"zh-TW\":\"鞋子（舊字形）\"}. Shoes/鞋子 and arranging footwear at the entrance agree across locales. First-person translation is an inferred omitted subject; the generic sentence permits a habit or future act."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "玄関に沓をそろえます uses footwear as the object of arranging neatly; げんかん/くつ/そろえます align throughout. Variant display and selected-slot reconciliation remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: げんかんに くつを そろえます。 玄関に沓をそろえます uses footwear as the object of arranging neatly; げんかん/くつ/そろえます align throughout. Variant display and selected-slot reconciliation remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Shoes/鞋子 and arranging footwear at the entrance agree across locales. First-person translation is an inferred omitted subject; the generic sentence permits a habit or future act."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Shoes/鞋子 and arranging footwear at the entrance agree across locales. First-person translation is an inferred omitted subject; the generic sentence permits a habit or future act."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "玄関に沓をそろえます uses footwear as the object of arranging neatly; げんかん/くつ/そろえます align throughout. Variant display and selected-slot reconciliation remain pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/沓-579367",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "The 沓/くつ entry covers footwear including the modern shoe sense; the selected ordinary-shoes sense matches Master 靴/くつ V000119. Archaic-spelling labels require scoped editorial judgment and do not establish all 沓 uses obsolete."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000119 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 玄関に沓をそろえます uses footwear as the object of arranging neatly; げんかん/くつ/そろえます align throughout. Variant display and selected-slot reconciliation remain pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000259",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 355,
      "selectionId": "V170S005D000259",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1246740",
      "sourceEntryId": "1246740",
      "japanese": "沓下",
      "kana": "くつした",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "沓下",
        "correctedKana": "",
        "romaji": "kutsushita",
        "baseForm": "沓下",
        "meanings": {
          "en": "socks (historical spelling)",
          "zh-TW": "襪子（舊字形）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "新しい沓下を買いました。",
        "coreExampleKana": "あたらしい くつしたを かいました。",
        "coreExampleTranslations": {
          "en": "I bought new socks.",
          "zh-TW": "我買了新襪子。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1246740",
      "sourceEntryId": "1246740",
      "japanese": "沓下",
      "kana": "くつした",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000259",
      "sourceId": "N4-SRC-005",
      "entryId": "1246740",
      "japanese": "沓下",
      "kana": "くつした",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000259",
      "romaji": "kutsushita",
      "baseForm": "沓下",
      "canonicalHeadword": "沓下",
      "meanings": {
        "en": "socks (historical spelling)",
        "zh-TW": "襪子（舊字形）"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "新しい沓下を買いました。",
      "coreExampleKana": "あたらしい くつしたを かいました。",
      "coreExampleTranslations": {
        "en": "I bought new socks.",
        "zh-TW": "我買了新襪子。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "沓下",
      "kana": "くつした",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000294"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000294",
        "japanese": "靴下",
        "kana": "くつした",
        "pos": "N",
        "meanings": {
          "zh-TW": "襪子",
          "en": "socks"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000294"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "靴下/くつした denotes socks; inspected JapanDict mirror identifies 沓下 specifically as rK (rarely used kanji form), not the sK tag belonging to another spelling. Selected socks identity matches Master 靴下 V000294. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "靴下/くつした denotes socks; inspected JapanDict mirror identifies 沓下 specifically as rK (rarely used kanji form), not the sK tag belonging to another spelling. Selected socks identity matches Master 靴下 V000294."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kutsushita compared with source くつした. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "新しい沓下を買いました and あたらしいくつしたをかいました are a past purchase of socks. Preserve original glyphs; no historical-only or blanket invalid-form conclusion follows from rarity metadata. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"socks (historical spelling)\",\"zh-TW\":\"襪子（舊字形）\"}. Both translations express buying new socks. Plural is an ordinary English generic rendering, not an explicit quantity claim; historical-spelling gloss annotation needs editorial scope."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "新しい沓下を買いました and あたらしいくつしたをかいました are a past purchase of socks. Preserve original glyphs; no historical-only or blanket invalid-form conclusion follows from rarity metadata."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あたらしい くつしたを かいました。 新しい沓下を買いました and あたらしいくつしたをかいました are a past purchase of socks. Preserve original glyphs; no historical-only or blanket invalid-form conclusion follows from rarity metadata."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations express buying new socks. Plural is an ordinary English generic rendering, not an explicit quantity claim; historical-spelling gloss annotation needs editorial scope."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations express buying new socks. Plural is an ordinary English generic rendering, not an explicit quantity claim; historical-spelling gloss annotation needs editorial scope."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "新しい沓下を買いました and あたらしいくつしたをかいました are a past purchase of socks. Preserve original glyphs; no historical-only or blanket invalid-form conclusion follows from rarity metadata. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/沓下",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "靴下/くつした denotes socks; inspected JapanDict mirror identifies 沓下 specifically as rK (rarely used kanji form), not the sK tag belonging to another spelling. Selected socks identity matches Master 靴下 V000294."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000294 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 新しい沓下を買いました and あたらしいくつしたをかいました are a past purchase of socks. Preserve original glyphs; no historical-only or blanket invalid-form conclusion follows from rarity metadata. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000260",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 356,
      "selectionId": "V170S005D000260",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1247040",
      "sourceEntryId": "1247040",
      "japanese": "繰る",
      "kana": "くる",
      "sourcePosEvidence": [
        "v5r",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "繰る",
        "correctedKana": "",
        "romaji": "kuru",
        "baseForm": "繰る",
        "meanings": {
          "en": "to reel; turn over",
          "zh-TW": "捲繞；翻動"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "糸を繰る仕事をしています。",
        "coreExampleKana": "いとを くる しごとを しています。",
        "coreExampleTranslations": {
          "en": "I work winding thread.",
          "zh-TW": "我從事捲線的工作。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1247040",
      "sourceEntryId": "1247040",
      "japanese": "繰る",
      "kana": "くる",
      "sourcePosEvidence": [
        "v5r",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000260",
      "sourceId": "N4-SRC-005",
      "entryId": "1247040",
      "japanese": "繰る",
      "kana": "くる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000260",
      "romaji": "kuru",
      "baseForm": "繰る",
      "canonicalHeadword": "繰る",
      "meanings": {
        "en": "to reel; turn over",
        "zh-TW": "捲繞；翻動"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "糸を繰る仕事をしています。",
      "coreExampleKana": "いとを くる しごとを しています。",
      "coreExampleTranslations": {
        "en": "I work winding thread.",
        "zh-TW": "我從事捲線的工作。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "繰る",
      "kana": "くる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000019"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000019",
        "japanese": "来る",
        "kana": "くる",
        "pos": "V3",
        "meanings": {
          "zh-TW": "來",
          "en": "come"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000019"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "繰る/くる includes winding thread and turning leaves, distinct from Master 来る/くる coming. Dictionary sense support does not settle specialized-work register or curricular priority. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "繰る/くる includes winding thread and turning leaves, distinct from Master 来る/くる coming. Dictionary sense support does not settle specialized-work register or curricular priority."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kuru compared with source くる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "糸を繰る仕事をしています selects the winding sense and godan-r transitive use; いと/くる/しごと/しています align. The turning-over sense is not illustrated. Raw v5r/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to reel; turn over\",\"zh-TW\":\"捲繞；翻動\"}. Reel/turn over and 捲繞/翻動 are broad dictionary-compatible glosses; both translations choose winding thread as work. I is an inferred omitted subject."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "糸を繰る仕事をしています selects the winding sense and godan-r transitive use; いと/くる/しごと/しています align. The turning-over sense is not illustrated."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いとを くる しごとを しています。 糸を繰る仕事をしています selects the winding sense and godan-r transitive use; いと/くる/しごと/しています align. The turning-over sense is not illustrated."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Reel/turn over and 捲繞/翻動 are broad dictionary-compatible glosses; both translations choose winding thread as work. I is an inferred omitted subject."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Reel/turn over and 捲繞/翻動 are broad dictionary-compatible glosses; both translations choose winding thread as work. I is an inferred omitted subject."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "糸を繰る仕事をしています selects the winding sense and godan-r transitive use; いと/くる/しごと/しています align. The turning-over sense is not illustrated. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/繰る-486372",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "繰る/くる includes winding thread and turning leaves, distinct from Master 来る/くる coming. Dictionary sense support does not settle specialized-work register or curricular priority."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000019 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 糸を繰る仕事をしています selects the winding sense and godan-r transitive use; いと/くる/しごと/しています align. The turning-over sense is not illustrated. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000261",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 357,
      "selectionId": "V170S005D000261",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1247250",
      "sourceEntryId": "1247250",
      "japanese": "公",
      "kana": "きみ",
      "sourcePosEvidence": [
        "n",
        "pn"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "公",
        "correctedKana": "",
        "romaji": "kimi",
        "baseForm": "公",
        "meanings": {
          "en": "lord; you (literary usage)",
          "zh-TW": "君主；你（文語用法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "公園で友達に会いました。",
        "coreExampleKana": "こうえんで ともだちに あいました。",
        "coreExampleTranslations": {
          "en": "I met a friend at the park.",
          "zh-TW": "我在公園遇見朋友。"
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
      "sourceRef": "Source005:1247250",
      "sourceEntryId": "1247250",
      "japanese": "公",
      "kana": "きみ",
      "sourcePosEvidence": [
        "n",
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000261",
      "sourceId": "N4-SRC-005",
      "entryId": "1247250",
      "japanese": "公",
      "kana": "きみ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000261",
      "romaji": "kimi",
      "baseForm": "公",
      "canonicalHeadword": "公",
      "meanings": {
        "en": "lord; you (literary usage)",
        "zh-TW": "君主；你（文語用法）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
      "coreExampleJapanese": "公園で友達に会いました。",
      "coreExampleKana": "こうえんで ともだちに あいました。",
      "coreExampleTranslations": {
        "en": "I met a friend at the park.",
        "zh-TW": "我在公園遇見朋友。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "公",
      "kana": "きみ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000754"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000754",
        "japanese": "君",
        "kana": "きみ",
        "pos": "N",
        "meanings": {
          "zh-TW": "你（口語）",
          "en": "you (informal)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "AMBIGUOUS_SOURCE_SENSE",
      "masterIds": [
        "V000754"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected 君 entry and JapanDict JMdict-derived ID 1247250 include 公/きみ, familiar address and original ruler senses. The draft combines ruler and you while Master 君 V000754 selects familiar you; selected sense and register remain ambiguous. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "COMPOUND_ONLY_EXAMPLE_REQUIRES_ADJUDICATION",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected 君 entry and JapanDict JMdict-derived ID 1247250 include 公/きみ, familiar address and original ruler senses. The draft combines ruler and you while Master 君 V000754 selects familiar you; selected sense and register remain ambiguous."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kimi compared with source きみ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "公 appears only in 公園/こうえん. こうえんでともだちにあいました coherently reads the park sentence but supplies no 公/きみ noun/pronoun evidence. Preserve HEADWORD_SURFACE_REQUIRES_INSPECTION and compound-only gap; public おおやけ is a different entry/reading. Raw n/pn evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"lord; you (literary usage)\",\"zh-TW\":\"君主；你（文語用法）\"}. Park translations are aligned to the sentence, not to lord/you glosses. The literary annotation is too broad for familiar address; defer sense/register/example selection without inventing a standalone usage."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "公 appears only in 公園/こうえん. こうえんでともだちにあいました coherently reads the park sentence but supplies no 公/きみ noun/pronoun evidence. Preserve HEADWORD_SURFACE_REQUIRES_INSPECTION and compound-only gap; public おおやけ is a different entry/reading."
      },
      "exampleKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こうえんで ともだちに あいました。 公 appears only in 公園/こうえん. こうえんでともだちにあいました coherently reads the park sentence but supplies no 公/きみ noun/pronoun evidence. Preserve HEADWORD_SURFACE_REQUIRES_INSPECTION and compound-only gap; public おおやけ is a different entry/reading."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Park translations are aligned to the sentence, not to lord/you glosses. The literary annotation is too broad for familiar address; defer sense/register/example selection without inventing a standalone usage."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Park translations are aligned to the sentence, not to lord/you glosses. The literary annotation is too broad for familiar address; defer sense/register/example selection without inventing a standalone usage."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "公 appears only in 公園/こうえん. こうえんでともだちにあいました coherently reads the park sentence but supplies no 公/きみ noun/pronoun evidence. Preserve HEADWORD_SURFACE_REQUIRES_INSPECTION and compound-only gap; public おおやけ is a different entry/reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/君",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected 君 entry and JapanDict JMdict-derived ID 1247250 include 公/きみ, familiar address and original ruler senses. The draft combines ruler and you while Master 君 V000754 selects familiar you; selected sense and register remain ambiguous."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000754 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 公 appears only in 公園/こうえん. こうえんでともだちにあいました coherently reads the park sentence but supplies no 公/きみ noun/pronoun evidence. Preserve HEADWORD_SURFACE_REQUIRES_INSPECTION and compound-only gap; public おおやけ is a different entry/reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ],
    "expectedCompoundExampleEvidence": {
      "surfaceEvidence": {
        "valid": false,
        "kind": "COMPOUND_ONLY_REQUIRES_REVIEW"
      },
      "controlledCases": [
        {
          "headword": "公",
          "kana": "きみ",
          "compound": "公園"
        }
      ],
      "exampleJapanese": "公園で友達に会いました。",
      "exampleKana": "こうえんで ともだちに あいました。"
    }
  },
  {
    "selectionId": "V170S005D000262",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 358,
      "selectionId": "V170S005D000262",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1250090",
      "sourceEntryId": "1250090",
      "japanese": "型",
      "kana": "かた",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "型",
        "correctedKana": "",
        "romaji": "kata",
        "baseForm": "型",
        "meanings": {
          "en": "type; model",
          "zh-TW": "型；類型"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この型の機械は軽いです。",
        "coreExampleKana": "この かたの きかいは かるいです。",
        "coreExampleTranslations": {
          "en": "This model of machine is lightweight.",
          "zh-TW": "這個型號的機器很輕。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1250090",
      "sourceEntryId": "1250090",
      "japanese": "型",
      "kana": "かた",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000262",
      "sourceId": "N4-SRC-005",
      "entryId": "1250090",
      "japanese": "型",
      "kana": "かた",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000262",
      "romaji": "kata",
      "baseForm": "型",
      "canonicalHeadword": "型",
      "meanings": {
        "en": "type; model",
        "zh-TW": "型；類型"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "この型の機械は軽いです。",
      "coreExampleKana": "この かたの きかいは かるいです。",
      "coreExampleTranslations": {
        "en": "This model of machine is lightweight.",
        "zh-TW": "這個型號的機器很輕。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "型",
      "kana": "かた",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000333"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000333",
        "japanese": "方",
        "kana": "かた",
        "pos": "N",
        "meanings": {
          "zh-TW": "人；位（敬稱）",
          "en": "person (polite)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000333"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "型/かた includes model/type, distinct from polite-person 方/かた Master V000333. Dictionary usage distinguishes fixed model/type from shape 形; separate-slot/curriculum priority remains unadjudicated. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "型/かた includes model/type, distinct from polite-person 方/かた Master V000333. Dictionary usage distinguishes fixed model/type from shape 形; separate-slot/curriculum priority remains unadjudicated."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kata compared with source かた. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この型の機械は軽いです uses a model noun modified by この, not a suffix demonstration. このかたのきかいはかるいです preserves each reading; raw n/n-suf remains unchanged. Raw n/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"type; model\",\"zh-TW\":\"型；類型\"}. Model/type and 型/類型 glosses and lightweight machine translations agree. This is noun model rather than polite-person address; English model of machine is intelligible though model of this machine would change reference."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この型の機械は軽いです uses a model noun modified by この, not a suffix demonstration. このかたのきかいはかるいです preserves each reading; raw n/n-suf remains unchanged."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この かたの きかいは かるいです。 この型の機械は軽いです uses a model noun modified by この, not a suffix demonstration. このかたのきかいはかるいです preserves each reading; raw n/n-suf remains unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Model/type and 型/類型 glosses and lightweight machine translations agree. This is noun model rather than polite-person address; English model of machine is intelligible though model of this machine would change reference."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Model/type and 型/類型 glosses and lightweight machine translations agree. This is noun model rather than polite-person address; English model of machine is intelligible though model of this machine would change reference."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この型の機械は軽いです uses a model noun modified by この, not a suffix demonstration. このかたのきかいはかるいです preserves each reading; raw n/n-suf remains unchanged. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/型-2378",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "型/かた includes model/type, distinct from polite-person 方/かた Master V000333. Dictionary usage distinguishes fixed model/type from shape 形; separate-slot/curriculum priority remains unadjudicated."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000333 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この型の機械は軽いです uses a model noun modified by この, not a suffix demonstration. このかたのきかいはかるいです preserves each reading; raw n/n-suf remains unchanged. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000263",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 359,
      "selectionId": "V170S005D000263",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1250220",
      "sourceEntryId": "1250220",
      "japanese": "容",
      "kana": "かたち",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "容",
        "correctedKana": "",
        "romaji": "katachi",
        "baseForm": "容",
        "meanings": {
          "en": "shape; form",
          "zh-TW": "形狀；形式"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "雲の容が変わっていきます。",
        "coreExampleKana": "くもの かたちが かわって いきます。",
        "coreExampleTranslations": {
          "en": "The shape of the clouds changes.",
          "zh-TW": "雲的形狀逐漸改變。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1250220",
      "sourceEntryId": "1250220",
      "japanese": "容",
      "kana": "かたち",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000263",
      "sourceId": "N4-SRC-005",
      "entryId": "1250220",
      "japanese": "容",
      "kana": "かたち",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000263",
      "romaji": "katachi",
      "baseForm": "容",
      "canonicalHeadword": "容",
      "meanings": {
        "en": "shape; form",
        "zh-TW": "形狀；形式"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "雲の容が変わっていきます。",
      "coreExampleKana": "くもの かたちが かわって いきます。",
      "coreExampleTranslations": {
        "en": "The shape of the clouds changes.",
        "zh-TW": "雲的形狀逐漸改變。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "容",
      "kana": "かたち",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000719"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000719",
        "japanese": "形",
        "kana": "かたち",
        "pos": "N",
        "meanings": {
          "zh-TW": "形狀",
          "en": "shape"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000719"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected 形/かたち entry explicitly includes 容 and physical outward form, not solely human facial appearance. The selected cloud-shape sense matches Master 形/かたち V000719; reject the additional variant slot without universal spelling interchangeability. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected 形/かたち entry explicitly includes 容 and physical outward form, not solely human facial appearance. The selected cloud-shape sense matches Master 形/かたち V000719; reject the additional variant slot without universal spelling interchangeability."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "katachi compared with source かたち. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "雲の容が変わっていきます selects evolving cloud shape; くも/かたち/かわっていきます align. Rare glyph display and normal instructional orthography remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"shape; form\",\"zh-TW\":\"形狀；形式\"}. Shape/form and 形狀/形式 are compatible broad glosses. English changes underexpresses gradual development carried by ていく and Chinese 逐漸; this nuance is recorded as an AI limitation, not a dictionary-certified translation."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "雲の容が変わっていきます selects evolving cloud shape; くも/かたち/かわっていきます align. Rare glyph display and normal instructional orthography remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: くもの かたちが かわって いきます。 雲の容が変わっていきます selects evolving cloud shape; くも/かたち/かわっていきます align. Rare glyph display and normal instructional orthography remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Shape/form and 形狀/形式 are compatible broad glosses. English changes underexpresses gradual development carried by ていく and Chinese 逐漸; this nuance is recorded as an AI limitation, not a dictionary-certified translation."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Shape/form and 形狀/形式 are compatible broad glosses. English changes underexpresses gradual development carried by ていく and Chinese 逐漸; this nuance is recorded as an AI limitation, not a dictionary-certified translation."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "雲の容が変わっていきます selects evolving cloud shape; くも/かたち/かわっていきます align. Rare glyph display and normal instructional orthography remain pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/形-463191",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected 形/かたち entry explicitly includes 容 and physical outward form, not solely human facial appearance. The selected cloud-shape sense matches Master 形/かたち V000719; reject the additional variant slot without universal spelling interchangeability."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000719 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 雲の容が変わっていきます selects evolving cloud shape; くも/かたち/かわっていきます align. Rare glyph display and normal instructional orthography remain pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000264",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 360,
      "selectionId": "V170S005D000264",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1250820",
      "sourceEntryId": "1250820",
      "japanese": "景観",
      "kana": "けいかん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "景観",
        "correctedKana": "",
        "romaji": "keikan",
        "baseForm": "景観",
        "meanings": {
          "en": "landscape; scenery",
          "zh-TW": "景觀；風景"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この町の景観を守りたいです。",
        "coreExampleKana": "この まちの けいかんを まもりたいです。",
        "coreExampleTranslations": {
          "en": "I want to preserve this town's scenery.",
          "zh-TW": "我想保護這座城鎮的景觀。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1250820",
      "sourceEntryId": "1250820",
      "japanese": "景観",
      "kana": "けいかん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000264",
      "sourceId": "N4-SRC-005",
      "entryId": "1250820",
      "japanese": "景観",
      "kana": "けいかん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000264",
      "romaji": "keikan",
      "baseForm": "景観",
      "canonicalHeadword": "景観",
      "meanings": {
        "en": "landscape; scenery",
        "zh-TW": "景觀；風景"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "この町の景観を守りたいです。",
      "coreExampleKana": "この まちの けいかんを まもりたいです。",
      "coreExampleTranslations": {
        "en": "I want to preserve this town's scenery.",
        "zh-TW": "我想保護這座城鎮的景觀。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "景観",
      "kana": "けいかん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000336"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000336",
        "japanese": "警官",
        "kana": "けいかん",
        "pos": "N",
        "meanings": {
          "zh-TW": "警察；警官",
          "en": "police officer"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000336"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "景観/けいかん denotes landscape/scenery, distinct from Master 警官 V000336 police officer. Dictionary attestation does not establish exact JLPT placement or appropriate expansion priority. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "景観/けいかん denotes landscape/scenery, distinct from Master 警官 V000336 police officer. Dictionary attestation does not establish exact JLPT placement or appropriate expansion priority."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "keikan compared with source けいかん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この町の景観を守りたいです selects preservation of town scenery; このまちのけいかんをまもりたいです matches throughout. Noun plus wish-to-protect expresses a speaker desire. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"landscape; scenery\",\"zh-TW\":\"景觀；風景\"}. Both scenery glosses and wish-to-preserve translations align; English and Chinese first-person subjects are conventional inferences from たい, not additional source facts."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この町の景観を守りたいです selects preservation of town scenery; このまちのけいかんをまもりたいです matches throughout. Noun plus wish-to-protect expresses a speaker desire."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この まちの けいかんを まもりたいです。 この町の景観を守りたいです selects preservation of town scenery; このまちのけいかんをまもりたいです matches throughout. Noun plus wish-to-protect expresses a speaker desire."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both scenery glosses and wish-to-preserve translations align; English and Chinese first-person subjects are conventional inferences from たい, not additional source facts."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both scenery glosses and wish-to-preserve translations align; English and Chinese first-person subjects are conventional inferences from たい, not additional source facts."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この町の景観を守りたいです selects preservation of town scenery; このまちのけいかんをまもりたいです matches throughout. Noun plus wish-to-protect expresses a speaker desire. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/景観-58609",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "景観/けいかん denotes landscape/scenery, distinct from Master 警官 V000336 police officer. Dictionary attestation does not establish exact JLPT placement or appropriate expansion priority."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000336 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この町の景観を守りたいです selects preservation of town scenery; このまちのけいかんをまもりたいです matches throughout. Noun plus wish-to-protect expresses a speaker desire. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000265",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 361,
      "selectionId": "V170S005D000265",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1251100",
      "sourceEntryId": "1251100",
      "japanese": "経つ",
      "kana": "たつ",
      "sourcePosEvidence": [
        "v5t",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "経つ",
        "correctedKana": "",
        "romaji": "tatsu",
        "baseForm": "経つ",
        "meanings": {
          "en": "to pass (time)",
          "zh-TW": "經過（時間）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "時間が経つのは早いです。",
        "coreExampleKana": "じかんが たつのは はやいです。",
        "coreExampleTranslations": {
          "en": "Time passes quickly.",
          "zh-TW": "時間過得很快。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1251100",
      "sourceEntryId": "1251100",
      "japanese": "経つ",
      "kana": "たつ",
      "sourcePosEvidence": [
        "v5t",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000265",
      "sourceId": "N4-SRC-005",
      "entryId": "1251100",
      "japanese": "経つ",
      "kana": "たつ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5t",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000265",
      "romaji": "tatsu",
      "baseForm": "経つ",
      "canonicalHeadword": "経つ",
      "meanings": {
        "en": "to pass (time)",
        "zh-TW": "經過（時間）"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "時間が経つのは早いです。",
      "coreExampleKana": "じかんが たつのは はやいです。",
      "coreExampleTranslations": {
        "en": "Time passes quickly.",
        "zh-TW": "時間過得很快。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "経つ",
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
      "relationship": "RELATED_POLYSEMOUS_SENSES",
      "masterIds": [
        "V000128"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "経つ/たつ selects time passing, distinct from the standing sense of Master 立つ V000128. Lexical/etymological families can overlap, so the selected difference is not a claim of universal disjointness. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "経つ/たつ selects time passing, distinct from the standing sense of Master 立つ V000128. Lexical/etymological families can overlap, so the selected difference is not a claim of universal disjointness."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tatsu compared with source たつ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "時間が経つのは早いです and じかんがたつのははやいです use intransitive godan-t plus nominalized clause. This is elapsed time, not standing or departure. Raw v5t/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to pass (time)\",\"zh-TW\":\"經過（時間）\"}. Time passes quickly/時間過得很快 preserve the example. Both glosses explicitly restrict passing to time; no calendar-specific quantity is asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "時間が経つのは早いです and じかんがたつのははやいです use intransitive godan-t plus nominalized clause. This is elapsed time, not standing or departure."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: じかんが たつのは はやいです。 時間が経つのは早いです and じかんがたつのははやいです use intransitive godan-t plus nominalized clause. This is elapsed time, not standing or departure."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Time passes quickly/時間過得很快 preserve the example. Both glosses explicitly restrict passing to time; no calendar-specific quantity is asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Time passes quickly/時間過得很快 preserve the example. Both glosses explicitly restrict passing to time; no calendar-specific quantity is asserted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "時間が経つのは早いです and じかんがたつのははやいです use intransitive godan-t plus nominalized clause. This is elapsed time, not standing or departure. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/経つ-561160",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "経つ/たつ selects time passing, distinct from the standing sense of Master 立つ V000128. Lexical/etymological families can overlap, so the selected difference is not a claim of universal disjointness."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000128 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 時間が経つのは早いです and じかんがたつのははやいです use intransitive godan-t plus nominalized clause. This is elapsed time, not standing or departure. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000266",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 362,
      "selectionId": "V170S005D000266",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1252990",
      "sourceEntryId": "1252990",
      "japanese": "鶏",
      "kana": "とり",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "鶏",
        "correctedKana": "",
        "romaji": "tori",
        "baseForm": "鶏",
        "meanings": {
          "en": "chicken; bird",
          "zh-TW": "雞；鳥"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "庭で鶏を飼っています。",
        "coreExampleKana": "にわで とりを かって います。",
        "coreExampleTranslations": {
          "en": "We keep chickens in the yard.",
          "zh-TW": "我們在庭院養雞。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1252990",
      "sourceEntryId": "1252990",
      "japanese": "鶏",
      "kana": "とり",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000266",
      "sourceId": "N4-SRC-005",
      "entryId": "1252990",
      "japanese": "鶏",
      "kana": "とり",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000266",
      "romaji": "tori",
      "baseForm": "鶏",
      "canonicalHeadword": "鶏",
      "meanings": {
        "en": "chicken; bird",
        "zh-TW": "雞；鳥"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "庭で鶏を飼っています。",
      "coreExampleKana": "にわで とりを かって います。",
      "coreExampleTranslations": {
        "en": "We keep chickens in the yard.",
        "zh-TW": "我們在庭院養雞。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "鶏",
      "kana": "とり",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000310"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000310",
        "japanese": "鳥",
        "kana": "とり",
        "pos": "N",
        "meanings": {
          "zh-TW": "鳥",
          "en": "bird"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_DOMAIN_SENSES",
      "masterIds": [
        "V000310"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected とり entry explicitly distinguishes 鳥 bird from 鶏 chicken. The selected domestic-fowl sense is narrower than related Master 鳥 V000310; broad bird gloss risks losing the spelling-specific sense. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "chicken; domestic fowl",
        "zh-TW": "雞；家雞"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected とり entry explicitly distinguishes 鳥 bird from 鶏 chicken. The selected domestic-fowl sense is narrower than related Master 鳥 V000310; broad bird gloss risks losing the spelling-specific sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tori compared with source とり. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "庭で鶏を飼っています selects keeping chickens; にわでとりをかっています matches the contextual とり reading. The dictionary's にわとり reading is not substituted for the selected source reading. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"chicken; bird\",\"zh-TW\":\"雞；鳥\"}. Propose chicken/domestic-fowl glosses in both locales. We and plural chickens are context inferences; Japanese does not specify speaker group or number, while Chinese 養雞 can remain number-neutral."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "庭で鶏を飼っています selects keeping chickens; にわでとりをかっています matches the contextual とり reading. The dictionary's にわとり reading is not substituted for the selected source reading."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: にわで とりを かって います。 庭で鶏を飼っています selects keeping chickens; にわでとりをかっています matches the contextual とり reading. The dictionary's にわとり reading is not substituted for the selected source reading."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Propose chicken/domestic-fowl glosses in both locales. We and plural chickens are context inferences; Japanese does not specify speaker group or number, while Chinese 養雞 can remain number-neutral."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Propose chicken/domestic-fowl glosses in both locales. We and plural chickens are context inferences; Japanese does not specify speaker group or number, while Chinese 養雞 can remain number-neutral."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "庭で鶏を飼っています selects keeping chickens; にわでとりをかっています matches the contextual とり reading. The dictionary's にわとり reading is not substituted for the selected source reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/鳥-106314",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected とり entry explicitly distinguishes 鳥 bird from 鶏 chicken. The selected domestic-fowl sense is narrower than related Master 鳥 V000310; broad bird gloss risks losing the spelling-specific sense."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000310 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 庭で鶏を飼っています selects keeping chickens; にわでとりをかっています matches the contextual とり reading. The dictionary's にわとり reading is not substituted for the selected source reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000267",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 363,
      "selectionId": "V170S005D000267",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1253190",
      "sourceEntryId": "1253190",
      "japanese": "邀える",
      "kana": "むかえる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "邀える",
        "correctedKana": "",
        "romaji": "mukaeru",
        "baseForm": "邀える",
        "meanings": {
          "en": "to welcome; meet",
          "zh-TW": "迎接；接待"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "駅で友達を邀える予定です。",
        "coreExampleKana": "えきで ともだちを むかえる よていです。",
        "coreExampleTranslations": {
          "en": "I plan to meet my friend at the station.",
          "zh-TW": "我打算去車站迎接朋友。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1253190",
      "sourceEntryId": "1253190",
      "japanese": "邀える",
      "kana": "むかえる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000267",
      "sourceId": "N4-SRC-005",
      "entryId": "1253190",
      "japanese": "邀える",
      "kana": "むかえる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000267",
      "romaji": "mukaeru",
      "baseForm": "邀える",
      "canonicalHeadword": "邀える",
      "meanings": {
        "en": "to welcome; meet",
        "zh-TW": "迎接；接待"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "駅で友達を邀える予定です。",
      "coreExampleKana": "えきで ともだちを むかえる よていです。",
      "coreExampleTranslations": {
        "en": "I plan to meet my friend at the station.",
        "zh-TW": "我打算去車站迎接朋友。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "邀える",
      "kana": "むかえる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001103"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001103",
        "japanese": "迎える",
        "kana": "むかえる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "待審：meet; welcome",
          "en": "meet; welcome"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001103"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001103",
          "locale": "zh-TW",
          "value": "待審：meet; welcome",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "迎える/むかえる lexical entry explicitly includes 邀える and meeting/receiving a visitor. Selected station-meeting sense matches Master 迎える V001103. Its Chinese 待審 placeholder remains unverified; selected identity is not full bilingual equivalence. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "迎える/むかえる lexical entry explicitly includes 邀える and meeting/receiving a visitor. Selected station-meeting sense matches Master 迎える V001103. Its Chinese 待審 placeholder remains unverified; selected identity is not full bilingual equivalence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "mukaeru compared with source むかえる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "駅で友達を邀える予定です and えきでともだちをむかえるよていです select planned reception at a station, not the separate attack/interception sense. Retain rare spelling and raw v1/vt evidence. Raw v1/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to welcome; meet\",\"zh-TW\":\"迎接；接待\"}. Meet/welcome and 迎接/接待 fit reception. English meet is broader than going to welcome someone; Chinese 去 adds a plausible but unexpressed motion inference, recorded without silently rewriting either locale."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "駅で友達を邀える予定です and えきでともだちをむかえるよていです select planned reception at a station, not the separate attack/interception sense. Retain rare spelling and raw v1/vt evidence."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: えきで ともだちを むかえる よていです。 駅で友達を邀える予定です and えきでともだちをむかえるよていです select planned reception at a station, not the separate attack/interception sense. Retain rare spelling and raw v1/vt evidence."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Meet/welcome and 迎接/接待 fit reception. English meet is broader than going to welcome someone; Chinese 去 adds a plausible but unexpressed motion inference, recorded without silently rewriting either locale."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Meet/welcome and 迎接/接待 fit reception. English meet is broader than going to welcome someone; Chinese 去 adds a plausible but unexpressed motion inference, recorded without silently rewriting either locale."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "駅で友達を邀える予定です and えきでともだちをむかえるよていです select planned reception at a station, not the separate attack/interception sense. Retain rare spelling and raw v1/vt evidence. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/迎える-640916",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "迎える/むかえる lexical entry explicitly includes 邀える and meeting/receiving a visitor. Selected station-meeting sense matches Master 迎える V001103. Its Chinese 待審 placeholder remains unverified; selected identity is not full bilingual equivalence."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V001103 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 駅で友達を邀える予定です and えきでともだちをむかえるよていです select planned reception at a station, not the separate attack/interception sense. Retain rare spelling and raw v1/vt evidence. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000268",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 364,
      "selectionId": "V170S005D000268",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1253570",
      "sourceEntryId": "1253570",
      "japanese": "撃つ",
      "kana": "うつ",
      "sourcePosEvidence": [
        "v5t",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "撃つ",
        "correctedKana": "",
        "romaji": "utsu",
        "baseForm": "撃つ",
        "meanings": {
          "en": "to shoot; strike",
          "zh-TW": "射擊；擊打"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "標的を撃つ練習をします。",
        "coreExampleKana": "ひょうてきを うつ れんしゅうを します。",
        "coreExampleTranslations": {
          "en": "I practice shooting at a target.",
          "zh-TW": "我練習射擊標靶。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1253570",
      "sourceEntryId": "1253570",
      "japanese": "撃つ",
      "kana": "うつ",
      "sourcePosEvidence": [
        "v5t",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000268",
      "sourceId": "N4-SRC-005",
      "entryId": "1253570",
      "japanese": "撃つ",
      "kana": "うつ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5t",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000268",
      "romaji": "utsu",
      "baseForm": "撃つ",
      "canonicalHeadword": "撃つ",
      "meanings": {
        "en": "to shoot; strike",
        "zh-TW": "射擊；擊打"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "標的を撃つ練習をします。",
      "coreExampleKana": "ひょうてきを うつ れんしゅうを します。",
      "coreExampleTranslations": {
        "en": "I practice shooting at a target.",
        "zh-TW": "我練習射擊標靶。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "撃つ",
      "kana": "うつ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000652"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000652",
        "japanese": "打つ",
        "kana": "うつ",
        "pos": "V1",
        "meanings": {
          "zh-TW": "打；敲",
          "en": "hit; strike"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_POLYSEMOUS_SENSES",
      "masterIds": [
        "V000652"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "撃つ/うつ includes firing a projectile, while Master 打つ V000652 selects hitting/striking. Dictionary spelling guidance distinguishes contexts inside a related polysemous family; do not declare every うつ use disjoint. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "to shoot; to fire (a projectile)",
        "zh-TW": "射擊；發射"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "撃つ/うつ includes firing a projectile, while Master 打つ V000652 selects hitting/striking. Dictionary spelling guidance distinguishes contexts inside a related polysemous family; do not declare every うつ use disjoint."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "utsu compared with source うつ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "標的を撃つ練習をします and ひょうてきをうつれんしゅうをします select target-shooting practice with godan-t transitive use. This is not evidence for unrestricted generic striking gloss. Raw v5t/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to shoot; strike\",\"zh-TW\":\"射擊；擊打\"}. Propose shoot/fire-a-projectile glosses in both locales to match selected spelling and example. English/Chinese target-practice translations agree; I is an inferred omitted subject."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "標的を撃つ練習をします and ひょうてきをうつれんしゅうをします select target-shooting practice with godan-t transitive use. This is not evidence for unrestricted generic striking gloss."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ひょうてきを うつ れんしゅうを します。 標的を撃つ練習をします and ひょうてきをうつれんしゅうをします select target-shooting practice with godan-t transitive use. This is not evidence for unrestricted generic striking gloss."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Propose shoot/fire-a-projectile glosses in both locales to match selected spelling and example. English/Chinese target-practice translations agree; I is an inferred omitted subject."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Propose shoot/fire-a-projectile glosses in both locales to match selected spelling and example. English/Chinese target-practice translations agree; I is an inferred omitted subject."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "標的を撃つ練習をします and ひょうてきをうつれんしゅうをします select target-shooting practice with godan-t transitive use. This is not evidence for unrestricted generic striking gloss. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/撃つ-440731",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "撃つ/うつ includes firing a projectile, while Master 打つ V000652 selects hitting/striking. Dictionary spelling guidance distinguishes contexts inside a related polysemous family; do not declare every うつ use disjoint."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000652 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 標的を撃つ練習をします and ひょうてきをうつれんしゅうをします select target-shooting practice with godan-t transitive use. This is not evidence for unrestricted generic striking gloss. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000269",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 365,
      "selectionId": "V170S005D000269",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1253780",
      "sourceEntryId": "1253780",
      "japanese": "隙",
      "kana": "すき",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "隙",
        "correctedKana": "",
        "romaji": "suki",
        "baseForm": "隙",
        "meanings": {
          "en": "gap; opening",
          "zh-TW": "空隙；破綻"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "扉の隙から光が入ります。",
        "coreExampleKana": "とびらの すきから ひかりが はいります。",
        "coreExampleTranslations": {
          "en": "Light enters through the gap in the door.",
          "zh-TW": "光從門縫照進來。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1253780",
      "sourceEntryId": "1253780",
      "japanese": "隙",
      "kana": "すき",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000269",
      "sourceId": "N4-SRC-005",
      "entryId": "1253780",
      "japanese": "隙",
      "kana": "すき",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000269",
      "romaji": "suki",
      "baseForm": "隙",
      "canonicalHeadword": "隙",
      "meanings": {
        "en": "gap; opening",
        "zh-TW": "空隙；破綻"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "扉の隙から光が入ります。",
      "coreExampleKana": "とびらの すきから ひかりが はいります。",
      "coreExampleTranslations": {
        "en": "Light enters through the gap in the door.",
        "zh-TW": "光從門縫照進來。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "隙",
      "kana": "すき",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000068"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000068",
        "japanese": "好き",
        "kana": "すき",
        "pos": "A-na",
        "meanings": {
          "zh-TW": "喜歡的",
          "en": "liked; fond of"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000068"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected 透き/隙/すき lexical entry covers an opening between things. The selected physical gap differs from Master 好き V000068 liking/fondness; same reading alone establishes no duplication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected 透き/隙/すき lexical entry covers an opening between things. The selected physical gap differs from Master 好き V000068 liking/fondness; same reading alone establishes no duplication."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "suki compared with source すき. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "扉の隙から光が入ります uses a gap as source/path for light; とびらのすきからひかりがはいります aligns. Physical gap is illustrated; tactical vulnerability gloss is not. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"gap; opening\",\"zh-TW\":\"空隙；破綻\"}. Gap/opening and 空隙/破綻 span physical/metaphorical senses. Both translations choose door-gap light, appropriately preserving the physical example without requiring vulnerability."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "扉の隙から光が入ります uses a gap as source/path for light; とびらのすきからひかりがはいります aligns. Physical gap is illustrated; tactical vulnerability gloss is not."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: とびらの すきから ひかりが はいります。 扉の隙から光が入ります uses a gap as source/path for light; とびらのすきからひかりがはいります aligns. Physical gap is illustrated; tactical vulnerability gloss is not."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Gap/opening and 空隙/破綻 span physical/metaphorical senses. Both translations choose door-gap light, appropriately preserving the physical example without requiring vulnerability."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Gap/opening and 空隙/破綻 span physical/metaphorical senses. Both translations choose door-gap light, appropriately preserving the physical example without requiring vulnerability."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "扉の隙から光が入ります uses a gap as source/path for light; とびらのすきからひかりがはいります aligns. Physical gap is illustrated; tactical vulnerability gloss is not. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/透き-540937",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected 透き/隙/すき lexical entry covers an opening between things. The selected physical gap differs from Master 好き V000068 liking/fondness; same reading alone establishes no duplication."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000068 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 扉の隙から光が入ります uses a gap as source/path for light; とびらのすきからひかりがはいります aligns. Physical gap is illustrated; tactical vulnerability gloss is not. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000270",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 366,
      "selectionId": "V170S005D000270",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1253900",
      "sourceEntryId": "1253900",
      "japanese": "欠く",
      "kana": "かく",
      "sourcePosEvidence": [
        "v5k",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "欠く",
        "correctedKana": "",
        "romaji": "kaku",
        "baseForm": "欠く",
        "meanings": {
          "en": "to lack; be missing",
          "zh-TW": "欠缺；缺少"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "睡眠を欠く生活はよくありません。",
        "coreExampleKana": "すいみんを かく せいかつは よく ありません。",
        "coreExampleTranslations": {
          "en": "A lifestyle lacking sleep is unhealthy.",
          "zh-TW": "缺乏睡眠的生活不好。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1253900",
      "sourceEntryId": "1253900",
      "japanese": "欠く",
      "kana": "かく",
      "sourcePosEvidence": [
        "v5k",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000270",
      "sourceId": "N4-SRC-005",
      "entryId": "1253900",
      "japanese": "欠く",
      "kana": "かく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5k",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000270",
      "romaji": "kaku",
      "baseForm": "欠く",
      "canonicalHeadword": "欠く",
      "meanings": {
        "en": "to lack; be missing",
        "zh-TW": "欠缺；缺少"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "睡眠を欠く生活はよくありません。",
      "coreExampleKana": "すいみんを かく せいかつは よく ありません。",
      "coreExampleTranslations": {
        "en": "A lifestyle lacking sleep is unhealthy.",
        "zh-TW": "缺乏睡眠的生活不好。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "欠く",
      "kana": "かく",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000007"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000007",
        "japanese": "書く",
        "kana": "かく",
        "pos": "V1",
        "meanings": {
          "zh-TW": "寫",
          "en": "write"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000007"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "欠く/かく covers lacking something and is transitive, distinct from Master 書く V000007 writing. Related provisional 欠ける needs explicit transitivity/sense linkage rather than a same-kana duplicate conclusion. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "coreExampleTranslations": {
        "en": "A lifestyle lacking sleep is not good.",
        "zh-TW": "缺乏睡眠的生活不好。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "欠く/かく covers lacking something and is transitive, distinct from Master 書く V000007 writing. Related provisional 欠ける needs explicit transitivity/sense linkage rather than a same-kana duplicate conclusion."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaku compared with source かく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "睡眠を欠く生活はよくありません selects lacking sleep with を; すいみんをかくせいかつはよくありません aligns. Formal noun-modifying phrasing may be less introductory than an ordinary sleep-shortage expression; curriculum remains pending. Raw v5k/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to lack; be missing\",\"zh-TW\":\"欠缺；缺少\"}. Lack/be missing and 欠缺/缺少 align to the selected sense. Propose English A lifestyle lacking sleep is not good. to preserve よくありません without adding the narrower unhealthy interpretation; Chinese already retains 不好."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "睡眠を欠く生活はよくありません selects lacking sleep with を; すいみんをかくせいかつはよくありません aligns. Formal noun-modifying phrasing may be less introductory than an ordinary sleep-shortage expression; curriculum remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: すいみんを かく せいかつは よく ありません。 睡眠を欠く生活はよくありません selects lacking sleep with を; すいみんをかくせいかつはよくありません aligns. Formal noun-modifying phrasing may be less introductory than an ordinary sleep-shortage expression; curriculum remains pending."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Lack/be missing and 欠缺/缺少 align to the selected sense. Propose English A lifestyle lacking sleep is not good. to preserve よくありません without adding the narrower unhealthy interpretation; Chinese already retains 不好."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Lack/be missing and 欠缺/缺少 align to the selected sense. Propose English A lifestyle lacking sleep is not good. to preserve よくありません without adding the narrower unhealthy interpretation; Chinese already retains 不好."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "睡眠を欠く生活はよくありません selects lacking sleep with を; すいみんをかくせいかつはよくありません aligns. Formal noun-modifying phrasing may be less introductory than an ordinary sleep-shortage expression; curriculum remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/欠く-459991",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "欠く/かく covers lacking something and is transitive, distinct from Master 書く V000007 writing. Related provisional 欠ける needs explicit transitivity/sense linkage rather than a same-kana duplicate conclusion."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000007 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 睡眠を欠く生活はよくありません selects lacking sleep with を; すいみんをかくせいかつはよくありません aligns. Formal noun-modifying phrasing may be less introductory than an ordinary sleep-shortage expression; curriculum remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000271",
        "sourceSnapshot": {
          "slot": 367,
          "selectionId": "V170S005D000271",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1253920",
          "sourceEntryId": "1253920",
          "japanese": "欠ける",
          "kana": "かける",
          "sourcePosEvidence": [
            "v1",
            "vi"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "欠ける",
            "correctedKana": "",
            "romaji": "kakeru",
            "baseForm": "欠ける",
            "meanings": {
              "en": "to be chipped; lack",
              "zh-TW": "缺角；欠缺"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "皿の端が欠けることがあります。",
            "coreExampleKana": "さらの はしが かけることが あります。",
            "coreExampleTranslations": {
              "en": "The edge of a plate may chip.",
              "zh-TW": "盤子邊緣可能缺角。"
            },
            "reviewerId": "",
            "reviewDate": "",
            "reviewEvidence": "",
            "exampleReviewEvidence": "",
            "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
            "reviewerApproved": false,
            "coreExampleReviewed": false
          },
          "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
          "eligibleForPromotion": false
        },
        "linguisticRisks": [],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "欠く transitive lacking/chipping and 欠ける intransitive lacking/becoming chipped form a related lexical family. Current examples select lack of sleep versus plate-edge chipping; grammatical/sense scope and teaching linkage remain unadjudicated.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000271",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 367,
      "selectionId": "V170S005D000271",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1253920",
      "sourceEntryId": "1253920",
      "japanese": "欠ける",
      "kana": "かける",
      "sourcePosEvidence": [
        "v1",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "欠ける",
        "correctedKana": "",
        "romaji": "kakeru",
        "baseForm": "欠ける",
        "meanings": {
          "en": "to be chipped; lack",
          "zh-TW": "缺角；欠缺"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "皿の端が欠けることがあります。",
        "coreExampleKana": "さらの はしが かけることが あります。",
        "coreExampleTranslations": {
          "en": "The edge of a plate may chip.",
          "zh-TW": "盤子邊緣可能缺角。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1253920",
      "sourceEntryId": "1253920",
      "japanese": "欠ける",
      "kana": "かける",
      "sourcePosEvidence": [
        "v1",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000271",
      "sourceId": "N4-SRC-005",
      "entryId": "1253920",
      "japanese": "欠ける",
      "kana": "かける",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000271",
      "romaji": "kakeru",
      "baseForm": "欠ける",
      "canonicalHeadword": "欠ける",
      "meanings": {
        "en": "to be chipped; lack",
        "zh-TW": "缺角；欠缺"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "皿の端が欠けることがあります。",
      "coreExampleKana": "さらの はしが かけることが あります。",
      "coreExampleTranslations": {
        "en": "The edge of a plate may chip.",
        "zh-TW": "盤子邊緣可能缺角。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "欠ける",
      "kana": "かける",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000538"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000538",
        "japanese": "かける",
        "kana": "かける",
        "pos": "V2",
        "meanings": {
          "zh-TW": "掛；戴；打（電話）",
          "en": "to hang; to put on; to make (a call)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000538"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "欠ける/かける includes becoming chipped and lacking; distinct from Master かける V000538 hanging/calling. Related 欠く supplies a transitive family comparison, not proof that all senses are interchangeable. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "欠ける/かける includes becoming chipped and lacking; distinct from Master かける V000538 hanging/calling. Related 欠く supplies a transitive family comparison, not proof that all senses are interchangeable."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kakeru compared with source かける. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "皿の端が欠けることがあります uses intransitive chipping with が and occasional/possible event framing; さらのはしがかけることがあります aligns. End/edge 端 is contextual はし, not はた. Raw v1/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to be chipped; lack\",\"zh-TW\":\"缺角；欠缺\"}. Chipped/lack and 缺角/欠缺 are broader than the selected chip example. English may chip and Chinese 可能缺角 foreground possibility, while ことがあります also allows occasional occurrence; nuance remains an AI limitation."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "皿の端が欠けることがあります uses intransitive chipping with が and occasional/possible event framing; さらのはしがかけることがあります aligns. End/edge 端 is contextual はし, not はた."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: さらの はしが かけることが あります。 皿の端が欠けることがあります uses intransitive chipping with が and occasional/possible event framing; さらのはしがかけることがあります aligns. End/edge 端 is contextual はし, not はた."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Chipped/lack and 缺角/欠缺 are broader than the selected chip example. English may chip and Chinese 可能缺角 foreground possibility, while ことがあります also allows occasional occurrence; nuance remains an AI limitation."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Chipped/lack and 缺角/欠缺 are broader than the selected chip example. English may chip and Chinese 可能缺角 foreground possibility, while ことがあります also allows occasional occurrence; nuance remains an AI limitation."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "皿の端が欠けることがあります uses intransitive chipping with が and occasional/possible event framing; さらのはしがかけることがあります aligns. End/edge 端 is contextual はし, not はた. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/欠ける-461285",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "欠ける/かける includes becoming chipped and lacking; distinct from Master かける V000538 hanging/calling. Related 欠く supplies a transitive family comparison, not proof that all senses are interchangeable."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000538 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 皿の端が欠けることがあります uses intransitive chipping with が and occasional/possible event framing; さらのはしがかけることがあります aligns. End/edge 端 is contextual はし, not はた. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000270",
        "sourceSnapshot": {
          "slot": 366,
          "selectionId": "V170S005D000270",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1253900",
          "sourceEntryId": "1253900",
          "japanese": "欠く",
          "kana": "かく",
          "sourcePosEvidence": [
            "v5k",
            "vt"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "欠く",
            "correctedKana": "",
            "romaji": "kaku",
            "baseForm": "欠く",
            "meanings": {
              "en": "to lack; be missing",
              "zh-TW": "欠缺；缺少"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "睡眠を欠く生活はよくありません。",
            "coreExampleKana": "すいみんを かく せいかつは よく ありません。",
            "coreExampleTranslations": {
              "en": "A lifestyle lacking sleep is unhealthy.",
              "zh-TW": "缺乏睡眠的生活不好。"
            },
            "reviewerId": "",
            "reviewDate": "",
            "reviewEvidence": "",
            "exampleReviewEvidence": "",
            "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
            "reviewerApproved": false,
            "coreExampleReviewed": false
          },
          "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
          "eligibleForPromotion": false
        },
        "linguisticRisks": [],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "欠く transitive lacking/chipping and 欠ける intransitive lacking/becoming chipped form a related lexical family. Current examples select lack of sleep versus plate-edge chipping; grammatical/sense scope and teaching linkage remain unadjudicated.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000272",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 368,
      "selectionId": "V170S005D000272",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1254180",
      "sourceEntryId": "1254180",
      "japanese": "極める",
      "kana": "きめる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "極める",
        "correctedKana": "きわめる",
        "romaji": "kiwameru",
        "baseForm": "極める",
        "meanings": {
          "en": "to master; to pursue thoroughly (source reading disputed)",
          "zh-TW": "精通；鑽研到底（來源讀音待核）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "一つのことを極めるには時間がかかります。",
        "coreExampleKana": "ひとつの ことを きわめるには じかんが かかります。",
        "coreExampleTranslations": {
          "en": "Mastering one thing takes time.",
          "zh-TW": "精通一件事需要時間。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Use the reading for reaching mastery or an extreme in the supplied context; other senses need separate adjudication. Dictionary evidence (2026-10-19): https://www.kanjipedia.jp/kotoba/0001580300 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1254180",
      "sourceEntryId": "1254180",
      "japanese": "極める",
      "kana": "きめる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000272",
      "sourceId": "N4-SRC-005",
      "entryId": "1254180",
      "japanese": "極める",
      "kana": "きめる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000272",
      "romaji": "kiwameru",
      "baseForm": "極める",
      "canonicalHeadword": "極める",
      "meanings": {
        "en": "to master; to pursue thoroughly (source reading disputed)",
        "zh-TW": "精通；鑽研到底（來源讀音待核）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Use the reading for reaching mastery or an extreme in the supplied context; other senses need separate adjudication. Dictionary evidence (2026-10-19): https://www.kanjipedia.jp/kotoba/0001580300 Independent editorial review remains pending.",
      "coreExampleJapanese": "一つのことを極めるには時間がかかります。",
      "coreExampleKana": "ひとつの ことを きわめるには じかんが かかります。",
      "coreExampleTranslations": {
        "en": "Mastering one thing takes time.",
        "zh-TW": "精通一件事需要時間。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "きわめる"
    },
    "expectedCollision": {
      "headword": "極める",
      "kana": "きわめる",
      "exactMasterIds": [
        "V001437"
      ],
      "sameKanaMasterIds": [
        "V001437"
      ],
      "blockers": [
        "CANONICAL_MASTER_COLLISION",
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001437",
        "japanese": "極める",
        "kana": "きわめる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "達到極致；窮究；走到極端",
          "en": "to carry to the extreme; reach the limits of"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001437"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "極める/きわめる denotes reaching mastery or an extreme, matching exact Master 極める V001437. Preserve original source きめる and pre-existing contextual amendment; original-reading comparison to 決める V000755 remains separately scoped. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "極める/きわめる denotes reaching mastery or an extreme, matching exact Master 極める V001437. Preserve original source きめる and pre-existing contextual amendment; original-reading comparison to 決める V000755 remains separately scoped."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kiwameru matches pre-existing effective きわめる, not retained original きめる. No new source reading amendment is applied."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "一つのことを極めるには時間がかかります and ひとつのことをきわめるにはじかんがかかります align with the retained mastery reading. SOURCE_READING_CONFLICT remains unresolved; source alternatives are not declared invalid. Raw v1/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to master; to pursue thoroughly (source reading disputed)\",\"zh-TW\":\"精通；鑽研到底（來源讀音待核）\"}. Mastery/pursue thoroughly glosses and taking-time-to-master translations agree. Recommend against an additional current Master identity only; no reading approval, slot removal or source rewrite is applied."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "一つのことを極めるには時間がかかります and ひとつのことをきわめるにはじかんがかかります align with the retained mastery reading. SOURCE_READING_CONFLICT remains unresolved; source alternatives are not declared invalid."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ひとつの ことを きわめるには じかんが かかります。 一つのことを極めるには時間がかかります and ひとつのことをきわめるにはじかんがかかります align with the retained mastery reading. SOURCE_READING_CONFLICT remains unresolved; source alternatives are not declared invalid."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Mastery/pursue thoroughly glosses and taking-time-to-master translations agree. Recommend against an additional current Master identity only; no reading approval, slot removal or source rewrite is applied."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Mastery/pursue thoroughly glosses and taking-time-to-master translations agree. Recommend against an additional current Master identity only; no reading approval, slot removal or source rewrite is applied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "一つのことを極めるには時間がかかります and ひとつのことをきわめるにはじかんがかかります align with the retained mastery reading. SOURCE_READING_CONFLICT remains unresolved; source alternatives are not declared invalid. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/極める-480683",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "極める/きわめる denotes reaching mastery or an extreme, matching exact Master 極める V001437. Preserve original source きめる and pre-existing contextual amendment; original-reading comparison to 決める V000755 remains separately scoped."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V001437 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 一つのことを極めるには時間がかかります and ひとつのことをきわめるにはじかんがかかります align with the retained mastery reading. SOURCE_READING_CONFLICT remains unresolved; source alternatives are not declared invalid. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000755",
          "japanese": "決める",
          "kana": "きめる",
          "pos": "V2",
          "meanings": {
            "zh-TW": "決定",
            "en": "decide"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original source きめる matches Master 決める deciding; current contextual きわめる mastery matches exact Master 極める instead. Preserve both comparison scopes and pending source-reading decision, without invalidating original alternative readings.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000273",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 369,
      "selectionId": "V170S005D000273",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1254600",
      "sourceEntryId": "1254600",
      "japanese": "結う",
      "kana": "いう",
      "sourcePosEvidence": [
        "v5u",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "結う",
        "correctedKana": "ゆう",
        "romaji": "yuu",
        "baseForm": "結う",
        "meanings": {
          "en": "to tie hair",
          "zh-TW": "束髮；結髮"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "髪を結う仕事をしています。",
        "coreExampleKana": "かみを ゆう しごとを しています。",
        "coreExampleTranslations": {
          "en": "I work styling and tying hair.",
          "zh-TW": "我從事梳理與束髮的工作。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion. Provisional contextual reading amendment: Use the dictionary headword reading ゆう for tying hair in this contemporary example; the dictionary also documents the alternative いう form. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E7%B5%90%E3%81%86-650165 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1254600",
      "sourceEntryId": "1254600",
      "japanese": "結う",
      "kana": "いう",
      "sourcePosEvidence": [
        "v5u",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000273",
      "sourceId": "N4-SRC-005",
      "entryId": "1254600",
      "japanese": "結う",
      "kana": "いう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5u",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000273",
      "romaji": "yuu",
      "baseForm": "結う",
      "canonicalHeadword": "結う",
      "meanings": {
        "en": "to tie hair",
        "zh-TW": "束髮；結髮"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion. Provisional contextual reading amendment: Use the dictionary headword reading ゆう for tying hair in this contemporary example; the dictionary also documents the alternative いう form. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E7%B5%90%E3%81%86-650165 Independent editorial review remains pending.",
      "coreExampleJapanese": "髪を結う仕事をしています。",
      "coreExampleKana": "かみを ゆう しごとを しています。",
      "coreExampleTranslations": {
        "en": "I work styling and tying hair.",
        "zh-TW": "我從事梳理與束髮的工作。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "ゆう"
    },
    "expectedCollision": {
      "headword": "結う",
      "kana": "ゆう",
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
      "rationale": "結う/ゆう covers tying strands/hair; inspected entry also attests the alternative いう. Current effective ゆう has no same-kana Master; original source いう matches Master 言う V000153 saying, a separate selected sense. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "結う/ゆう covers tying strands/hair; inspected entry also attests the alternative いう. Current effective ゆう has no same-kana Master; original source いう matches Master 言う V000153 saying, a separate selected sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yuu matches pre-existing effective ゆう, not retained original いう. No new source reading amendment is applied."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "髪を結う仕事をしています and かみをゆうしごとをしています align with current contextual tying-hair amendment. Raw v5u/vt and original いう remain intact with SOURCE_READING_CONFLICT; no claim that attested いう is invalid. Raw v5u/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to tie hair\",\"zh-TW\":\"束髮；結髮\"}. Tie hair/束髮 glosses fit. Styling/梳理 in translations interpret arranging hair as part of tying; both extend literal tie somewhat but are dictionary-compatible in this context. First person remains inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "髪を結う仕事をしています and かみをゆうしごとをしています align with current contextual tying-hair amendment. Raw v5u/vt and original いう remain intact with SOURCE_READING_CONFLICT; no claim that attested いう is invalid."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かみを ゆう しごとを しています。 髪を結う仕事をしています and かみをゆうしごとをしています align with current contextual tying-hair amendment. Raw v5u/vt and original いう remain intact with SOURCE_READING_CONFLICT; no claim that attested いう is invalid."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Tie hair/束髮 glosses fit. Styling/梳理 in translations interpret arranging hair as part of tying; both extend literal tie somewhat but are dictionary-compatible in this context. First person remains inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Tie hair/束髮 glosses fit. Styling/梳理 in translations interpret arranging hair as part of tying; both extend literal tie somewhat but are dictionary-compatible in this context. First person remains inferred."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "髪を結う仕事をしています and かみをゆうしごとをしています align with current contextual tying-hair amendment. Raw v5u/vt and original いう remain intact with SOURCE_READING_CONFLICT; no claim that attested いう is invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/結う-650165",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "結う/ゆう covers tying strands/hair; inspected entry also attests the alternative いう. Current effective ゆう has no same-kana Master; original source いう matches Master 言う V000153 saying, a separate selected sense."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current  identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 髪を結う仕事をしています and かみをゆうしごとをしています align with current contextual tying-hair amendment. Raw v5u/vt and original いう remain intact with SOURCE_READING_CONFLICT; no claim that attested いう is invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000153",
          "japanese": "言う",
          "kana": "いう",
          "pos": "V1",
          "meanings": {
            "zh-TW": "說",
            "en": "say"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original source いう matches Master 言う saying, distinct from hair tying. Current effective ゆう has no same-kana Master. Dictionary-attested alternative いう remains preserved, not declared erroneous.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000274",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 370,
      "selectionId": "V170S005D000274",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1255250",
      "sourceEntryId": "1255250",
      "japanese": "血痕",
      "kana": "けっこん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "血痕",
        "correctedKana": "",
        "romaji": "kekkon",
        "baseForm": "血痕",
        "meanings": {
          "en": "bloodstain",
          "zh-TW": "血跡"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "床に血痕が残っていました。",
        "coreExampleKana": "ゆかに けっこんが のこって いました。",
        "coreExampleTranslations": {
          "en": "A bloodstain remained on the floor.",
          "zh-TW": "地板上留下血跡。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1255250",
      "sourceEntryId": "1255250",
      "japanese": "血痕",
      "kana": "けっこん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000274",
      "sourceId": "N4-SRC-005",
      "entryId": "1255250",
      "japanese": "血痕",
      "kana": "けっこん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000274",
      "romaji": "kekkon",
      "baseForm": "血痕",
      "canonicalHeadword": "血痕",
      "meanings": {
        "en": "bloodstain",
        "zh-TW": "血跡"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "床に血痕が残っていました。",
      "coreExampleKana": "ゆかに けっこんが のこって いました。",
      "coreExampleTranslations": {
        "en": "A bloodstain remained on the floor.",
        "zh-TW": "地板上留下血跡。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "血痕",
      "kana": "けっこん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000337"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000337",
        "japanese": "結婚",
        "kana": "けっこん",
        "pos": "N",
        "meanings": {
          "zh-TW": "結婚",
          "en": "marriage"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000337"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "血痕/けっこん denotes a bloodstain, distinct from Master 結婚 V000337 marriage. Forensic/medical register and teaching priority require editorial curriculum judgment despite lexical support. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "血痕/けっこん denotes a bloodstain, distinct from Master 結婚 V000337 marriage. Forensic/medical register and teaching priority require editorial curriculum judgment despite lexical support."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kekkon compared with source けっこん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "床に血痕が残っていました and ゆかにけっこんがのこっていました align; noun stain remains on floor, with past progressive/resultative state. No causal incident or injury is asserted. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"bloodstain\",\"zh-TW\":\"血跡\"}. Bloodstain/血跡 and both floor-stain translations align. English a introduces a count interpretation while Japanese/Chinese leave quantity open; no extra narrative is supplied."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "床に血痕が残っていました and ゆかにけっこんがのこっていました align; noun stain remains on floor, with past progressive/resultative state. No causal incident or injury is asserted."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ゆかに けっこんが のこって いました。 床に血痕が残っていました and ゆかにけっこんがのこっていました align; noun stain remains on floor, with past progressive/resultative state. No causal incident or injury is asserted."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Bloodstain/血跡 and both floor-stain translations align. English a introduces a count interpretation while Japanese/Chinese leave quantity open; no extra narrative is supplied."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Bloodstain/血跡 and both floor-stain translations align. English a introduces a count interpretation while Japanese/Chinese leave quantity open; no extra narrative is supplied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "床に血痕が残っていました and ゆかにけっこんがのこっていました align; noun stain remains on floor, with past progressive/resultative state. No causal incident or injury is asserted. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/血痕-490493",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "血痕/けっこん denotes a bloodstain, distinct from Master 結婚 V000337 marriage. Forensic/medical register and teaching priority require editorial curriculum judgment despite lexical support."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000337 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 床に血痕が残っていました and ゆかにけっこんがのこっていました align; noun stain remains on floor, with past progressive/resultative state. No causal incident or injury is asserted. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000275",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 371,
      "selectionId": "V170S005D000275",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1257110",
      "sourceEntryId": "1257110",
      "japanese": "堅い",
      "kana": "かたい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "堅い",
        "correctedKana": "",
        "romaji": "katai",
        "baseForm": "堅い",
        "meanings": {
          "en": "firm; solid",
          "zh-TW": "堅硬的；堅固的"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この木は堅いです。",
        "coreExampleKana": "この きは かたいです。",
        "coreExampleTranslations": {
          "en": "This wood is hard.",
          "zh-TW": "這塊木頭很硬。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1257110",
      "sourceEntryId": "1257110",
      "japanese": "堅い",
      "kana": "かたい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000275",
      "sourceId": "N4-SRC-005",
      "entryId": "1257110",
      "japanese": "堅い",
      "kana": "かたい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000275",
      "romaji": "katai",
      "baseForm": "堅い",
      "canonicalHeadword": "堅い",
      "meanings": {
        "en": "firm; solid",
        "zh-TW": "堅硬的；堅固的"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "この木は堅いです。",
      "coreExampleKana": "この きは かたいです。",
      "coreExampleTranslations": {
        "en": "This wood is hard.",
        "zh-TW": "這塊木頭很硬。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "堅い",
      "kana": "かたい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000718"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000718",
        "japanese": "固い",
        "kana": "かたい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "硬；堅固",
          "en": "hard; firm"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000718"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "堅い/かたい entry includes 固い/硬い and hardness/solidity with usage distinctions. Selected hard wood overlaps Master 固い V000718; reject an extra broad hardness slot while preserving orthographic nuance and non-hardness senses for editorial adjudication. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "堅い/かたい entry includes 固い/硬い and hardness/solidity with usage distinctions. Selected hard wood overlaps Master 固い V000718; reject an extra broad hardness slot while preserving orthographic nuance and non-hardness senses for editorial adjudication."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "katai compared with source かたい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この木は堅いです and このきはかたいです select material hardness; hard wood can conventionally favor 硬い, so the current variant is not an assertion that all spellings are freely interchangeable. Raw adj-i stays unchanged. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"firm; solid\",\"zh-TW\":\"堅硬的；堅固的\"}. Firm/solid and 堅硬/堅固 overlap selected hardness. English wood and Chinese 這塊木頭 narrow 木 to material instead of living tree; hardness supports that inference, not an explicit quantity claim."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この木は堅いです and このきはかたいです select material hardness; hard wood can conventionally favor 硬い, so the current variant is not an assertion that all spellings are freely interchangeable. Raw adj-i stays unchanged."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この きは かたいです。 この木は堅いです and このきはかたいです select material hardness; hard wood can conventionally favor 硬い, so the current variant is not an assertion that all spellings are freely interchangeable. Raw adj-i stays unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Firm/solid and 堅硬/堅固 overlap selected hardness. English wood and Chinese 這塊木頭 narrow 木 to material instead of living tree; hardness supports that inference, not an explicit quantity claim."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Firm/solid and 堅硬/堅固 overlap selected hardness. English wood and Chinese 這塊木頭 narrow 木 to material instead of living tree; hardness supports that inference, not an explicit quantity claim."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この木は堅いです and このきはかたいです select material hardness; hard wood can conventionally favor 硬い, so the current variant is not an assertion that all spellings are freely interchangeable. Raw adj-i stays unchanged. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/堅い-463253",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "堅い/かたい entry includes 固い/硬い and hardness/solidity with usage distinctions. Selected hard wood overlaps Master 固い V000718; reject an extra broad hardness slot while preserving orthographic nuance and non-hardness senses for editorial adjudication."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000718 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この木は堅いです and このきはかたいです select material hardness; hard wood can conventionally favor 硬い, so the current variant is not an assertion that all spellings are freely interchangeable. Raw adj-i stays unchanged. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000276",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 372,
      "selectionId": "V170S005D000276",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1257540",
      "sourceEntryId": "1257540",
      "japanese": "建もの",
      "kana": "たてもの",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "建もの",
        "correctedKana": "",
        "romaji": "tatemono",
        "baseForm": "建もの",
        "meanings": {
          "en": "building (variant spelling)",
          "zh-TW": "建築物（異體寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "古い建ものを修理します。",
        "coreExampleKana": "ふるい たてものを しゅうりします。",
        "coreExampleTranslations": {
          "en": "We repair an old building.",
          "zh-TW": "我們修理一棟舊建築。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1257540",
      "sourceEntryId": "1257540",
      "japanese": "建もの",
      "kana": "たてもの",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000276",
      "sourceId": "N4-SRC-005",
      "entryId": "1257540",
      "japanese": "建もの",
      "kana": "たてもの",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000276",
      "romaji": "tatemono",
      "baseForm": "建もの",
      "canonicalHeadword": "建もの",
      "meanings": {
        "en": "building (variant spelling)",
        "zh-TW": "建築物（異體寫法）"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "古い建ものを修理します。",
      "coreExampleKana": "ふるい たてものを しゅうりします。",
      "coreExampleTranslations": {
        "en": "We repair an old building.",
        "zh-TW": "我們修理一棟舊建築。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "建もの",
      "kana": "たてもの",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000428"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000428",
        "japanese": "建物",
        "kana": "たてもの",
        "pos": "N",
        "meanings": {
          "zh-TW": "建築物",
          "en": "building"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000428"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "建物/たてもの is a building; selected mixed-script 建もの retains the same identity as Master 建物 V000428. The inspected ordinary lexical headword supports identity, not a fabricated dictionary certification of every mixed-script display choice. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "建物/たてもの is a building; selected mixed-script 建もの retains the same identity as Master 建物 V000428. The inspected ordinary lexical headword supports identity, not a fabricated dictionary certification of every mixed-script display choice."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tatemono compared with source たてもの. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "古い建ものを修理します and ふるいたてものをしゅうりします align to repairing an old building. Mixed script is preserved exactly; no automatic normalization or independent additional-slot entitlement is inferred. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"building (variant spelling)\",\"zh-TW\":\"建築物（異體寫法）\"}. Building/建築物 and both repair translations align. We and Chinese 一棟 are contextual subject/count inferences; Japanese leaves both unspecified."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "古い建ものを修理します and ふるいたてものをしゅうりします align to repairing an old building. Mixed script is preserved exactly; no automatic normalization or independent additional-slot entitlement is inferred."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ふるい たてものを しゅうりします。 古い建ものを修理します and ふるいたてものをしゅうりします align to repairing an old building. Mixed script is preserved exactly; no automatic normalization or independent additional-slot entitlement is inferred."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Building/建築物 and both repair translations align. We and Chinese 一棟 are contextual subject/count inferences; Japanese leaves both unspecified."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Building/建築物 and both repair translations align. We and Chinese 一棟 are contextual subject/count inferences; Japanese leaves both unspecified."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "古い建ものを修理します and ふるいたてものをしゅうりします align to repairing an old building. Mixed script is preserved exactly; no automatic normalization or independent additional-slot entitlement is inferred. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/建物-561709",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "建物/たてもの is a building; selected mixed-script 建もの retains the same identity as Master 建物 V000428. The inspected ordinary lexical headword supports identity, not a fabricated dictionary certification of every mixed-script display choice."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000428 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 古い建ものを修理します and ふるいたてものをしゅうりします align to repairing an old building. Mixed script is preserved exactly; no automatic normalization or independent additional-slot entitlement is inferred. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000277",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 373,
      "selectionId": "V170S005D000277",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1258330",
      "sourceEntryId": "1258330",
      "japanese": "狗",
      "kana": "いぬ",
      "sourcePosEvidence": [
        "n",
        "n-pref"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "狗",
        "correctedKana": "",
        "romaji": "inu",
        "baseForm": "狗",
        "meanings": {
          "en": "dog (rare spelling)",
          "zh-TW": "狗（罕見字形）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "その狗は元気です。",
        "coreExampleKana": "その いぬは げんきです。",
        "coreExampleTranslations": {
          "en": "That dog is energetic.",
          "zh-TW": "那隻狗很有精神。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1258330",
      "sourceEntryId": "1258330",
      "japanese": "狗",
      "kana": "いぬ",
      "sourcePosEvidence": [
        "n",
        "n-pref"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000277",
      "sourceId": "N4-SRC-005",
      "entryId": "1258330",
      "japanese": "狗",
      "kana": "いぬ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "n-pref"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000277",
      "romaji": "inu",
      "baseForm": "狗",
      "canonicalHeadword": "狗",
      "meanings": {
        "en": "dog (rare spelling)",
        "zh-TW": "狗（罕見字形）"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "その狗は元気です。",
      "coreExampleKana": "その いぬは げんきです。",
      "coreExampleTranslations": {
        "en": "That dog is energetic.",
        "zh-TW": "那隻狗很有精神。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "狗",
      "kana": "いぬ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000046"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000046",
        "japanese": "犬",
        "kana": "いぬ",
        "pos": "N",
        "meanings": {
          "zh-TW": "狗",
          "en": "dog"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000046"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The 犬/いぬ entry explicitly includes 狗 and ordinary domestic dog sense, matching Master 犬 V000046. Prefix, insult and spy meanings exist but are not selected in this example; no universal synonym/orthography claim follows. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "The 犬/いぬ entry explicitly includes 狗 and ordinary domestic dog sense, matching Master 犬 V000046. Prefix, insult and spy meanings exist but are not selected in this example; no universal synonym/orthography claim follows."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "inu compared with source いぬ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "その狗は元気です and そのいぬはげんきです use the animal noun, not raw n-pref morphology. Preserve glyph, source and unused POS alternatives; rare display/curriculum remains pending. Raw n/n-pref evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"dog (rare spelling)\",\"zh-TW\":\"狗（罕見字形）\"}. Dog/狗 and energetic/很有精神 translations agree with the demonstrative and animal sense. No independent prefix teaching or editorial acceptance is inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "その狗は元気です and そのいぬはげんきです use the animal noun, not raw n-pref morphology. Preserve glyph, source and unused POS alternatives; rare display/curriculum remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: その いぬは げんきです。 その狗は元気です and そのいぬはげんきです use the animal noun, not raw n-pref morphology. Preserve glyph, source and unused POS alternatives; rare display/curriculum remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Dog/狗 and energetic/很有精神 translations agree with the demonstrative and animal sense. No independent prefix teaching or editorial acceptance is inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Dog/狗 and energetic/很有精神 translations agree with the demonstrative and animal sense. No independent prefix teaching or editorial acceptance is inferred."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "その狗は元気です and そのいぬはげんきです use the animal noun, not raw n-pref morphology. Preserve glyph, source and unused POS alternatives; rare display/curriculum remains pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/犬-435259",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "The 犬/いぬ entry explicitly includes 狗 and ordinary domestic dog sense, matching Master 犬 V000046. Prefix, insult and spy meanings exist but are not selected in this example; no universal synonym/orthography claim follows."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000046 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: その狗は元気です and そのいぬはげんきです use the animal noun, not raw n-pref morphology. Preserve glyph, source and unused POS alternatives; rare display/curriculum remains pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000278",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 374,
      "selectionId": "V170S005D000278",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1258520",
      "sourceEntryId": "1258520",
      "japanese": "硏究",
      "kana": "けんきゅう",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "硏究",
        "correctedKana": "",
        "romaji": "kenkyuu",
        "baseForm": "硏究",
        "meanings": {
          "en": "research (historical spelling)",
          "zh-TW": "研究（舊字形）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "大学で硏究を続けます。",
        "coreExampleKana": "だいがくで けんきゅうを つづけます。",
        "coreExampleTranslations": {
          "en": "I continue my research at university.",
          "zh-TW": "我在大學繼續研究。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1258520",
      "sourceEntryId": "1258520",
      "japanese": "硏究",
      "kana": "けんきゅう",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000278",
      "sourceId": "N4-SRC-005",
      "entryId": "1258520",
      "japanese": "硏究",
      "kana": "けんきゅう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000278",
      "romaji": "kenkyuu",
      "baseForm": "硏究",
      "canonicalHeadword": "硏究",
      "meanings": {
        "en": "research (historical spelling)",
        "zh-TW": "研究（舊字形）"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "大学で硏究を続けます。",
      "coreExampleKana": "だいがくで けんきゅうを つづけます。",
      "coreExampleTranslations": {
        "en": "I continue my research at university.",
        "zh-TW": "我在大學繼續研究。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "硏究",
      "kana": "けんきゅう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000789"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000789",
        "japanese": "研究",
        "kana": "けんきゅう",
        "pos": "N",
        "meanings": {
          "zh-TW": "研究",
          "en": "research"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000789"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JapanDict JMdict-derived ID 1258520 identifies 硏究 as an sK search-only spelling of 研究/けんきゅう research. Selected identity matches Master 研究 V000789; lookup metadata does not make the source invalid or approve ordinary display. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JapanDict JMdict-derived ID 1258520 identifies 硏究 as an sK search-only spelling of 研究/けんきゅう research. Selected identity matches Master 研究 V000789; lookup metadata does not make the source invalid or approve ordinary display."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kenkyuu compared with source けんきゅう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "大学で硏究を続けます and だいがくでけんきゅうをつづけます select research as object of continuing. Raw n/vs/vt remains; this noun example does not demonstrate a new する morphology rule. Raw n/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"research (historical spelling)\",\"zh-TW\":\"研究（舊字形）\"}. Research/研究 glosses and university-research translations align. I/my are contextual omitted-subject/possessive inferences; original 硏 glyph stays unchanged."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "大学で硏究を続けます and だいがくでけんきゅうをつづけます select research as object of continuing. Raw n/vs/vt remains; this noun example does not demonstrate a new する morphology rule."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: だいがくで けんきゅうを つづけます。 大学で硏究を続けます and だいがくでけんきゅうをつづけます select research as object of continuing. Raw n/vs/vt remains; this noun example does not demonstrate a new する morphology rule."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Research/研究 glosses and university-research translations align. I/my are contextual omitted-subject/possessive inferences; original 硏 glyph stays unchanged."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Research/研究 glosses and university-research translations align. I/my are contextual omitted-subject/possessive inferences; original 硏 glyph stays unchanged."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "大学で硏究を続けます and だいがくでけんきゅうをつづけます select research as object of continuing. Raw n/vs/vt remains; this noun example does not demonstrate a new する morphology rule. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/硏究",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JapanDict JMdict-derived ID 1258520 identifies 硏究 as an sK search-only spelling of 研究/けんきゅう research. Selected identity matches Master 研究 V000789; lookup metadata does not make the source invalid or approve ordinary display."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000789 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK is a search-only kanji form for lookup, not ordinary display approval or a declaration that source evidence is invalid."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 大学で硏究を続けます and だいがくでけんきゅうをつづけます select research as object of continuing. Raw n/vs/vt remains; this noun example does not demonstrate a new する morphology rule. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1258520",
      "sourceForm": "硏究",
      "sourceKana": "けんきゅう",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/硏究",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000279",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 375,
      "selectionId": "V170S005D000279",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1258950",
      "sourceEntryId": "1258950",
      "japanese": "肩",
      "kana": "かた",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "肩",
        "correctedKana": "",
        "romaji": "kata",
        "baseForm": "肩",
        "meanings": {
          "en": "shoulder",
          "zh-TW": "肩膀"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "肩が少し痛いです。",
        "coreExampleKana": "かたが すこし いたいです。",
        "coreExampleTranslations": {
          "en": "My shoulder hurts a little.",
          "zh-TW": "我的肩膀有點痛。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1258950",
      "sourceEntryId": "1258950",
      "japanese": "肩",
      "kana": "かた",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000279",
      "sourceId": "N4-SRC-005",
      "entryId": "1258950",
      "japanese": "肩",
      "kana": "かた",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000279",
      "romaji": "kata",
      "baseForm": "肩",
      "canonicalHeadword": "肩",
      "meanings": {
        "en": "shoulder",
        "zh-TW": "肩膀"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "肩が少し痛いです。",
      "coreExampleKana": "かたが すこし いたいです。",
      "coreExampleTranslations": {
        "en": "My shoulder hurts a little.",
        "zh-TW": "我的肩膀有點痛。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "肩",
      "kana": "かた",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000333"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000333",
        "japanese": "方",
        "kana": "かた",
        "pos": "N",
        "meanings": {
          "zh-TW": "人；位（敬稱）",
          "en": "person (polite)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000333"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "肩/かた denotes the shoulder/body region, distinct from polite-person 方 Master V000333. Dictionary support for anatomy does not establish exact JLPT assignment or separate curriculum priority. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "肩/かた denotes the shoulder/body region, distinct from polite-person 方 Master V000333. Dictionary support for anatomy does not establish exact JLPT assignment or separate curriculum priority."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kata compared with source かた. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "肩が少し痛いです and かたがすこしいたいです select a mildly painful shoulder; が/すこし/いたい align throughout. No medical diagnosis or pain cause is supplied. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"shoulder\",\"zh-TW\":\"肩膀\"}. Shoulder/肩膀 glosses and hurts-a-little/有點痛 translations agree. My/我的 are natural omitted-possessor inferences, and number is unspecified in Japanese."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "肩が少し痛いです and かたがすこしいたいです select a mildly painful shoulder; が/すこし/いたい align throughout. No medical diagnosis or pain cause is supplied."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かたが すこし いたいです。 肩が少し痛いです and かたがすこしいたいです select a mildly painful shoulder; が/すこし/いたい align throughout. No medical diagnosis or pain cause is supplied."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Shoulder/肩膀 glosses and hurts-a-little/有點痛 translations agree. My/我的 are natural omitted-possessor inferences, and number is unspecified in Japanese."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Shoulder/肩膀 glosses and hurts-a-little/有點痛 translations agree. My/我的 are natural omitted-possessor inferences, and number is unspecified in Japanese."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "肩が少し痛いです and かたがすこしいたいです select a mildly painful shoulder; が/すこし/いたい align throughout. No medical diagnosis or pain cause is supplied. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/肩-463196",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "肩/かた denotes the shoulder/body region, distinct from polite-person 方 Master V000333. Dictionary support for anatomy does not establish exact JLPT assignment or separate curriculum priority."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
        "summary": "Current V000333 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 肩が少し痛いです and かたがすこしいたいです select a mildly painful shoulder; が/すこし/いたい align throughout. No medical diagnosis or pain cause is supplied. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  }
];
