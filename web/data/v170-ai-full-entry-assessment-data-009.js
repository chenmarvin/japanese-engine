'use strict';
// Authored batch-9 GPT-6 AI recommendations, not editorial decisions. Sources and pending flags remain intact.
module.exports = [
  {
    "selectionId": "V170S005D000105",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 201,
      "selectionId": "V170S005D000105",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1174820",
      "sourceEntryId": "1174820",
      "japanese": "詠む",
      "kana": "よむ",
      "sourcePosEvidence": [
        "v5m",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "詠む",
        "correctedKana": "",
        "romaji": "yomu",
        "baseForm": "詠む",
        "meanings": {
          "en": "compose a poem; recite",
          "zh-TW": "吟詠；作詩"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "祖母は春の歌を詠みました。",
        "coreExampleKana": "そぼは はるの うたを よみました。",
        "coreExampleTranslations": {
          "en": "My grandmother composed a poem about spring.",
          "zh-TW": "祖母吟詠了一首春天的詩。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1174820",
      "sourceEntryId": "1174820",
      "japanese": "詠む",
      "kana": "よむ",
      "sourcePosEvidence": [
        "v5m",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000105",
      "sourceId": "N4-SRC-005",
      "entryId": "1174820",
      "japanese": "詠む",
      "kana": "よむ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5m",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000105",
      "romaji": "yomu",
      "baseForm": "詠む",
      "canonicalHeadword": "詠む",
      "meanings": {
        "en": "compose a poem; recite",
        "zh-TW": "吟詠；作詩"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "祖母は春の歌を詠みました。",
      "coreExampleKana": "そぼは はるの うたを よみました。",
      "coreExampleTranslations": {
        "en": "My grandmother composed a poem about spring.",
        "zh-TW": "祖母吟詠了一首春天的詩。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "詠む",
      "kana": "よむ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000009"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000009",
        "japanese": "読む",
        "kana": "よむ",
        "pos": "V1",
        "meanings": {
          "zh-TW": "閱讀",
          "en": "read"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_SELECTED_SENSES",
      "masterIds": [
        "V000009"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "読む／詠む explicitly attests よむ for composing poetry, normally written 詠む in that sense. Reading text and composing a poem are related usages, not proof of an unrelated homophone or a duplicate slot. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "coreExampleTranslations": {
        "en": "My grandmother composed a poem about spring.",
        "zh-TW": "祖母作了一首關於春天的詩。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "読む／詠む explicitly attests よむ for composing poetry, normally written 詠む in that sense. Reading text and composing a poem are related usages, not proof of an unrelated homophone or a duplicate slot."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yomu compared with source よむ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "祖母は春の歌を詠みました selects the composition interpretation in the current English translation. Chinese 吟詠 can suggest recitation; propose clearer Chinese composition wording while retaining the Japanese and source reading, not declaring all recitation senses invalid. Raw v5m/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"compose a poem; recite\",\"zh-TW\":\"吟詠；作詩\"}. My grandmother composed a poem about spring selects authorship. Proposed Chinese 祖母作了一首關於春天的詩。 makes that choice explicit; original 吟詠 is preserved in the snapshot and the proposal is unapplied."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "祖母は春の歌を詠みました selects the composition interpretation in the current English translation. Chinese 吟詠 can suggest recitation; propose clearer Chinese composition wording while retaining the Japanese and source reading, not declaring all recitation senses invalid."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: そぼは はるの うたを よみました。 祖母は春の歌を詠みました selects the composition interpretation in the current English translation. Chinese 吟詠 can suggest recitation; propose clearer Chinese composition wording while retaining the Japanese and source reading, not declaring all recitation senses invalid."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "My grandmother composed a poem about spring selects authorship. Proposed Chinese 祖母作了一首關於春天的詩。 makes that choice explicit; original 吟詠 is preserved in the snapshot and the proposal is unapplied."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "My grandmother composed a poem about spring selects authorship. Proposed Chinese 祖母作了一首關於春天的詩。 makes that choice explicit; original 吟詠 is preserved in the snapshot and the proposal is unapplied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "祖母は春の歌を詠みました selects the composition interpretation in the current English translation. Chinese 吟詠 can suggest recitation; propose clearer Chinese composition wording while retaining the Japanese and source reading, not declaring all recitation senses invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%AA%AD%E3%82%80-655005",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "読む／詠む explicitly attests よむ for composing poetry, normally written 詠む in that sense. Reading text and composing a poem are related usages, not proof of an unrelated homophone or a duplicate slot."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000009 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 祖母は春の歌を詠みました selects the composition interpretation in the current English translation. Chinese 吟詠 can suggest recitation; propose clearer Chinese composition wording while retaining the Japanese and source reading, not declaring all recitation senses invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000106",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 202,
      "selectionId": "V170S005D000106",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1174970",
      "sourceEntryId": "1174970",
      "japanese": "液",
      "kana": "えき",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "液",
        "correctedKana": "",
        "romaji": "eki",
        "baseForm": "液",
        "meanings": {
          "en": "liquid; fluid",
          "zh-TW": "液體"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この液は透明です。",
        "coreExampleKana": "この えきは とうめいです。",
        "coreExampleTranslations": {
          "en": "This liquid is transparent.",
          "zh-TW": "這種液體是透明的。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1174970",
      "sourceEntryId": "1174970",
      "japanese": "液",
      "kana": "えき",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000106",
      "sourceId": "N4-SRC-005",
      "entryId": "1174970",
      "japanese": "液",
      "kana": "えき",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000106",
      "romaji": "eki",
      "baseForm": "液",
      "canonicalHeadword": "液",
      "meanings": {
        "en": "liquid; fluid",
        "zh-TW": "液體"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "この液は透明です。",
      "coreExampleKana": "この えきは とうめいです。",
      "coreExampleTranslations": {
        "en": "This liquid is transparent.",
        "zh-TW": "這種液體是透明的。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "液",
      "kana": "えき",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000036"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000036",
        "japanese": "駅",
        "kana": "えき",
        "pos": "N",
        "meanings": {
          "zh-TW": "車站",
          "en": "station"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000036"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The 液 page separately attests lexical えき for a liquid/fluid, despite its prominent つゆ page title. Master 駅 is the different station noun. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "The 液 page separately attests lexical えき for a liquid/fluid, despite its prominent つゆ page title. Master 駅 is the different station noun."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "eki compared with source えき. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この液は透明です predicates transparency of a liquid. Raw n/n-suf evidence is retained; the example is a noun use rather than a suffix or a named medical substance. Raw n/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"liquid; fluid\",\"zh-TW\":\"液體\"}. This liquid is transparent / 這種液體是透明的 preserves the stated optical property. No substance identification, safety or drinkability claim is inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この液は透明です predicates transparency of a liquid. Raw n/n-suf evidence is retained; the example is a noun use rather than a suffix or a named medical substance."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この えきは とうめいです。 この液は透明です predicates transparency of a liquid. Raw n/n-suf evidence is retained; the example is a noun use rather than a suffix or a named medical substance."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This liquid is transparent / 這種液體是透明的 preserves the stated optical property. No substance identification, safety or drinkability claim is inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This liquid is transparent / 這種液體是透明的 preserves the stated optical property. No substance identification, safety or drinkability claim is inferred."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この液は透明です predicates transparency of a liquid. Raw n/n-suf evidence is retained; the example is a noun use rather than a suffix or a named medical substance. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%B6%B2-444049",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The 液 page separately attests lexical えき for a liquid/fluid, despite its prominent つゆ page title. Master 駅 is the different station noun."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000036 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この液は透明です predicates transparency of a liquid. Raw n/n-suf evidence is retained; the example is a noun use rather than a suffix or a named medical substance. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000107",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 203,
      "selectionId": "V170S005D000107",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1175140",
      "sourceEntryId": "1175140",
      "japanese": "驛",
      "kana": "えき",
      "sourcePosEvidence": [
        "ctr",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "驛",
        "correctedKana": "",
        "romaji": "eki",
        "baseForm": "驛",
        "meanings": {
          "en": "station (historical glyph)",
          "zh-TW": "車站（舊字體）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "駅で友人を待ちました。",
        "coreExampleKana": "えきで ゆうじんを まちました。",
        "coreExampleTranslations": {
          "en": "I waited for a friend at the station.",
          "zh-TW": "我在車站等朋友。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1175140",
      "sourceEntryId": "1175140",
      "japanese": "驛",
      "kana": "えき",
      "sourcePosEvidence": [
        "ctr",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000107",
      "sourceId": "N4-SRC-005",
      "entryId": "1175140",
      "japanese": "驛",
      "kana": "えき",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "ctr",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000107",
      "romaji": "eki",
      "baseForm": "驛",
      "canonicalHeadword": "驛",
      "meanings": {
        "en": "station (historical glyph)",
        "zh-TW": "車站（舊字體）"
      },
      "reviewNote": "Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.",
      "coreExampleJapanese": "駅で友人を待ちました。",
      "coreExampleKana": "えきで ゆうじんを まちました。",
      "coreExampleTranslations": {
        "en": "I waited for a friend at the station.",
        "zh-TW": "我在車站等朋友。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "驛",
      "kana": "えき",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000036"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000036",
        "japanese": "駅",
        "kana": "えき",
        "pos": "N",
        "meanings": {
          "zh-TW": "車站",
          "en": "station"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000036"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "駅/えき denotes a railway station; the dictionary header retains 驛 and 漢字ペディア identifies it as the old glyph of 駅. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "駅/えき denotes a railway station; the dictionary header retains 驛 and 漢字ペディア identifies it as the old glyph of 駅."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "eki compared with source えき. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "駅で友人を待ちました uses modern 駅 rather than source 驛. Retain the surface flag and raw ctr/n evidence; the example selects a station place, not a historical relay counter. Raw ctr/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"station (historical glyph)\",\"zh-TW\":\"車站（舊字體）\"}. I waited for a friend at the station / 我在車站等朋友 preserves location and waiting. Chinese leaves tense contextual; it does not assert the friend arrived."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "駅で友人を待ちました uses modern 駅 rather than source 驛. Retain the surface flag and raw ctr/n evidence; the example selects a station place, not a historical relay counter."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: えきで ゆうじんを まちました。 駅で友人を待ちました uses modern 駅 rather than source 驛. Retain the surface flag and raw ctr/n evidence; the example selects a station place, not a historical relay counter."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I waited for a friend at the station / 我在車站等朋友 preserves location and waiting. Chinese leaves tense contextual; it does not assert the friend arrived."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I waited for a friend at the station / 我在車站等朋友 preserves location and waiting. Chinese leaves tense contextual; it does not assert the friend arrived."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "駅で友人を待ちました uses modern 駅 rather than source 驛. Retain the surface flag and raw ctr/n evidence; the example selects a station place, not a historical relay counter. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%A7%85-441405",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "駅/えき denotes a railway station; the dictionary header retains 驛 and 漢字ペディア identifies it as the old glyph of 駅."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kanji/0000419400",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-23",
        "summary": "駅 explicitly lists 驛 as its old glyph."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000036 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 駅で友人を待ちました uses modern 駅 rather than source 驛. Retain the surface flag and raw ctr/n evidence; the example selects a station place, not a historical relay counter. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000108",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 204,
      "selectionId": "V170S005D000108",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1175570",
      "sourceEntryId": "1175570",
      "japanese": "圓",
      "kana": "えん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "圓",
        "correctedKana": "",
        "romaji": "en",
        "baseForm": "圓",
        "meanings": {
          "en": "yen; circle (historical glyph)",
          "zh-TW": "日圓；圓（舊字體）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "百円を払いました。",
        "coreExampleKana": "ひゃくえんを はらいました。",
        "coreExampleTranslations": {
          "en": "I paid one hundred yen.",
          "zh-TW": "我付了一百日圓。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1175570",
      "sourceEntryId": "1175570",
      "japanese": "圓",
      "kana": "えん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000108",
      "sourceId": "N4-SRC-005",
      "entryId": "1175570",
      "japanese": "圓",
      "kana": "えん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000108",
      "romaji": "en",
      "baseForm": "圓",
      "canonicalHeadword": "圓",
      "meanings": {
        "en": "yen; circle (historical glyph)",
        "zh-TW": "日圓；圓（舊字體）"
      },
      "reviewNote": "Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.",
      "coreExampleJapanese": "百円を払いました。",
      "coreExampleKana": "ひゃくえんを はらいました。",
      "coreExampleTranslations": {
        "en": "I paid one hundred yen.",
        "zh-TW": "我付了一百日圓。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "圓",
      "kana": "えん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000187"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000187",
        "japanese": "円",
        "kana": "えん",
        "pos": "N",
        "meanings": {
          "zh-TW": "日圓；圓",
          "en": "yen"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000187"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "円/えん attests the yen monetary unit and circle senses; 漢字ペディア identifies 圓 as its old glyph. The selected payment example overlaps Master 円. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "円/えん attests the yen monetary unit and circle senses; 漢字ペディア identifies 圓 as its old glyph. The selected payment example overlaps Master 円."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "en compared with source えん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "百円を払いました selects one hundred yen, using modern 円 while source is 圓. Keep the source glyph and surface flag pending; the geometric circle sense is outside this example. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"yen; circle (historical glyph)\",\"zh-TW\":\"日圓；圓（舊字體）\"}. I paid one hundred yen / 我付了一百日圓 preserves amount, currency and completed payment. No current price or exchange rate is asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "百円を払いました selects one hundred yen, using modern 円 while source is 圓. Keep the source glyph and surface flag pending; the geometric circle sense is outside this example."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ひゃくえんを はらいました。 百円を払いました selects one hundred yen, using modern 円 while source is 圓. Keep the source glyph and surface flag pending; the geometric circle sense is outside this example."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I paid one hundred yen / 我付了一百日圓 preserves amount, currency and completed payment. No current price or exchange rate is asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I paid one hundred yen / 我付了一百日圓 preserves amount, currency and completed payment. No current price or exchange rate is asserted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "百円を払いました selects one hundred yen, using modern 円 while source is 圓. Keep the source glyph and surface flag pending; the geometric circle sense is outside this example. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%86%86-37934",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "円/えん attests the yen monetary unit and circle senses; 漢字ペディア identifies 圓 as its old glyph. The selected payment example overlaps Master 円."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kanji/0000436000",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-23",
        "summary": "円 explicitly lists 圓 as its old glyph."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000187 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 百円を払いました selects one hundred yen, using modern 円 while source is 圓. Keep the source glyph and surface flag pending; the geometric circle sense is outside this example. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000109",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 205,
      "selectionId": "V170S005D000109",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1176240",
      "sourceEntryId": "1176240",
      "japanese": "園",
      "kana": "その",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "園",
        "correctedKana": "",
        "romaji": "sono",
        "baseForm": "園",
        "meanings": {
          "en": "garden; cultivated land",
          "zh-TW": "園地；園圃"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "その園には花が咲いています。",
        "coreExampleKana": "その そのには はなが さいて います。",
        "coreExampleTranslations": {
          "en": "Flowers are blooming in that garden.",
          "zh-TW": "那座園子裡開著花。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1176240",
      "sourceEntryId": "1176240",
      "japanese": "園",
      "kana": "その",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000109",
      "sourceId": "N4-SRC-005",
      "entryId": "1176240",
      "japanese": "園",
      "kana": "その",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000109",
      "romaji": "sono",
      "baseForm": "園",
      "canonicalHeadword": "園",
      "meanings": {
        "en": "garden; cultivated land",
        "zh-TW": "園地；園圃"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "その園には花が咲いています。",
      "coreExampleKana": "その そのには はなが さいて います。",
      "coreExampleTranslations": {
        "en": "Flowers are blooming in that garden.",
        "zh-TW": "那座園子裡開著花。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "園",
      "kana": "その",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000578"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000578",
        "japanese": "その",
        "kana": "その",
        "pos": "Prenoun",
        "meanings": {
          "zh-TW": "那個；那",
          "en": "that"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000578"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The 園 page separately attests その as a cultivated plot or garden, distinct from Master prenominal その that. The prominent エン page title does not replace source その. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "The 園 page separately attests その as a cultivated plot or garden, distinct from Master prenominal その that. The prominent エン page title does not replace source その."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sono compared with source その. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "その園には花が咲いています contains two successive その readings with different roles: demonstrative then garden noun. This is grammatically interpretable, but register and pedagogical naturalness need review. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"garden; cultivated land\",\"zh-TW\":\"園地；園圃\"}. Flowers are blooming in that garden / 那座園子裡開著花 preserves location and demonstrative. The garden noun is not erased because its reading matches the preceding determiner."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "その園には花が咲いています contains two successive その readings with different roles: demonstrative then garden noun. This is grammatically interpretable, but register and pedagogical naturalness need review."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: その そのには はなが さいて います。 その園には花が咲いています contains two successive その readings with different roles: demonstrative then garden noun. This is grammatically interpretable, but register and pedagogical naturalness need review."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Flowers are blooming in that garden / 那座園子裡開著花 preserves location and demonstrative. The garden noun is not erased because its reading matches the preceding determiner."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Flowers are blooming in that garden / 那座園子裡開著花 preserves location and demonstrative. The garden noun is not erased because its reading matches the preceding determiner."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "その園には花が咲いています contains two successive その readings with different roles: demonstrative then garden noun. This is grammatically interpretable, but register and pedagogical naturalness need review. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%9C%92-90256",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The 園 page separately attests その as a cultivated plot or garden, distinct from Master prenominal その that. The prominent エン page title does not replace source その."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000578 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: その園には花が咲いています contains two successive その readings with different roles: demonstrative then garden noun. This is grammatically interpretable, but register and pedagogical naturalness need review. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000110",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 206,
      "selectionId": "V170S005D000110",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1176700",
      "sourceEntryId": "1176700",
      "japanese": "沿う",
      "kana": "そう",
      "sourcePosEvidence": [
        "v5u",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "沿う",
        "correctedKana": "",
        "romaji": "sou",
        "baseForm": "沿う",
        "meanings": {
          "en": "follow; run along",
          "zh-TW": "沿著；順著"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "川に沿う道を歩きました。",
        "coreExampleKana": "かわに そう みちを あるきました。",
        "coreExampleTranslations": {
          "en": "I walked along the road that follows the river.",
          "zh-TW": "我沿著河邊的道路走。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1176700",
      "sourceEntryId": "1176700",
      "japanese": "沿う",
      "kana": "そう",
      "sourcePosEvidence": [
        "v5u",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000110",
      "sourceId": "N4-SRC-005",
      "entryId": "1176700",
      "japanese": "沿う",
      "kana": "そう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5u",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000110",
      "romaji": "sou",
      "baseForm": "沿う",
      "canonicalHeadword": "沿う",
      "meanings": {
        "en": "follow; run along",
        "zh-TW": "沿著；順著"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "川に沿う道を歩きました。",
      "coreExampleKana": "かわに そう みちを あるきました。",
      "coreExampleTranslations": {
        "en": "I walked along the road that follows the river.",
        "zh-TW": "我沿著河邊的道路走。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "沿う",
      "kana": "そう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000906"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000906",
        "japanese": "そう",
        "kana": "そう",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "那樣；是的",
          "en": "so; really"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000906"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "沿う/そう attests running along something or following a course/standard. Master そう selects the separate so/really adverb. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "沿う/そう attests running along something or following a course/standard. Master そう selects the separate so/really adverb."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sou compared with source そう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "川に沿う道を歩きました has 沿う modifying 道, with the road following the river and the person walking the road. It is not the hearsay/appearance auxiliary or every abstract follow-a-policy sense. Raw v5u/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"follow; run along\",\"zh-TW\":\"沿著；順著\"}. I walked along the road that follows the river / 我沿著河邊的道路走 preserves the road/river relation. Chinese leaves past tense contextual; neither translation says the person walked in the river."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "川に沿う道を歩きました has 沿う modifying 道, with the road following the river and the person walking the road. It is not the hearsay/appearance auxiliary or every abstract follow-a-policy sense."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かわに そう みちを あるきました。 川に沿う道を歩きました has 沿う modifying 道, with the road following the river and the person walking the road. It is not the hearsay/appearance auxiliary or every abstract follow-a-policy sense."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I walked along the road that follows the river / 我沿著河邊的道路走 preserves the road/river relation. Chinese leaves past tense contextual; neither translation says the person walked in the river."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I walked along the road that follows the river / 我沿著河邊的道路走 preserves the road/river relation. Chinese leaves past tense contextual; neither translation says the person walked in the river."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "川に沿う道を歩きました has 沿う modifying 道, with the road following the river and the person walking the road. It is not the hearsay/appearance auxiliary or every abstract follow-a-policy sense. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%B2%BF%E3%81%86-551676",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "沿う/そう attests running along something or following a course/standard. Master そう selects the separate so/really adverb."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000906 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 川に沿う道を歩きました has 沿う modifying 道, with the road following the river and the person walking the road. It is not the hearsay/appearance auxiliary or every abstract follow-a-policy sense. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000111",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 207,
      "selectionId": "V170S005D000111",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1178940",
      "sourceEntryId": "1178940",
      "japanese": "穢い",
      "kana": "きたない",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "穢い",
        "correctedKana": "",
        "romaji": "kitanai",
        "baseForm": "穢い",
        "meanings": {
          "en": "dirty; unclean (historical spelling)",
          "zh-TW": "骯髒的（古式寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この水は汚いです。",
        "coreExampleKana": "この みずは きたないです。",
        "coreExampleTranslations": {
          "en": "This water is dirty.",
          "zh-TW": "這水很髒。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1178940",
      "sourceEntryId": "1178940",
      "japanese": "穢い",
      "kana": "きたない",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000111",
      "sourceId": "N4-SRC-005",
      "entryId": "1178940",
      "japanese": "穢い",
      "kana": "きたない",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000111",
      "romaji": "kitanai",
      "baseForm": "穢い",
      "canonicalHeadword": "穢い",
      "meanings": {
        "en": "dirty; unclean (historical spelling)",
        "zh-TW": "骯髒的（古式寫法）"
      },
      "reviewNote": "Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.",
      "coreExampleJapanese": "この水は汚いです。",
      "coreExampleKana": "この みずは きたないです。",
      "coreExampleTranslations": {
        "en": "This water is dirty.",
        "zh-TW": "這水很髒。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "穢い",
      "kana": "きたない",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000344"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000344",
        "japanese": "汚い",
        "kana": "きたない",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "髒的",
          "en": "dirty"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000344"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "汚い／穢い explicitly attests きたない for dirty/unclean. The selected dirty-water sense overlaps Master 汚い; the marked source spelling remains distinct evidence. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "汚い／穢い explicitly attests きたない for dirty/unclean. The selected dirty-water sense overlaps Master 汚い; the marked source spelling remains distinct evidence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kitanai compared with source きたない. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この水は汚いです uses modern 汚い rather than source 穢い. Preserve the surface flag and orthographic decision; do not infer every moral/indecent sense is selected. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"dirty; unclean (historical spelling)\",\"zh-TW\":\"骯髒的（古式寫法）\"}. This water is dirty / 這水很髒 aligns with perceived dirtiness. The sentence is not a laboratory test or advice about water safety."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この水は汚いです uses modern 汚い rather than source 穢い. Preserve the surface flag and orthographic decision; do not infer every moral/indecent sense is selected."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この みずは きたないです。 この水は汚いです uses modern 汚い rather than source 穢い. Preserve the surface flag and orthographic decision; do not infer every moral/indecent sense is selected."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This water is dirty / 這水很髒 aligns with perceived dirtiness. The sentence is not a laboratory test or advice about water safety."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This water is dirty / 這水很髒 aligns with perceived dirtiness. The sentence is not a laboratory test or advice about water safety."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この水は汚いです uses modern 汚い rather than source 穢い. Preserve the surface flag and orthographic decision; do not infer every moral/indecent sense is selected. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%B1%9A%E3%81%84-474419",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "汚い／穢い explicitly attests きたない for dirty/unclean. The selected dirty-water sense overlaps Master 汚い; the marked source spelling remains distinct evidence."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000344 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この水は汚いです uses modern 汚い rather than source 穢い. Preserve the surface flag and orthographic decision; do not infer every moral/indecent sense is selected. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000112",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 208,
      "selectionId": "V170S005D000112",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1179320",
      "sourceEntryId": "1179320",
      "japanese": "奥",
      "kana": "おく",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "奥",
        "correctedKana": "",
        "romaji": "oku",
        "baseForm": "奥",
        "meanings": {
          "en": "interior; inner part",
          "zh-TW": "深處；裡面"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "部屋の奥に棚があります。",
        "coreExampleKana": "へやの おくに たなが あります。",
        "coreExampleTranslations": {
          "en": "There is a shelf at the back of the room.",
          "zh-TW": "房間深處有一個架子。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1179320",
      "sourceEntryId": "1179320",
      "japanese": "奥",
      "kana": "おく",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000112",
      "sourceId": "N4-SRC-005",
      "entryId": "1179320",
      "japanese": "奥",
      "kana": "おく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000112",
      "romaji": "oku",
      "baseForm": "奥",
      "canonicalHeadword": "奥",
      "meanings": {
        "en": "interior; inner part",
        "zh-TW": "深處；裡面"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "部屋の奥に棚があります。",
      "coreExampleKana": "へやの おくに たなが あります。",
      "coreExampleTranslations": {
        "en": "There is a shelf at the back of the room.",
        "zh-TW": "房間深處有一個架子。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "奥",
      "kana": "おく",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000135"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000135",
        "japanese": "置く",
        "kana": "おく",
        "pos": "V1",
        "meanings": {
          "zh-TW": "放置",
          "en": "put; place"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000135"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "奥/おく denotes an interior or a place deep inside, different from Master 置く/おく put/place. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "奥/おく denotes an interior or a place deep inside, different from Master 置く/おく put/place."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "oku compared with source おく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "部屋の奥に棚があります locates a shelf in the back/deep part of a room. It uses a location noun and existential あります, not the verb placing a shelf. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"interior; inner part\",\"zh-TW\":\"深處；裡面\"}. There is a shelf at the back of the room / 房間深處有一個架子 preserves existence and position. English a/Chinese 一個 are contextual number renderings, not an explicit Japanese count."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "部屋の奥に棚があります locates a shelf in the back/deep part of a room. It uses a location noun and existential あります, not the verb placing a shelf."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: へやの おくに たなが あります。 部屋の奥に棚があります locates a shelf in the back/deep part of a room. It uses a location noun and existential あります, not the verb placing a shelf."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "There is a shelf at the back of the room / 房間深處有一個架子 preserves existence and position. English a/Chinese 一個 are contextual number renderings, not an explicit Japanese count."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "There is a shelf at the back of the room / 房間深處有一個架子 preserves existence and position. English a/Chinese 一個 are contextual number renderings, not an explicit Japanese count."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "部屋の奥に棚があります locates a shelf in the back/deep part of a room. It uses a location noun and existential あります, not the verb placing a shelf. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%A5%A5-39967",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "奥/おく denotes an interior or a place deep inside, different from Master 置く/おく put/place."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000135 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 部屋の奥に棚があります locates a shelf in the back/deep part of a room. It uses a location noun and existential あります, not the verb placing a shelf. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000113",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 209,
      "selectionId": "V170S005D000113",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1179810",
      "sourceEntryId": "1179810",
      "japanese": "応える",
      "kana": "こたえる",
      "sourcePosEvidence": [
        "v1",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "応える",
        "correctedKana": "",
        "romaji": "kotaeru",
        "baseForm": "応える",
        "meanings": {
          "en": "respond to; live up to",
          "zh-TW": "回應；響應"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "期待に応えるために努力します。",
        "coreExampleKana": "きたいに こたえるために どりょくします。",
        "coreExampleTranslations": {
          "en": "I'll work hard to meet expectations.",
          "zh-TW": "我會努力回應期待。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1179810",
      "sourceEntryId": "1179810",
      "japanese": "応える",
      "kana": "こたえる",
      "sourcePosEvidence": [
        "v1",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000113",
      "sourceId": "N4-SRC-005",
      "entryId": "1179810",
      "japanese": "応える",
      "kana": "こたえる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000113",
      "romaji": "kotaeru",
      "baseForm": "応える",
      "canonicalHeadword": "応える",
      "meanings": {
        "en": "respond to; live up to",
        "zh-TW": "回應；響應"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "期待に応えるために努力します。",
      "coreExampleKana": "きたいに こたえるために どりょくします。",
      "coreExampleTranslations": {
        "en": "I'll work hard to meet expectations.",
        "zh-TW": "我會努力回應期待。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "応える",
      "kana": "こたえる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000354"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000354",
        "japanese": "答える",
        "kana": "こたえる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "回答",
          "en": "answer"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_SELECTED_SENSES",
      "masterIds": [
        "V000354"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "応える/こたえる explicitly supports responding to or meeting expectations. It is related to response/answer usage but selected expectation fulfillment differs from Master 答える answer. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "応える/こたえる explicitly supports responding to or meeting expectations. It is related to response/answer usage but selected expectation fulfillment differs from Master 答える answer."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kotaeru compared with source こたえる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "期待に応えるために努力します states effort for meeting expectations. It does not say the expectations have already been met or merely quote an answer to a question. Raw v1/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"respond to; live up to\",\"zh-TW\":\"回應；響應\"}. I'll work hard to meet expectations / 我會努力回應期待 conveys intended effort and response; Chinese 回應 is broader than fulfillment and deserves context review rather than an automatic full-equivalence claim."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "期待に応えるために努力します states effort for meeting expectations. It does not say the expectations have already been met or merely quote an answer to a question."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: きたいに こたえるために どりょくします。 期待に応えるために努力します states effort for meeting expectations. It does not say the expectations have already been met or merely quote an answer to a question."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I'll work hard to meet expectations / 我會努力回應期待 conveys intended effort and response; Chinese 回應 is broader than fulfillment and deserves context review rather than an automatic full-equivalence claim."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I'll work hard to meet expectations / 我會努力回應期待 conveys intended effort and response; Chinese 回應 is broader than fulfillment and deserves context review rather than an automatic full-equivalence claim."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "期待に応えるために努力します states effort for meeting expectations. It does not say the expectations have already been met or merely quote an answer to a question. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BF%9C%E3%81%88%E3%82%8B-436289",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "応える/こたえる explicitly supports responding to or meeting expectations. It is related to response/answer usage but selected expectation fulfillment differs from Master 答える answer."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000354 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 期待に応えるために努力します states effort for meeting expectations. It does not say the expectations have already been met or merely quote an answer to a question. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000114",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 210,
      "selectionId": "V170S005D000114",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1180470",
      "sourceEntryId": "1180470",
      "japanese": "圧す",
      "kana": "おす",
      "sourcePosEvidence": [
        "v5s",
        "vi",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "圧す",
        "correctedKana": "",
        "romaji": "osu",
        "baseForm": "圧す",
        "meanings": {
          "en": "push; press (variant spelling)",
          "zh-TW": "推；按壓（異體寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "扉を強く圧しました。",
        "coreExampleKana": "とびらを つよく おしました。",
        "coreExampleTranslations": {
          "en": "I pushed the door hard.",
          "zh-TW": "我用力推了門。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1180470",
      "sourceEntryId": "1180470",
      "japanese": "圧す",
      "kana": "おす",
      "sourcePosEvidence": [
        "v5s",
        "vi",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000114",
      "sourceId": "N4-SRC-005",
      "entryId": "1180470",
      "japanese": "圧す",
      "kana": "おす",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5s",
        "vi",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000114",
      "romaji": "osu",
      "baseForm": "圧す",
      "canonicalHeadword": "圧す",
      "meanings": {
        "en": "push; press (variant spelling)",
        "zh-TW": "推；按壓（異體寫法）"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "扉を強く圧しました。",
      "coreExampleKana": "とびらを つよく おしました。",
      "coreExampleTranslations": {
        "en": "I pushed the door hard.",
        "zh-TW": "我用力推了門。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "圧す",
      "kana": "おす",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000374"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000374",
        "japanese": "押す",
        "kana": "おす",
        "pos": "V1",
        "meanings": {
          "zh-TW": "按；推",
          "en": "push; press"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000374"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "押す supports pushing; its usage note associates 圧す with downward weight/pressure. The broad selected push/press identity overlaps Master 押す, but this does not certify 圧す for every door-pushing context. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "coreExampleJapanese": "扉を強く押しました。"
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "押す supports pushing; its usage note associates 圧す with downward weight/pressure. The broad selected push/press identity overlaps Master 押す, but this does not certify 圧す for every door-pushing context."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "osu compared with source おす. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "扉を強く圧しました selects pushing a door hard. As an unapplied orthographic reuse proposal, prefer 扉を強く押しました。 while retaining source 圧す and the existing surface flag. Other 圧す contexts are not declared invalid. Raw v5s/vi/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"push; press (variant spelling)\",\"zh-TW\":\"推；按壓（異體寫法）\"}. I pushed the door hard / 我用力推了門 preserves door, force and past event. The proposed Japanese uses ordinary 押す for that same meaning; no current draft content is rewritten."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "扉を強く圧しました selects pushing a door hard. As an unapplied orthographic reuse proposal, prefer 扉を強く押しました。 while retaining source 圧す and the existing surface flag. Other 圧す contexts are not declared invalid."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: とびらを つよく おしました。 扉を強く圧しました selects pushing a door hard. As an unapplied orthographic reuse proposal, prefer 扉を強く押しました。 while retaining source 圧す and the existing surface flag. Other 圧す contexts are not declared invalid."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I pushed the door hard / 我用力推了門 preserves door, force and past event. The proposed Japanese uses ordinary 押す for that same meaning; no current draft content is rewritten."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I pushed the door hard / 我用力推了門 preserves door, force and past event. The proposed Japanese uses ordinary 押す for that same meaning; no current draft content is rewritten."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "扉を強く圧しました selects pushing a door hard. As an unapplied orthographic reuse proposal, prefer 扉を強く押しました。 while retaining source 圧す and the existing surface flag. Other 圧す contexts are not declared invalid. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%8A%BC%E3%81%99-452579",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "押す supports pushing; its usage note associates 圧す with downward weight/pressure. The broad selected push/press identity overlaps Master 押す, but this does not certify 圧す for every door-pushing context."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000374 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 扉を強く圧しました selects pushing a door hard. As an unapplied orthographic reuse proposal, prefer 扉を強く押しました。 while retaining source 圧す and the existing surface flag. Other 圧す contexts are not declared invalid. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000115",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 211,
      "selectionId": "V170S005D000115",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1182030",
      "sourceEntryId": "1182030",
      "japanese": "黄いろい",
      "kana": "きいろい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "黄いろい",
        "correctedKana": "",
        "romaji": "kiiroi",
        "baseForm": "黄いろい",
        "meanings": {
          "en": "yellow (variant spelling)",
          "zh-TW": "黃色的（異體寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "黄いろい花が咲いています。",
        "coreExampleKana": "きいろい はなが さいて います。",
        "coreExampleTranslations": {
          "en": "Yellow flowers are blooming.",
          "zh-TW": "黃色的花正在盛開。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1182030",
      "sourceEntryId": "1182030",
      "japanese": "黄いろい",
      "kana": "きいろい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000115",
      "sourceId": "N4-SRC-005",
      "entryId": "1182030",
      "japanese": "黄いろい",
      "kana": "きいろい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000115",
      "romaji": "kiiroi",
      "baseForm": "黄いろい",
      "canonicalHeadword": "黄いろい",
      "meanings": {
        "en": "yellow (variant spelling)",
        "zh-TW": "黃色的（異體寫法）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "黄いろい花が咲いています。",
      "coreExampleKana": "きいろい はなが さいて います。",
      "coreExampleTranslations": {
        "en": "Yellow flowers are blooming.",
        "zh-TW": "黃色的花正在盛開。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "黄いろい",
      "kana": "きいろい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000341"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000341",
        "japanese": "黄色い",
        "kana": "きいろい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "黃色的",
          "en": "yellow"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000341"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "黄色い/きいろい attests yellow, including flowers. Source mixed 黄いろい selects the same color adjective; the inspected full-kanji entry does not independently certify every mixed spelling. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "黄色い/きいろい attests yellow, including flowers. Source mixed 黄いろい selects the same color adjective; the inspected full-kanji entry does not independently certify every mixed spelling."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kiiroi compared with source きいろい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "黄いろい花が咲いています selects yellow flowers blooming, overlapping Master 黄色い. Retain source spelling and the long きい reading pending orthographic review. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"yellow (variant spelling)\",\"zh-TW\":\"黃色的（異體寫法）\"}. Yellow flowers are blooming / 黃色的花正在盛開 preserves color and ongoing bloom. Japanese does not explicitly specify flower count."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "黄いろい花が咲いています selects yellow flowers blooming, overlapping Master 黄色い. Retain source spelling and the long きい reading pending orthographic review."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: きいろい はなが さいて います。 黄いろい花が咲いています selects yellow flowers blooming, overlapping Master 黄色い. Retain source spelling and the long きい reading pending orthographic review."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Yellow flowers are blooming / 黃色的花正在盛開 preserves color and ongoing bloom. Japanese does not explicitly specify flower count."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Yellow flowers are blooming / 黃色的花正在盛開 preserves color and ongoing bloom. Japanese does not explicitly specify flower count."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "黄いろい花が咲いています selects yellow flowers blooming, overlapping Master 黄色い. Retain source spelling and the long きい reading pending orthographic review. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%BB%84%E8%89%B2%E3%81%84-472186",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "黄色い/きいろい attests yellow, including flowers. Source mixed 黄いろい selects the same color adjective; the inspected full-kanji entry does not independently certify every mixed spelling."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000341 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 黄いろい花が咲いています selects yellow flowers blooming, overlapping Master 黄色い. Retain source spelling and the long きい reading pending orthographic review. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000116",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 212,
      "selectionId": "V170S005D000116",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1182060",
      "sourceEntryId": "1182060",
      "japanese": "黄身",
      "kana": "きみ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "黄身",
        "correctedKana": "",
        "romaji": "kimi",
        "baseForm": "黄身",
        "meanings": {
          "en": "egg yolk",
          "zh-TW": "蛋黃"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "卵の黄身を取り出します。",
        "coreExampleKana": "たまごの きみを とりだします。",
        "coreExampleTranslations": {
          "en": "I take out the egg yolk.",
          "zh-TW": "我把蛋黃取出來。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1182060",
      "sourceEntryId": "1182060",
      "japanese": "黄身",
      "kana": "きみ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000116",
      "sourceId": "N4-SRC-005",
      "entryId": "1182060",
      "japanese": "黄身",
      "kana": "きみ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000116",
      "romaji": "kimi",
      "baseForm": "黄身",
      "canonicalHeadword": "黄身",
      "meanings": {
        "en": "egg yolk",
        "zh-TW": "蛋黃"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "卵の黄身を取り出します。",
      "coreExampleKana": "たまごの きみを とりだします。",
      "coreExampleTranslations": {
        "en": "I take out the egg yolk.",
        "zh-TW": "我把蛋黃取出來。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "黄身",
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
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000754"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "黄身/きみ denotes the yolk in a bird's egg. Master 君/きみ is a different personal-reference noun/pronoun. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "黄身/きみ denotes the yolk in a bird's egg. Master 君/きみ is a different personal-reference noun/pronoun."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kimi compared with source きみ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "卵の黄身を取り出します selects taking out the yolk. It does not illustrate calling someone 君, a color adjective alone, or a numerical egg counter. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"egg yolk\",\"zh-TW\":\"蛋黃\"}. I take out the egg yolk / 我把蛋黃取出來 preserves the object and action. Japanese nonpast permits habitual/instructional or upcoming context; no cooking safety claim is made."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "卵の黄身を取り出します selects taking out the yolk. It does not illustrate calling someone 君, a color adjective alone, or a numerical egg counter."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: たまごの きみを とりだします。 卵の黄身を取り出します selects taking out the yolk. It does not illustrate calling someone 君, a color adjective alone, or a numerical egg counter."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I take out the egg yolk / 我把蛋黃取出來 preserves the object and action. Japanese nonpast permits habitual/instructional or upcoming context; no cooking safety claim is made."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I take out the egg yolk / 我把蛋黃取出來 preserves the object and action. Japanese nonpast permits habitual/instructional or upcoming context; no cooking safety claim is made."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "卵の黄身を取り出します selects taking out the yolk. It does not illustrate calling someone 君, a color adjective alone, or a numerical egg counter. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%BB%84%E8%BA%AB-475725",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "黄身/きみ denotes the yolk in a bird's egg. Master 君/きみ is a different personal-reference noun/pronoun."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000754 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 卵の黄身を取り出します selects taking out the yolk. It does not illustrate calling someone 君, a color adjective alone, or a numerical egg counter. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000117",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 213,
      "selectionId": "V170S005D000117",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1183720",
      "sourceEntryId": "1183720",
      "japanese": "音樂",
      "kana": "おんがく",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "音樂",
        "correctedKana": "",
        "romaji": "ongaku",
        "baseForm": "音樂",
        "meanings": {
          "en": "music (historical glyph)",
          "zh-TW": "音樂（舊字體）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "音楽を聞きながら歩きます。",
        "coreExampleKana": "おんがくを ききながら あるきます。",
        "coreExampleTranslations": {
          "en": "I walk while listening to music.",
          "zh-TW": "我一邊聽音樂一邊走路。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1183720",
      "sourceEntryId": "1183720",
      "japanese": "音樂",
      "kana": "おんがく",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000117",
      "sourceId": "N4-SRC-005",
      "entryId": "1183720",
      "japanese": "音樂",
      "kana": "おんがく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000117",
      "romaji": "ongaku",
      "baseForm": "音樂",
      "canonicalHeadword": "音樂",
      "meanings": {
        "en": "music (historical glyph)",
        "zh-TW": "音樂（舊字體）"
      },
      "reviewNote": "Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.",
      "coreExampleJapanese": "音楽を聞きながら歩きます。",
      "coreExampleKana": "おんがくを ききながら あるきます。",
      "coreExampleTranslations": {
        "en": "I walk while listening to music.",
        "zh-TW": "我一邊聽音樂一邊走路。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "音樂",
      "kana": "おんがく",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000366"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000366",
        "japanese": "音楽",
        "kana": "おんがく",
        "pos": "N",
        "meanings": {
          "zh-TW": "音樂",
          "en": "music"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000366"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "音楽/おんがく denotes music; 漢字ペディア explicitly identifies 樂 as an old glyph of 楽. Source 音樂 selects the same music sense as Master 音楽. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "音楽/おんがく denotes music; 漢字ペディア explicitly identifies 樂 as an old glyph of 楽. Source 音樂 selects the same music sense as Master 音楽."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ongaku compared with source おんがく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "音楽を聞きながら歩きます uses modern 音楽, unlike source 音樂, and describes listening during walking. Keep the surface flag and glyph decision pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"music (historical glyph)\",\"zh-TW\":\"音樂（舊字體）\"}. I walk while listening to music / 我一邊聽音樂一邊走路 preserves simultaneous activity rather than a sequence of listening then walking."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "音楽を聞きながら歩きます uses modern 音楽, unlike source 音樂, and describes listening during walking. Keep the surface flag and glyph decision pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: おんがくを ききながら あるきます。 音楽を聞きながら歩きます uses modern 音楽, unlike source 音樂, and describes listening during walking. Keep the surface flag and glyph decision pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I walk while listening to music / 我一邊聽音樂一邊走路 preserves simultaneous activity rather than a sequence of listening then walking."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I walk while listening to music / 我一邊聽音樂一邊走路 preserves simultaneous activity rather than a sequence of listening then walking."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "音楽を聞きながら歩きます uses modern 音楽, unlike source 音樂, and describes listening during walking. Keep the surface flag and glyph decision pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%9F%B3%E6%A5%BD-41834",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "音楽/おんがく denotes music; 漢字ペディア explicitly identifies 樂 as an old glyph of 楽. Source 音樂 selects the same music sense as Master 音楽."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kanji/0000930400",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-23",
        "summary": "楽 explicitly lists 樂 as its old glyph."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000366 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 音楽を聞きながら歩きます uses modern 音楽, unlike source 音樂, and describes listening during walking. Keep the surface flag and glyph decision pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000118",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 214,
      "selectionId": "V170S005D000118",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1184160",
      "sourceEntryId": "1184160",
      "japanese": "下る",
      "kana": "さがる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "下る",
        "correctedKana": "",
        "romaji": "sagaru",
        "baseForm": "下る",
        "meanings": {
          "en": "go down; fall",
          "zh-TW": "下降；下垂"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "気温が急に下がりました。",
        "coreExampleKana": "きおんが きゅうに さがりました。",
        "coreExampleTranslations": {
          "en": "The temperature suddenly dropped.",
          "zh-TW": "氣溫突然下降了。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1184160",
      "sourceEntryId": "1184160",
      "japanese": "下る",
      "kana": "さがる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000118",
      "sourceId": "N4-SRC-005",
      "entryId": "1184160",
      "japanese": "下る",
      "kana": "さがる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000118",
      "romaji": "sagaru",
      "baseForm": "下る",
      "canonicalHeadword": "下る",
      "meanings": {
        "en": "go down; fall",
        "zh-TW": "下降；下垂"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "気温が急に下がりました。",
      "coreExampleKana": "きおんが きゅうに さがりました。",
      "coreExampleTranslations": {
        "en": "The temperature suddenly dropped.",
        "zh-TW": "氣溫突然下降了。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "下る",
      "kana": "さがる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000810"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000810",
        "japanese": "下がる",
        "kana": "さがる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "下降；下去",
          "en": "go down; descend"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000810"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "下がる/さがる attests decreases including temperature. The selected falling-temperature sense overlaps Master 下がる; source shortened 下る/さがる is preserved without claiming independent certification from a page headed 下がる. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "下がる/さがる attests decreases including temperature. The selected falling-temperature sense overlaps Master 下がる; source shortened 下る/さがる is preserved without claiming independent certification from a page headed 下がる."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sagaru compared with source さがる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "気温が急に下がりました uses modern 下がる with さがる. Keep the surface flag and source omission of が pending; do not replace source reading with the separate 下る/くだる page-title reading. Raw v5r/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"go down; fall\",\"zh-TW\":\"下降；下垂\"}. The temperature suddenly dropped / 氣溫突然下降了 preserves temperature, suddenness and past change. No numerical degree or weather forecast is added."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "気温が急に下がりました uses modern 下がる with さがる. Keep the surface flag and source omission of が pending; do not replace source reading with the separate 下る/くだる page-title reading."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: きおんが きゅうに さがりました。 気温が急に下がりました uses modern 下がる with さがる. Keep the surface flag and source omission of が pending; do not replace source reading with the separate 下る/くだる page-title reading."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The temperature suddenly dropped / 氣溫突然下降了 preserves temperature, suddenness and past change. No numerical degree or weather forecast is added."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The temperature suddenly dropped / 氣溫突然下降了 preserves temperature, suddenness and past change. No numerical degree or weather forecast is added."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "気温が急に下がりました uses modern 下がる with さがる. Keep the surface flag and source omission of が pending; do not replace source reading with the separate 下る/くだる page-title reading. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%B8%8B%E3%81%8C%E3%82%8B-509252",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "下がる/さがる attests decreases including temperature. The selected falling-temperature sense overlaps Master 下がる; source shortened 下る/さがる is preserved without claiming independent certification from a page headed 下がる."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000810 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 気温が急に下がりました uses modern 下がる with さがる. Keep the surface flag and source omission of が pending; do not replace source reading with the separate 下る/くだる page-title reading. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000119",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 215,
      "selectionId": "V170S005D000119",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1184270",
      "sourceEntryId": "1184270",
      "japanese": "下さい",
      "kana": "ください",
      "sourcePosEvidence": [
        "exp"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "下さい",
        "correctedKana": "",
        "romaji": "kudasai",
        "baseForm": "下さい",
        "meanings": {
          "en": "please give; please do",
          "zh-TW": "請給我；請（請求用語）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "水を下さい。",
        "coreExampleKana": "みずを ください。",
        "coreExampleTranslations": {
          "en": "Please give me some water.",
          "zh-TW": "請給我水。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1184270",
      "sourceEntryId": "1184270",
      "japanese": "下さい",
      "kana": "ください",
      "sourcePosEvidence": [
        "exp"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000119",
      "sourceId": "N4-SRC-005",
      "entryId": "1184270",
      "japanese": "下さい",
      "kana": "ください",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "exp"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000119",
      "romaji": "kudasai",
      "baseForm": "下さい",
      "canonicalHeadword": "下さい",
      "meanings": {
        "en": "please give; please do",
        "zh-TW": "請給我；請（請求用語）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "水を下さい。",
      "coreExampleKana": "みずを ください。",
      "coreExampleTranslations": {
        "en": "Please give me some water.",
        "zh-TW": "請給我水。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "下さい",
      "kana": "ください",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000549"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000549",
        "japanese": "ください",
        "kana": "ください",
        "pos": "Expression",
        "meanings": {
          "zh-TW": "請給我；請",
          "en": "please; please give me"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000549"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "下さい/ください is attested as a request form of くださる, including requesting a thing and auxiliary please-do constructions. The selected give-water request overlaps Master ください. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "下さい/ください is attested as a request form of くださる, including requesting a thing and auxiliary please-do constructions. The selected give-water request overlaps Master ください."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kudasai compared with source ください. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "水を下さい selects requesting water, not the separate te-form auxiliary construction. Preserve raw exp evidence; dictionary imperative origin does not authorize new morphology or controlled POS. Raw exp evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"please give; please do\",\"zh-TW\":\"請給我；請（請求用語）\"}. Please give me some water / 請給我水 preserves the request. Some and me are contextual in English; the Japanese does not quantify the water."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "水を下さい selects requesting water, not the separate te-form auxiliary construction. Preserve raw exp evidence; dictionary imperative origin does not authorize new morphology or controlled POS."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: みずを ください。 水を下さい selects requesting water, not the separate te-form auxiliary construction. Preserve raw exp evidence; dictionary imperative origin does not authorize new morphology or controlled POS."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please give me some water / 請給我水 preserves the request. Some and me are contextual in English; the Japanese does not quantify the water."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please give me some water / 請給我水 preserves the request. Some and me are contextual in English; the Japanese does not quantify the water."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "水を下さい selects requesting water, not the separate te-form auxiliary construction. Preserve raw exp evidence; dictionary imperative origin does not authorize new morphology or controlled POS. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%B8%8B%E3%81%95%E3%81%84-483808",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "下さい/ください is attested as a request form of くださる, including requesting a thing and auxiliary please-do constructions. The selected give-water request overlaps Master ください."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000549 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 水を下さい selects requesting water, not the separate te-form auxiliary construction. Preserve raw exp evidence; dictionary imperative origin does not authorize new morphology or controlled POS. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000120",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 216,
      "selectionId": "V170S005D000120",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1186760",
      "sourceEntryId": "1186760",
      "japanese": "化学",
      "kana": "かがく",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "化学",
        "correctedKana": "",
        "romaji": "kagaku",
        "baseForm": "化学",
        "meanings": {
          "en": "chemistry",
          "zh-TW": "化學"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "学校で化学を勉強しています。",
        "coreExampleKana": "がっこうで かがくを べんきょうして います。",
        "coreExampleTranslations": {
          "en": "I'm studying chemistry at school.",
          "zh-TW": "我在學校學習化學。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1186760",
      "sourceEntryId": "1186760",
      "japanese": "化学",
      "kana": "かがく",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000120",
      "sourceId": "N4-SRC-005",
      "entryId": "1186760",
      "japanese": "化学",
      "kana": "かがく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000120",
      "romaji": "kagaku",
      "baseForm": "化学",
      "canonicalHeadword": "化学",
      "meanings": {
        "en": "chemistry",
        "zh-TW": "化學"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "学校で化学を勉強しています。",
      "coreExampleKana": "がっこうで かがくを べんきょうして います。",
      "coreExampleTranslations": {
        "en": "I'm studying chemistry at school.",
        "zh-TW": "我在學校學習化學。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "化学",
      "kana": "かがく",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000711"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000711",
        "japanese": "科学",
        "kana": "かがく",
        "pos": "N",
        "meanings": {
          "zh-TW": "科學",
          "en": "science"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_DOMAIN_SENSES",
      "masterIds": [
        "V000711"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "化学/かがく is explicitly a branch of natural science studying substances and their changes. Master 科学 science is the broader domain, so the relationship is narrower-domain sense rather than unrelated homonymy or automatic duplication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "化学/かがく is explicitly a branch of natural science studying substances and their changes. Master 科学 science is the broader domain, so the relationship is narrower-domain sense rather than unrelated homonymy or automatic duplication."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kagaku compared with source かがく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "学校で化学を勉強しています selects studying chemistry at school. Scope, curricular specificity and whether the broader science entry should carry a relationship require adjudication. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"chemistry\",\"zh-TW\":\"化學\"}. I'm studying chemistry at school / 我在學校學習化學 preserves the subject domain and study location. No experiment, formula or scientific safety instruction is implied."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "学校で化学を勉強しています selects studying chemistry at school. Scope, curricular specificity and whether the broader science entry should carry a relationship require adjudication."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: がっこうで かがくを べんきょうして います。 学校で化学を勉強しています selects studying chemistry at school. Scope, curricular specificity and whether the broader science entry should carry a relationship require adjudication."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I'm studying chemistry at school / 我在學校學習化學 preserves the subject domain and study location. No experiment, formula or scientific safety instruction is implied."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I'm studying chemistry at school / 我在學校學習化學 preserves the subject domain and study location. No experiment, formula or scientific safety instruction is implied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "学校で化学を勉強しています selects studying chemistry at school. Scope, curricular specificity and whether the broader science entry should carry a relationship require adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%8C%96%E5%AD%A6-43287",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "化学/かがく is explicitly a branch of natural science studying substances and their changes. Master 科学 science is the broader domain, so the relationship is narrower-domain sense rather than unrelated homonymy or automatic duplication."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000711 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 学校で化学を勉強しています selects studying chemistry at school. Scope, curricular specificity and whether the broader science entry should carry a relationship require adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000121",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 217,
      "selectionId": "V170S005D000121",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1187870",
      "sourceEntryId": "1187870",
      "japanese": "仮定",
      "kana": "かてい",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "仮定",
        "correctedKana": "",
        "romaji": "katei",
        "baseForm": "仮定",
        "meanings": {
          "en": "assumption; hypothesis",
          "zh-TW": "假定；假設"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この仮定が正しいか確認します。",
        "coreExampleKana": "この かていが ただしいか かくにんします。",
        "coreExampleTranslations": {
          "en": "We'll check whether this assumption is correct.",
          "zh-TW": "我們會確認這個假設是否正確。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1187870",
      "sourceEntryId": "1187870",
      "japanese": "仮定",
      "kana": "かてい",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000121",
      "sourceId": "N4-SRC-005",
      "entryId": "1187870",
      "japanese": "仮定",
      "kana": "かてい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000121",
      "romaji": "katei",
      "baseForm": "仮定",
      "canonicalHeadword": "仮定",
      "meanings": {
        "en": "assumption; hypothesis",
        "zh-TW": "假定；假設"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "この仮定が正しいか確認します。",
      "coreExampleKana": "この かていが ただしいか かくにんします。",
      "coreExampleTranslations": {
        "en": "We'll check whether this assumption is correct.",
        "zh-TW": "我們會確認這個假設是否正確。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "仮定",
      "kana": "かてい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000290"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000290",
        "japanese": "家庭",
        "kana": "かてい",
        "pos": "N",
        "meanings": {
          "zh-TW": "家庭",
          "en": "home; household"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000290"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "仮定/かてい attests an assumption or premise, including suru usage. Master 家庭/かてい is the unrelated home/household noun. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "仮定/かてい attests an assumption or premise, including suru usage. Master 家庭/かてい is the unrelated home/household noun."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "katei compared with source かてい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この仮定が正しいか確認します uses the noun assumption as subject of an embedded whether-question. Raw vs/vt evidence is retained but not exemplified as 仮定する here. Raw n/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"assumption; hypothesis\",\"zh-TW\":\"假定；假設\"}. We'll check whether this assumption is correct / 我們會確認這個假設是否正確 preserves uncertainty rather than asserting the assumption is true. We is inferred from an omitted subject."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この仮定が正しいか確認します uses the noun assumption as subject of an embedded whether-question. Raw vs/vt evidence is retained but not exemplified as 仮定する here."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この かていが ただしいか かくにんします。 この仮定が正しいか確認します uses the noun assumption as subject of an embedded whether-question. Raw vs/vt evidence is retained but not exemplified as 仮定する here."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "We'll check whether this assumption is correct / 我們會確認這個假設是否正確 preserves uncertainty rather than asserting the assumption is true. We is inferred from an omitted subject."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "We'll check whether this assumption is correct / 我們會確認這個假設是否正確 preserves uncertainty rather than asserting the assumption is true. We is inferred from an omitted subject."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この仮定が正しいか確認します uses the noun assumption as subject of an embedded whether-question. Raw vs/vt evidence is retained but not exemplified as 仮定する here. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%BB%AE%E5%AE%9A-464679",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "仮定/かてい attests an assumption or premise, including suru usage. Master 家庭/かてい is the unrelated home/household noun."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000290 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この仮定が正しいか確認します uses the noun assumption as subject of an embedded whether-question. Raw vs/vt evidence is retained but not exemplified as 仮定する here. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000122",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 218,
      "selectionId": "V170S005D000122",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1188760",
      "sourceEntryId": "1188760",
      "japanese": "何時",
      "kana": "いつ",
      "sourcePosEvidence": [
        "pn"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "何時",
        "correctedKana": "",
        "romaji": "itsu",
        "baseForm": "何時",
        "meanings": {
          "en": "when (kanji spelling)",
          "zh-TW": "何時；什麼時候（漢字寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "何時帰りますか。",
        "coreExampleKana": "いつ かえりますか。",
        "coreExampleTranslations": {
          "en": "When will you return?",
          "zh-TW": "你什麼時候回來？"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1188760",
      "sourceEntryId": "1188760",
      "japanese": "何時",
      "kana": "いつ",
      "sourcePosEvidence": [
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000122",
      "sourceId": "N4-SRC-005",
      "entryId": "1188760",
      "japanese": "何時",
      "kana": "いつ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000122",
      "romaji": "itsu",
      "baseForm": "何時",
      "canonicalHeadword": "何時",
      "meanings": {
        "en": "when (kanji spelling)",
        "zh-TW": "何時；什麼時候（漢字寫法）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "何時帰りますか。",
      "coreExampleKana": "いつ かえりますか。",
      "coreExampleTranslations": {
        "en": "When will you return?",
        "zh-TW": "你什麼時候回來？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "何時",
      "kana": "いつ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000519"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000519",
        "japanese": "いつ",
        "kana": "いつ",
        "pos": "PRON",
        "meanings": {
          "zh-TW": "什麼時候",
          "en": "when"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000519"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The inspected Progressive Japanese-English entry explicitly reads 何時 as いつ and gives when questions. This selected written form overlaps Master いつ. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "The inspected Progressive Japanese-English entry explicitly reads 何時 as いつ and gives when questions. This selected written form overlaps Master いつ."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "itsu compared with source いつ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "何時帰りますか selects a general when-return question under authored いつ. Do not replace source kana with なんじ solely because the same kanji can ask a clock time in another context. Raw pn evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"when (kanji spelling)\",\"zh-TW\":\"何時；什麼時候（漢字寫法）\"}. When will you return? / 你什麼時候回來？ preserves the temporal question. You and return toward the speaker are contextual; no exact hour is requested by the selected いつ reading."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "何時帰りますか selects a general when-return question under authored いつ. Do not replace source kana with なんじ solely because the same kanji can ask a clock time in another context."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いつ かえりますか。 何時帰りますか selects a general when-return question under authored いつ. Do not replace source kana with なんじ solely because the same kanji can ask a clock time in another context."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "When will you return? / 你什麼時候回來？ preserves the temporal question. You and return toward the speaker are contextual; no exact hour is requested by the selected いつ reading."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "When will you return? / 你什麼時候回來？ preserves the temporal question. You and return toward the speaker are contextual; no exact hour is requested by the selected いつ reading."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "何時帰りますか selects a general when-return question under authored いつ. Do not replace source kana with なんじ solely because the same kanji can ask a clock time in another context. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/jeword/%E4%BD%95%E6%99%82",
        "dictionary": "プログレッシブ和英中辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected Progressive Japanese-English entry explicitly reads 何時 as いつ and gives when questions. This selected written form overlaps Master いつ."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000519 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 何時帰りますか selects a general when-return question under authored いつ. Do not replace source kana with なんじ solely because the same kanji can ask a clock time in another context. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000123",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 219,
      "selectionId": "V170S005D000123",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1188890",
      "sourceEntryId": "1188890",
      "japanese": "何時も",
      "kana": "いつも",
      "sourcePosEvidence": [
        "adj-no",
        "adv",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "何時も",
        "correctedKana": "",
        "romaji": "itsumo",
        "baseForm": "何時も",
        "meanings": {
          "en": "always; usually (kanji spelling)",
          "zh-TW": "總是；平常（漢字寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "何時も早く起きます。",
        "coreExampleKana": "いつも はやく おきます。",
        "coreExampleTranslations": {
          "en": "I always get up early.",
          "zh-TW": "我總是早起。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1188890",
      "sourceEntryId": "1188890",
      "japanese": "何時も",
      "kana": "いつも",
      "sourcePosEvidence": [
        "adj-no",
        "adv",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000123",
      "sourceId": "N4-SRC-005",
      "entryId": "1188890",
      "japanese": "何時も",
      "kana": "いつも",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "adv",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000123",
      "romaji": "itsumo",
      "baseForm": "何時も",
      "canonicalHeadword": "何時も",
      "meanings": {
        "en": "always; usually (kanji spelling)",
        "zh-TW": "總是；平常（漢字寫法）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "何時も早く起きます。",
      "coreExampleKana": "いつも はやく おきます。",
      "coreExampleTranslations": {
        "en": "I always get up early.",
        "zh-TW": "我總是早起。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "何時も",
      "kana": "いつも",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000076"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000076",
        "japanese": "いつも",
        "kana": "いつも",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "總是；平常",
          "en": "always; usually"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000076"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "何時も/いつも explicitly supports always as an adverb and usual occasions as a noun. The current example selects always, matching Master いつも. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "何時も/いつも explicitly supports always as an adverb and usual occasions as a noun. The current example selects always, matching Master いつも."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "itsumo compared with source いつも. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "何時も早く起きます describes getting up early regularly. The source kanji expression is not read なんじも from character-by-character guessing. Raw adj-no/adv/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"always; usually (kanji spelling)\",\"zh-TW\":\"總是；平常（漢字寫法）\"}. I always get up early / 我總是早起 preserves frequency and early rising. The example does not select only a vague some-of-the-time usually reading."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "何時も早く起きます describes getting up early regularly. The source kanji expression is not read なんじも from character-by-character guessing."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いつも はやく おきます。 何時も早く起きます describes getting up early regularly. The source kanji expression is not read なんじも from character-by-character guessing."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I always get up early / 我總是早起 preserves frequency and early rising. The example does not select only a vague some-of-the-time usually reading."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I always get up early / 我總是早起 preserves frequency and early rising. The example does not select only a vague some-of-the-time usually reading."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "何時も早く起きます describes getting up early regularly. The source kanji expression is not read なんじも from character-by-character guessing. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%BD%95%E6%99%82%E3%82%82-434697",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "何時も/いつも explicitly supports always as an adverb and usual occasions as a noun. The current example selects always, matching Master いつも."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000076 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 何時も早く起きます describes getting up early regularly. The source kanji expression is not read なんじも from character-by-character guessing. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000124",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 220,
      "selectionId": "V170S005D000124",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1189360",
      "sourceEntryId": "1189360",
      "japanese": "何方",
      "kana": "どちら",
      "sourcePosEvidence": [
        "pn"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "何方",
        "correctedKana": "",
        "romaji": "dochira",
        "baseForm": "何方",
        "meanings": {
          "en": "which; where (polite; kanji spelling)",
          "zh-TW": "哪一個；哪裡（禮貌語）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "何方に行きますか。",
        "coreExampleKana": "どちらに いきますか。",
        "coreExampleTranslations": {
          "en": "Which way are you going?",
          "zh-TW": "您要往哪個方向去？"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1189360",
      "sourceEntryId": "1189360",
      "japanese": "何方",
      "kana": "どちら",
      "sourcePosEvidence": [
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000124",
      "sourceId": "N4-SRC-005",
      "entryId": "1189360",
      "japanese": "何方",
      "kana": "どちら",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000124",
      "romaji": "dochira",
      "baseForm": "何方",
      "canonicalHeadword": "何方",
      "meanings": {
        "en": "which; where (polite; kanji spelling)",
        "zh-TW": "哪一個；哪裡（禮貌語）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "何方に行きますか。",
      "coreExampleKana": "どちらに いきますか。",
      "coreExampleTranslations": {
        "en": "Which way are you going?",
        "zh-TW": "您要往哪個方向去？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "何方",
      "kana": "どちら",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000600"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000600",
        "japanese": "どちら",
        "kana": "どちら",
        "pos": "N",
        "meanings": {
          "zh-TW": "哪邊；哪一位",
          "en": "which way; which one/person"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000600"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "何方/どちら is explicitly attested for an unspecified direction/place/choice and as a polite person reference. The selected direction overlaps Master どちら. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "何方/どちら is explicitly attested for an unspecified direction/place/choice and as a polite person reference. The selected direction overlaps Master どちら."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "dochira compared with source どちら. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "何方に行きますか asks direction/destination. Preserve どちら rather than other 何方 readings; source pn and dictionary pronoun do not automatically certify the project's N bucket. Raw pn evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"which; where (polite; kanji spelling)\",\"zh-TW\":\"哪一個；哪裡（禮貌語）\"}. Which way are you going? / 您要往哪個方向去？ preserves direction, with polite 您 compatible with ます. It does not select which person or require exactly two choices."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "何方に行きますか asks direction/destination. Preserve どちら rather than other 何方 readings; source pn and dictionary pronoun do not automatically certify the project's N bucket."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: どちらに いきますか。 何方に行きますか asks direction/destination. Preserve どちら rather than other 何方 readings; source pn and dictionary pronoun do not automatically certify the project's N bucket."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Which way are you going? / 您要往哪個方向去？ preserves direction, with polite 您 compatible with ます. It does not select which person or require exactly two choices."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Which way are you going? / 您要往哪個方向去？ preserves direction, with polite 您 compatible with ます. It does not select which person or require exactly two choices."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "何方に行きますか asks direction/destination. Preserve どちら rather than other 何方 readings; source pn and dictionary pronoun do not automatically certify the project's N bucket. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%BD%95%E6%96%B9-432432",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "何方/どちら is explicitly attested for an unspecified direction/place/choice and as a polite person reference. The selected direction overlaps Master どちら."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000600 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 何方に行きますか asks direction/destination. Preserve どちら rather than other 何方 readings; source pn and dictionary pronoun do not automatically certify the project's N bucket. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000125",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 221,
      "selectionId": "V170S005D000125",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1190570",
      "sourceEntryId": "1190570",
      "japanese": "加味",
      "kana": "かみ",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "加味",
        "correctedKana": "",
        "romaji": "kami",
        "baseForm": "加味",
        "meanings": {
          "en": "add an element; take into account",
          "zh-TW": "加入考量；添加"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "安全性を加味して計画します。",
        "coreExampleKana": "あんぜんせいを かみして けいかくします。",
        "coreExampleTranslations": {
          "en": "We plan while taking safety into account.",
          "zh-TW": "我們將安全性納入考量來規劃。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1190570",
      "sourceEntryId": "1190570",
      "japanese": "加味",
      "kana": "かみ",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000125",
      "sourceId": "N4-SRC-005",
      "entryId": "1190570",
      "japanese": "加味",
      "kana": "かみ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000125",
      "romaji": "kami",
      "baseForm": "加味",
      "canonicalHeadword": "加味",
      "meanings": {
        "en": "add an element; take into account",
        "zh-TW": "加入考量；添加"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "安全性を加味して計画します。",
      "coreExampleKana": "あんぜんせいを かみして けいかくします。",
      "coreExampleTranslations": {
        "en": "We plan while taking safety into account.",
        "zh-TW": "我們將安全性納入考量來規劃。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "加味",
      "kana": "かみ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000328"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000328",
        "japanese": "紙",
        "kana": "かみ",
        "pos": "N",
        "meanings": {
          "zh-TW": "紙",
          "en": "paper"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000328"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "加味/かみ attests adding another element, with noun/suru usage. The current abstract sense differs from Master 紙/かみ paper. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "加味/かみ attests adding another element, with noun/suru usage. The current abstract sense differs from Master 紙/かみ paper."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kami compared with source かみ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "安全性を加味して計画します takes safety into account in planning; this is an abstract element, not adding seasoning or physically adding paper. Raw n/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"add an element; take into account\",\"zh-TW\":\"加入考量；添加\"}. We plan while taking safety into account / 我們將安全性納入考量來規劃 preserves consideration during planning. It does not guarantee that a plan is safe or that assessment is complete."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "安全性を加味して計画します takes safety into account in planning; this is an abstract element, not adding seasoning or physically adding paper."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あんぜんせいを かみして けいかくします。 安全性を加味して計画します takes safety into account in planning; this is an abstract element, not adding seasoning or physically adding paper."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "We plan while taking safety into account / 我們將安全性納入考量來規劃 preserves consideration during planning. It does not guarantee that a plan is safe or that assessment is complete."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "We plan while taking safety into account / 我們將安全性納入考量來規劃 preserves consideration during planning. It does not guarantee that a plan is safe or that assessment is complete."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "安全性を加味して計画します takes safety into account in planning; this is an abstract element, not adding seasoning or physically adding paper. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%8A%A0%E5%91%B3-466300",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "加味/かみ attests adding another element, with noun/suru usage. The current abstract sense differs from Master 紙/かみ paper."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000328 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 安全性を加味して計画します takes safety into account in planning; this is an abstract element, not adding seasoning or physically adding paper. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000126",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 222,
      "selectionId": "V170S005D000126",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1190860",
      "sourceEntryId": "1190860",
      "japanese": "奇怪しい",
      "kana": "おかしい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "奇怪しい",
        "correctedKana": "",
        "romaji": "okashii",
        "baseForm": "奇怪しい",
        "meanings": {
          "en": "strange; funny (variant spelling)",
          "zh-TW": "奇怪；可笑（異體寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "その話は奇怪しいです。",
        "coreExampleKana": "その はなしは おかしいです。",
        "coreExampleTranslations": {
          "en": "That story is strange.",
          "zh-TW": "那個故事很奇怪。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1190860",
      "sourceEntryId": "1190860",
      "japanese": "奇怪しい",
      "kana": "おかしい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000126",
      "sourceId": "N4-SRC-005",
      "entryId": "1190860",
      "japanese": "奇怪しい",
      "kana": "おかしい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000126",
      "romaji": "okashii",
      "baseForm": "奇怪しい",
      "canonicalHeadword": "奇怪しい",
      "meanings": {
        "en": "strange; funny (variant spelling)",
        "zh-TW": "奇怪；可笑（異體寫法）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "その話は奇怪しいです。",
      "coreExampleKana": "その はなしは おかしいです。",
      "coreExampleTranslations": {
        "en": "That story is strange.",
        "zh-TW": "那個故事很奇怪。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "奇怪しい",
      "kana": "おかしい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000673"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000673",
        "japanese": "おかしい",
        "kana": "おかしい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "奇怪；好笑",
          "en": "strange; funny"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000673"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The current JMdict publisher entry lists exact 奇怪しい/おかしい with sK, a search-only kanji form. Its official field documentation recommends lookup-key use rather than regular display; this does not prove every such form invalid. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "coreExampleJapanese": "その話はおかしいです。"
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "The current JMdict publisher entry lists exact 奇怪しい/おかしい with sK, a search-only kanji form. Its official field documentation recommends lookup-key use rather than regular display; this does not prove every such form invalid."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "okashii compared with source おかしい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "その話は奇怪しいです selects strange. Recommend against another variant slot and propose ordinary kana その話はおかしいです。 for any reviewed reuse. Retain source 奇怪しい and pending orthography, without promoting search-only evidence into normal display approval. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"strange; funny (variant spelling)\",\"zh-TW\":\"奇怪；可笑（異體寫法）\"}. That story is strange / 那個故事很奇怪 preserves the selected odd/unusual sense. Funny/laughable is a broader gloss alternative, not the chosen example interpretation."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "その話は奇怪しいです selects strange. Recommend against another variant slot and propose ordinary kana その話はおかしいです。 for any reviewed reuse. Retain source 奇怪しい and pending orthography, without promoting search-only evidence into normal display approval."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: その はなしは おかしいです。 その話は奇怪しいです selects strange. Recommend against another variant slot and propose ordinary kana その話はおかしいです。 for any reviewed reuse. Retain source 奇怪しい and pending orthography, without promoting search-only evidence into normal display approval."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "That story is strange / 那個故事很奇怪 preserves the selected odd/unusual sense. Funny/laughable is a broader gloss alternative, not the chosen example interpretation."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "That story is strange / 那個故事很奇怪 preserves the selected odd/unusual sense. Funny/laughable is a broader gloss alternative, not the chosen example interpretation."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "その話は奇怪しいです selects strange. Recommend against another variant slot and propose ordinary kana その話はおかしいです。 for any reviewed reuse. Retain source 奇怪しい and pending orthography, without promoting search-only evidence into normal display approval. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.edrdg.org/jmwsgi/entr.py?disp=ed&g=1190860.1~2320575&svc=jmdict",
        "dictionary": "JMdict（EDRDG publisher entry）",
        "verifiedOn": "2026-10-23",
        "summary": "The current JMdict publisher entry lists exact 奇怪しい/おかしい with sK, a search-only kanji form. Its official field documentation recommends lookup-key use rather than regular display; this does not prove every such form invalid."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "publisher": "EDRDG",
        "verifiedOn": "2026-10-23",
        "summary": "sK means search-only kanji form: lookup-key use is recommended instead of regular display. The tag alone does not prove a form invalid."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000673 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: その話は奇怪しいです selects strange. Recommend against another variant slot and propose ordinary kana その話はおかしいです。 for any reviewed reuse. Retain source 奇怪しい and pending orthography, without promoting search-only evidence into normal display approval. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1190860",
      "sourceForm": "奇怪しい",
      "sourceKana": "おかしい",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.edrdg.org/jmwsgi/entr.py?disp=ed&g=1190860.1~2320575&svc=jmdict",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000127",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 223,
      "selectionId": "V170S005D000127",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1191740",
      "sourceEntryId": "1191740",
      "japanese": "家",
      "kana": "うち",
      "sourcePosEvidence": [
        "adv",
        "n",
        "pn"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "家",
        "correctedKana": "",
        "romaji": "uchi",
        "baseForm": "家",
        "meanings": {
          "en": "home; one's household",
          "zh-TW": "家；家裡"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "今日は家で勉強します。",
        "coreExampleKana": "きょうは うちで べんきょうします。",
        "coreExampleTranslations": {
          "en": "I will study at home today.",
          "zh-TW": "今天我要在家讀書。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1191740",
      "sourceEntryId": "1191740",
      "japanese": "家",
      "kana": "うち",
      "sourcePosEvidence": [
        "adv",
        "n",
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000127",
      "sourceId": "N4-SRC-005",
      "entryId": "1191740",
      "japanese": "家",
      "kana": "うち",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv",
        "n",
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000127",
      "romaji": "uchi",
      "baseForm": "家",
      "canonicalHeadword": "家",
      "meanings": {
        "en": "home; one's household",
        "zh-TW": "家；家裡"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "今日は家で勉強します。",
      "coreExampleKana": "きょうは うちで べんきょうします。",
      "coreExampleTranslations": {
        "en": "I will study at home today.",
        "zh-TW": "今天我要在家讀書。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "家",
      "kana": "うち",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000651"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000651",
        "japanese": "うち",
        "kana": "うち",
        "pos": "N",
        "meanings": {
          "zh-TW": "裡面；之內",
          "en": "inside; within"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_POLYSEMOUS_SENSES",
      "masterIds": [
        "V000651"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "内/うち explicitly permits 家 for one's home/household, besides inside/within senses. Master うち inside is related polysemy; Master 家/いえ also overlaps the selected home sense despite a different reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "内/うち explicitly permits 家 for one's home/household, besides inside/within senses. Master うち inside is related polysemy; Master 家/いえ also overlaps the selected home sense despite a different reading."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "uchi compared with source うち. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "今日は家で勉強します selects studying at home under source うち. It is not the pronoun I usage or the suffix 家/け; compare that provisional homograph separately before curricular/slot decisions. Raw adv/n/pn evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"home; one's household\",\"zh-TW\":\"家；家裡\"}. I will study at home today / 今天我要在家讀書 preserves home and today. Future intention in Chinese/English is contextual from the nonpast and does not establish an already completed session."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "今日は家で勉強します selects studying at home under source うち. It is not the pronoun I usage or the suffix 家/け; compare that provisional homograph separately before curricular/slot decisions."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: きょうは うちで べんきょうします。 今日は家で勉強します selects studying at home under source うち. It is not the pronoun I usage or the suffix 家/け; compare that provisional homograph separately before curricular/slot decisions."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I will study at home today / 今天我要在家讀書 preserves home and today. Future intention in Chinese/English is contextual from the nonpast and does not establish an already completed session."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I will study at home today / 今天我要在家讀書 preserves home and today. Future intention in Chinese/English is contextual from the nonpast and does not establish an already completed session."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "今日は家で勉強します selects studying at home under source うち. It is not the pronoun I usage or the suffix 家/け; compare that provisional homograph separately before curricular/slot decisions. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%86%85-440222",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "内/うち explicitly permits 家 for one's home/household, besides inside/within senses. Master うち inside is related polysemy; Master 家/いえ also overlaps the selected home sense despite a different reading."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%AE%B6-29803",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The 家 page separately attests 接尾 け after surnames for a family or its members. Master 毛/け is a distinct hair/fur noun; the suffix has related household semantics to Master 家/いえ without being a standalone synonym."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000651 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 今日は家で勉強します selects studying at home under source うち. It is not the pronoun I usage or the suffix 家/け; compare that provisional homograph separately before curricular/slot decisions. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000041",
          "japanese": "家",
          "kana": "いえ",
          "pos": "N",
          "meanings": {
            "zh-TW": "家；房子",
            "en": "house; home"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "家/うち home/household overlaps Master 家/いえ V000041 as well as the related inside/home polysemy of Master うち. Different readings do not decide a separate slot; reading, register and curricular relationships remain pending.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000128",
        "sourceSnapshot": {
          "slot": 224,
          "selectionId": "V170S005D000128",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1191750",
          "sourceEntryId": "1191750",
          "japanese": "家",
          "kana": "け",
          "sourcePosEvidence": [
            "suf"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "家",
            "correctedKana": "",
            "romaji": "ke",
            "baseForm": "家",
            "meanings": {
              "en": "family; household (suffix)",
              "zh-TW": "家族；家門（接尾語）"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "田中家の皆さんが集まりました。",
            "coreExampleKana": "たなかけの みなさんが あつまりました。",
            "coreExampleTranslations": {
              "en": "Members of the Tanaka family gathered.",
              "zh-TW": "田中家的人都聚在一起了。"
            },
            "reviewerId": "",
            "reviewDate": "",
            "reviewEvidence": "",
            "exampleReviewEvidence": "",
            "draftReviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
            "reviewerApproved": false,
            "coreExampleReviewed": false
          },
          "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
          "eligibleForPromotion": false
        },
        "linguisticRisks": [],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "Source homograph 家 has distinct authored readings and roles: home noun うち and family-name suffix け. Compare their related household meanings without assigning a standalone noun role to the suffix or a completed slot decision.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000128",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 224,
      "selectionId": "V170S005D000128",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1191750",
      "sourceEntryId": "1191750",
      "japanese": "家",
      "kana": "け",
      "sourcePosEvidence": [
        "suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "家",
        "correctedKana": "",
        "romaji": "ke",
        "baseForm": "家",
        "meanings": {
          "en": "family; household (suffix)",
          "zh-TW": "家族；家門（接尾語）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "田中家の皆さんが集まりました。",
        "coreExampleKana": "たなかけの みなさんが あつまりました。",
        "coreExampleTranslations": {
          "en": "Members of the Tanaka family gathered.",
          "zh-TW": "田中家的人都聚在一起了。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1191750",
      "sourceEntryId": "1191750",
      "japanese": "家",
      "kana": "け",
      "sourcePosEvidence": [
        "suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000128",
      "sourceId": "N4-SRC-005",
      "entryId": "1191750",
      "japanese": "家",
      "kana": "け",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000128",
      "romaji": "ke",
      "baseForm": "家",
      "canonicalHeadword": "家",
      "meanings": {
        "en": "family; household (suffix)",
        "zh-TW": "家族；家門（接尾語）"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "田中家の皆さんが集まりました。",
      "coreExampleKana": "たなかけの みなさんが あつまりました。",
      "coreExampleTranslations": {
        "en": "Members of the Tanaka family gathered.",
        "zh-TW": "田中家的人都聚在一起了。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "家",
      "kana": "け",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000776"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000776",
        "japanese": "毛",
        "kana": "け",
        "pos": "N",
        "meanings": {
          "zh-TW": "毛；毛髮",
          "en": "hair; fur"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000776"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The 家 page separately attests 接尾 け after surnames for a family or its members. Master 毛/け is a distinct hair/fur noun; the suffix has related household semantics to Master 家/いえ without being a standalone synonym. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "The 家 page separately attests 接尾 け after surnames for a family or its members. Master 毛/け is a distinct hair/fur noun; the suffix has related household semantics to Master 家/いえ without being a standalone synonym."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ke compared with source け. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "田中家の皆さんが集まりました illustrates suffix 家/け inside 田中家/たなかけ. This is bound-suffix usage evidence, not proof of a standalone け noun. Its placement in lexical versus suffix/Help learning content remains pending. Raw suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"family; household (suffix)\",\"zh-TW\":\"家族；家門（接尾語）\"}. Members of the Tanaka family gathered / 田中家的人都聚在一起了 preserves the named family and gathering. The example selects the surname-family suffix, not honorific 官職 suffix use or hair."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "田中家の皆さんが集まりました illustrates suffix 家/け inside 田中家/たなかけ. This is bound-suffix usage evidence, not proof of a standalone け noun. Its placement in lexical versus suffix/Help learning content remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: たなかけの みなさんが あつまりました。 田中家の皆さんが集まりました illustrates suffix 家/け inside 田中家/たなかけ. This is bound-suffix usage evidence, not proof of a standalone け noun. Its placement in lexical versus suffix/Help learning content remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Members of the Tanaka family gathered / 田中家的人都聚在一起了 preserves the named family and gathering. The example selects the surname-family suffix, not honorific 官職 suffix use or hair."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Members of the Tanaka family gathered / 田中家的人都聚在一起了 preserves the named family and gathering. The example selects the surname-family suffix, not honorific 官職 suffix use or hair."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "田中家の皆さんが集まりました illustrates suffix 家/け inside 田中家/たなかけ. This is bound-suffix usage evidence, not proof of a standalone け noun. Its placement in lexical versus suffix/Help learning content remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%AE%B6-29803",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The 家 page separately attests 接尾 け after surnames for a family or its members. Master 毛/け is a distinct hair/fur noun; the suffix has related household semantics to Master 家/いえ without being a standalone synonym."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000776 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 田中家の皆さんが集まりました illustrates suffix 家/け inside 田中家/たなかけ. This is bound-suffix usage evidence, not proof of a standalone け noun. Its placement in lexical versus suffix/Help learning content remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000041",
          "japanese": "家",
          "kana": "いえ",
          "pos": "N",
          "meanings": {
            "zh-TW": "家；房子",
            "en": "house; home"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Suffix 家/け denotes a named family or its members. It is related to Master 家/いえ household semantics, with a different bound grammatical role; this is neither an unrelated sense nor an automatically approved standalone synonym.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000127",
        "sourceSnapshot": {
          "slot": 223,
          "selectionId": "V170S005D000127",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1191740",
          "sourceEntryId": "1191740",
          "japanese": "家",
          "kana": "うち",
          "sourcePosEvidence": [
            "adv",
            "n",
            "pn"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "家",
            "correctedKana": "",
            "romaji": "uchi",
            "baseForm": "家",
            "meanings": {
              "en": "home; one's household",
              "zh-TW": "家；家裡"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "今日は家で勉強します。",
            "coreExampleKana": "きょうは うちで べんきょうします。",
            "coreExampleTranslations": {
              "en": "I will study at home today.",
              "zh-TW": "今天我要在家讀書。"
            },
            "reviewerId": "",
            "reviewDate": "",
            "reviewEvidence": "",
            "exampleReviewEvidence": "",
            "draftReviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
            "reviewerApproved": false,
            "coreExampleReviewed": false
          },
          "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
          "eligibleForPromotion": false
        },
        "linguisticRisks": [],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "Source homograph 家 has distinct authored readings and roles: home noun うち and family-name suffix け. Compare their related household meanings without assigning a standalone noun role to the suffix or a completed slot decision.",
        "adjudicated": false
      }
    ],
    "targetUsageEvidence": {
      "kind": "BOUND_SUFFIX_IN_EXAMPLE",
      "sourceHeadword": "家",
      "sourceKana": "け",
      "sourcePos": "suf",
      "exampleJapaneseSegment": "田中家",
      "exampleKanaSegment": "たなかけ",
      "standaloneEvidenceClaimed": false,
      "adjudicated": false,
      "dictionaryUrl": "https://kotobank.jp/word/%E5%AE%B6-29803",
      "rationale": "The dictionary separately attests け as a suffix after surnames; the authored 田中家/たなかけ segment illustrates that bound use. This does not prove standalone け usage or determine lexical/Help placement."
    }
  },
  {
    "selectionId": "V170S005D000129",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 225,
      "selectionId": "V170S005D000129",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1191980",
      "sourceEntryId": "1191980",
      "japanese": "家事",
      "kana": "かじ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "家事",
        "correctedKana": "",
        "romaji": "kaji",
        "baseForm": "家事",
        "meanings": {
          "en": "housework; household chores",
          "zh-TW": "家務"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "週末は家事をします。",
        "coreExampleKana": "しゅうまつは かじを します。",
        "coreExampleTranslations": {
          "en": "I do housework on weekends.",
          "zh-TW": "我週末做家事。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1191980",
      "sourceEntryId": "1191980",
      "japanese": "家事",
      "kana": "かじ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000129",
      "sourceId": "N4-SRC-005",
      "entryId": "1191980",
      "japanese": "家事",
      "kana": "かじ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000129",
      "romaji": "kaji",
      "baseForm": "家事",
      "canonicalHeadword": "家事",
      "meanings": {
        "en": "housework; household chores",
        "zh-TW": "家務"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "週末は家事をします。",
      "coreExampleKana": "しゅうまつは かじを します。",
      "coreExampleTranslations": {
        "en": "I do housework on weekends.",
        "zh-TW": "我週末做家事。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "家事",
      "kana": "かじ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000714"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000714",
        "japanese": "火事",
        "kana": "かじ",
        "pos": "N",
        "meanings": {
          "zh-TW": "火災",
          "en": "fire"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000714"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "家事/かじ includes domestic affairs and household tasks. Master 火事/かじ is the different fire noun; the example selects chores. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "家事/かじ includes domestic affairs and household tasks. Master 火事/かじ is the different fire noun; the example selects chores."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaji compared with source かじ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "週末は家事をします describes doing household work on weekends. It does not demonstrate an uncontrolled new suru conjugation family or every domestic legal-affairs meaning. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"housework; household chores\",\"zh-TW\":\"家務\"}. I do housework on weekends / 我週末做家事 preserves the habitual chores context. Japanese has no explicit plural-weekend marker; this is a compatible habitual interpretation."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "週末は家事をします describes doing household work on weekends. It does not demonstrate an uncontrolled new suru conjugation family or every domestic legal-affairs meaning."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: しゅうまつは かじを します。 週末は家事をします describes doing household work on weekends. It does not demonstrate an uncontrolled new suru conjugation family or every domestic legal-affairs meaning."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I do housework on weekends / 我週末做家事 preserves the habitual chores context. Japanese has no explicit plural-weekend marker; this is a compatible habitual interpretation."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I do housework on weekends / 我週末做家事 preserves the habitual chores context. Japanese has no explicit plural-weekend marker; this is a compatible habitual interpretation."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "週末は家事をします describes doing household work on weekends. It does not demonstrate an uncontrolled new suru conjugation family or every domestic legal-affairs meaning. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%AE%B6%E4%BA%8B-44233",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "家事/かじ includes domestic affairs and household tasks. Master 火事/かじ is the different fire noun; the example selects chores."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
        "summary": "Current V000714 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 週末は家事をします describes doing household work on weekends. It does not demonstrate an uncontrolled new suru conjugation family or every domestic legal-affairs meaning. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  }
];
