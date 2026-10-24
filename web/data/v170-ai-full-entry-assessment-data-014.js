'use strict';
// Authored batch-14 GPT-6 AI recommendations, not editorial decisions. Sources and pending flags remain intact.
module.exports = [
  {
    "selectionId": "V170S005D000230",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 326,
      "selectionId": "V170S005D000230",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1228490",
      "sourceEntryId": "1228490",
      "japanese": "弓",
      "kana": "ゆ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "弓",
        "correctedKana": "ゆみ",
        "romaji": "yumi",
        "baseForm": "弓",
        "meanings": {
          "en": "bow (archery)",
          "zh-TW": "弓；弓箭"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "弓を使う競技を見ました。",
        "coreExampleKana": "ゆみを つかう きょうぎを みました。",
        "coreExampleTranslations": {
          "en": "I watched a sport that uses a bow.",
          "zh-TW": "我觀看了使用弓的競技。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required. Provisional contextual reading amendment: Use the standalone archery noun reading ゆみ in this example; the dictionary also documents ゆ chiefly as a compound-forming reading. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E5%BC%93-145366 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1228490",
      "sourceEntryId": "1228490",
      "japanese": "弓",
      "kana": "ゆ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000230",
      "sourceId": "N4-SRC-005",
      "entryId": "1228490",
      "japanese": "弓",
      "kana": "ゆ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000230",
      "romaji": "yumi",
      "baseForm": "弓",
      "canonicalHeadword": "弓",
      "meanings": {
        "en": "bow (archery)",
        "zh-TW": "弓；弓箭"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required. Provisional contextual reading amendment: Use the standalone archery noun reading ゆみ in this example; the dictionary also documents ゆ chiefly as a compound-forming reading. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E5%BC%93-145366 Independent editorial review remains pending.",
      "coreExampleJapanese": "弓を使う競技を見ました。",
      "coreExampleKana": "ゆみを つかう きょうぎを みました。",
      "coreExampleTranslations": {
        "en": "I watched a sport that uses a bow.",
        "zh-TW": "我觀看了使用弓的競技。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "ゆみ"
    },
    "expectedCollision": {
      "headword": "弓",
      "kana": "ゆみ",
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
      "rationale": "弓 attests standalone ゆみ for an archery bow and also lists ゆ in names/compounds; retain original source ゆ and existing draft ゆみ. Original-source Master 湯/ゆ is unrelated, and current effective ゆみ has no same-kana Master. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "弓 attests standalone ゆみ for an archery bow and also lists ゆ in names/compounds; retain original source ゆ and existing draft ゆみ. Original-source Master 湯/ゆ is unrelated, and current effective ゆみ has no same-kana Master."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yumi matches pre-existing effective ゆみ, not retained original ゆ. No new transliteration or source-reading change is applied."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "弓を使う競技を見ました demonstrates ゆみを in the complete ゆみをつかうきょうぎをみました reading. The source-reading flag remains pending; this full assessment applies no new reading change or productive compound-reading rule. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"bow (archery)\",\"zh-TW\":\"弓；弓箭\"}. Both translations preserve watching a bow-using sport. Chinese 弓箭 in the gloss can name bow-and-arrow activity more broadly; the selected example demonstrates a bow, not a separate arrow noun or identified sport."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "弓を使う競技を見ました demonstrates ゆみを in the complete ゆみをつかうきょうぎをみました reading. The source-reading flag remains pending; this full assessment applies no new reading change or productive compound-reading rule."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ゆみを つかう きょうぎを みました。 弓を使う競技を見ました demonstrates ゆみを in the complete ゆみをつかうきょうぎをみました reading. The source-reading flag remains pending; this full assessment applies no new reading change or productive compound-reading rule."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve watching a bow-using sport. Chinese 弓箭 in the gloss can name bow-and-arrow activity more broadly; the selected example demonstrates a bow, not a separate arrow noun or identified sport."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve watching a bow-using sport. Chinese 弓箭 in the gloss can name bow-and-arrow activity more broadly; the selected example demonstrates a bow, not a separate arrow noun or identified sport."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "弓を使う競技を見ました demonstrates ゆみを in the complete ゆみをつかうきょうぎをみました reading. The source-reading flag remains pending; this full assessment applies no new reading change or productive compound-reading rule. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BC%93-145366",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "弓 attests standalone ゆみ for an archery bow and also lists ゆ in names/compounds; retain original source ゆ and existing draft ゆみ. Original-source Master 湯/ゆ is unrelated, and current effective ゆみ has no same-kana Master."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current  identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 弓を使う競技を見ました demonstrates ゆみを in the complete ゆみをつかうきょうぎをみました reading. The source-reading flag remains pending; this full assessment applies no new reading change or productive compound-reading rule. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V001132",
          "japanese": "湯",
          "kana": "ゆ",
          "pos": "N",
          "meanings": {
            "zh-TW": "待審：hot water",
            "en": "hot water"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original source ゆ matches Master 湯 hot water, distinct from the bow sense. Current effective ゆみ has no same-kana match. The existing Master Chinese 待審 placeholder remains unverified; no full bilingual comparison is implied.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": [
          {
            "masterId": "V001132",
            "locale": "zh-TW",
            "value": "待審：hot water",
            "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
          }
        ]
      }
    ]
  },
  {
    "selectionId": "V170S005D000231",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 327,
      "selectionId": "V170S005D000231",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1229880",
      "sourceEntryId": "1229880",
      "japanese": "球",
      "kana": "きゅう",
      "sourcePosEvidence": [
        "ctr",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "球",
        "correctedKana": "",
        "romaji": "kyuu",
        "baseForm": "球",
        "meanings": {
          "en": "sphere; ball",
          "zh-TW": "球；球體"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "地球は大きな球です。",
        "coreExampleKana": "ちきゅうは おおきな きゅうです。",
        "coreExampleTranslations": {
          "en": "The Earth is a large sphere.",
          "zh-TW": "地球是一個大球體。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1229880",
      "sourceEntryId": "1229880",
      "japanese": "球",
      "kana": "きゅう",
      "sourcePosEvidence": [
        "ctr",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000231",
      "sourceId": "N4-SRC-005",
      "entryId": "1229880",
      "japanese": "球",
      "kana": "きゅう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "ctr",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000231",
      "romaji": "kyuu",
      "baseForm": "球",
      "canonicalHeadword": "球",
      "meanings": {
        "en": "sphere; ball",
        "zh-TW": "球；球體"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "地球は大きな球です。",
      "coreExampleKana": "ちきゅうは おおきな きゅうです。",
      "coreExampleTranslations": {
        "en": "The Earth is a large sphere.",
        "zh-TW": "地球是一個大球體。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "球",
      "kana": "きゅう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000346"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000346",
        "japanese": "九",
        "kana": "きゅう",
        "pos": "N",
        "meanings": {
          "zh-TW": "九",
          "en": "nine"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000346"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "球/きゅう separately denotes a ball or mathematical sphere, while Master 九 is nine. Raw ctr/n alternatives remain preserved; the selected example uses a noun, not a counter. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "球/きゅう separately denotes a ball or mathematical sphere, while Master 九 is nine. Raw ctr/n alternatives remain preserved; the selected example uses a noun, not a counter."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kyuu compared with source きゅう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "地球は大きな球です is a coherent introductory idealization, with full ちきゅうはおおきなきゅうです alignment. It does not assert a physically perfect mathematical Earth or demonstrate numeral-plus-counter usage; curriculum scope remains pending. Raw ctr/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"sphere; ball\",\"zh-TW\":\"球；球體\"}. Both translations render a large sphere. The English article and Chinese classifier are natural translation choices, not independently supplied source quantities."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "地球は大きな球です is a coherent introductory idealization, with full ちきゅうはおおきなきゅうです alignment. It does not assert a physically perfect mathematical Earth or demonstrate numeral-plus-counter usage; curriculum scope remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ちきゅうは おおきな きゅうです。 地球は大きな球です is a coherent introductory idealization, with full ちきゅうはおおきなきゅうです alignment. It does not assert a physically perfect mathematical Earth or demonstrate numeral-plus-counter usage; curriculum scope remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations render a large sphere. The English article and Chinese classifier are natural translation choices, not independently supplied source quantities."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations render a large sphere. The English article and Chinese classifier are natural translation choices, not independently supplied source quantities."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "地球は大きな球です is a coherent introductory idealization, with full ちきゅうはおおきなきゅうです alignment. It does not assert a physically perfect mathematical Earth or demonstrate numeral-plus-counter usage; curriculum scope remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%90%83-51933",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "球/きゅう separately denotes a ball or mathematical sphere, while Master 九 is nine. Raw ctr/n alternatives remain preserved; the selected example uses a noun, not a counter."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000346 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 地球は大きな球です is a coherent introductory idealization, with full ちきゅうはおおきなきゅうです alignment. It does not assert a physically perfect mathematical Earth or demonstrate numeral-plus-counter usage; curriculum scope remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000232",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 328,
      "selectionId": "V170S005D000232",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1230380",
      "sourceEntryId": "1230380",
      "japanese": "旧",
      "kana": "きゅう",
      "sourcePosEvidence": [
        "n",
        "pref"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "旧",
        "correctedKana": "",
        "romaji": "kyuu",
        "baseForm": "旧",
        "meanings": {
          "en": "former; old",
          "zh-TW": "舊的；以前的"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "旧校舎を見学しました。",
        "coreExampleKana": "きゅうこうしゃを けんがくしました。",
        "coreExampleTranslations": {
          "en": "We toured the former school building.",
          "zh-TW": "我們參觀了舊校舍。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1230380",
      "sourceEntryId": "1230380",
      "japanese": "旧",
      "kana": "きゅう",
      "sourcePosEvidence": [
        "n",
        "pref"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000232",
      "sourceId": "N4-SRC-005",
      "entryId": "1230380",
      "japanese": "旧",
      "kana": "きゅう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "pref"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000232",
      "romaji": "kyuu",
      "baseForm": "旧",
      "canonicalHeadword": "旧",
      "meanings": {
        "en": "former; old",
        "zh-TW": "舊的；以前的"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "旧校舎を見学しました。",
      "coreExampleKana": "きゅうこうしゃを けんがくしました。",
      "coreExampleTranslations": {
        "en": "We toured the former school building.",
        "zh-TW": "我們參觀了舊校舍。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "旧",
      "kana": "きゅう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000346"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000346",
        "japanese": "九",
        "kana": "きゅう",
        "pos": "N",
        "meanings": {
          "zh-TW": "九",
          "en": "nine"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000346"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "旧/きゅう has noun and prefix-like usage for former/old. Master 九 is a distinct homophone; Master 古い is semantically related but does not settle prefix versus adjective teaching. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "旧/きゅう has noun and prefix-like usage for former/old. Master 九 is a distinct homophone; Master 古い is semantically related but does not settle prefix versus adjective teaching."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kyuu compared with source きゅう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "旧校舎/きゅうこうしゃ demonstrates prefix plus following host, not standalone noun evidence. Full きゅうこうしゃをけんがくしました aligns. Prefix placement and curriculum remain pending. Raw n/pref evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"former; old\",\"zh-TW\":\"舊的；以前的\"}. Former school building and 舊校舍 preserve the selected sense. Neither the whole example nor prefix evidence supplies editorial acceptance or a new production morphology rule."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "旧校舎/きゅうこうしゃ demonstrates prefix plus following host, not standalone noun evidence. Full きゅうこうしゃをけんがくしました aligns. Prefix placement and curriculum remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: きゅうこうしゃを けんがくしました。 旧校舎/きゅうこうしゃ demonstrates prefix plus following host, not standalone noun evidence. Full きゅうこうしゃをけんがくしました aligns. Prefix placement and curriculum remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Former school building and 舊校舍 preserve the selected sense. Neither the whole example nor prefix evidence supplies editorial acceptance or a new production morphology rule."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Former school building and 舊校舍 preserve the selected sense. Neither the whole example nor prefix evidence supplies editorial acceptance or a new production morphology rule."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "旧校舎/きゅうこうしゃ demonstrates prefix plus following host, not standalone noun evidence. Full きゅうこうしゃをけんがくしました aligns. Prefix placement and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%97%A7-476522",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "旧/きゅう has noun and prefix-like usage for former/old. Master 九 is a distinct homophone; Master 古い is semantically related but does not settle prefix versus adjective teaching."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000346 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 旧校舎/きゅうこうしゃ demonstrates prefix plus following host, not standalone noun evidence. Full きゅうこうしゃをけんがくしました aligns. Prefix placement and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000054",
          "japanese": "古い",
          "kana": "ふるい",
          "pos": "A-i",
          "meanings": {
            "zh-TW": "舊的；老的",
            "en": "old"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 古い old is related to the prefix-like former/old sense of 旧. Source prefix versus adjective teaching and separate slot granularity remain pending.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ],
    "targetUsageEvidence": {
      "kind": "BOUND_PREFIX_IN_EXAMPLE",
      "sourceHeadword": "旧",
      "sourceKana": "きゅう",
      "sourcePos": "pref",
      "exampleJapaneseSegment": "旧校舎",
      "exampleKanaSegment": "きゅうこうしゃ",
      "standaloneEvidenceClaimed": false,
      "adjudicated": false,
      "dictionaryUrl": "https://kotobank.jp/word/%E6%97%A7-476522",
      "rationale": "The inspected 旧 entry explicitly describes prefix-like use before nouns. 旧校舎 is current prefix-plus-host usage and does not establish a standalone noun reading or a new production morphology rule; separate teaching placement remains pending."
    }
  },
  {
    "selectionId": "V170S005D000233",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 329,
      "selectionId": "V170S005D000233",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1231720",
      "sourceEntryId": "1231720",
      "japanese": "居間",
      "kana": "いま",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "居間",
        "correctedKana": "",
        "romaji": "ima",
        "baseForm": "居間",
        "meanings": {
          "en": "living room",
          "zh-TW": "客廳；起居室"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "家族は居間で話しています。",
        "coreExampleKana": "かぞくは いまで はなして います。",
        "coreExampleTranslations": {
          "en": "The family is talking in the living room.",
          "zh-TW": "家人正在客廳聊天。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1231720",
      "sourceEntryId": "1231720",
      "japanese": "居間",
      "kana": "いま",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000233",
      "sourceId": "N4-SRC-005",
      "entryId": "1231720",
      "japanese": "居間",
      "kana": "いま",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000233",
      "romaji": "ima",
      "baseForm": "居間",
      "canonicalHeadword": "居間",
      "meanings": {
        "en": "living room",
        "zh-TW": "客廳；起居室"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "家族は居間で話しています。",
      "coreExampleKana": "かぞくは いまで はなして います。",
      "coreExampleTranslations": {
        "en": "The family is talking in the living room.",
        "zh-TW": "家人正在客廳聊天。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "居間",
      "kana": "いま",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000232"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000232",
        "japanese": "今",
        "kana": "いま",
        "pos": "N",
        "meanings": {
          "zh-TW": "現在",
          "en": "now"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000232"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "居間/いま denotes the room where family members usually stay, unlike Master 今 now. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "居間/いま denotes the room where family members usually stay, unlike Master 今 now."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ima compared with source いま. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "家族は居間で話しています is a coherent room-location example; かぞくはいまではなしています aligns despite adjacent いま/で potentially resembling a temporal expression without kanji. Controlled POS/curriculum remains pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"living room\",\"zh-TW\":\"客廳；起居室\"}. Both translations preserve family conversation in a living room. The English collective family singular is compatible with unmarked Japanese number."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "家族は居間で話しています is a coherent room-location example; かぞくはいまではなしています aligns despite adjacent いま/で potentially resembling a temporal expression without kanji. Controlled POS/curriculum remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かぞくは いまで はなして います。 家族は居間で話しています is a coherent room-location example; かぞくはいまではなしています aligns despite adjacent いま/で potentially resembling a temporal expression without kanji. Controlled POS/curriculum remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve family conversation in a living room. The English collective family singular is compatible with unmarked Japanese number."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve family conversation in a living room. The English collective family singular is compatible with unmarked Japanese number."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "家族は居間で話しています is a coherent room-location example; かぞくはいまではなしています aligns despite adjacent いま/で potentially resembling a temporal expression without kanji. Controlled POS/curriculum remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%B1%85%E9%96%93-32187",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "居間/いま denotes the room where family members usually stay, unlike Master 今 now."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000232 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 家族は居間で話しています is a coherent room-location example; かぞくはいまではなしています aligns despite adjacent いま/で potentially resembling a temporal expression without kanji. Controlled POS/curriculum remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000234",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 330,
      "selectionId": "V170S005D000234",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1233320",
      "sourceEntryId": "1233320",
      "japanese": "京",
      "kana": "きょう",
      "sourcePosEvidence": [
        "n",
        "num"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "京",
        "correctedKana": "",
        "romaji": "kyou",
        "baseForm": "京",
        "meanings": {
          "en": "capital city",
          "zh-TW": "京；首都"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "昔の京について勉強しました。",
        "coreExampleKana": "むかしの きょうについて べんきょうしました。",
        "coreExampleTranslations": {
          "en": "We studied the old capital.",
          "zh-TW": "我們學習了古都。"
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
    "expectedSource": {
      "sourceRef": "Source005:1233320",
      "sourceEntryId": "1233320",
      "japanese": "京",
      "kana": "きょう",
      "sourcePosEvidence": [
        "n",
        "num"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000234",
      "sourceId": "N4-SRC-005",
      "entryId": "1233320",
      "japanese": "京",
      "kana": "きょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "num"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000234",
      "romaji": "kyou",
      "baseForm": "京",
      "canonicalHeadword": "京",
      "meanings": {
        "en": "capital city",
        "zh-TW": "京；首都"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "昔の京について勉強しました。",
      "coreExampleKana": "むかしの きょうについて べんきょうしました。",
      "coreExampleTranslations": {
        "en": "We studied the old capital.",
        "zh-TW": "我們學習了古都。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "京",
      "kana": "きょう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000101"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000101",
        "japanese": "今日",
        "kana": "きょう",
        "pos": "N",
        "meanings": {
          "zh-TW": "今天",
          "en": "today"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000101"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The separate 京/きょう entry supports imperial capital, especially Kyoto, and distinguishes numeric 10^16 usually read けい. Master 今日 today is unrelated; raw n/num source metadata is not a controlled decision. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "imperial capital (especially Kyoto)",
        "zh-TW": "帝都（尤指京都）"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "The separate 京/きょう entry supports imperial capital, especially Kyoto, and distinguishes numeric 10^16 usually read けい. Master 今日 today is unrelated; raw n/num source metadata is not a controlled decision."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kyou compared with source きょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "昔の京について勉強しました selects historical capital study, with むかしのきょうについてべんきょうしました alignment. The intended Kyoto/imperial context and curriculum placement remain pending; no numeric reading is substituted. Raw n/num evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"capital city\",\"zh-TW\":\"京；首都\"}. Current old-capital translations are plausible. Propose glosses imperial capital (especially Kyoto) / 帝都（尤指京都） to preserve the dictionary's selected historical specificity rather than implying every modern capital city."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "昔の京について勉強しました selects historical capital study, with むかしのきょうについてべんきょうしました alignment. The intended Kyoto/imperial context and curriculum placement remain pending; no numeric reading is substituted."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: むかしの きょうについて べんきょうしました。 昔の京について勉強しました selects historical capital study, with むかしのきょうについてべんきょうしました alignment. The intended Kyoto/imperial context and curriculum placement remain pending; no numeric reading is substituted."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current old-capital translations are plausible. Propose glosses imperial capital (especially Kyoto) / 帝都（尤指京都） to preserve the dictionary's selected historical specificity rather than implying every modern capital city."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current old-capital translations are plausible. Propose glosses imperial capital (especially Kyoto) / 帝都（尤指京都） to preserve the dictionary's selected historical specificity rather than implying every modern capital city."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "昔の京について勉強しました selects historical capital study, with むかしのきょうについてべんきょうしました alignment. The intended Kyoto/imperial context and curriculum placement remain pending; no numeric reading is substituted. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/%E4%BA%AC",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "The separate 京/きょう entry supports imperial capital, especially Kyoto, and distinguishes numeric 10^16 usually read けい. Master 今日 today is unrelated; raw n/num source metadata is not a controlled decision."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000101 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 昔の京について勉強しました selects historical capital study, with むかしのきょうについてべんきょうしました alignment. The intended Kyoto/imperial context and curriculum placement remain pending; no numeric reading is substituted. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000235",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 331,
      "selectionId": "V170S005D000235",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1234190",
      "sourceEntryId": "1234190",
      "japanese": "競走",
      "kana": "きょうそう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "競走",
        "correctedKana": "",
        "romaji": "kyousou",
        "baseForm": "競走",
        "meanings": {
          "en": "race; competition",
          "zh-TW": "賽跑；競賽"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "学校で競走がありました。",
        "coreExampleKana": "がっこうで きょうそうが ありました。",
        "coreExampleTranslations": {
          "en": "There was a race at school.",
          "zh-TW": "學校舉行了賽跑。"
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
    "expectedSource": {
      "sourceRef": "Source005:1234190",
      "sourceEntryId": "1234190",
      "japanese": "競走",
      "kana": "きょうそう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000235",
      "sourceId": "N4-SRC-005",
      "entryId": "1234190",
      "japanese": "競走",
      "kana": "きょうそう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000235",
      "romaji": "kyousou",
      "baseForm": "競走",
      "canonicalHeadword": "競走",
      "meanings": {
        "en": "race; competition",
        "zh-TW": "賽跑；競賽"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "学校で競走がありました。",
      "coreExampleKana": "がっこうで きょうそうが ありました。",
      "coreExampleTranslations": {
        "en": "There was a race at school.",
        "zh-TW": "學校舉行了賽跑。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "競走",
      "kana": "きょうそう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000762"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000762",
        "japanese": "競争",
        "kana": "きょうそう",
        "pos": "N",
        "meanings": {
          "zh-TW": "競爭；比賽",
          "en": "competition"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_DOMAIN_SENSES",
      "masterIds": [
        "V000762"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "競走/きょうそう denotes competing in speed over a distance, including running or vehicle races. Master 競争 competition is a related broader selected domain, not a universally identical or disjoint sense. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "race; racing",
        "zh-TW": "競速；賽跑"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "競走/きょうそう denotes competing in speed over a distance, including running or vehicle races. Master 競争 competition is a related broader selected domain, not a universally identical or disjoint sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kyousou compared with source きょうそう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "学校で競走がありました uses a race event noun; がっこうできょうそうがありました aligns. The Japanese does not explicitly name the racing mode, and related competition/race curriculum granularity remains pending. Raw n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"race; competition\",\"zh-TW\":\"賽跑；競賽\"}. English race is suitable; Chinese 賽跑 plausibly specializes the school context. Propose narrower lexical glosses race; racing / 競速；賽跑 instead of unqualified generic competition; example translations stay intact pending review."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "学校で競走がありました uses a race event noun; がっこうできょうそうがありました aligns. The Japanese does not explicitly name the racing mode, and related competition/race curriculum granularity remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: がっこうで きょうそうが ありました。 学校で競走がありました uses a race event noun; がっこうできょうそうがありました aligns. The Japanese does not explicitly name the racing mode, and related competition/race curriculum granularity remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English race is suitable; Chinese 賽跑 plausibly specializes the school context. Propose narrower lexical glosses race; racing / 競速；賽跑 instead of unqualified generic competition; example translations stay intact pending review."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English race is suitable; Chinese 賽跑 plausibly specializes the school context. Propose narrower lexical glosses race; racing / 競速；賽跑 instead of unqualified generic competition; example translations stay intact pending review."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "学校で競走がありました uses a race event noun; がっこうできょうそうがありました aligns. The Japanese does not explicitly name the racing mode, and related competition/race curriculum granularity remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%AB%B6%E8%B5%B0-478566",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "競走/きょうそう denotes competing in speed over a distance, including running or vehicle races. Master 競争 competition is a related broader selected domain, not a universally identical or disjoint sense."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000762 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 学校で競走がありました uses a race event noun; がっこうできょうそうがありました aligns. The Japanese does not explicitly name the racing mode, and related competition/race curriculum granularity remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000236",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 332,
      "selectionId": "V170S005D000236",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1235550",
      "sourceEntryId": "1235550",
      "japanese": "協会",
      "kana": "きょうかい",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "協会",
        "correctedKana": "",
        "romaji": "kyoukai",
        "baseForm": "協会",
        "meanings": {
          "en": "association; society",
          "zh-TW": "協會"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この協会は地域の活動を支えます。",
        "coreExampleKana": "この きょうかいは ちいきの かつどうを ささえます。",
        "coreExampleTranslations": {
          "en": "This association supports local activities.",
          "zh-TW": "這個協會支持地方活動。"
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
    "expectedSource": {
      "sourceRef": "Source005:1235550",
      "sourceEntryId": "1235550",
      "japanese": "協会",
      "kana": "きょうかい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000236",
      "sourceId": "N4-SRC-005",
      "entryId": "1235550",
      "japanese": "協会",
      "kana": "きょうかい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000236",
      "romaji": "kyoukai",
      "baseForm": "協会",
      "canonicalHeadword": "協会",
      "meanings": {
        "en": "association; society",
        "zh-TW": "協會"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "この協会は地域の活動を支えます。",
      "coreExampleKana": "この きょうかいは ちいきの かつどうを ささえます。",
      "coreExampleTranslations": {
        "en": "This association supports local activities.",
        "zh-TW": "這個協會支持地方活動。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "協会",
      "kana": "きょうかい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000761"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000761",
        "japanese": "教会",
        "kana": "きょうかい",
        "pos": "N",
        "meanings": {
          "zh-TW": "教會",
          "en": "church"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000761"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "JapanDict's JMdict-derived 協会/きょうかい entry ID 1235550 denotes an association or society, distinct from Master 教会 church. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "JapanDict's JMdict-derived 協会/きょうかい entry ID 1235550 denotes an association or society, distinct from Master 教会 church."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kyoukai compared with source きょうかい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この協会は地域の活動を支えます is coherent organizational-subject usage; このきょうかいはちいきのかつどうをささえます aligns. Social-organization curriculum and controlled POS remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"association; society\",\"zh-TW\":\"協會\"}. Both translations preserve supporting local activities. They are authored learning examples, not evidence about a named real association."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この協会は地域の活動を支えます is coherent organizational-subject usage; このきょうかいはちいきのかつどうをささえます aligns. Social-organization curriculum and controlled POS remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この きょうかいは ちいきの かつどうを ささえます。 この協会は地域の活動を支えます is coherent organizational-subject usage; このきょうかいはちいきのかつどうをささえます aligns. Social-organization curriculum and controlled POS remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve supporting local activities. They are authored learning examples, not evidence about a named real association."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve supporting local activities. They are authored learning examples, not evidence about a named real association."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この協会は地域の活動を支えます is coherent organizational-subject usage; このきょうかいはちいきのかつどうをささえます aligns. Social-organization curriculum and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/%E5%8D%94%E4%BC%9A",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "JapanDict's JMdict-derived 協会/きょうかい entry ID 1235550 denotes an association or society, distinct from Master 教会 church."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000761 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この協会は地域の活動を支えます is coherent organizational-subject usage; このきょうかいはちいきのかつどうをささえます aligns. Social-organization curriculum and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000237",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 333,
      "selectionId": "V170S005D000237",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1235870",
      "sourceEntryId": "1235870",
      "japanese": "卿",
      "kana": "きょう",
      "sourcePosEvidence": [
        "n",
        "suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "卿",
        "correctedKana": "",
        "romaji": "kyou",
        "baseForm": "卿",
        "meanings": {
          "en": "lord; nobleman",
          "zh-TW": "卿；貴族稱謂"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "歴史の本に卿という称号が出てきます。",
        "coreExampleKana": "れきしの ほんに きょうという しょうごうが でてきます。",
        "coreExampleTranslations": {
          "en": "The title 'lord' appears in the history book.",
          "zh-TW": "歷史書中出現了「卿」這個稱號。"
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
    "expectedSource": {
      "sourceRef": "Source005:1235870",
      "sourceEntryId": "1235870",
      "japanese": "卿",
      "kana": "きょう",
      "sourcePosEvidence": [
        "n",
        "suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000237",
      "sourceId": "N4-SRC-005",
      "entryId": "1235870",
      "japanese": "卿",
      "kana": "きょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000237",
      "romaji": "kyou",
      "baseForm": "卿",
      "canonicalHeadword": "卿",
      "meanings": {
        "en": "lord; nobleman",
        "zh-TW": "卿；貴族稱謂"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "歴史の本に卿という称号が出てきます。",
      "coreExampleKana": "れきしの ほんに きょうという しょうごうが でてきます。",
      "coreExampleTranslations": {
        "en": "The title 'lord' appears in the history book.",
        "zh-TW": "歷史書中出現了「卿」這個稱號。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "卿",
      "kana": "きょう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000101"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000101",
        "japanese": "今日",
        "kana": "きょう",
        "pos": "N",
        "meanings": {
          "zh-TW": "今天",
          "en": "today"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000101"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The 卿 page separately attests きょう as historical high officials and as a name-attached Sir/Lord title. The page-heading けい does not replace source きょう; Master 今日 today is distinct. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "high-ranking minister (historical); Sir/Lord (title suffix)",
        "zh-TW": "古代高官；爵位敬稱（後綴）"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "The 卿 page separately attests きょう as historical high officials and as a name-attached Sir/Lord title. The page-heading けい does not replace source きょう; Master 今日 today is distinct."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kyou compared with source きょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "歴史の本に卿という称号が出てきます mentions the word/title metalinguistically. れきしのほんにきょうというしょうごうがでてきます aligns, but quotation/mention does not demonstrate an ordinary named title suffix or every historical noun sense. Example/register placement remains deferred. Raw n/suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"lord; nobleman\",\"zh-TW\":\"卿；貴族稱謂\"}. Current lord/nobleman glosses blur distinct historical-office and title functions. Propose high-ranking minister (historical); Sir/Lord (title suffix) / 古代高官；爵位敬稱（後綴）. Existing title-mentioned translations remain unchanged and context-limited."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "歴史の本に卿という称号が出てきます mentions the word/title metalinguistically. れきしのほんにきょうというしょうごうがでてきます aligns, but quotation/mention does not demonstrate an ordinary named title suffix or every historical noun sense. Example/register placement remains deferred."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: れきしの ほんに きょうという しょうごうが でてきます。 歴史の本に卿という称号が出てきます mentions the word/title metalinguistically. れきしのほんにきょうというしょうごうがでてきます aligns, but quotation/mention does not demonstrate an ordinary named title suffix or every historical noun sense. Example/register placement remains deferred."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current lord/nobleman glosses blur distinct historical-office and title functions. Propose high-ranking minister (historical); Sir/Lord (title suffix) / 古代高官；爵位敬稱（後綴）. Existing title-mentioned translations remain unchanged and context-limited."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current lord/nobleman glosses blur distinct historical-office and title functions. Propose high-ranking minister (historical); Sir/Lord (title suffix) / 古代高官；爵位敬稱（後綴）. Existing title-mentioned translations remain unchanged and context-limited."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "歴史の本に卿という称号が出てきます mentions the word/title metalinguistically. れきしのほんにきょうというしょうごうがでてきます aligns, but quotation/mention does not demonstrate an ordinary named title suffix or every historical noun sense. Example/register placement remains deferred. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%8D%BF-52358",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "The 卿 page separately attests きょう as historical high officials and as a name-attached Sir/Lord title. The page-heading けい does not replace source きょう; Master 今日 today is distinct."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000101 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 歴史の本に卿という称号が出てきます mentions the word/title metalinguistically. れきしのほんにきょうというしょうごうがでてきます aligns, but quotation/mention does not demonstrate an ordinary named title suffix or every historical noun sense. Example/register placement remains deferred. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000238",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 334,
      "selectionId": "V170S005D000238",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1235950",
      "sourceEntryId": "1235950",
      "japanese": "境",
      "kana": "きょう",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "境",
        "correctedKana": "さかい",
        "romaji": "sakai",
        "baseForm": "境",
        "meanings": {
          "en": "boundary; border",
          "zh-TW": "境；邊界"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "国と国の境について調べます。",
        "coreExampleKana": "くにと くにの さかいについて しらべます。",
        "coreExampleTranslations": {
          "en": "We investigate the boundary between countries.",
          "zh-TW": "我們調查國與國的邊界。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review. Provisional contextual reading amendment: Use the standalone boundary reading in this sentence; do not generalize to compounds such as 境界. Dictionary evidence (2026-10-19): https://www.kanjipedia.jp/sakuin/doukunigi/items/0002556100 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1235950",
      "sourceEntryId": "1235950",
      "japanese": "境",
      "kana": "きょう",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000238",
      "sourceId": "N4-SRC-005",
      "entryId": "1235950",
      "japanese": "境",
      "kana": "きょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000238",
      "romaji": "sakai",
      "baseForm": "境",
      "canonicalHeadword": "境",
      "meanings": {
        "en": "boundary; border",
        "zh-TW": "境；邊界"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review. Provisional contextual reading amendment: Use the standalone boundary reading in this sentence; do not generalize to compounds such as 境界. Dictionary evidence (2026-10-19): https://www.kanjipedia.jp/sakuin/doukunigi/items/0002556100 Independent editorial review remains pending.",
      "coreExampleJapanese": "国と国の境について調べます。",
      "coreExampleKana": "くにと くにの さかいについて しらべます。",
      "coreExampleTranslations": {
        "en": "We investigate the boundary between countries.",
        "zh-TW": "我們調查國與國的邊界。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "さかい"
    },
    "expectedCollision": {
      "headword": "境",
      "kana": "さかい",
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
      "rationale": "境 separately attests さかい boundary and きょう in character/lexical uses. Retain original きょう and the pre-existing contextual さかい draft. Original-source Master 今日 is distinct; current さかい has no same-kana Master. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "境 separately attests さかい boundary and きょう in character/lexical uses. Retain original きょう and the pre-existing contextual さかい draft. Original-source Master 今日 is distinct; current さかい has no same-kana Master."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sakai matches pre-existing effective さかい, not retained original きょう. No new transliteration or source-reading change is applied."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "国と国の境について調べます selects a boundary with full くにとくにのさかいについてしらべます alignment. SOURCE_READING_CONFLICT stays pending; compare provisional 境界 for related boundary teaching without silently replacing the source. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"boundary; border\",\"zh-TW\":\"境；邊界\"}. Both translations preserve investigating borders between countries. We is inferred from an omitted Japanese subject; a real geopolitical investigation is not asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "国と国の境について調べます selects a boundary with full くにとくにのさかいについてしらべます alignment. SOURCE_READING_CONFLICT stays pending; compare provisional 境界 for related boundary teaching without silently replacing the source."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: くにと くにの さかいについて しらべます。 国と国の境について調べます selects a boundary with full くにとくにのさかいについてしらべます alignment. SOURCE_READING_CONFLICT stays pending; compare provisional 境界 for related boundary teaching without silently replacing the source."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve investigating borders between countries. We is inferred from an omitted Japanese subject; a real geopolitical investigation is not asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve investigating borders between countries. We is inferred from an omitted Japanese subject; a real geopolitical investigation is not asserted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "国と国の境について調べます selects a boundary with full くにとくにのさかいについてしらべます alignment. SOURCE_READING_CONFLICT stays pending; compare provisional 境界 for related boundary teaching without silently replacing the source. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%A2%83-52359",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "境 separately attests さかい boundary and きょう in character/lexical uses. Retain original きょう and the pre-existing contextual さかい draft. Original-source Master 今日 is distinct; current さかい has no same-kana Master."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current  identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 国と国の境について調べます selects a boundary with full くにとくにのさかいについてしらべます alignment. SOURCE_READING_CONFLICT stays pending; compare provisional 境界 for related boundary teaching without silently replacing the source. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000101",
          "japanese": "今日",
          "kana": "きょう",
          "pos": "N",
          "meanings": {
            "zh-TW": "今天",
            "en": "today"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original source きょう matches Master 今日 today, a different sense. Existing contextual さかい has no same-kana Master; source-kana comparison does not fabricate an effective-kana collision.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000239",
        "sourceSnapshot": {
          "slot": 335,
          "selectionId": "V170S005D000239",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1235960",
          "sourceEntryId": "1235960",
          "japanese": "境界",
          "kana": "きょうかい",
          "sourcePosEvidence": [
            "n"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "境界",
            "correctedKana": "",
            "romaji": "kyoukai",
            "baseForm": "境界",
            "meanings": {
              "en": "boundary; border",
              "zh-TW": "邊界；界線"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "二つの町の境界を確認します。",
            "coreExampleKana": "ふたつの まちの きょうかいを かくにんします。",
            "coreExampleTranslations": {
              "en": "We check the boundary between the two towns.",
              "zh-TW": "我們確認兩個城鎮的邊界。"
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
        "rationale": "境/さかい and 境界/きょうかい share selected boundary semantics; preserve pending source-reading evidence and adjudicate register/scope/teaching linkage.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000239",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 335,
      "selectionId": "V170S005D000239",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1235960",
      "sourceEntryId": "1235960",
      "japanese": "境界",
      "kana": "きょうかい",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "境界",
        "correctedKana": "",
        "romaji": "kyoukai",
        "baseForm": "境界",
        "meanings": {
          "en": "boundary; border",
          "zh-TW": "邊界；界線"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "二つの町の境界を確認します。",
        "coreExampleKana": "ふたつの まちの きょうかいを かくにんします。",
        "coreExampleTranslations": {
          "en": "We check the boundary between the two towns.",
          "zh-TW": "我們確認兩個城鎮的邊界。"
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
    "expectedSource": {
      "sourceRef": "Source005:1235960",
      "sourceEntryId": "1235960",
      "japanese": "境界",
      "kana": "きょうかい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000239",
      "sourceId": "N4-SRC-005",
      "entryId": "1235960",
      "japanese": "境界",
      "kana": "きょうかい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000239",
      "romaji": "kyoukai",
      "baseForm": "境界",
      "canonicalHeadword": "境界",
      "meanings": {
        "en": "boundary; border",
        "zh-TW": "邊界；界線"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "二つの町の境界を確認します。",
      "coreExampleKana": "ふたつの まちの きょうかいを かくにんします。",
      "coreExampleTranslations": {
        "en": "We check the boundary between the two towns.",
        "zh-TW": "我們確認兩個城鎮的邊界。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "境界",
      "kana": "きょうかい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000761"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000761",
        "japanese": "教会",
        "kana": "きょうかい",
        "pos": "N",
        "meanings": {
          "zh-TW": "教會",
          "en": "church"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000761"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The separate 境界/きょうかい subentry denotes a land or conceptual boundary; prominent きょうがい subentries concern circumstances or mental states. Master 教会 church is distinct, and provisional 境/さかい is related. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "The separate 境界/きょうかい subentry denotes a land or conceptual boundary; prominent きょうがい subentries concern circumstances or mental states. Master 教会 church is distinct, and provisional 境/さかい is related."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kyoukai compared with source きょうかい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "二つの町の境界を確認します is a coherent town-boundary example; ふたつのまちのきょうかいをかくにんします aligns. Different readings and boundary-family curriculum remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"boundary; border\",\"zh-TW\":\"邊界；界線\"}. Both translations preserve checking the boundary between two towns. The English definite article and we are contextual translation choices."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "二つの町の境界を確認します is a coherent town-boundary example; ふたつのまちのきょうかいをかくにんします aligns. Different readings and boundary-family curriculum remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ふたつの まちの きょうかいを かくにんします。 二つの町の境界を確認します is a coherent town-boundary example; ふたつのまちのきょうかいをかくにんします aligns. Different readings and boundary-family curriculum remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve checking the boundary between two towns. The English definite article and we are contextual translation choices."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve checking the boundary between two towns. The English definite article and we are contextual translation choices."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "二つの町の境界を確認します is a coherent town-boundary example; ふたつのまちのきょうかいをかくにんします aligns. Different readings and boundary-family curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%A2%83%E7%95%8C-52452",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "The separate 境界/きょうかい subentry denotes a land or conceptual boundary; prominent きょうがい subentries concern circumstances or mental states. Master 教会 church is distinct, and provisional 境/さかい is related."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000761 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 二つの町の境界を確認します is a coherent town-boundary example; ふたつのまちのきょうかいをかくにんします aligns. Different readings and boundary-family curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000238",
        "sourceSnapshot": {
          "slot": 334,
          "selectionId": "V170S005D000238",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1235950",
          "sourceEntryId": "1235950",
          "japanese": "境",
          "kana": "きょう",
          "sourcePosEvidence": [
            "n"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "境",
            "correctedKana": "さかい",
            "romaji": "sakai",
            "baseForm": "境",
            "meanings": {
              "en": "boundary; border",
              "zh-TW": "境；邊界"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "国と国の境について調べます。",
            "coreExampleKana": "くにと くにの さかいについて しらべます。",
            "coreExampleTranslations": {
              "en": "We investigate the boundary between countries.",
              "zh-TW": "我們調查國與國的邊界。"
            },
            "reviewerId": "",
            "reviewDate": "",
            "reviewEvidence": "",
            "exampleReviewEvidence": "",
            "draftReviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review. Provisional contextual reading amendment: Use the standalone boundary reading in this sentence; do not generalize to compounds such as 境界. Dictionary evidence (2026-10-19): https://www.kanjipedia.jp/sakuin/doukunigi/items/0002556100 Independent editorial review remains pending.",
            "reviewerApproved": false,
            "coreExampleReviewed": false
          },
          "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
          "eligibleForPromotion": false
        },
        "linguisticRisks": [
          "SOURCE_READING_CONFLICT"
        ],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "境/さかい and 境界/きょうかい share selected boundary semantics; preserve pending source-reading evidence and adjudicate register/scope/teaching linkage.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000240",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 336,
      "selectionId": "V170S005D000240",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1236070",
      "sourceEntryId": "1236070",
      "japanese": "勁い",
      "kana": "つよい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "勁い",
        "correctedKana": "",
        "romaji": "tsuyoi",
        "baseForm": "勁い",
        "meanings": {
          "en": "strong; powerful",
          "zh-TW": "強壯的；強大的"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "勁い風が吹いています。",
        "coreExampleKana": "つよい かぜが ふいて います。",
        "coreExampleTranslations": {
          "en": "A strong wind is blowing.",
          "zh-TW": "強風吹拂著。"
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
    "expectedSource": {
      "sourceRef": "Source005:1236070",
      "sourceEntryId": "1236070",
      "japanese": "勁い",
      "kana": "つよい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000240",
      "sourceId": "N4-SRC-005",
      "entryId": "1236070",
      "japanese": "勁い",
      "kana": "つよい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000240",
      "romaji": "tsuyoi",
      "baseForm": "勁い",
      "canonicalHeadword": "勁い",
      "meanings": {
        "en": "strong; powerful",
        "zh-TW": "強壯的；強大的"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "勁い風が吹いています。",
      "coreExampleKana": "つよい かぜが ふいて います。",
      "coreExampleTranslations": {
        "en": "A strong wind is blowing.",
        "zh-TW": "強風吹拂著。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "勁い",
      "kana": "つよい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000445"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000445",
        "japanese": "強い",
        "kana": "つよい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "強的",
          "en": "strong"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000445"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "JapanDict's JMdict-derived exact 勁い entry ID 1236070 attests つよい/strong and marks the form sK search-only. The selected strong-wind sense overlaps Master 強い, without claiming every 勁/強 spelling universally interchangeable or invalid. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "JapanDict's JMdict-derived exact 勁い entry ID 1236070 attests つよい/strong and marks the form sK search-only. The selected strong-wind sense overlaps Master 強い, without claiming every 勁/強 spelling universally interchangeable or invalid."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tsuyoi compared with source つよい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "勁い風が吹いています is interpretable but displays a search-only form in ordinary text; つよいかぜがふいています aligns. Source glyph and editorial display/reconciliation decisions remain intact. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"strong; powerful\",\"zh-TW\":\"強壯的；強大的\"}. Both translations preserve strong wind blowing. No external JLPT label, new content flag closure or human review is inferred from mirror metadata."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "勁い風が吹いています is interpretable but displays a search-only form in ordinary text; つよいかぜがふいています aligns. Source glyph and editorial display/reconciliation decisions remain intact."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: つよい かぜが ふいて います。 勁い風が吹いています is interpretable but displays a search-only form in ordinary text; つよいかぜがふいています aligns. Source glyph and editorial display/reconciliation decisions remain intact."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve strong wind blowing. No external JLPT label, new content flag closure or human review is inferred from mirror metadata."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve strong wind blowing. No external JLPT label, new content flag closure or human review is inferred from mirror metadata."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "勁い風が吹いています is interpretable but displays a search-only form in ordinary text; つよいかぜがふいています aligns. Source glyph and editorial display/reconciliation decisions remain intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/%E5%8B%81%E3%81%84",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "JapanDict's JMdict-derived exact 勁い entry ID 1236070 attests つよい/strong and marks the form sK search-only. The selected strong-wind sense overlaps Master 強い, without claiming every 勁/強 spelling universally interchangeable or invalid."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000445 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK indicates a lookup key rather than regular entry display; it does not declare all such forms invalid or contradict bounded publisher sense attestation."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 勁い風が吹いています is interpretable but displays a search-only form in ordinary text; つよいかぜがふいています aligns. Source glyph and editorial display/reconciliation decisions remain intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1236070",
      "sourceForm": "勁い",
      "sourceKana": "つよい",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/%E5%8B%81%E3%81%84",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000241",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 337,
      "selectionId": "V170S005D000241",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1236420",
      "sourceEntryId": "1236420",
      "japanese": "強壮",
      "kana": "きょうそう",
      "sourcePosEvidence": [
        "adj-na",
        "adj-no",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "強壮",
        "correctedKana": "",
        "romaji": "kyousou",
        "baseForm": "強壮",
        "meanings": {
          "en": "robustness; vigor",
          "zh-TW": "強健；強壯"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "強壮な体を維持したいです。",
        "coreExampleKana": "きょうそうな からだを いじしたいです。",
        "coreExampleTranslations": {
          "en": "I want to maintain a robust body.",
          "zh-TW": "我想維持強健的身體。"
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
    "expectedSource": {
      "sourceRef": "Source005:1236420",
      "sourceEntryId": "1236420",
      "japanese": "強壮",
      "kana": "きょうそう",
      "sourcePosEvidence": [
        "adj-na",
        "adj-no",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000241",
      "sourceId": "N4-SRC-005",
      "entryId": "1236420",
      "japanese": "強壮",
      "kana": "きょうそう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "adj-no",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000241",
      "romaji": "kyousou",
      "baseForm": "強壮",
      "canonicalHeadword": "強壮",
      "meanings": {
        "en": "robustness; vigor",
        "zh-TW": "強健；強壯"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "強壮な体を維持したいです。",
      "coreExampleKana": "きょうそうな からだを いじしたいです。",
      "coreExampleTranslations": {
        "en": "I want to maintain a robust body.",
        "zh-TW": "我想維持強健的身體。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "強壮",
      "kana": "きょうそう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000762"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000762",
        "japanese": "競争",
        "kana": "きょうそう",
        "pos": "N",
        "meanings": {
          "zh-TW": "競爭；比賽",
          "en": "competition"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000762"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "強壮/きょうそう attests bodily robustness/vigor with noun/na-adjectival usage, distinct from Master 競争 competition. Master 強い is related in strength semantics but does not settle lexical/curriculum granularity. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "強壮/きょうそう attests bodily robustness/vigor with noun/na-adjectival usage, distinct from Master 競争 competition. Master 強い is related in strength semantics but does not settle lexical/curriculum granularity."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kyousou compared with source きょうそう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "強壮な体を維持したいです selects a robust body with a na modifier; きょうそうなからだをいじしたいです aligns. Formal register and controlled POS remain pending. Raw adj-na/adj-no/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"robustness; vigor\",\"zh-TW\":\"強健；強壯\"}. Both translations preserve wanting to maintain bodily robustness. First-person desire is a contextual interpretation of the Japanese omitted subject."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "強壮な体を維持したいです selects a robust body with a na modifier; きょうそうなからだをいじしたいです aligns. Formal register and controlled POS remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: きょうそうな からだを いじしたいです。 強壮な体を維持したいです selects a robust body with a na modifier; きょうそうなからだをいじしたいです aligns. Formal register and controlled POS remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve wanting to maintain bodily robustness. First-person desire is a contextual interpretation of the Japanese omitted subject."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve wanting to maintain bodily robustness. First-person desire is a contextual interpretation of the Japanese omitted subject."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "強壮な体を維持したいです selects a robust body with a na modifier; きょうそうなからだをいじしたいです aligns. Formal register and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BC%B7%E5%A3%AE-478568",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "強壮/きょうそう attests bodily robustness/vigor with noun/na-adjectival usage, distinct from Master 競争 competition. Master 強い is related in strength semantics but does not settle lexical/curriculum granularity."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000762 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 強壮な体を維持したいです selects a robust body with a na modifier; きょうそうなからだをいじしたいです aligns. Formal register and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000445",
          "japanese": "強い",
          "kana": "つよい",
          "pos": "A-i",
          "meanings": {
            "zh-TW": "強的",
            "en": "strong"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 強い strong is related to bodily robustness 強壮, with different lexical/grammatical scope. Curriculum-family linkage and register remain pending.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000242",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 338,
      "selectionId": "V170S005D000242",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1236450",
      "sourceEntryId": "1236450",
      "japanese": "強大",
      "kana": "きょうだい",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "強大",
        "correctedKana": "",
        "romaji": "kyoudai",
        "baseForm": "強大",
        "meanings": {
          "en": "powerful; mighty",
          "zh-TW": "強大的；龐大的"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "強大な力を持っています。",
        "coreExampleKana": "きょうだいな ちからを もって います。",
        "coreExampleTranslations": {
          "en": "It has tremendous power.",
          "zh-TW": "它具有強大的力量。"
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
    "expectedSource": {
      "sourceRef": "Source005:1236450",
      "sourceEntryId": "1236450",
      "japanese": "強大",
      "kana": "きょうだい",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000242",
      "sourceId": "N4-SRC-005",
      "entryId": "1236450",
      "japanese": "強大",
      "kana": "きょうだい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000242",
      "romaji": "kyoudai",
      "baseForm": "強大",
      "canonicalHeadword": "強大",
      "meanings": {
        "en": "powerful; mighty",
        "zh-TW": "強大的；龐大的"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "強大な力を持っています。",
      "coreExampleKana": "きょうだいな ちからを もって います。",
      "coreExampleTranslations": {
        "en": "It has tremendous power.",
        "zh-TW": "它具有強大的力量。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "強大",
      "kana": "きょうだい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000358"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000358",
        "japanese": "兄弟",
        "kana": "きょうだい",
        "pos": "N",
        "meanings": {
          "zh-TW": "兄弟姊妹",
          "en": "siblings"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000358"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "強大/きょうだい attests strong and large in scale or power, distinct from Master 兄弟 siblings. Master 力 power/strength is semantically related but differs in lexical function. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "強大/きょうだい attests strong and large in scale or power, distinct from Master 兄弟 siblings. Master 力 power/strength is semantically related but differs in lexical function."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kyoudai compared with source きょうだい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "強大な力を持っています selects a powerful-force expression; きょうだいなちからをもっています aligns. Subject identity, register and curriculum remain pending. Raw adj-na/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"powerful; mighty\",\"zh-TW\":\"強大的；龐大的\"}. Tremendous power and 強大的力量 preserve magnitude/strength. English It and Chinese 它 supply an unexpressed nonhuman subject; suitability depends on context and is an AI judgment."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "強大な力を持っています selects a powerful-force expression; きょうだいなちからをもっています aligns. Subject identity, register and curriculum remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: きょうだいな ちからを もって います。 強大な力を持っています selects a powerful-force expression; きょうだいなちからをもっています aligns. Subject identity, register and curriculum remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Tremendous power and 強大的力量 preserve magnitude/strength. English It and Chinese 它 supply an unexpressed nonhuman subject; suitability depends on context and is an AI judgment."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Tremendous power and 強大的力量 preserve magnitude/strength. English It and Chinese 它 supply an unexpressed nonhuman subject; suitability depends on context and is an AI judgment."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "強大な力を持っています selects a powerful-force expression; きょうだいなちからをもっています aligns. Subject identity, register and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BC%B7%E5%A4%A7-478621",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "強大/きょうだい attests strong and large in scale or power, distinct from Master 兄弟 siblings. Master 力 power/strength is semantically related but differs in lexical function."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000358 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 強大な力を持っています selects a powerful-force expression; きょうだいなちからをもっています aligns. Subject identity, register and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000948",
          "japanese": "力",
          "kana": "ちから",
          "pos": "N",
          "meanings": {
            "zh-TW": "力量",
            "en": "strength; power"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 力 power/strength is the related noun used with the 強大 modifier; different readings and grammatical roles do not settle separate curricular treatment.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000243",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 339,
      "selectionId": "V170S005D000243",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1236900",
      "sourceEntryId": "1236900",
      "japanese": "訓える",
      "kana": "おしえる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "訓える",
        "correctedKana": "",
        "romaji": "oshieru",
        "baseForm": "訓える",
        "meanings": {
          "en": "to teach; instruct",
          "zh-TW": "教導；告知"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "子どもに礼儀を訓えることは大切です。",
        "coreExampleKana": "こどもに れいぎを おしえることは たいせつです。",
        "coreExampleTranslations": {
          "en": "It is important to teach children manners.",
          "zh-TW": "教導孩子禮貌很重要。"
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
    "expectedSource": {
      "sourceRef": "Source005:1236900",
      "sourceEntryId": "1236900",
      "japanese": "訓える",
      "kana": "おしえる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000243",
      "sourceId": "N4-SRC-005",
      "entryId": "1236900",
      "japanese": "訓える",
      "kana": "おしえる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000243",
      "romaji": "oshieru",
      "baseForm": "訓える",
      "canonicalHeadword": "訓える",
      "meanings": {
        "en": "to teach; instruct",
        "zh-TW": "教導；告知"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "子どもに礼儀を訓えることは大切です。",
      "coreExampleKana": "こどもに れいぎを おしえることは たいせつです。",
      "coreExampleTranslations": {
        "en": "It is important to teach children manners.",
        "zh-TW": "教導孩子禮貌很重要。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "訓える",
      "kana": "おしえる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000131"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000131",
        "japanese": "教える",
        "kana": "おしえる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "教；告訴",
          "en": "teach; tell"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000131"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "漢字ペディア explicitly permits 訓える under 教える's admonish/instruct sense; manners instruction overlaps selected Master 教える. JapanDict ID 1236900 additionally marks exact 訓える as sK search-only; these are bounded form/sense observations. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "漢字ペディア explicitly permits 訓える under 教える's admonish/instruct sense; manners instruction overlaps selected Master 教える. JapanDict ID 1236900 additionally marks exact 訓える as sK search-only; these are bounded form/sense observations."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "oshieru compared with source おしえる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "子どもに礼儀を訓えることは大切です selects instruction in manners; こどもにれいぎをおしえることはたいせつです aligns. Retain source form; its normal teaching display and broader tell/inform gloss remain editorial questions. Raw v1/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to teach; instruct\",\"zh-TW\":\"教導；告知\"}. Both translations preserve the importance of teaching children manners. Do not generalize the publisher's sense-specific variant note to every 教える use."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "子どもに礼儀を訓えることは大切です selects instruction in manners; こどもにれいぎをおしえることはたいせつです aligns. Retain source form; its normal teaching display and broader tell/inform gloss remain editorial questions."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こどもに れいぎを おしえることは たいせつです。 子どもに礼儀を訓えることは大切です selects instruction in manners; こどもにれいぎをおしえることはたいせつです aligns. Retain source form; its normal teaching display and broader tell/inform gloss remain editorial questions."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve the importance of teaching children manners. Do not generalize the publisher's sense-specific variant note to every 教える use."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve the importance of teaching children manners. Do not generalize the publisher's sense-specific variant note to every 教える use."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "子どもに礼儀を訓えることは大切です selects instruction in manners; こどもにれいぎをおしえることはたいせつです aligns. Retain source form; its normal teaching display and broader tell/inform gloss remain editorial questions. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kotoba/0001522600",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-24",
        "summary": "漢字ペディア explicitly permits 訓える under 教える's admonish/instruct sense; manners instruction overlaps selected Master 教える. JapanDict ID 1236900 additionally marks exact 訓える as sK search-only; these are bounded form/sense observations."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/%E8%A8%93%E3%81%88%E3%82%8B",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Exact 訓える form has source entry ID 1236900 and sK metadata; publisher sense-specific attestation is preserved separately."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000131 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK indicates a lookup key rather than regular entry display; it does not declare all such forms invalid or contradict bounded publisher sense attestation."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 子どもに礼儀を訓えることは大切です selects instruction in manners; こどもにれいぎをおしえることはたいせつです aligns. Retain source form; its normal teaching display and broader tell/inform gloss remain editorial questions. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1236900",
      "sourceForm": "訓える",
      "sourceKana": "おしえる",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/%E8%A8%93%E3%81%88%E3%82%8B",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000244",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 340,
      "selectionId": "V170S005D000244",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1238190",
      "sourceEntryId": "1238190",
      "japanese": "興す",
      "kana": "おこす",
      "sourcePosEvidence": [
        "v5s",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "興す",
        "correctedKana": "",
        "romaji": "okosu",
        "baseForm": "興す",
        "meanings": {
          "en": "to establish; revive",
          "zh-TW": "興起；創辦"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "地域に新しい産業を興す計画です。",
        "coreExampleKana": "ちいきに あたらしい さんぎょうを おこす けいかくです。",
        "coreExampleTranslations": {
          "en": "The plan is to establish a new local industry.",
          "zh-TW": "計畫在地方創辦新產業。"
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
    "expectedSource": {
      "sourceRef": "Source005:1238190",
      "sourceEntryId": "1238190",
      "japanese": "興す",
      "kana": "おこす",
      "sourcePosEvidence": [
        "v5s",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000244",
      "sourceId": "N4-SRC-005",
      "entryId": "1238190",
      "japanese": "興す",
      "kana": "おこす",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5s",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000244",
      "romaji": "okosu",
      "baseForm": "興す",
      "canonicalHeadword": "興す",
      "meanings": {
        "en": "to establish; revive",
        "zh-TW": "興起；創辦"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "地域に新しい産業を興す計画です。",
      "coreExampleKana": "ちいきに あたらしい さんぎょうを おこす けいかくです。",
      "coreExampleTranslations": {
        "en": "The plan is to establish a new local industry.",
        "zh-TW": "計畫在地方創辦新產業。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "興す",
      "kana": "おこす",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000678"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000678",
        "japanese": "起こす",
        "kana": "おこす",
        "pos": "V1",
        "meanings": {
          "zh-TW": "叫醒；引起",
          "en": "wake someone; cause"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_POLYSEMOUS_SENSES",
      "masterIds": [
        "V000678"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "興す/おこす separately attests reviving or establishing activity and explicitly relates to 起こす. Master 起こす includes cause/wake; the selected new-industry sense needs related-polysemy adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "興す/おこす separately attests reviving or establishing activity and explicitly relates to 起こす. Master 起こす includes cause/wake; the selected new-industry sense needs related-polysemy adjudication."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "okosu compared with source おこす. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "地域に新しい産業を興す計画です selects establishing local industry, with ちいきにあたらしいさんぎょうをおこすけいかくです alignment. Compare provisional 興業 enterprise/industry promotion; curriculum/slot decisions remain pending. Raw v5s/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to establish; revive\",\"zh-TW\":\"興起；創辦\"}. Both translations preserve a plan to establish local industry. No actual project, actor or automatically interchangeable waking sense is inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "地域に新しい産業を興す計画です selects establishing local industry, with ちいきにあたらしいさんぎょうをおこすけいかくです alignment. Compare provisional 興業 enterprise/industry promotion; curriculum/slot decisions remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ちいきに あたらしい さんぎょうを おこす けいかくです。 地域に新しい産業を興す計画です selects establishing local industry, with ちいきにあたらしいさんぎょうをおこすけいかくです alignment. Compare provisional 興業 enterprise/industry promotion; curriculum/slot decisions remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve a plan to establish local industry. No actual project, actor or automatically interchangeable waking sense is inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve a plan to establish local industry. No actual project, actor or automatically interchangeable waking sense is inferred."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "地域に新しい産業を興す計画です selects establishing local industry, with ちいきにあたらしいさんぎょうをおこすけいかくです alignment. Compare provisional 興業 enterprise/industry promotion; curriculum/slot decisions remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%88%88%E3%81%99-452016",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "興す/おこす separately attests reviving or establishing activity and explicitly relates to 起こす. Master 起こす includes cause/wake; the selected new-industry sense needs related-polysemy adjudication."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000678 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 地域に新しい産業を興す計画です selects establishing local industry, with ちいきにあたらしいさんぎょうをおこすけいかくです alignment. Compare provisional 興業 enterprise/industry promotion; curriculum/slot decisions remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000245",
        "sourceSnapshot": {
          "slot": 341,
          "selectionId": "V170S005D000245",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1238240",
          "sourceEntryId": "1238240",
          "japanese": "興業",
          "kana": "こうぎょう",
          "sourcePosEvidence": [
            "n",
            "vs"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "興業",
            "correctedKana": "",
            "romaji": "kougyou",
            "baseForm": "興業",
            "meanings": {
              "en": "starting an enterprise; promoting industry",
              "zh-TW": "興辦事業；振興產業"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "興業の歴史を調べました。",
            "coreExampleKana": "こうぎょうの れきしを しらべました。",
            "coreExampleTranslations": {
              "en": "I researched the history of industrial development.",
              "zh-TW": "我研究了產業發展的歷史。"
            },
            "reviewerId": "",
            "reviewDate": "",
            "reviewEvidence": "",
            "exampleReviewEvidence": "",
            "draftReviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review. Provisional sense amendment: Select the primary enterprise/industry sense for this draft and align both translations. The dictionary also attests historical performance usage corresponding to 興行; it is not declared invalid. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E8%88%88%E6%A5%AD-494694 Independent editorial review remains pending.",
            "reviewerApproved": false,
            "coreExampleReviewed": false
          },
          "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
          "eligibleForPromotion": false
        },
        "linguisticRisks": [
          "MEANING_REQUIRES_REVIEW"
        ],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "興す establishing/reviving and 興業 starting enterprises/promoting industry are related word families. Selected grammatical roles and curriculum granularity remain unadjudicated.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000245",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 341,
      "selectionId": "V170S005D000245",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1238240",
      "sourceEntryId": "1238240",
      "japanese": "興業",
      "kana": "こうぎょう",
      "sourcePosEvidence": [
        "n",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "興業",
        "correctedKana": "",
        "romaji": "kougyou",
        "baseForm": "興業",
        "meanings": {
          "en": "starting an enterprise; promoting industry",
          "zh-TW": "興辦事業；振興產業"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "興業の歴史を調べました。",
        "coreExampleKana": "こうぎょうの れきしを しらべました。",
        "coreExampleTranslations": {
          "en": "I researched the history of industrial development.",
          "zh-TW": "我研究了產業發展的歷史。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review. Provisional sense amendment: Select the primary enterprise/industry sense for this draft and align both translations. The dictionary also attests historical performance usage corresponding to 興行; it is not declared invalid. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E8%88%88%E6%A5%AD-494694 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1238240",
      "sourceEntryId": "1238240",
      "japanese": "興業",
      "kana": "こうぎょう",
      "sourcePosEvidence": [
        "n",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000245",
      "sourceId": "N4-SRC-005",
      "entryId": "1238240",
      "japanese": "興業",
      "kana": "こうぎょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000245",
      "romaji": "kougyou",
      "baseForm": "興業",
      "canonicalHeadword": "興業",
      "meanings": {
        "en": "starting an enterprise; promoting industry",
        "zh-TW": "興辦事業；振興產業"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review. Provisional sense amendment: Select the primary enterprise/industry sense for this draft and align both translations. The dictionary also attests historical performance usage corresponding to 興行; it is not declared invalid. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E8%88%88%E6%A5%AD-494694 Independent editorial review remains pending.",
      "coreExampleJapanese": "興業の歴史を調べました。",
      "coreExampleKana": "こうぎょうの れきしを しらべました。",
      "coreExampleTranslations": {
        "en": "I researched the history of industrial development.",
        "zh-TW": "我研究了產業發展的歷史。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "MEANING_REQUIRES_REVIEW"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "興業",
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
      "rationale": "興業 primarily attests starting enterprises or promoting industry, while 精選 also attests historical 興行 performance usage. Current Master 工業 manufacturing is related in industry domain, not automatically identical to either selected sense. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "PREEXISTING_SENSE_AMENDMENT_FULL_ENTRY_DEFERRAL",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "興業 primarily attests starting enterprises or promoting industry, while 精選 also attests historical 興行 performance usage. Current Master 工業 manufacturing is related in industry domain, not automatically identical to either selected sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kougyou compared with source こうぎょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "興業の歴史を調べました and こうぎょうのれきしをしらべました align. The current enterprise/industry interpretation is a pre-existing provisional sense amendment; the bare example does not independently settle which historical sense is intended. MEANING_REQUIRES_REVIEW remains pending. Raw n/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"starting an enterprise; promoting industry\",\"zh-TW\":\"興辦事業；振興產業\"}. Retain both pre-amendment entertainment/show-business wording and current industry wording in amendment evidence. Neither historical performance evidence nor current translations supply editorial acceptance, source invalidation or a newly applied correction."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "興業の歴史を調べました and こうぎょうのれきしをしらべました align. The current enterprise/industry interpretation is a pre-existing provisional sense amendment; the bare example does not independently settle which historical sense is intended. MEANING_REQUIRES_REVIEW remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こうぎょうの れきしを しらべました。 興業の歴史を調べました and こうぎょうのれきしをしらべました align. The current enterprise/industry interpretation is a pre-existing provisional sense amendment; the bare example does not independently settle which historical sense is intended. MEANING_REQUIRES_REVIEW remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Retain both pre-amendment entertainment/show-business wording and current industry wording in amendment evidence. Neither historical performance evidence nor current translations supply editorial acceptance, source invalidation or a newly applied correction."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Retain both pre-amendment entertainment/show-business wording and current industry wording in amendment evidence. Neither historical performance evidence nor current translations supply editorial acceptance, source invalidation or a newly applied correction."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "興業の歴史を調べました and こうぎょうのれきしをしらべました align. The current enterprise/industry interpretation is a pre-existing provisional sense amendment; the bare example does not independently settle which historical sense is intended. MEANING_REQUIRES_REVIEW remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%88%88%E6%A5%AD-494694",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "興業 primarily attests starting enterprises or promoting industry, while 精選 also attests historical 興行 performance usage. Current Master 工業 manufacturing is related in industry domain, not automatically identical to either selected sense."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000796 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 興業の歴史を調べました and こうぎょうのれきしをしらべました align. The current enterprise/industry interpretation is a pre-existing provisional sense amendment; the bare example does not independently settle which historical sense is intended. MEANING_REQUIRES_REVIEW remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: MEANING_REQUIRES_REVIEW. AI evidence does not close them."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000244",
        "sourceSnapshot": {
          "slot": 340,
          "selectionId": "V170S005D000244",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1238190",
          "sourceEntryId": "1238190",
          "japanese": "興す",
          "kana": "おこす",
          "sourcePosEvidence": [
            "v5s",
            "vt"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "興す",
            "correctedKana": "",
            "romaji": "okosu",
            "baseForm": "興す",
            "meanings": {
              "en": "to establish; revive",
              "zh-TW": "興起；創辦"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "地域に新しい産業を興す計画です。",
            "coreExampleKana": "ちいきに あたらしい さんぎょうを おこす けいかくです。",
            "coreExampleTranslations": {
              "en": "The plan is to establish a new local industry.",
              "zh-TW": "計畫在地方創辦新產業。"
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
        "rationale": "興す establishing/reviving and 興業 starting enterprises/promoting industry are related word families. Selected grammatical roles and curriculum granularity remain unadjudicated.",
        "adjudicated": false
      },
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
        "rationale": "Current selected 興業 enterprise/industry and 興行 public entertainment differ, but historical 興業 performance use is attested. Preserve both source/sense histories without claiming universal disjointness or automatic duplication.",
        "adjudicated": false
      }
    ],
    "expectedSenseAmendment": {
      "selectionId": "V170S005D000245",
      "headword": "興業",
      "kana": "こうぎょう",
      "romaji": "kougyou",
      "sourceMeanings": {
        "en": "entertainment industry; show business",
        "zh-TW": "娛樂事業；演藝業"
      },
      "meanings": {
        "en": "starting an enterprise; promoting industry",
        "zh-TW": "興辦事業；振興產業"
      },
      "exampleJapanese": "興業の歴史を調べました。",
      "exampleKana": "こうぎょうの れきしを しらべました。",
      "sourceTranslations": {
        "en": "I researched the history of show business.",
        "zh-TW": "我研究了演藝業的歷史。"
      },
      "translations": {
        "en": "I researched the history of industrial development.",
        "zh-TW": "我研究了產業發展的歷史。"
      },
      "citation": {
        "url": "https://kotobank.jp/word/%E8%88%88%E6%A5%AD-494694",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "accessedOn": "2026-10-19"
      },
      "rationale": "Select the primary enterprise/industry sense for this draft and align both translations. The dictionary also attests historical performance usage corresponding to 興行; it is not declared invalid.",
      "status": "PROVISIONAL_AMENDMENT_PENDING_REVIEW",
      "reviewerApproved": false,
      "eligibleForPromotion": false
    }
  },
  {
    "selectionId": "V170S005D000246",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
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
    "expectedSource": {
      "sourceRef": "Source005:1238260",
      "sourceEntryId": "1238260",
      "japanese": "興行",
      "kana": "こうぎょう",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000246",
      "sourceId": "N4-SRC-005",
      "entryId": "1238260",
      "japanese": "興行",
      "kana": "こうぎょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000246",
      "romaji": "kougyou",
      "baseForm": "興行",
      "canonicalHeadword": "興行",
      "meanings": {
        "en": "performance; public entertainment",
        "zh-TW": "演出；公演"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "今夜の興行は人気があります。",
      "coreExampleKana": "こんやの こうぎょうは にんきが あります。",
      "coreExampleTranslations": {
        "en": "Tonight's performance is popular.",
        "zh-TW": "今晚的演出很受歡迎。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "興行",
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
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000796"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "興行/こうぎょう denotes staging paid public entertainment and also has historical founding/ceremonial senses. Master 工業 manufacturing differs in the selected entertainment sense; provisional 興業 has historically overlapping usage. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "興行/こうぎょう denotes staging paid public entertainment and also has historical founding/ceremonial senses. Master 工業 manufacturing differs in the selected entertainment sense; provisional 興業 has historically overlapping usage."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kougyou compared with source こうぎょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "今夜の興行は人気があります selects tonight's performance/event, with こんやのこうぎょうはにんきがあります alignment. Historical sense overlap and separate-slot/register treatment remain pending. Raw n/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"performance; public entertainment\",\"zh-TW\":\"演出；公演\"}. Both translations preserve popularity of tonight's event. They are example translations, not a report of a real advertised performance."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "今夜の興行は人気があります selects tonight's performance/event, with こんやのこうぎょうはにんきがあります alignment. Historical sense overlap and separate-slot/register treatment remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こんやの こうぎょうは にんきが あります。 今夜の興行は人気があります selects tonight's performance/event, with こんやのこうぎょうはにんきがあります alignment. Historical sense overlap and separate-slot/register treatment remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve popularity of tonight's event. They are example translations, not a report of a real advertised performance."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve popularity of tonight's event. They are example translations, not a report of a real advertised performance."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "今夜の興行は人気があります selects tonight's performance/event, with こんやのこうぎょうはにんきがあります alignment. Historical sense overlap and separate-slot/register treatment remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%88%88%E8%A1%8C-61732",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "興行/こうぎょう denotes staging paid public entertainment and also has historical founding/ceremonial senses. Master 工業 manufacturing differs in the selected entertainment sense; provisional 興業 has historically overlapping usage."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000796 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 今夜の興行は人気があります selects tonight's performance/event, with こんやのこうぎょうはにんきがあります alignment. Historical sense overlap and separate-slot/register treatment remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000245",
        "sourceSnapshot": {
          "slot": 341,
          "selectionId": "V170S005D000245",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1238240",
          "sourceEntryId": "1238240",
          "japanese": "興業",
          "kana": "こうぎょう",
          "sourcePosEvidence": [
            "n",
            "vs"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "興業",
            "correctedKana": "",
            "romaji": "kougyou",
            "baseForm": "興業",
            "meanings": {
              "en": "starting an enterprise; promoting industry",
              "zh-TW": "興辦事業；振興產業"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "興業の歴史を調べました。",
            "coreExampleKana": "こうぎょうの れきしを しらべました。",
            "coreExampleTranslations": {
              "en": "I researched the history of industrial development.",
              "zh-TW": "我研究了產業發展的歷史。"
            },
            "reviewerId": "",
            "reviewDate": "",
            "reviewEvidence": "",
            "exampleReviewEvidence": "",
            "draftReviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review. Provisional sense amendment: Select the primary enterprise/industry sense for this draft and align both translations. The dictionary also attests historical performance usage corresponding to 興行; it is not declared invalid. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E8%88%88%E6%A5%AD-494694 Independent editorial review remains pending.",
            "reviewerApproved": false,
            "coreExampleReviewed": false
          },
          "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
          "eligibleForPromotion": false
        },
        "linguisticRisks": [
          "MEANING_REQUIRES_REVIEW"
        ],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "Current selected 興業 enterprise/industry and 興行 public entertainment differ, but historical 興業 performance use is attested. Preserve both source/sense histories without claiming universal disjointness or automatic duplication.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000247",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 343,
      "selectionId": "V170S005D000247",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1238460",
      "sourceEntryId": "1238460",
      "japanese": "蕎麦",
      "kana": "そば",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "蕎麦",
        "correctedKana": "",
        "romaji": "soba",
        "baseForm": "蕎麦",
        "meanings": {
          "en": "buckwheat noodles; buckwheat",
          "zh-TW": "蕎麥；蕎麥麵"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "昼ご飯に蕎麦を食べました。",
        "coreExampleKana": "ひるごはんに そばを たべました。",
        "coreExampleTranslations": {
          "en": "I ate soba noodles for lunch.",
          "zh-TW": "我午餐吃了蕎麥麵。"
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
    "expectedSource": {
      "sourceRef": "Source005:1238460",
      "sourceEntryId": "1238460",
      "japanese": "蕎麦",
      "kana": "そば",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000247",
      "sourceId": "N4-SRC-005",
      "entryId": "1238460",
      "japanese": "蕎麦",
      "kana": "そば",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000247",
      "romaji": "soba",
      "baseForm": "蕎麦",
      "canonicalHeadword": "蕎麦",
      "meanings": {
        "en": "buckwheat noodles; buckwheat",
        "zh-TW": "蕎麥；蕎麥麵"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "昼ご飯に蕎麦を食べました。",
      "coreExampleKana": "ひるごはんに そばを たべました。",
      "coreExampleTranslations": {
        "en": "I ate soba noodles for lunch.",
        "zh-TW": "我午餐吃了蕎麥麵。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "蕎麦",
      "kana": "そば",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000415"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000415",
        "japanese": "側",
        "kana": "そば",
        "pos": "N",
        "meanings": {
          "zh-TW": "旁邊；附近",
          "en": "side; nearby"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000415"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "蕎麦/そば separately denotes buckwheat and buckwheat noodles, distinct from Master 側 nearby. Other compound noodle uses do not replace the selected standalone food reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "蕎麦/そば separately denotes buckwheat and buckwheat noodles, distinct from Master 側 nearby. Other compound noodle uses do not replace the selected standalone food reading."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "soba compared with source そば. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "昼ご飯に蕎麦を食べました selects noodles in an ordinary lunch context; ひるごはんにそばをたべました aligns. Food/curriculum and controlled POS remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"buckwheat noodles; buckwheat\",\"zh-TW\":\"蕎麥；蕎麥麵\"}. Both translations plausibly specify soba noodles for lunch. The Japanese could refer to buckwheat food more generally, so the culinary interpretation remains contextual."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "昼ご飯に蕎麦を食べました selects noodles in an ordinary lunch context; ひるごはんにそばをたべました aligns. Food/curriculum and controlled POS remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ひるごはんに そばを たべました。 昼ご飯に蕎麦を食べました selects noodles in an ordinary lunch context; ひるごはんにそばをたべました aligns. Food/curriculum and controlled POS remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations plausibly specify soba noodles for lunch. The Japanese could refer to buckwheat food more generally, so the culinary interpretation remains contextual."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations plausibly specify soba noodles for lunch. The Japanese could refer to buckwheat food more generally, so the culinary interpretation remains contextual."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "昼ご飯に蕎麦を食べました selects noodles in an ordinary lunch context; ひるごはんにそばをたべました aligns. Food/curriculum and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%95%8E%E9%BA%A6-555033",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "蕎麦/そば separately denotes buckwheat and buckwheat noodles, distinct from Master 側 nearby. Other compound noodle uses do not replace the selected standalone food reading."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000415 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 昼ご飯に蕎麦を食べました selects noodles in an ordinary lunch context; ひるごはんにそばをたべました aligns. Food/curriculum and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000248",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 344,
      "selectionId": "V170S005D000248",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1238570",
      "sourceEntryId": "1238570",
      "japanese": "鏡台",
      "kana": "きょうだい",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "鏡台",
        "correctedKana": "",
        "romaji": "kyoudai",
        "baseForm": "鏡台",
        "meanings": {
          "en": "dressing table; vanity",
          "zh-TW": "梳妝台"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "鏡台の上に小さな箱があります。",
        "coreExampleKana": "きょうだいの うえに ちいさな はこが あります。",
        "coreExampleTranslations": {
          "en": "There is a small box on the dressing table.",
          "zh-TW": "梳妝台上有個小盒子。"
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
    "expectedSource": {
      "sourceRef": "Source005:1238570",
      "sourceEntryId": "1238570",
      "japanese": "鏡台",
      "kana": "きょうだい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000248",
      "sourceId": "N4-SRC-005",
      "entryId": "1238570",
      "japanese": "鏡台",
      "kana": "きょうだい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000248",
      "romaji": "kyoudai",
      "baseForm": "鏡台",
      "canonicalHeadword": "鏡台",
      "meanings": {
        "en": "dressing table; vanity",
        "zh-TW": "梳妝台"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "鏡台の上に小さな箱があります。",
      "coreExampleKana": "きょうだいの うえに ちいさな はこが あります。",
      "coreExampleTranslations": {
        "en": "There is a small box on the dressing table.",
        "zh-TW": "梳妝台上有個小盒子。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "鏡台",
      "kana": "きょうだい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000358"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000358",
        "japanese": "兄弟",
        "kana": "きょうだい",
        "pos": "N",
        "meanings": {
          "zh-TW": "兄弟姊妹",
          "en": "siblings"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000358"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "鏡台/きょうだい attests a mirror stand or dressing table, unlike Master 兄弟 siblings. Its separate かがみだい reading does not replace source きょうだい. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "鏡台/きょうだい attests a mirror stand or dressing table, unlike Master 兄弟 siblings. Its separate かがみだい reading does not replace source きょうだい."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kyoudai compared with source きょうだい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "鏡台の上に小さな箱があります is coherent furniture-location usage; きょうだいのうえにちいさなはこがあります aligns. Furniture/curriculum and controlled POS remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"dressing table; vanity\",\"zh-TW\":\"梳妝台\"}. Both translations preserve a small box on a dressing table. English a and Chinese 個 select natural indefiniteness/classifier wording without an explicit source count."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "鏡台の上に小さな箱があります is coherent furniture-location usage; きょうだいのうえにちいさなはこがあります aligns. Furniture/curriculum and controlled POS remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: きょうだいの うえに ちいさな はこが あります。 鏡台の上に小さな箱があります is coherent furniture-location usage; きょうだいのうえにちいさなはこがあります aligns. Furniture/curriculum and controlled POS remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve a small box on a dressing table. English a and Chinese 個 select natural indefiniteness/classifier wording without an explicit source count."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve a small box on a dressing table. English a and Chinese 個 select natural indefiniteness/classifier wording without an explicit source count."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "鏡台の上に小さな箱があります is coherent furniture-location usage; きょうだいのうえにちいさなはこがあります aligns. Furniture/curriculum and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%8F%A1%E5%8F%B0-52869",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "鏡台/きょうだい attests a mirror stand or dressing table, unlike Master 兄弟 siblings. Its separate かがみだい reading does not replace source きょうだい."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000358 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 鏡台の上に小さな箱があります is coherent furniture-location usage; きょうだいのうえにちいさなはこがあります aligns. Furniture/curriculum and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000249",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 345,
      "selectionId": "V170S005D000249",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1238680",
      "sourceEntryId": "1238680",
      "japanese": "愕く",
      "kana": "おどろく",
      "sourcePosEvidence": [
        "v5k",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "愕く",
        "correctedKana": "",
        "romaji": "odoroku",
        "baseForm": "愕く",
        "meanings": {
          "en": "to be astonished",
          "zh-TW": "驚訝；吃驚"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "結果を聞いて愕く人が多かったです。",
        "coreExampleKana": "けっかを きいて おどろく ひとが おおかったです。",
        "coreExampleTranslations": {
          "en": "Many people were surprised by the result.",
          "zh-TW": "許多人聽到結果後很驚訝。"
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
    "expectedSource": {
      "sourceRef": "Source005:1238680",
      "sourceEntryId": "1238680",
      "japanese": "愕く",
      "kana": "おどろく",
      "sourcePosEvidence": [
        "v5k",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000249",
      "sourceId": "N4-SRC-005",
      "entryId": "1238680",
      "japanese": "愕く",
      "kana": "おどろく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5k",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000249",
      "romaji": "odoroku",
      "baseForm": "愕く",
      "canonicalHeadword": "愕く",
      "meanings": {
        "en": "to be astonished",
        "zh-TW": "驚訝；吃驚"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "結果を聞いて愕く人が多かったです。",
      "coreExampleKana": "けっかを きいて おどろく ひとが おおかったです。",
      "coreExampleTranslations": {
        "en": "Many people were surprised by the result.",
        "zh-TW": "許多人聽到結果後很驚訝。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "愕く",
      "kana": "おどろく",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000692"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000692",
        "japanese": "驚く",
        "kana": "おどろく",
        "pos": "V1",
        "meanings": {
          "zh-TW": "吃驚；驚訝",
          "en": "be surprised"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000692"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "驚く／愕く／駭く explicitly attests おどろく for surprise or astonishment. The selected surprised-at-result sense overlaps Master 驚く V000692. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "驚く／愕く／駭く explicitly attests おどろく for surprise or astonishment. The selected surprised-at-result sense overlaps Master 驚く V000692."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "odoroku compared with source おどろく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "結果を聞いて愕く人が多かったです is coherent as many people being surprised on hearing a result; けっかをきいておどろくひとがおおかったです aligns. Source spelling remains intact. Raw v5k/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to be astonished\",\"zh-TW\":\"驚訝；吃驚\"}. Both translations preserve many people surprised at the result. No universal equivalence across historical waking/awareness senses is inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "結果を聞いて愕く人が多かったです is coherent as many people being surprised on hearing a result; けっかをきいておどろくひとがおおかったです aligns. Source spelling remains intact."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: けっかを きいて おどろく ひとが おおかったです。 結果を聞いて愕く人が多かったです is coherent as many people being surprised on hearing a result; けっかをきいておどろくひとがおおかったです aligns. Source spelling remains intact."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve many people surprised at the result. No universal equivalence across historical waking/awareness senses is inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve many people surprised at the result. No universal equivalence across historical waking/awareness senses is inferred."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "結果を聞いて愕く人が多かったです is coherent as many people being surprised on hearing a result; けっかをきいておどろくひとがおおかったです aligns. Source spelling remains intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%A9%9A%E3%81%8F-453583",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "驚く／愕く／駭く explicitly attests おどろく for surprise or astonishment. The selected surprised-at-result sense overlaps Master 驚く V000692."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000692 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 結果を聞いて愕く人が多かったです is coherent as many people being surprised on hearing a result; けっかをきいておどろくひとがおおかったです aligns. Source spelling remains intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000250",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 346,
      "selectionId": "V170S005D000250",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1238840",
      "sourceEntryId": "1238840",
      "japanese": "仰有る",
      "kana": "おっしゃる",
      "sourcePosEvidence": [
        "v5aru",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "仰有る",
        "correctedKana": "",
        "romaji": "ossharu",
        "baseForm": "仰有る",
        "meanings": {
          "en": "to say (honorific)",
          "zh-TW": "說（尊敬語）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "先生が仰有ることをよく聞きます。",
        "coreExampleKana": "せんせいが おっしゃることを よく ききます。",
        "coreExampleTranslations": {
          "en": "I listen carefully to what the teacher says.",
          "zh-TW": "我仔細聽老師說的話。"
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
    "expectedSource": {
      "sourceRef": "Source005:1238840",
      "sourceEntryId": "1238840",
      "japanese": "仰有る",
      "kana": "おっしゃる",
      "sourcePosEvidence": [
        "v5aru",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000250",
      "sourceId": "N4-SRC-005",
      "entryId": "1238840",
      "japanese": "仰有る",
      "kana": "おっしゃる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5aru",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000250",
      "romaji": "ossharu",
      "baseForm": "仰有る",
      "canonicalHeadword": "仰有る",
      "meanings": {
        "en": "to say (honorific)",
        "zh-TW": "說（尊敬語）"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "先生が仰有ることをよく聞きます。",
      "coreExampleKana": "せんせいが おっしゃることを よく ききます。",
      "coreExampleTranslations": {
        "en": "I listen carefully to what the teacher says.",
        "zh-TW": "我仔細聽老師說的話。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "仰有る",
      "kana": "おっしゃる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000685"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000685",
        "japanese": "おっしゃる",
        "kana": "おっしゃる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "說（尊敬語）",
          "en": "say (honorific)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000685"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "仰る／仰有る explicitly attests おっしゃる as honorific say, overlapping selected Master おっしゃる. Raw v5aru evidence is retained and does not authorize an additional conjugation rule. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "仰る／仰有る explicitly attests おっしゃる as honorific say, overlapping selected Master おっしゃる. Raw v5aru evidence is retained and does not authorize an additional conjugation rule."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ossharu compared with source おっしゃる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "先生が仰有ることをよく聞きます uses teacher speech in a relative clause; せんせいがおっしゃることをよくききます aligns. Written form and honorific teaching remain editorial matters. Raw v5aru/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to say (honorific)\",\"zh-TW\":\"說（尊敬語）\"}. Both translations preserve attentive listening to a teacher's words. First-person listener and careful interpretation of よく are contextual AI judgments."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "先生が仰有ることをよく聞きます uses teacher speech in a relative clause; せんせいがおっしゃることをよくききます aligns. Written form and honorific teaching remain editorial matters."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: せんせいが おっしゃることを よく ききます。 先生が仰有ることをよく聞きます uses teacher speech in a relative clause; せんせいがおっしゃることをよくききます aligns. Written form and honorific teaching remain editorial matters."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve attentive listening to a teacher's words. First-person listener and careful interpretation of よく are contextual AI judgments."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve attentive listening to a teacher's words. First-person listener and careful interpretation of よく are contextual AI judgments."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "先生が仰有ることをよく聞きます uses teacher speech in a relative clause; せんせいがおっしゃることをよくききます aligns. Written form and honorific teaching remain editorial matters. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%BB%B0%E3%82%8B-453078",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "仰る／仰有る explicitly attests おっしゃる as honorific say, overlapping selected Master おっしゃる. Raw v5aru evidence is retained and does not authorize an additional conjugation rule."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000685 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 先生が仰有ることをよく聞きます uses teacher speech in a relative clause; せんせいがおっしゃることをよくききます aligns. Written form and honorific teaching remain editorial matters. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000251",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 347,
      "selectionId": "V170S005D000251",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1240820",
      "sourceEntryId": "1240820",
      "japanese": "努める",
      "kana": "つとめる",
      "sourcePosEvidence": [
        "v1",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "努める",
        "correctedKana": "",
        "romaji": "tsutomeru",
        "baseForm": "努める",
        "meanings": {
          "en": "to endeavor; strive",
          "zh-TW": "努力；盡力"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "安全を守るように努めるつもりです。",
        "coreExampleKana": "あんぜんを まもるように つとめる つもりです。",
        "coreExampleTranslations": {
          "en": "I intend to strive to maintain safety.",
          "zh-TW": "我打算努力維護安全。"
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
    "expectedSource": {
      "sourceRef": "Source005:1240820",
      "sourceEntryId": "1240820",
      "japanese": "努める",
      "kana": "つとめる",
      "sourcePosEvidence": [
        "v1",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000251",
      "sourceId": "N4-SRC-005",
      "entryId": "1240820",
      "japanese": "努める",
      "kana": "つとめる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000251",
      "romaji": "tsutomeru",
      "baseForm": "努める",
      "canonicalHeadword": "努める",
      "meanings": {
        "en": "to endeavor; strive",
        "zh-TW": "努力；盡力"
      },
      "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
      "coreExampleJapanese": "安全を守るように努めるつもりです。",
      "coreExampleKana": "あんぜんを まもるように つとめる つもりです。",
      "coreExampleTranslations": {
        "en": "I intend to strive to maintain safety.",
        "zh-TW": "我打算努力維護安全。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "努める",
      "kana": "つとめる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000444"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000444",
        "japanese": "勤める",
        "kana": "つとめる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "任職；工作",
          "en": "work for; be employed"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000444"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "努める/つとめる denotes making an effort or striving, whereas selected Master 勤める means working for or being employed. Related work/effort language does not prove universal disjointness or identical employment senses. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "努める/つとめる denotes making an effort or striving, whereas selected Master 勤める means working for or being employed. Related work/effort language does not prove universal disjointness or identical employment senses."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tsutomeru compared with source つとめる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "安全を守るように努めるつもりです selects intended effort toward maintaining safety; あんぜんをまもるようにつとめるつもりです aligns. Lexical-family curriculum and controlled POS remain pending. Raw v1/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to endeavor; strive\",\"zh-TW\":\"努力；盡力\"}. Both translations preserve intention and striving to maintain safety. No particular safety policy, employer or actor is asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "安全を守るように努めるつもりです selects intended effort toward maintaining safety; あんぜんをまもるようにつとめるつもりです aligns. Lexical-family curriculum and controlled POS remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あんぜんを まもるように つとめる つもりです。 安全を守るように努めるつもりです selects intended effort toward maintaining safety; あんぜんをまもるようにつとめるつもりです aligns. Lexical-family curriculum and controlled POS remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve intention and striving to maintain safety. No particular safety policy, employer or actor is asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve intention and striving to maintain safety. No particular safety policy, employer or actor is asserted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "安全を守るように努めるつもりです selects intended effort toward maintaining safety; あんぜんをまもるようにつとめるつもりです aligns. Lexical-family curriculum and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%8A%AA%E3%82%81%E3%82%8B-572055",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "努める/つとめる denotes making an effort or striving, whereas selected Master 勤める means working for or being employed. Related work/effort language does not prove universal disjointness or identical employment senses."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000444 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 安全を守るように努めるつもりです selects intended effort toward maintaining safety; あんぜんをまもるようにつとめるつもりです aligns. Lexical-family curriculum and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000252",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 348,
      "selectionId": "V170S005D000252",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1242970",
      "sourceEntryId": "1242970",
      "japanese": "金持",
      "kana": "かねもち",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "金持",
        "correctedKana": "",
        "romaji": "kanemochi",
        "baseForm": "金持",
        "meanings": {
          "en": "wealthy person",
          "zh-TW": "有錢人"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "彼は金持ですが質素に暮らしています。",
        "coreExampleKana": "かれは かねもちですが しっそに くらして います。",
        "coreExampleTranslations": {
          "en": "He is wealthy but lives simply.",
          "zh-TW": "他雖然有錢，生活卻很樸素。"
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
      "sourceRef": "Source005:1242970",
      "sourceEntryId": "1242970",
      "japanese": "金持",
      "kana": "かねもち",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000252",
      "sourceId": "N4-SRC-005",
      "entryId": "1242970",
      "japanese": "金持",
      "kana": "かねもち",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000252",
      "romaji": "kanemochi",
      "baseForm": "金持",
      "canonicalHeadword": "金持",
      "meanings": {
        "en": "wealthy person",
        "zh-TW": "有錢人"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "彼は金持ですが質素に暮らしています。",
      "coreExampleKana": "かれは かねもちですが しっそに くらして います。",
      "coreExampleTranslations": {
        "en": "He is wealthy but lives simply.",
        "zh-TW": "他雖然有錢，生活卻很樸素。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "金持",
      "kana": "かねもち",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000727"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000727",
        "japanese": "金持ち",
        "kana": "かねもち",
        "pos": "N",
        "meanings": {
          "zh-TW": "有錢人",
          "en": "rich person"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000727"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "金持（ち）/かねもち explicitly permits the source okurigana form and denotes wealth or a wealthy person. The selected wealthy-person sense overlaps Master 金持ち V000727. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "金持（ち）/かねもち explicitly permits the source okurigana form and denotes wealth or a wealthy person. The selected wealthy-person sense overlaps Master 金持ち V000727."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kanemochi compared with source かねもち. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "彼は金持ですが質素に暮らしています contrasts wealth with simple living; かれはかねもちですがしっそにくらしています aligns. Source spelling is preserved, not normalized by this assessment. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"wealthy person\",\"zh-TW\":\"有錢人\"}. Both translations preserve a man being wealthy while living simply. No separate wealth noun slot is established by omitted okurigana."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼は金持ですが質素に暮らしています contrasts wealth with simple living; かれはかねもちですがしっそにくらしています aligns. Source spelling is preserved, not normalized by this assessment."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かれは かねもちですが しっそに くらして います。 彼は金持ですが質素に暮らしています contrasts wealth with simple living; かれはかねもちですがしっそにくらしています aligns. Source spelling is preserved, not normalized by this assessment."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve a man being wealthy while living simply. No separate wealth noun slot is established by omitted okurigana."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve a man being wealthy while living simply. No separate wealth noun slot is established by omitted okurigana."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "彼は金持ですが質素に暮らしています contrasts wealth with simple living; かれはかねもちですがしっそにくらしています aligns. Source spelling is preserved, not normalized by this assessment. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%87%91%E6%8C%81-465442",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "金持（ち）/かねもち explicitly permits the source okurigana form and denotes wealth or a wealthy person. The selected wealthy-person sense overlaps Master 金持ち V000727."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000727 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 彼は金持ですが質素に暮らしています contrasts wealth with simple living; かれはかねもちですがしっそにくらしています aligns. Source spelling is preserved, not normalized by this assessment. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000253",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 349,
      "selectionId": "V170S005D000253",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1243600",
      "sourceEntryId": "1243600",
      "japanese": "９つ",
      "kana": "ここのつ",
      "sourcePosEvidence": [
        "n",
        "num"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "９つ",
        "correctedKana": "",
        "romaji": "kokonotsu",
        "baseForm": "９つ",
        "meanings": {
          "en": "nine things",
          "zh-TW": "九個"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "りんごを９つ買いました。",
        "coreExampleKana": "りんごを ここのつ かいました。",
        "coreExampleTranslations": {
          "en": "I bought nine apples.",
          "zh-TW": "我買了九顆蘋果。"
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
      "sourceRef": "Source005:1243600",
      "sourceEntryId": "1243600",
      "japanese": "９つ",
      "kana": "ここのつ",
      "sourcePosEvidence": [
        "n",
        "num"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000253",
      "sourceId": "N4-SRC-005",
      "entryId": "1243600",
      "japanese": "９つ",
      "kana": "ここのつ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "num"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000253",
      "romaji": "kokonotsu",
      "baseForm": "９つ",
      "canonicalHeadword": "９つ",
      "meanings": {
        "en": "nine things",
        "zh-TW": "九個"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "りんごを９つ買いました。",
      "coreExampleKana": "りんごを ここのつ かいました。",
      "coreExampleTranslations": {
        "en": "I bought nine apples.",
        "zh-TW": "我買了九顆蘋果。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "9つ",
      "kana": "ここのつ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000557"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000557",
        "japanese": "九つ",
        "kana": "ここのつ",
        "pos": "N",
        "meanings": {
          "zh-TW": "九個",
          "en": "nine things"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000557"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "九つ/ここのつ attests nine items; source ９つ uses a full-width digit for the selected same quantity. Master 九つ V000557 already covers it; numeric-notation equivalence here is an AI source/form comparison, not a new normalization rule. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "九つ/ここのつ attests nine items; source ９つ uses a full-width digit for the selected same quantity. Master 九つ V000557 already covers it; numeric-notation equivalence here is an AI source/form comparison, not a new normalization rule."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kokonotsu compared with source ここのつ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "りんごを９つ買いました and りんごをここのつかいました align for nine apples. Preserve the original full-width glyph; item counting is distinct from date/day readings. Raw n/num evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"nine things\",\"zh-TW\":\"九個\"}. Both translations preserve nine apples. Chinese 顆 is an appropriate apple classifier, without changing the Japanese generic-item counter."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "りんごを９つ買いました and りんごをここのつかいました align for nine apples. Preserve the original full-width glyph; item counting is distinct from date/day readings."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: りんごを ここのつ かいました。 りんごを９つ買いました and りんごをここのつかいました align for nine apples. Preserve the original full-width glyph; item counting is distinct from date/day readings."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve nine apples. Chinese 顆 is an appropriate apple classifier, without changing the Japanese generic-item counter."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve nine apples. Chinese 顆 is an appropriate apple classifier, without changing the Japanese generic-item counter."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "りんごを９つ買いました and りんごをここのつかいました align for nine apples. Preserve the original full-width glyph; item counting is distinct from date/day readings. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%B9%9D%E3%81%A4-500406",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "九つ/ここのつ attests nine items; source ９つ uses a full-width digit for the selected same quantity. Master 九つ V000557 already covers it; numeric-notation equivalence here is an AI source/form comparison, not a new normalization rule."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000557 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: りんごを９つ買いました and りんごをここのつかいました align for nine apples. Preserve the original full-width glyph; item counting is distinct from date/day readings. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000254",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 350,
      "selectionId": "V170S005D000254",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1243850",
      "sourceEntryId": "1243850",
      "japanese": "９日",
      "kana": "ここのか",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "９日",
        "correctedKana": "",
        "romaji": "kokonoka",
        "baseForm": "９日",
        "meanings": {
          "en": "ninth day; nine days",
          "zh-TW": "九日；九號"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "９日は学校が休みです。",
        "coreExampleKana": "ここのかは がっこうが やすみです。",
        "coreExampleTranslations": {
          "en": "School is closed on the ninth.",
          "zh-TW": "九號學校放假。"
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
      "sourceRef": "Source005:1243850",
      "sourceEntryId": "1243850",
      "japanese": "９日",
      "kana": "ここのか",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000254",
      "sourceId": "N4-SRC-005",
      "entryId": "1243850",
      "japanese": "９日",
      "kana": "ここのか",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000254",
      "romaji": "kokonoka",
      "baseForm": "９日",
      "canonicalHeadword": "９日",
      "meanings": {
        "en": "ninth day; nine days",
        "zh-TW": "九日；九號"
      },
      "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
      "coreExampleJapanese": "９日は学校が休みです。",
      "coreExampleKana": "ここのかは がっこうが やすみです。",
      "coreExampleTranslations": {
        "en": "School is closed on the ninth.",
        "zh-TW": "九號學校放假。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "9日",
      "kana": "ここのか",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000349"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000349",
        "japanese": "九日",
        "kana": "ここのか",
        "pos": "N",
        "meanings": {
          "zh-TW": "九日；九號",
          "en": "nine days; ninth day of month"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000349"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "九日/ここのか separately attests a nine-day duration and the ninth calendar day. Source full-width ９日 selects the same identity as Master 九日 V000349; exact digit/kanji notation comparison is an AI judgment. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "九日/ここのか separately attests a nine-day duration and the ninth calendar day. Source full-width ９日 selects the same identity as Master 九日 V000349; exact digit/kanji notation comparison is an AI judgment."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kokonoka compared with source ここのか. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "９日は学校が休みです selects the ninth day of the month; ここのかはがっこうがやすみです aligns. Keep the full-width source glyph and distinguish date use from a nine-day duration. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"ninth day; nine days\",\"zh-TW\":\"九日；九號\"}. Both translations preserve school being off on the ninth. They do not claim a nine-day closure or identify a real school/calendar date."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "９日は学校が休みです selects the ninth day of the month; ここのかはがっこうがやすみです aligns. Keep the full-width source glyph and distinguish date use from a nine-day duration."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ここのかは がっこうが やすみです。 ９日は学校が休みです selects the ninth day of the month; ここのかはがっこうがやすみです aligns. Keep the full-width source glyph and distinguish date use from a nine-day duration."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve school being off on the ninth. They do not claim a nine-day closure or identify a real school/calendar date."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve school being off on the ninth. They do not claim a nine-day closure or identify a real school/calendar date."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "９日は学校が休みです selects the ninth day of the month; ここのかはがっこうがやすみです aligns. Keep the full-width source glyph and distinguish date use from a nine-day duration. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%B9%9D%E6%97%A5-500396",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "九日/ここのか separately attests a nine-day duration and the ninth calendar day. Source full-width ９日 selects the same identity as Master 九日 V000349; exact digit/kanji notation comparison is an AI judgment."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
        "summary": "Current V000349 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: ９日は学校が休みです selects the ninth day of the month; ここのかはがっこうがやすみです aligns. Keep the full-width source glyph and distinguish date use from a nine-day duration. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  }
];
