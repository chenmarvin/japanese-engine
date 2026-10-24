'use strict';
// Authored batch-11 GPT-6 AI recommendations, not editorial decisions. Sources and pending flags remain intact.
module.exports = [
  {
    "selectionId": "V170S005D000155",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 251,
      "selectionId": "V170S005D000155",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1202450",
      "sourceEntryId": "1202450",
      "japanese": "空ける",
      "kana": "あける",
      "sourcePosEvidence": [
        "v1",
        "vi",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "空ける",
        "correctedKana": "",
        "romaji": "akeru",
        "baseForm": "空ける",
        "meanings": {
          "en": "open; make space",
          "zh-TW": "打開；騰出"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "窓を空けてください。",
        "coreExampleKana": "まどを あけて ください。",
        "coreExampleTranslations": {
          "en": "Please open the window.",
          "zh-TW": "請把窗戶打開。"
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
      "sourceRef": "Source005:1202450",
      "sourceEntryId": "1202450",
      "japanese": "空ける",
      "kana": "あける",
      "sourcePosEvidence": [
        "v1",
        "vi",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000155",
      "sourceId": "N4-SRC-005",
      "entryId": "1202450",
      "japanese": "空ける",
      "kana": "あける",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vi",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000155",
      "romaji": "akeru",
      "baseForm": "空ける",
      "canonicalHeadword": "空ける",
      "meanings": {
        "en": "open; make space",
        "zh-TW": "打開；騰出"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "窓を空けてください。",
      "coreExampleKana": "まどを あけて ください。",
      "coreExampleTranslations": {
        "en": "Please open the window.",
        "zh-TW": "請把窗戶打開。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "空ける",
      "kana": "あける",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000125"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000125",
        "japanese": "開ける",
        "kana": "あける",
        "pos": "V2",
        "meanings": {
          "zh-TW": "打開",
          "en": "open"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_POLYSEMOUS_SENSES",
      "masterIds": [
        "V000125"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "明ける／開ける／空ける distinguishes making empty space (空ける) from opening a window (開ける). Master 開ける selects the latter; these are related senses, not unrestricted interchangeable spellings. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "to empty; to make space; to vacate",
        "zh-TW": "騰空；騰出空間"
      },
      "coreExampleJapanese": "部屋を空けてください。",
      "coreExampleKana": "へやを あけて ください。",
      "coreExampleTranslations": {
        "en": "Please vacate the room.",
        "zh-TW": "請把房間騰空。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "明ける／開ける／空ける distinguishes making empty space (空ける) from opening a window (開ける). Master 開ける selects the latter; these are related senses, not unrestricted interchangeable spellings."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "akeru compared with source あける. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "The window request uses the opening sense and leaves the HEADWORD_SURFACE_REQUIRES_INSPECTION flag pending. Propose a room-vacating example selecting 空ける; the source glyph, original example and flag remain intact. Raw v1/vi/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"open; make space\",\"zh-TW\":\"打開；騰出\"}. Current translations match the window request but do not demonstrate the space-vacating sense. Proposed bilingual room request is AI-authored, unapplied and requires editorial review."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "The window request uses the opening sense and leaves the HEADWORD_SURFACE_REQUIRES_INSPECTION flag pending. Propose a room-vacating example selecting 空ける; the source glyph, original example and flag remain intact."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: まどを あけて ください。 The window request uses the opening sense and leaves the HEADWORD_SURFACE_REQUIRES_INSPECTION flag pending. Propose a room-vacating example selecting 空ける; the source glyph, original example and flag remain intact."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current translations match the window request but do not demonstrate the space-vacating sense. Proposed bilingual room request is AI-authored, unapplied and requires editorial review."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current translations match the window request but do not demonstrate the space-vacating sense. Proposed bilingual room request is AI-authored, unapplied and requires editorial review."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "The window request uses the opening sense and leaves the HEADWORD_SURFACE_REQUIRES_INSPECTION flag pending. Propose a room-vacating example selecting 空ける; the source glyph, original example and flag remain intact. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%98%8E%E3%81%91%E3%82%8B-423836",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "明ける／開ける／空ける distinguishes making empty space (空ける) from opening a window (開ける). Master 開ける selects the latter; these are related senses, not unrestricted interchangeable spellings."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000125 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: The window request uses the opening sense and leaves the HEADWORD_SURFACE_REQUIRES_INSPECTION flag pending. Propose a room-vacating example selecting 空ける; the source glyph, original example and flag remain intact. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000156",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 252,
      "selectionId": "V170S005D000156",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1202780",
      "sourceEntryId": "1202780",
      "japanese": "開城",
      "kana": "かいじょう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "開城",
        "correctedKana": "",
        "romaji": "kaijou",
        "baseForm": "開城",
        "meanings": {
          "en": "surrender of a castle",
          "zh-TW": "開城；開門投降"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "城の開城が決まりました。",
        "coreExampleKana": "しろの かいじょうが きまりました。",
        "coreExampleTranslations": {
          "en": "The surrender of the castle was decided.",
          "zh-TW": "已決定開城投降。"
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
      "sourceRef": "Source005:1202780",
      "sourceEntryId": "1202780",
      "japanese": "開城",
      "kana": "かいじょう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000156",
      "sourceId": "N4-SRC-005",
      "entryId": "1202780",
      "japanese": "開城",
      "kana": "かいじょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000156",
      "romaji": "kaijou",
      "baseForm": "開城",
      "canonicalHeadword": "開城",
      "meanings": {
        "en": "surrender of a castle",
        "zh-TW": "開城；開門投降"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "城の開城が決まりました。",
      "coreExampleKana": "しろの かいじょうが きまりました。",
      "coreExampleTranslations": {
        "en": "The surrender of the castle was decided.",
        "zh-TW": "已決定開城投降。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "開城",
      "kana": "かいじょう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000708"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000708",
        "japanese": "会場",
        "kana": "かいじょう",
        "pos": "N",
        "meanings": {
          "zh-TW": "會場",
          "en": "venue; meeting place"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000708"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The separate かいじょう subentry attests surrendering a castle/fortress; the prominent ケソン city heading is not the selected sense. Master 会場 denotes a venue. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "The separate かいじょう subentry attests surrendering a castle/fortress; the prominent ケソン city heading is not the selected sense. Master 会場 denotes a venue."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaijou compared with source かいじょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "城の開城が決まりました is interpretable historical surrender language; しろの/かいじょう/きまりました aligns with the whole sentence. Historical-domain relevance and curriculum placement remain pending. Raw n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"surrender of a castle\",\"zh-TW\":\"開城；開門投降\"}. Both translations convey the surrender decision; Chinese 開城投降 avoids confusing venue opening. No historical event or agent is supplied."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "城の開城が決まりました is interpretable historical surrender language; しろの/かいじょう/きまりました aligns with the whole sentence. Historical-domain relevance and curriculum placement remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: しろの かいじょうが きまりました。 城の開城が決まりました is interpretable historical surrender language; しろの/かいじょう/きまりました aligns with the whole sentence. Historical-domain relevance and curriculum placement remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations convey the surrender decision; Chinese 開城投降 avoids confusing venue opening. No historical event or agent is supplied."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations convey the surrender decision; Chinese 開城投降 avoids confusing venue opening. No historical event or agent is supplied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "城の開城が決まりました is interpretable historical surrender language; しろの/かいじょう/きまりました aligns with the whole sentence. Historical-domain relevance and curriculum placement remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%96%8B%E5%9F%8E-457586",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The separate かいじょう subentry attests surrendering a castle/fortress; the prominent ケソン city heading is not the selected sense. Master 会場 denotes a venue."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000708 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 城の開城が決まりました is interpretable historical surrender language; しろの/かいじょう/きまりました aligns with the whole sentence. Historical-domain relevance and curriculum placement remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000157",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 253,
      "selectionId": "V170S005D000157",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1202790",
      "sourceEntryId": "1202790",
      "japanese": "開場",
      "kana": "かいじょう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "開場",
        "correctedKana": "",
        "romaji": "kaijou",
        "baseForm": "開場",
        "meanings": {
          "en": "opening of a venue",
          "zh-TW": "開場；開放入場"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "会場は午後六時に開場します。",
        "coreExampleKana": "かいじょうは ごご ろくじに かいじょうします。",
        "coreExampleTranslations": {
          "en": "The venue opens at six in the evening.",
          "zh-TW": "會場於下午六點開放入場。"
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
      "sourceRef": "Source005:1202790",
      "sourceEntryId": "1202790",
      "japanese": "開場",
      "kana": "かいじょう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000157",
      "sourceId": "N4-SRC-005",
      "entryId": "1202790",
      "japanese": "開場",
      "kana": "かいじょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000157",
      "romaji": "kaijou",
      "baseForm": "開場",
      "canonicalHeadword": "開場",
      "meanings": {
        "en": "opening of a venue",
        "zh-TW": "開場；開放入場"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "会場は午後六時に開場します。",
      "coreExampleKana": "かいじょうは ごご ろくじに かいじょうします。",
      "coreExampleTranslations": {
        "en": "The venue opens at six in the evening.",
        "zh-TW": "會場於下午六點開放入場。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "開場",
      "kana": "かいじょう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000708"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000708",
        "japanese": "会場",
        "kana": "かいじょう",
        "pos": "N",
        "meanings": {
          "zh-TW": "會場",
          "en": "venue; meeting place"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000708"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "広辞典 attests 開場/かいじょう as opening entrances and beginning admission. Master 会場 names the venue rather than the opening event. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "広辞典 attests 開場/かいじょう as opening entrances and beginning admission. Master 会場 names the venue rather than the opening event."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaijou compared with source かいじょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "会場は午後六時に開場します uses noun/suru event usage and the paired homophones coherently; ごごろくじ and both かいじょう readings align. Admission versus performance-start semantics must remain explicit. Raw n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"opening of a venue\",\"zh-TW\":\"開場；開放入場\"}. The English venue-opens wording and Chinese 開放入場 select admission, not 開演. Separate-slot/curriculum adjudication remains pending."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "会場は午後六時に開場します uses noun/suru event usage and the paired homophones coherently; ごごろくじ and both かいじょう readings align. Admission versus performance-start semantics must remain explicit."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かいじょうは ごご ろくじに かいじょうします。 会場は午後六時に開場します uses noun/suru event usage and the paired homophones coherently; ごごろくじ and both かいじょう readings align. Admission versus performance-start semantics must remain explicit."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The English venue-opens wording and Chinese 開放入場 select admission, not 開演. Separate-slot/curriculum adjudication remains pending."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The English venue-opens wording and Chinese 開放入場 select admission, not 開演. Separate-slot/curriculum adjudication remains pending."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "会場は午後六時に開場します uses noun/suru event usage and the paired homophones coherently; ごごろくじ and both かいじょう readings align. Admission versus performance-start semantics must remain explicit. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://imidas.jp/kojiten/detail/W-06-0-306-06.html",
        "dictionary": "広辞典（集英社 imidas）",
        "verifiedOn": "2026-10-23",
        "summary": "広辞典 attests 開場/かいじょう as opening entrances and beginning admission. Master 会場 names the venue rather than the opening event."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000708 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 会場は午後六時に開場します uses noun/suru event usage and the paired homophones coherently; ごごろくじ and both かいじょう readings align. Admission versus performance-start semantics must remain explicit. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000158",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 254,
      "selectionId": "V170S005D000158",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1203250",
      "sourceEntryId": "1203250",
      "japanese": "外",
      "kana": "と",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "外",
        "correctedKana": "",
        "romaji": "to",
        "baseForm": "外",
        "meanings": {
          "en": "outside (archaic reading)",
          "zh-TW": "外面（古語讀法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "外に出てください。",
        "coreExampleKana": "そとに でてください。",
        "coreExampleTranslations": {
          "en": "Please go outside.",
          "zh-TW": "請到外面去。"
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
      "sourceRef": "Source005:1203250",
      "sourceEntryId": "1203250",
      "japanese": "外",
      "kana": "と",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000158",
      "sourceId": "N4-SRC-005",
      "entryId": "1203250",
      "japanese": "外",
      "kana": "と",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000158",
      "romaji": "to",
      "baseForm": "外",
      "canonicalHeadword": "外",
      "meanings": {
        "en": "outside (archaic reading)",
        "zh-TW": "外面（古語讀法）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
      "coreExampleJapanese": "外に出てください。",
      "coreExampleKana": "そとに でてください。",
      "coreExampleTranslations": {
        "en": "Please go outside.",
        "zh-TW": "請到外面去。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "外",
      "kana": "と",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000430"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000430",
        "japanese": "戸",
        "kana": "と",
        "pos": "N",
        "meanings": {
          "zh-TW": "門；拉門",
          "en": "door; sliding door"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000430"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "外 has separate と outside/屋外 and modern そと subentries. Master 戸/と is a door; Master 外/そと shares the outside sense at another reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "外 has separate と outside/屋外 and modern そと subentries. Master 戸/と is a door; Master 外/そと shares the outside sense at another reading."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "to compared with source と. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "The full kana example says そとにでてください and therefore does not demonstrate source と. Preserve the attested old reading and defer source/example/register reconciliation rather than declaring it invalid. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"outside (archaic reading)\",\"zh-TW\":\"外面（古語讀法）\"}. English and Chinese translate the supplied modern outside request, not evidence that the target is pronounced と. Register and example replacement remain editorial decisions."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "The full kana example says そとにでてください and therefore does not demonstrate source と. Preserve the attested old reading and defer source/example/register reconciliation rather than declaring it invalid."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: そとに でてください。 The full kana example says そとにでてください and therefore does not demonstrate source と. Preserve the attested old reading and defer source/example/register reconciliation rather than declaring it invalid."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English and Chinese translate the supplied modern outside request, not evidence that the target is pronounced と. Register and example replacement remain editorial decisions."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English and Chinese translate the supplied modern outside request, not evidence that the target is pronounced と. Register and example replacement remain editorial decisions."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "The full kana example says そとにでてください and therefore does not demonstrate source と. Preserve the attested old reading and defer source/example/register reconciliation rather than declaring it invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%A4%96-456686",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "外 has separate と outside/屋外 and modern そと subentries. Master 戸/と is a door; Master 外/そと shares the outside sense at another reading."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000430 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: The full kana example says そとにでてください and therefore does not demonstrate source と. Preserve the attested old reading and defer source/example/register reconciliation rather than declaring it invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000416",
          "japanese": "外",
          "kana": "そと",
          "pos": "N",
          "meanings": {
            "zh-TW": "外面；外部",
            "en": "outside"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 外/そと shares the outside sense; source と is attested old usage while the example explicitly says そと. Separate reading/register and slot treatment remains pending.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000159",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 255,
      "selectionId": "V170S005D000159",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1203260",
      "sourceEntryId": "1203260",
      "japanese": "外",
      "kana": "ほか",
      "sourcePosEvidence": [
        "adj-no",
        "adv",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "外",
        "correctedKana": "",
        "romaji": "hoka",
        "baseForm": "外",
        "meanings": {
          "en": "other; besides",
          "zh-TW": "其他；除此之外"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "外に質問はありますか。",
        "coreExampleKana": "ほかに しつもんは ありますか。",
        "coreExampleTranslations": {
          "en": "Do you have any other questions?",
          "zh-TW": "還有其他問題嗎？"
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
      "sourceRef": "Source005:1203260",
      "sourceEntryId": "1203260",
      "japanese": "外",
      "kana": "ほか",
      "sourcePosEvidence": [
        "adj-no",
        "adv",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000159",
      "sourceId": "N4-SRC-005",
      "entryId": "1203260",
      "japanese": "外",
      "kana": "ほか",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "adv",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000159",
      "romaji": "hoka",
      "baseForm": "外",
      "canonicalHeadword": "外",
      "meanings": {
        "en": "other; besides",
        "zh-TW": "其他；除此之外"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "外に質問はありますか。",
      "coreExampleKana": "ほかに しつもんは ありますか。",
      "coreExampleTranslations": {
        "en": "Do you have any other questions?",
        "zh-TW": "還有其他問題嗎？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "外",
      "kana": "ほか",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000262"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000262",
        "japanese": "他",
        "kana": "ほか",
        "pos": "N",
        "meanings": {
          "zh-TW": "其他；別的",
          "en": "other; another"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000262"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "外／他 explicitly attests ほか for other people/things. The selected other-questions sense overlaps Master 他/ほか. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "外／他 explicitly attests ほか for other people/things. The selected other-questions sense overlaps Master 他/ほか."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hoka compared with source ほか. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "外に質問はありますか is readable as ほか in context but the glyph can suggest そと without the kana. Both the question and full kana align with the selected other sense; spelling instruction remains pending. Raw adj-no/adv/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"other; besides\",\"zh-TW\":\"其他；除此之外\"}. Both translations accurately ask about additional questions. Reject the additional selected-sense slot as an AI recommendation, not every use of 外."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "外に質問はありますか is readable as ほか in context but the glyph can suggest そと without the kana. Both the question and full kana align with the selected other sense; spelling instruction remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ほかに しつもんは ありますか。 外に質問はありますか is readable as ほか in context but the glyph can suggest そと without the kana. Both the question and full kana align with the selected other sense; spelling instruction remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations accurately ask about additional questions. Reject the additional selected-sense slot as an AI recommendation, not every use of 外."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations accurately ask about additional questions. Reject the additional selected-sense slot as an AI recommendation, not every use of 外."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "外に質問はありますか is readable as ほか in context but the glyph can suggest そと without the kana. Both the question and full kana align with the selected other sense; spelling instruction remains pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%A4%96-456686",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "外／他 explicitly attests ほか for other people/things. The selected other-questions sense overlaps Master 他/ほか."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000262 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 外に質問はありますか is readable as ほか in context but the glyph can suggest そと without the kana. Both the question and full kana align with the selected other sense; spelling instruction remains pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000160",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 256,
      "selectionId": "V170S005D000160",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1204300",
      "sourceEntryId": "1204300",
      "japanese": "咳",
      "kana": "せき",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "咳",
        "correctedKana": "",
        "romaji": "seki",
        "baseForm": "咳",
        "meanings": {
          "en": "cough",
          "zh-TW": "咳嗽"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "夜になると咳が出ます。",
        "coreExampleKana": "よるに なると せきが でます。",
        "coreExampleTranslations": {
          "en": "I cough at night.",
          "zh-TW": "到了晚上我就會咳嗽。"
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
      "sourceRef": "Source005:1204300",
      "sourceEntryId": "1204300",
      "japanese": "咳",
      "kana": "せき",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000160",
      "sourceId": "N4-SRC-005",
      "entryId": "1204300",
      "japanese": "咳",
      "kana": "せき",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000160",
      "romaji": "seki",
      "baseForm": "咳",
      "canonicalHeadword": "咳",
      "meanings": {
        "en": "cough",
        "zh-TW": "咳嗽"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "夜になると咳が出ます。",
      "coreExampleKana": "よるに なると せきが でます。",
      "coreExampleTranslations": {
        "en": "I cough at night.",
        "zh-TW": "到了晚上我就會咳嗽。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "咳",
      "kana": "せき",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000899"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000899",
        "japanese": "席",
        "kana": "せき",
        "pos": "N",
        "meanings": {
          "zh-TW": "座位",
          "en": "seat"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000899"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The separate せき noun entry under 咳 attests cough, distinct from Master 席 seat. The ガイ page title is not the target reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "The separate せき noun entry under 咳 attests cough, distinct from Master 席 seat. The ガイ page title is not the target reading."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "seki compared with source せき. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "夜になると咳が出ます is ordinary cough-noun usage; よるになるとせきがでます aligns in full. Health-domain curriculum relevance and controlled POS remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"cough\",\"zh-TW\":\"咳嗽\"}. English I cough at night and Chinese 到了晚上我就會咳嗽 reasonably render the omitted subject and recurring condition; subject inference remains an AI translation judgment."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "夜になると咳が出ます is ordinary cough-noun usage; よるになるとせきがでます aligns in full. Health-domain curriculum relevance and controlled POS remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: よるに なると せきが でます。 夜になると咳が出ます is ordinary cough-noun usage; よるになるとせきがでます aligns in full. Health-domain curriculum relevance and controlled POS remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English I cough at night and Chinese 到了晚上我就會咳嗽 reasonably render the omitted subject and recurring condition; subject inference remains an AI translation judgment."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English I cough at night and Chinese 到了晚上我就會咳嗽 reasonably render the omitted subject and recurring condition; subject inference remains an AI translation judgment."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "夜になると咳が出ます is ordinary cough-noun usage; よるになるとせきがでます aligns in full. Health-domain curriculum relevance and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%92%B3-86731",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The separate せき noun entry under 咳 attests cough, distinct from Master 席 seat. The ガイ page title is not the target reading."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000899 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 夜になると咳が出ます is ordinary cough-noun usage; よるになるとせきがでます aligns in full. Health-domain curriculum relevance and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000161",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 257,
      "selectionId": "V170S005D000161",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1204860",
      "sourceEntryId": "1204860",
      "japanese": "各",
      "kana": "かく",
      "sourcePosEvidence": [
        "pref"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "各",
        "correctedKana": "",
        "romaji": "kaku",
        "baseForm": "各",
        "meanings": {
          "en": "each; every",
          "zh-TW": "各；每個"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "各教室に時計があります。",
        "coreExampleKana": "かくきょうしつに とけいが あります。",
        "coreExampleTranslations": {
          "en": "Each classroom has a clock.",
          "zh-TW": "每間教室都有時鐘。"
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
      "sourceRef": "Source005:1204860",
      "sourceEntryId": "1204860",
      "japanese": "各",
      "kana": "かく",
      "sourcePosEvidence": [
        "pref"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000161",
      "sourceId": "N4-SRC-005",
      "entryId": "1204860",
      "japanese": "各",
      "kana": "かく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "pref"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000161",
      "romaji": "kaku",
      "baseForm": "各",
      "canonicalHeadword": "各",
      "meanings": {
        "en": "each; every",
        "zh-TW": "各；每個"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "各教室に時計があります。",
      "coreExampleKana": "かくきょうしつに とけいが あります。",
      "coreExampleTranslations": {
        "en": "Each classroom has a clock.",
        "zh-TW": "每間教室都有時鐘。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "各",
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
      "rationale": "各 has a separate かく prefix entry attached chiefly to Sino-Japanese nouns and explicitly gives 各教室. Master 書く is the writing verb. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "各 has a separate かく prefix entry attached chiefly to Sino-Japanese nouns and explicitly gives 各教室. Master 書く is the writing verb."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaku compared with source かく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "各教室/かくきょうしつ is a bound-prefix-plus-host example; it does not establish standalone noun 各/かく. Complete 時計/とけい and あります reading aligns. Prefix teaching placement remains pending. Raw pref evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"each; every\",\"zh-TW\":\"各；每個\"}. Each classroom has a clock and 每間教室都有時鐘 capture distributive reference; dictionary evidence supports the lexical prefix, not translation certification."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "各教室/かくきょうしつ is a bound-prefix-plus-host example; it does not establish standalone noun 各/かく. Complete 時計/とけい and あります reading aligns. Prefix teaching placement remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かくきょうしつに とけいが あります。 各教室/かくきょうしつ is a bound-prefix-plus-host example; it does not establish standalone noun 各/かく. Complete 時計/とけい and あります reading aligns. Prefix teaching placement remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Each classroom has a clock and 每間教室都有時鐘 capture distributive reference; dictionary evidence supports the lexical prefix, not translation certification."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Each classroom has a clock and 每間教室都有時鐘 capture distributive reference; dictionary evidence supports the lexical prefix, not translation certification."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "各教室/かくきょうしつ is a bound-prefix-plus-host example; it does not establish standalone noun 各/かく. Complete 時計/とけい and あります reading aligns. Prefix teaching placement remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%90%84-453793",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "各 has a separate かく prefix entry attached chiefly to Sino-Japanese nouns and explicitly gives 各教室. Master 書く is the writing verb."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000007 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 各教室/かくきょうしつ is a bound-prefix-plus-host example; it does not establish standalone noun 各/かく. Complete 時計/とけい and あります reading aligns. Prefix teaching placement remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "targetUsageEvidence": {
      "kind": "BOUND_PREFIX_IN_EXAMPLE",
      "sourceHeadword": "各",
      "sourceKana": "かく",
      "sourcePos": "pref",
      "exampleJapaneseSegment": "各教室",
      "exampleKanaSegment": "かくきょうしつ",
      "standaloneEvidenceClaimed": false,
      "adjudicated": false,
      "dictionaryUrl": "https://kotobank.jp/word/%E5%90%84-453793",
      "rationale": "The inspected lexical prefix subentry explicitly includes 各教室. This is contextual prefix-plus-host evidence, not a standalone noun, an approved curriculum item or a new production morphology rule."
    }
  },
  {
    "selectionId": "V170S005D000162",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 258,
      "selectionId": "V170S005D000162",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1205270",
      "sourceEntryId": "1205270",
      "japanese": "格",
      "kana": "かく",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "格",
        "correctedKana": "",
        "romaji": "kaku",
        "baseForm": "格",
        "meanings": {
          "en": "rank; status",
          "zh-TW": "等級；資格"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "彼は格の違いを説明しました。",
        "coreExampleKana": "かれは かくの ちがいを せつめいしました。",
        "coreExampleTranslations": {
          "en": "He explained the difference in rank.",
          "zh-TW": "他解釋了等級的差異。"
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
      "sourceRef": "Source005:1205270",
      "sourceEntryId": "1205270",
      "japanese": "格",
      "kana": "かく",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000162",
      "sourceId": "N4-SRC-005",
      "entryId": "1205270",
      "japanese": "格",
      "kana": "かく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000162",
      "romaji": "kaku",
      "baseForm": "格",
      "canonicalHeadword": "格",
      "meanings": {
        "en": "rank; status",
        "zh-TW": "等級；資格"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "彼は格の違いを説明しました。",
      "coreExampleKana": "かれは かくの ちがいを せつめいしました。",
      "coreExampleTranslations": {
        "en": "He explained the difference in rank.",
        "zh-TW": "他解釋了等級的差異。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "格",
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
      "rationale": "格/かく independently denotes rank, standing or grade, unlike Master 書く write. 資格 appears as a compound under the character entry, not proof that bare 格 universally means qualification. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "rank; status",
        "zh-TW": "等級；地位"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "格/かく independently denotes rank, standing or grade, unlike Master 書く write. 資格 appears as a compound under the character entry, not proof that bare 格 universally means qualification."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaku compared with source かく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "彼は格の違いを説明しました uses rank noun+の; かれはかくのちがいをせつめいしました aligns. Curriculum/POS classification and contextual specificity remain pending. Raw n/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"rank; status\",\"zh-TW\":\"等級；資格\"}. Example translations consistently select rank. Propose Chinese gloss 等級；地位 instead of 等級；資格; English rank/status can remain."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼は格の違いを説明しました uses rank noun+の; かれはかくのちがいをせつめいしました aligns. Curriculum/POS classification and contextual specificity remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かれは かくの ちがいを せつめいしました。 彼は格の違いを説明しました uses rank noun+の; かれはかくのちがいをせつめいしました aligns. Curriculum/POS classification and contextual specificity remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Example translations consistently select rank. Propose Chinese gloss 等級；地位 instead of 等級；資格; English rank/status can remain."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Example translations consistently select rank. Propose Chinese gloss 等級；地位 instead of 等級；資格; English rank/status can remain."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "彼は格の違いを説明しました uses rank noun+の; かれはかくのちがいをせつめいしました aligns. Curriculum/POS classification and contextual specificity remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%A0%BC-43513",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "格/かく independently denotes rank, standing or grade, unlike Master 書く write. 資格 appears as a compound under the character entry, not proof that bare 格 universally means qualification."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000007 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 彼は格の違いを説明しました uses rank noun+の; かれはかくのちがいをせつめいしました aligns. Curriculum/POS classification and contextual specificity remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000163",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 259,
      "selectionId": "V170S005D000163",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1205510",
      "sourceEntryId": "1205510",
      "japanese": "核",
      "kana": "かく",
      "sourcePosEvidence": [
        "adj-no",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "核",
        "correctedKana": "",
        "romaji": "kaku",
        "baseForm": "核",
        "meanings": {
          "en": "nucleus; core",
          "zh-TW": "核心；原子核"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "核について学びました。",
        "coreExampleKana": "かくについて まなびました。",
        "coreExampleTranslations": {
          "en": "We studied the nucleus.",
          "zh-TW": "我們學習了原子核。"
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
      "sourceRef": "Source005:1205510",
      "sourceEntryId": "1205510",
      "japanese": "核",
      "kana": "かく",
      "sourcePosEvidence": [
        "adj-no",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000163",
      "sourceId": "N4-SRC-005",
      "entryId": "1205510",
      "japanese": "核",
      "kana": "かく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000163",
      "romaji": "kaku",
      "baseForm": "核",
      "canonicalHeadword": "核",
      "meanings": {
        "en": "nucleus; core",
        "zh-TW": "核心；原子核"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "核について学びました。",
      "coreExampleKana": "かくについて まなびました。",
      "coreExampleTranslations": {
        "en": "We studied the nucleus.",
        "zh-TW": "我們學習了原子核。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "核",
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
      "rationale": "核/かく separately covers cell nucleus, atomic nucleus and central core among other senses; Master 書く differs. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "核/かく separately covers cell nucleus, atomic nucleus and central core among other senses; Master 書く differs."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaku compared with source かく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "核について学びました is grammatical but does not identify the kind of nucleus/core. Its full kana aligns; scientific versus figurative teaching scope remains pending. Raw adj-no/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"nucleus; core\",\"zh-TW\":\"核心；原子核\"}. English the nucleus remains broad, whereas Chinese 原子核 adds atomic specificity absent from the Japanese sentence. Defer contextual/translation clarification; no unsupported atomic context is certified."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "核について学びました is grammatical but does not identify the kind of nucleus/core. Its full kana aligns; scientific versus figurative teaching scope remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かくについて まなびました。 核について学びました is grammatical but does not identify the kind of nucleus/core. Its full kana aligns; scientific versus figurative teaching scope remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English the nucleus remains broad, whereas Chinese 原子核 adds atomic specificity absent from the Japanese sentence. Defer contextual/translation clarification; no unsupported atomic context is certified."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English the nucleus remains broad, whereas Chinese 原子核 adds atomic specificity absent from the Japanese sentence. Defer contextual/translation clarification; no unsupported atomic context is certified."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "核について学びました is grammatical but does not identify the kind of nucleus/core. Its full kana aligns; scientific versus figurative teaching scope remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%A0%B8-43514",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "核/かく separately covers cell nucleus, atomic nucleus and central core among other senses; Master 書く differs."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000007 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 核について学びました is grammatical but does not identify the kind of nucleus/core. Its full kana aligns; scientific versus figurative teaching scope remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000164",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 260,
      "selectionId": "V170S005D000164",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1206050",
      "sourceEntryId": "1206050",
      "japanese": "憶える",
      "kana": "おぼえる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "憶える",
        "correctedKana": "",
        "romaji": "oboeru",
        "baseForm": "憶える",
        "meanings": {
          "en": "to remember; memorize",
          "zh-TW": "記住；背誦"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "新しい単語を憶えるのは楽しいです。",
        "coreExampleKana": "あたらしい たんごを おぼえるのは たのしいです。",
        "coreExampleTranslations": {
          "en": "Memorizing new words is fun.",
          "zh-TW": "背新單字很有趣。"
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
      "sourceRef": "Source005:1206050",
      "sourceEntryId": "1206050",
      "japanese": "憶える",
      "kana": "おぼえる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000164",
      "sourceId": "N4-SRC-005",
      "entryId": "1206050",
      "japanese": "憶える",
      "kana": "おぼえる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000164",
      "romaji": "oboeru",
      "baseForm": "憶える",
      "canonicalHeadword": "憶える",
      "meanings": {
        "en": "to remember; memorize",
        "zh-TW": "記住；背誦"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "新しい単語を憶えるのは楽しいです。",
      "coreExampleKana": "あたらしい たんごを おぼえるのは たのしいです。",
      "coreExampleTranslations": {
        "en": "Memorizing new words is fun.",
        "zh-TW": "背新單字很有趣。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "憶える",
      "kana": "おぼえる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000535"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000535",
        "japanese": "覚える",
        "kana": "おぼえる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "記住；記得",
          "en": "to remember; to memorize"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000535"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "覚える explicitly permits 憶える for retaining things in memory. The selected vocabulary-memorizing sense overlaps Master 覚える/おぼえる. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "覚える explicitly permits 憶える for retaining things in memory. The selected vocabulary-memorizing sense overlaps Master 覚える/おぼえる."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "oboeru compared with source おぼえる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "新しい単語を憶えるのは楽しいです uses a transitive dictionary-form nominalization. Full あたらしいたんごをおぼえるのはたのしいです aligns; the less usual glyph is not a distinct vocabulary identity. Raw v1/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to remember; memorize\",\"zh-TW\":\"記住；背誦\"}. Both translations preserve new-word memorization and enjoyment, with no new agency or register claim."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "新しい単語を憶えるのは楽しいです uses a transitive dictionary-form nominalization. Full あたらしいたんごをおぼえるのはたのしいです aligns; the less usual glyph is not a distinct vocabulary identity."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あたらしい たんごを おぼえるのは たのしいです。 新しい単語を憶えるのは楽しいです uses a transitive dictionary-form nominalization. Full あたらしいたんごをおぼえるのはたのしいです aligns; the less usual glyph is not a distinct vocabulary identity."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve new-word memorization and enjoyment, with no new agency or register claim."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve new-word memorization and enjoyment, with no new agency or register claim."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "新しい単語を憶えるのは楽しいです uses a transitive dictionary-form nominalization. Full あたらしいたんごをおぼえるのはたのしいです aligns; the less usual glyph is not a distinct vocabulary identity. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%A6%9A%E3%81%88%E3%82%8B-454309",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "覚える explicitly permits 憶える for retaining things in memory. The selected vocabulary-memorizing sense overlaps Master 覚える/おぼえる."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000535 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 新しい単語を憶えるのは楽しいです uses a transitive dictionary-form nominalization. Full あたらしいたんごをおぼえるのはたのしいです aligns; the less usual glyph is not a distinct vocabulary identity. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000165",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 261,
      "selectionId": "V170S005D000165",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1206100",
      "sourceEntryId": "1206100",
      "japanese": "角",
      "kana": "かく",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "角",
        "correctedKana": "",
        "romaji": "kaku",
        "baseForm": "角",
        "meanings": {
          "en": "angle; corner",
          "zh-TW": "角；角度"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "三角形の角を数えます。",
        "coreExampleKana": "さんかくけいの かくを かぞえます。",
        "coreExampleTranslations": {
          "en": "I count the angles of the triangle.",
          "zh-TW": "我數三角形的角。"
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
      "sourceRef": "Source005:1206100",
      "sourceEntryId": "1206100",
      "japanese": "角",
      "kana": "かく",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000165",
      "sourceId": "N4-SRC-005",
      "entryId": "1206100",
      "japanese": "角",
      "kana": "かく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000165",
      "romaji": "kaku",
      "baseForm": "角",
      "canonicalHeadword": "角",
      "meanings": {
        "en": "angle; corner",
        "zh-TW": "角；角度"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "三角形の角を数えます。",
      "coreExampleKana": "さんかくけいの かくを かぞえます。",
      "coreExampleTranslations": {
        "en": "I count the angles of the triangle.",
        "zh-TW": "我數三角形的角。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "角",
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
      "rationale": "角/かく includes geometric angle, distinct from Master 書く; Master 角/かど covers corners and turning points at another reading. Do not collapse all readings or extend corner glosses without sense evidence. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "angle (geometry)",
        "zh-TW": "角；角度"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "角/かく includes geometric angle, distinct from Master 書く; Master 角/かど covers corners and turning points at another reading. Do not collapse all readings or extend corner glosses without sense evidence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaku compared with source かく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "三角形の角を数えます selects geometric angles. さんかくけいのかくをかぞえます aligns; separate angle/corner curriculum treatment remains pending. Raw n/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"angle; corner\",\"zh-TW\":\"角；角度\"}. Example translations use angles consistently. Propose English angle (geometry) and Chinese 角；角度 to remove unqualified English corner from the selected かく sense."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "三角形の角を数えます selects geometric angles. さんかくけいのかくをかぞえます aligns; separate angle/corner curriculum treatment remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: さんかくけいの かくを かぞえます。 三角形の角を数えます selects geometric angles. さんかくけいのかくをかぞえます aligns; separate angle/corner curriculum treatment remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Example translations use angles consistently. Propose English angle (geometry) and Chinese 角；角度 to remove unqualified English corner from the selected かく sense."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Example translations use angles consistently. Propose English angle (geometry) and Chinese 角；角度 to remove unqualified English corner from the selected かく sense."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "三角形の角を数えます selects geometric angles. さんかくけいのかくをかぞえます aligns; separate angle/corner curriculum treatment remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%A7%92-43512",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "角/かく includes geometric angle, distinct from Master 書く; Master 角/かど covers corners and turning points at another reading. Do not collapse all readings or extend corner glosses without sense evidence."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000007 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 三角形の角を数えます selects geometric angles. さんかくけいのかくをかぞえます aligns; separate angle/corner curriculum treatment remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000540",
          "japanese": "角",
          "kana": "かど",
          "pos": "N",
          "meanings": {
            "zh-TW": "角落；轉角",
            "en": "corner"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 角/かど corner is related to geometric 角/かく angle but not interchangeable in every context. Preserve source reading and defer curriculum-family granularity.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000166",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 262,
      "selectionId": "V170S005D000166",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1206730",
      "sourceEntryId": "1206730",
      "japanese": "學校",
      "kana": "がっこう",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "學校",
        "correctedKana": "",
        "romaji": "gakkou",
        "baseForm": "學校",
        "meanings": {
          "en": "school",
          "zh-TW": "學校"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "妹は學校へ行きます。",
        "coreExampleKana": "いもうとは がっこうへ いきます。",
        "coreExampleTranslations": {
          "en": "My younger sister goes to school.",
          "zh-TW": "妹妹去學校。"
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
      "sourceRef": "Source005:1206730",
      "sourceEntryId": "1206730",
      "japanese": "學校",
      "kana": "がっこう",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000166",
      "sourceId": "N4-SRC-005",
      "entryId": "1206730",
      "japanese": "學校",
      "kana": "がっこう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000166",
      "romaji": "gakkou",
      "baseForm": "學校",
      "canonicalHeadword": "學校",
      "meanings": {
        "en": "school",
        "zh-TW": "學校"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "妹は學校へ行きます。",
      "coreExampleKana": "いもうとは がっこうへ いきます。",
      "coreExampleTranslations": {
        "en": "My younger sister goes to school.",
        "zh-TW": "妹妹去學校。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "學校",
      "kana": "がっこう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000031"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000031",
        "japanese": "学校",
        "kana": "がっこう",
        "pos": "N",
        "meanings": {
          "zh-TW": "學校",
          "en": "school"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000031"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "学校/がっこう denotes school; inspected 漢字ペディア lists 學 as the old glyph of 学. Source 學校 selects the same school as Master 学校. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "学校/がっこう denotes school; inspected 漢字ペディア lists 學 as the old glyph of 学. Source 學校 selects the same school as Master 学校."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "gakkou compared with source がっこう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "妹は學校へ行きます has a retained old glyph but ordinary school-going meaning; いもうとはがっこうへいきます aligns. Do not silently modernize the source. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"school\",\"zh-TW\":\"學校\"}. Both translations convey the younger sister going to school. Old-form preservation does not justify an extra school vocabulary slot."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "妹は學校へ行きます has a retained old glyph but ordinary school-going meaning; いもうとはがっこうへいきます aligns. Do not silently modernize the source."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いもうとは がっこうへ いきます。 妹は學校へ行きます has a retained old glyph but ordinary school-going meaning; いもうとはがっこうへいきます aligns. Do not silently modernize the source."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations convey the younger sister going to school. Old-form preservation does not justify an extra school vocabulary slot."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations convey the younger sister going to school. Old-form preservation does not justify an extra school vocabulary slot."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "妹は學校へ行きます has a retained old glyph but ordinary school-going meaning; いもうとはがっこうへいきます aligns. Do not silently modernize the source. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%AD%A6%E6%A0%A1-45158",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "学校/がっこう denotes school; inspected 漢字ペディア lists 學 as the old glyph of 学. Source 學校 selects the same school as Master 学校."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kanji/0000923700",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-23",
        "summary": "学 lists 學 as its old glyph; source glyphs are preserved."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000031 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 妹は學校へ行きます has a retained old glyph but ordinary school-going meaning; いもうとはがっこうへいきます aligns. Do not silently modernize the source. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000167",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 263,
      "selectionId": "V170S005D000167",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1206900",
      "sourceEntryId": "1206900",
      "japanese": "學生",
      "kana": "がくせい",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "學生",
        "correctedKana": "",
        "romaji": "gakusei",
        "baseForm": "學生",
        "meanings": {
          "en": "student",
          "zh-TW": "學生"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "彼は大學の學生です。",
        "coreExampleKana": "かれは だいがくの がくせいです。",
        "coreExampleTranslations": {
          "en": "He is a university student.",
          "zh-TW": "他是大學生。"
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
      "sourceRef": "Source005:1206900",
      "sourceEntryId": "1206900",
      "japanese": "學生",
      "kana": "がくせい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000167",
      "sourceId": "N4-SRC-005",
      "entryId": "1206900",
      "japanese": "學生",
      "kana": "がくせい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000167",
      "romaji": "gakusei",
      "baseForm": "學生",
      "canonicalHeadword": "學生",
      "meanings": {
        "en": "student",
        "zh-TW": "學生"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "彼は大學の學生です。",
      "coreExampleKana": "かれは だいがくの がくせいです。",
      "coreExampleTranslations": {
        "en": "He is a university student.",
        "zh-TW": "他是大學生。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "學生",
      "kana": "がくせい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000030"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000030",
        "japanese": "学生",
        "kana": "がくせい",
        "pos": "N",
        "meanings": {
          "zh-TW": "學生",
          "en": "student"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000030"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "学生/がくせい denotes a student, especially a university student; 學 is the inspected old glyph of 学. Source 學生 overlaps Master 学生 in the selected university-student sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "学生/がくせい denotes a student, especially a university student; 學 is the inspected old glyph of 学. Source 學生 overlaps Master 学生 in the selected university-student sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "gakusei compared with source がくせい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "彼は大學の學生です retains old 學 twice and uses noun/copula presentation; かれはだいがくのがくせいです aligns. Modern display decisions remain editorial. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"student\",\"zh-TW\":\"學生\"}. Both translations identify a university student and preserve male reference implied by 彼. No separate historical-student sense is selected."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼は大學の學生です retains old 學 twice and uses noun/copula presentation; かれはだいがくのがくせいです aligns. Modern display decisions remain editorial."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かれは だいがくの がくせいです。 彼は大學の學生です retains old 學 twice and uses noun/copula presentation; かれはだいがくのがくせいです aligns. Modern display decisions remain editorial."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations identify a university student and preserve male reference implied by 彼. No separate historical-student sense is selected."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations identify a university student and preserve male reference implied by 彼. No separate historical-student sense is selected."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "彼は大學の學生です retains old 學 twice and uses noun/copula presentation; かれはだいがくのがくせいです aligns. Modern display decisions remain editorial. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%AD%A6%E7%94%9F-460366",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "学生/がくせい denotes a student, especially a university student; 學 is the inspected old glyph of 学. Source 學生 overlaps Master 学生 in the selected university-student sense."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kanji/0000923700",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-23",
        "summary": "学 lists 學 as its old glyph; source glyphs are preserved."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000030 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 彼は大學の學生です retains old 學 twice and uses noun/copula presentation; かれはだいがくのがくせいです aligns. Modern display decisions remain editorial. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000168",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 264,
      "selectionId": "V170S005D000168",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1207240",
      "sourceEntryId": "1207240",
      "japanese": "愉しい",
      "kana": "たのしい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "愉しい",
        "correctedKana": "",
        "romaji": "tanoshii",
        "baseForm": "愉しい",
        "meanings": {
          "en": "enjoyable; fun",
          "zh-TW": "開心的；有趣的"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "友達との旅行は愉しいです。",
        "coreExampleKana": "ともだちとの りょこうは たのしいです。",
        "coreExampleTranslations": {
          "en": "Traveling with friends is enjoyable.",
          "zh-TW": "和朋友旅行很開心。"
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
      "sourceRef": "Source005:1207240",
      "sourceEntryId": "1207240",
      "japanese": "愉しい",
      "kana": "たのしい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000168",
      "sourceId": "N4-SRC-005",
      "entryId": "1207240",
      "japanese": "愉しい",
      "kana": "たのしい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000168",
      "romaji": "tanoshii",
      "baseForm": "愉しい",
      "canonicalHeadword": "愉しい",
      "meanings": {
        "en": "enjoyable; fun",
        "zh-TW": "開心的；有趣的"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "友達との旅行は愉しいです。",
      "coreExampleKana": "ともだちとの りょこうは たのしいです。",
      "coreExampleTranslations": {
        "en": "Traveling with friends is enjoyable.",
        "zh-TW": "和朋友旅行很開心。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "愉しい",
      "kana": "たのしい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000426"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000426",
        "japanese": "楽しい",
        "kana": "たのしい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "快樂的；有趣的",
          "en": "fun; enjoyable"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000426"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected publisher discussion and 漢字ペディア attest 愉しい/たのしい usage; Tangorin lists it as an irregular spelling under 楽しい. The selected enjoyable-trip sense overlaps Master 楽しい. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected publisher discussion and 漢字ペディア attest 愉しい/たのしい usage; Tangorin lists it as an irregular spelling under 楽しい. The selected enjoyable-trip sense overlaps Master 楽しい."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tanoshii compared with source たのしい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "友達との旅行は愉しいです is an adjective predicate with full ともだちとのりょこうはたのしいです alignment. Expressive spelling nuance is not proof of a separate selected lexical identity. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"enjoyable; fun\",\"zh-TW\":\"開心的；有趣的\"}. English enjoyable and Chinese 很開心 fit the supplied trip. The publisher discusses expressive preference, not a universal semantic partition."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "友達との旅行は愉しいです is an adjective predicate with full ともだちとのりょこうはたのしいです alignment. Expressive spelling nuance is not proof of a separate selected lexical identity."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ともだちとの りょこうは たのしいです。 友達との旅行は愉しいです is an adjective predicate with full ともだちとのりょこうはたのしいです alignment. Expressive spelling nuance is not proof of a separate selected lexical identity."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English enjoyable and Chinese 很開心 fit the supplied trip. The publisher discusses expressive preference, not a universal semantic partition."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English enjoyable and Chinese 很開心 fit the supplied trip. The publisher discusses expressive preference, not a universal semantic partition."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "友達との旅行は愉しいです is an adjective predicate with full ともだちとのりょこうはたのしいです alignment. Expressive spelling nuance is not proof of a separate selected lexical identity. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%A5%BD%E3%81%97%E3%81%84-562105",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "Inspected publisher discussion and 漢字ペディア attest 愉しい/たのしい usage; Tangorin lists it as an irregular spelling under 楽しい. The selected enjoyable-trip sense overlaps Master 楽しい."
      },
      {
        "type": "DICTIONARY",
        "url": "https://tangorin.com/words?search=%E6%84%89%E3%81%97%E3%81%84",
        "dictionary": "Tangorin / JMdict-derived",
        "verifiedOn": "2026-10-23",
        "summary": "Lists 愉しい as an irregular spelling under 楽しい; exact JLPT classification is not adopted."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kanji/0006831400",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-23",
        "summary": "愉 attests たのしい/たのしむ outside regular readings."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kanjibunka.com/kanji-faq/old-faq/q0429/",
        "dictionary": "大修館書店 漢字文化資料館",
        "verifiedOn": "2026-10-23",
        "summary": "Publisher discusses expressive 愉しい/愉しむ/愉しみ usage, not a universally disjoint lexical sense."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000426 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 友達との旅行は愉しいです is an adjective predicate with full ともだちとのりょこうはたのしいです alignment. Expressive spelling nuance is not proof of a separate selected lexical identity. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000169",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 265,
      "selectionId": "V170S005D000169",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1207250",
      "sourceEntryId": "1207250",
      "japanese": "愉しみ",
      "kana": "たのしみ",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "愉しみ",
        "correctedKana": "",
        "romaji": "tanoshimi",
        "baseForm": "愉しみ",
        "meanings": {
          "en": "pleasure; something to look forward to",
          "zh-TW": "樂趣；期待"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "週末の愉しみは読書です。",
        "coreExampleKana": "しゅうまつの たのしみは どくしょです。",
        "coreExampleTranslations": {
          "en": "Reading is my weekend pleasure.",
          "zh-TW": "閱讀是我週末的樂趣。"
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
      "sourceRef": "Source005:1207250",
      "sourceEntryId": "1207250",
      "japanese": "愉しみ",
      "kana": "たのしみ",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000169",
      "sourceId": "N4-SRC-005",
      "entryId": "1207250",
      "japanese": "愉しみ",
      "kana": "たのしみ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000169",
      "romaji": "tanoshimi",
      "baseForm": "愉しみ",
      "canonicalHeadword": "愉しみ",
      "meanings": {
        "en": "pleasure; something to look forward to",
        "zh-TW": "樂趣；期待"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "週末の愉しみは読書です。",
      "coreExampleKana": "しゅうまつの たのしみは どくしょです。",
      "coreExampleTranslations": {
        "en": "Reading is my weekend pleasure.",
        "zh-TW": "閱讀是我週末的樂趣。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "愉しみ",
      "kana": "たのしみ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000938"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000938",
        "japanese": "楽しみ",
        "kana": "たのしみ",
        "pos": "N",
        "meanings": {
          "zh-TW": "樂趣；期待",
          "en": "pleasure; anticipation"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000938"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "楽しみ covers pleasure and anticipation; the inspected publisher explicitly discusses written 愉しみ as expressive preference. Its selected reading pleasure overlaps Master 楽しみ. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "楽しみ covers pleasure and anticipation; the inspected publisher explicitly discusses written 愉しみ as expressive preference. Its selected reading pleasure overlaps Master 楽しみ."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tanoshimi compared with source たのしみ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "週末の愉しみは読書です uses the noun pleasure, not the possible na-adjectival anticipation construction. しゅうまつのたのしみはどくしょです aligns in full. Raw adj-na/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"pleasure; something to look forward to\",\"zh-TW\":\"樂趣；期待\"}. Weekend pleasure and 我週末的樂趣 preserve the reading-as-hobby sense. Do not infer a universally separate 愉 lexical sense from expressive typography."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "週末の愉しみは読書です uses the noun pleasure, not the possible na-adjectival anticipation construction. しゅうまつのたのしみはどくしょです aligns in full."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: しゅうまつの たのしみは どくしょです。 週末の愉しみは読書です uses the noun pleasure, not the possible na-adjectival anticipation construction. しゅうまつのたのしみはどくしょです aligns in full."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Weekend pleasure and 我週末的樂趣 preserve the reading-as-hobby sense. Do not infer a universally separate 愉 lexical sense from expressive typography."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Weekend pleasure and 我週末的樂趣 preserve the reading-as-hobby sense. Do not infer a universally separate 愉 lexical sense from expressive typography."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "週末の愉しみは読書です uses the noun pleasure, not the possible na-adjectival anticipation construction. しゅうまつのたのしみはどくしょです aligns in full. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%A5%BD%E3%81%97%E3%81%BF-562108",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "楽しみ covers pleasure and anticipation; the inspected publisher explicitly discusses written 愉しみ as expressive preference. Its selected reading pleasure overlaps Master 楽しみ."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kanjibunka.com/kanji-faq/old-faq/q0429/",
        "dictionary": "大修館書店 漢字文化資料館",
        "verifiedOn": "2026-10-23",
        "summary": "Publisher discusses expressive 愉しい/愉しむ/愉しみ usage, not a universally disjoint lexical sense."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000938 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 週末の愉しみは読書です uses the noun pleasure, not the possible na-adjectival anticipation construction. しゅうまつのたのしみはどくしょです aligns in full. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000170",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 266,
      "selectionId": "V170S005D000170",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1207270",
      "sourceEntryId": "1207270",
      "japanese": "愉しむ",
      "kana": "たのしむ",
      "sourcePosEvidence": [
        "v5m",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "愉しむ",
        "correctedKana": "",
        "romaji": "tanoshimu",
        "baseForm": "愉しむ",
        "meanings": {
          "en": "to enjoy",
          "zh-TW": "享受；欣賞"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "家族と音楽を愉しむ時間が好きです。",
        "coreExampleKana": "かぞくと おんがくを たのしむ じかんが すきです。",
        "coreExampleTranslations": {
          "en": "I like enjoying music with my family.",
          "zh-TW": "我喜歡和家人一起享受音樂的時光。"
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
      "sourceRef": "Source005:1207270",
      "sourceEntryId": "1207270",
      "japanese": "愉しむ",
      "kana": "たのしむ",
      "sourcePosEvidence": [
        "v5m",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000170",
      "sourceId": "N4-SRC-005",
      "entryId": "1207270",
      "japanese": "愉しむ",
      "kana": "たのしむ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5m",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000170",
      "romaji": "tanoshimu",
      "baseForm": "愉しむ",
      "canonicalHeadword": "愉しむ",
      "meanings": {
        "en": "to enjoy",
        "zh-TW": "享受；欣賞"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "家族と音楽を愉しむ時間が好きです。",
      "coreExampleKana": "かぞくと おんがくを たのしむ じかんが すきです。",
      "coreExampleTranslations": {
        "en": "I like enjoying music with my family.",
        "zh-TW": "我喜歡和家人一起享受音樂的時光。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "愉しむ",
      "kana": "たのしむ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000939"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000939",
        "japanese": "楽しむ",
        "kana": "たのしむ",
        "pos": "V1",
        "meanings": {
          "zh-TW": "享受；欣賞",
          "en": "enjoy"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000939"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Publisher and 漢字ペディア explicitly attest 愉しむ/たのしむ; dictionary 楽しむ covers enjoying an activity. Master 楽しむ selects the same enjoyment sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Publisher and 漢字ペディア explicitly attest 愉しむ/たのしむ; dictionary 楽しむ covers enjoying an activity. Master 楽しむ selects the same enjoyment sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tanoshimu compared with source たのしむ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "家族と音楽を愉しむ時間が好きです uses transitive enjoyment in a modifying clause; かぞくとおんがくをたのしむじかんがすきです aligns. No new productive morphology rule follows. Raw v5m/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to enjoy\",\"zh-TW\":\"享受；欣賞\"}. Chinese preserves enjoying-music time. English I like enjoying music with my family is a natural compression of liking that time; both remain AI translation judgments."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "家族と音楽を愉しむ時間が好きです uses transitive enjoyment in a modifying clause; かぞくとおんがくをたのしむじかんがすきです aligns. No new productive morphology rule follows."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かぞくと おんがくを たのしむ じかんが すきです。 家族と音楽を愉しむ時間が好きです uses transitive enjoyment in a modifying clause; かぞくとおんがくをたのしむじかんがすきです aligns. No new productive morphology rule follows."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Chinese preserves enjoying-music time. English I like enjoying music with my family is a natural compression of liking that time; both remain AI translation judgments."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Chinese preserves enjoying-music time. English I like enjoying music with my family is a natural compression of liking that time; both remain AI translation judgments."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "家族と音楽を愉しむ時間が好きです uses transitive enjoyment in a modifying clause; かぞくとおんがくをたのしむじかんがすきです aligns. No new productive morphology rule follows. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%A5%BD%E3%81%97%E3%82%80-562111",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "Publisher and 漢字ペディア explicitly attest 愉しむ/たのしむ; dictionary 楽しむ covers enjoying an activity. Master 楽しむ selects the same enjoyment sense."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kanji/0006831400",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-23",
        "summary": "愉 attests たのしい/たのしむ outside regular readings."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kanjibunka.com/kanji-faq/old-faq/q0429/",
        "dictionary": "大修館書店 漢字文化資料館",
        "verifiedOn": "2026-10-23",
        "summary": "Publisher discusses expressive 愉しい/愉しむ/愉しみ usage, not a universally disjoint lexical sense."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000939 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 家族と音楽を愉しむ時間が好きです uses transitive enjoyment in a modifying clause; かぞくとおんがくをたのしむじかんがすきです aligns. No new productive morphology rule follows. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000171",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 267,
      "selectionId": "V170S005D000171",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1207590",
      "sourceEntryId": "1207590",
      "japanese": "掛かる",
      "kana": "かかる",
      "sourcePosEvidence": [
        "aux-v",
        "v5r",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "掛かる",
        "correctedKana": "",
        "romaji": "kakaru",
        "baseForm": "掛かる",
        "meanings": {
          "en": "to take (time); cost",
          "zh-TW": "花費（時間、金錢）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "駅まで十分掛かるそうです。",
        "coreExampleKana": "えきまで じゅっぷん かかるそうです。",
        "coreExampleTranslations": {
          "en": "I hear it takes ten minutes to the station.",
          "zh-TW": "聽說到車站需要十分鐘。"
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
      "sourceRef": "Source005:1207590",
      "sourceEntryId": "1207590",
      "japanese": "掛かる",
      "kana": "かかる",
      "sourcePosEvidence": [
        "aux-v",
        "v5r",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000171",
      "sourceId": "N4-SRC-005",
      "entryId": "1207590",
      "japanese": "掛かる",
      "kana": "かかる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "aux-v",
        "v5r",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000171",
      "romaji": "kakaru",
      "baseForm": "掛かる",
      "canonicalHeadword": "掛かる",
      "meanings": {
        "en": "to take (time); cost",
        "zh-TW": "花費（時間、金錢）"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "駅まで十分掛かるそうです。",
      "coreExampleKana": "えきまで じゅっぷん かかるそうです。",
      "coreExampleTranslations": {
        "en": "I hear it takes ten minutes to the station.",
        "zh-TW": "聽說到車站需要十分鐘。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "掛かる",
      "kana": "かかる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000536"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000536",
        "japanese": "かかる",
        "kana": "かかる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "花費；需要（時間、金錢）",
          "en": "to take; to cost"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000536"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "掛（か）る includes expenditure of time/money. Its selected takes-ten-minutes sense overlaps Master かかる despite kanji display. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "掛（か）る includes expenditure of time/money. Its selected takes-ten-minutes sense overlaps Master かかる despite kanji display."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kakaru compared with source かかる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "駅まで十分掛かるそうです uses hearsay そうです with dictionary-form verb; えきまでじゅっぷんかかるそうです aligns, including ten-minute sound joining. This is AI reading assessment, not a new pronunciation rule. Raw aux-v/v5r/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to take (time); cost\",\"zh-TW\":\"花費（時間、金錢）\"}. Both translations retain hearsay and ten minutes to the station. Other 掛かる senses are outside this selected duplicate-slot recommendation."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "駅まで十分掛かるそうです uses hearsay そうです with dictionary-form verb; えきまでじゅっぷんかかるそうです aligns, including ten-minute sound joining. This is AI reading assessment, not a new pronunciation rule."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: えきまで じゅっぷん かかるそうです。 駅まで十分掛かるそうです uses hearsay そうです with dictionary-form verb; えきまでじゅっぷんかかるそうです aligns, including ten-minute sound joining. This is AI reading assessment, not a new pronunciation rule."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations retain hearsay and ten minutes to the station. Other 掛かる senses are outside this selected duplicate-slot recommendation."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations retain hearsay and ten minutes to the station. Other 掛かる senses are outside this selected duplicate-slot recommendation."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "駅まで十分掛かるそうです uses hearsay そうです with dictionary-form verb; えきまでじゅっぷんかかるそうです aligns, including ten-minute sound joining. This is AI reading assessment, not a new pronunciation rule. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%8E%9B%E3%82%8B-459476",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "掛（か）る includes expenditure of time/money. Its selected takes-ten-minutes sense overlaps Master かかる despite kanji display."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000536 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 駅まで十分掛かるそうです uses hearsay そうです with dictionary-form verb; えきまでじゅっぷんかかるそうです aligns, including ten-minute sound joining. This is AI reading assessment, not a new pronunciation rule. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000172",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 268,
      "selectionId": "V170S005D000172",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1207610",
      "sourceEntryId": "1207610",
      "japanese": "懸ける",
      "kana": "かける",
      "sourcePosEvidence": [
        "suf",
        "v1",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "懸ける",
        "correctedKana": "",
        "romaji": "kakeru",
        "baseForm": "懸ける",
        "meanings": {
          "en": "to hang; to put on",
          "zh-TW": "掛上；懸掛"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "壁に絵を懸ける予定です。",
        "coreExampleKana": "かべに えを かける よていです。",
        "coreExampleTranslations": {
          "en": "I plan to hang a picture on the wall.",
          "zh-TW": "我打算把畫掛在牆上。"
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
      "sourceRef": "Source005:1207610",
      "sourceEntryId": "1207610",
      "japanese": "懸ける",
      "kana": "かける",
      "sourcePosEvidence": [
        "suf",
        "v1",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000172",
      "sourceId": "N4-SRC-005",
      "entryId": "1207610",
      "japanese": "懸ける",
      "kana": "かける",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "suf",
        "v1",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000172",
      "romaji": "kakeru",
      "baseForm": "懸ける",
      "canonicalHeadword": "懸ける",
      "meanings": {
        "en": "to hang; to put on",
        "zh-TW": "掛上；懸掛"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "壁に絵を懸ける予定です。",
      "coreExampleKana": "かべに えを かける よていです。",
      "coreExampleTranslations": {
        "en": "I plan to hang a picture on the wall.",
        "zh-TW": "我打算把畫掛在牆上。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "懸ける",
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
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000538"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "掛ける／懸ける attests hanging/suspending an object; selected picture-on-wall use overlaps Master かける hanging sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "掛ける／懸ける attests hanging/suspending an object; selected picture-on-wall use overlaps Master かける hanging sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kakeru compared with source かける. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "壁に絵を懸ける予定です is a transitive planned action; かべにえをかけるよていです aligns. Raw suf/v1/vt evidence is preserved, while this example demonstrates the verb rather than suffix usage. Raw suf/v1/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to hang; to put on\",\"zh-TW\":\"掛上；懸掛\"}. Both translations retain intention and picture placement. Do not generalize one hanging sense to all senses of 掛ける/懸ける."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "壁に絵を懸ける予定です is a transitive planned action; かべにえをかけるよていです aligns. Raw suf/v1/vt evidence is preserved, while this example demonstrates the verb rather than suffix usage."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かべに えを かける よていです。 壁に絵を懸ける予定です is a transitive planned action; かべにえをかけるよていです aligns. Raw suf/v1/vt evidence is preserved, while this example demonstrates the verb rather than suffix usage."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations retain intention and picture placement. Do not generalize one hanging sense to all senses of 掛ける/懸ける."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations retain intention and picture placement. Do not generalize one hanging sense to all senses of 掛ける/懸ける."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "壁に絵を懸ける予定です is a transitive planned action; かべにえをかけるよていです aligns. Raw suf/v1/vt evidence is preserved, while this example demonstrates the verb rather than suffix usage. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%8E%9B%E3%81%91%E3%82%8B-461286",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "掛ける／懸ける attests hanging/suspending an object; selected picture-on-wall use overlaps Master かける hanging sense."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000538 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 壁に絵を懸ける予定です is a transitive planned action; かべにえをかけるよていです aligns. Raw suf/v1/vt evidence is preserved, while this example demonstrates the verb rather than suffix usage. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000173",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 269,
      "selectionId": "V170S005D000173",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1207670",
      "sourceEntryId": "1207670",
      "japanese": "笠",
      "kana": "かさ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "笠",
        "correctedKana": "",
        "romaji": "kasa",
        "baseForm": "笠",
        "meanings": {
          "en": "bamboo hat",
          "zh-TW": "斗笠"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "農家の人が笠をかぶっています。",
        "coreExampleKana": "のうかの ひとが かさを かぶって います。",
        "coreExampleTranslations": {
          "en": "A farmer is wearing a bamboo hat.",
          "zh-TW": "農夫戴著斗笠。"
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
      "sourceRef": "Source005:1207670",
      "sourceEntryId": "1207670",
      "japanese": "笠",
      "kana": "かさ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000173",
      "sourceId": "N4-SRC-005",
      "entryId": "1207670",
      "japanese": "笠",
      "kana": "かさ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000173",
      "romaji": "kasa",
      "baseForm": "笠",
      "canonicalHeadword": "笠",
      "meanings": {
        "en": "bamboo hat",
        "zh-TW": "斗笠"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "農家の人が笠をかぶっています。",
      "coreExampleKana": "のうかの ひとが かさを かぶって います。",
      "coreExampleTranslations": {
        "en": "A farmer is wearing a bamboo hat.",
        "zh-TW": "農夫戴著斗笠。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "笠",
      "kana": "かさ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000118"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000118",
        "japanese": "傘",
        "kana": "かさ",
        "pos": "N",
        "meanings": {
          "zh-TW": "雨傘",
          "en": "umbrella"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000118"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "笠 denotes a head-worn sun/rain hat and distinguishes handheld 傘 umbrella. The dictionary lists varied materials; bamboo is not inherent in every 笠. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "traditional sun hat",
        "zh-TW": "斗笠"
      },
      "coreExampleTranslations": {
        "en": "A farmer is wearing a traditional sun hat.",
        "zh-TW": "農夫戴著斗笠。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "笠 denotes a head-worn sun/rain hat and distinguishes handheld 傘 umbrella. The dictionary lists varied materials; bamboo is not inherent in every 笠."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kasa compared with source かさ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "農家の人が笠をかぶっています uses a hat worn on the head; のうかのひとがかさをかぶっています aligns. Material and cultural/curriculum specificity remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"bamboo hat\",\"zh-TW\":\"斗笠\"}. Chinese 斗笠 is suitable for the selected hat sense, but English bamboo adds unexpressed material. Propose traditional sun hat and A farmer is wearing a traditional sun hat; retain Chinese pending review."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "農家の人が笠をかぶっています uses a hat worn on the head; のうかのひとがかさをかぶっています aligns. Material and cultural/curriculum specificity remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: のうかの ひとが かさを かぶって います。 農家の人が笠をかぶっています uses a hat worn on the head; のうかのひとがかさをかぶっています aligns. Material and cultural/curriculum specificity remain pending."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Chinese 斗笠 is suitable for the selected hat sense, but English bamboo adds unexpressed material. Propose traditional sun hat and A farmer is wearing a traditional sun hat; retain Chinese pending review."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Chinese 斗笠 is suitable for the selected hat sense, but English bamboo adds unexpressed material. Propose traditional sun hat and A farmer is wearing a traditional sun hat; retain Chinese pending review."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "農家の人が笠をかぶっています uses a hat worn on the head; のうかのひとがかさをかぶっています aligns. Material and cultural/curriculum specificity remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%AC%A0-44046",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "笠 denotes a head-worn sun/rain hat and distinguishes handheld 傘 umbrella. The dictionary lists varied materials; bamboo is not inherent in every 笠."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000118 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 農家の人が笠をかぶっています uses a hat worn on the head; のうかのひとがかさをかぶっています aligns. Material and cultural/curriculum specificity remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000174",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 270,
      "selectionId": "V170S005D000174",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1207710",
      "sourceEntryId": "1207710",
      "japanese": "潟",
      "kana": "かた",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "潟",
        "correctedKana": "",
        "romaji": "kata",
        "baseForm": "潟",
        "meanings": {
          "en": "lagoon; inlet",
          "zh-TW": "潟湖；海灣淺灘"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "海辺の潟を観察しました。",
        "coreExampleKana": "うみべの かたを かんさつしました。",
        "coreExampleTranslations": {
          "en": "We observed a lagoon by the sea.",
          "zh-TW": "我們觀察海邊的潟湖。"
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
      "sourceRef": "Source005:1207710",
      "sourceEntryId": "1207710",
      "japanese": "潟",
      "kana": "かた",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000174",
      "sourceId": "N4-SRC-005",
      "entryId": "1207710",
      "japanese": "潟",
      "kana": "かた",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000174",
      "romaji": "kata",
      "baseForm": "潟",
      "canonicalHeadword": "潟",
      "meanings": {
        "en": "lagoon; inlet",
        "zh-TW": "潟湖；海灣淺灘"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "海辺の潟を観察しました。",
      "coreExampleKana": "うみべの かたを かんさつしました。",
      "coreExampleTranslations": {
        "en": "We observed a lagoon by the sea.",
        "zh-TW": "我們觀察海邊的潟湖。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "潟",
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
      "rationale": "潟/かた denotes lagoon or coastal water/mudflat formations, unlike polite-person Master 方/かた. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "潟/かた denotes lagoon or coastal water/mudflat formations, unlike polite-person Master 方/かた."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kata compared with source かた. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "海辺の潟を観察しました is coherent geography usage; うみべのかたをかんさつしました aligns. The formation type and specialized curriculum/register remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"lagoon; inlet\",\"zh-TW\":\"潟湖；海灣淺灘\"}. Lagoon and 潟湖 are plausible selected senses; do not certify all 潟 formations as lagoons or infer an expressed subject from the Japanese."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "海辺の潟を観察しました is coherent geography usage; うみべのかたをかんさつしました aligns. The formation type and specialized curriculum/register remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: うみべの かたを かんさつしました。 海辺の潟を観察しました is coherent geography usage; うみべのかたをかんさつしました aligns. The formation type and specialized curriculum/register remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Lagoon and 潟湖 are plausible selected senses; do not certify all 潟 formations as lagoons or infer an expressed subject from the Japanese."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Lagoon and 潟湖 are plausible selected senses; do not certify all 潟 formations as lagoons or infer an expressed subject from the Japanese."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "海辺の潟を観察しました is coherent geography usage; うみべのかたをかんさつしました aligns. The formation type and specialized curriculum/register remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%BD%9F-44872",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "潟/かた denotes lagoon or coastal water/mudflat formations, unlike polite-person Master 方/かた."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000333 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 海辺の潟を観察しました is coherent geography usage; うみべのかたをかんさつしました aligns. The formation type and specialized curriculum/register remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000175",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 271,
      "selectionId": "V170S005D000175",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1207730",
      "sourceEntryId": "1207730",
      "japanese": "裂く",
      "kana": "さく",
      "sourcePosEvidence": [
        "v5k",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "裂く",
        "correctedKana": "",
        "romaji": "saku",
        "baseForm": "裂く",
        "meanings": {
          "en": "to tear; split",
          "zh-TW": "撕裂；劈開"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "布を細く裂くことができます。",
        "coreExampleKana": "ぬのを ほそく さくことが できます。",
        "coreExampleTranslations": {
          "en": "I can tear the cloth into narrow strips.",
          "zh-TW": "我能把布撕成細條。"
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
      "sourceRef": "Source005:1207730",
      "sourceEntryId": "1207730",
      "japanese": "裂く",
      "kana": "さく",
      "sourcePosEvidence": [
        "v5k",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000175",
      "sourceId": "N4-SRC-005",
      "entryId": "1207730",
      "japanese": "裂く",
      "kana": "さく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5k",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000175",
      "romaji": "saku",
      "baseForm": "裂く",
      "canonicalHeadword": "裂く",
      "meanings": {
        "en": "to tear; split",
        "zh-TW": "撕裂；劈開"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "布を細く裂くことができます。",
      "coreExampleKana": "ぬのを ほそく さくことが できます。",
      "coreExampleTranslations": {
        "en": "I can tear the cloth into narrow strips.",
        "zh-TW": "我能把布撕成細條。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "裂く",
      "kana": "さく",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000296"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000296",
        "japanese": "咲く",
        "kana": "さく",
        "pos": "V1",
        "meanings": {
          "zh-TW": "開花",
          "en": "bloom"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000296"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "裂く/さく attests physically tearing cloth apart, distinct from Master 咲く bloom. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "裂く/さく attests physically tearing cloth apart, distinct from Master 咲く bloom."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "saku compared with source さく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "布を細く裂くことができます uses transitive tearing plus ability construction; ぬのをほそくさくことができます aligns. Exact curriculum and controlled POS remain pending. Raw v5k/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to tear; split\",\"zh-TW\":\"撕裂；劈開\"}. Into narrow strips reasonably renders 細く in this cloth context; Chinese 撕成細條 aligns. No ability-holder is explicitly named in Japanese."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "布を細く裂くことができます uses transitive tearing plus ability construction; ぬのをほそくさくことができます aligns. Exact curriculum and controlled POS remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ぬのを ほそく さくことが できます。 布を細く裂くことができます uses transitive tearing plus ability construction; ぬのをほそくさくことができます aligns. Exact curriculum and controlled POS remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Into narrow strips reasonably renders 細く in this cloth context; Chinese 撕成細條 aligns. No ability-holder is explicitly named in Japanese."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Into narrow strips reasonably renders 細く in this cloth context; Chinese 撕成細條 aligns. No ability-holder is explicitly named in Japanese."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "布を細く裂くことができます uses transitive tearing plus ability construction; ぬのをほそくさくことができます aligns. Exact curriculum and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%A3%82%E3%81%8F-509509",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "裂く/さく attests physically tearing cloth apart, distinct from Master 咲く bloom."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000296 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 布を細く裂くことができます uses transitive tearing plus ability construction; ぬのをほそくさくことができます aligns. Exact curriculum and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000176",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 272,
      "selectionId": "V170S005D000176",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1208020",
      "sourceEntryId": "1208020",
      "japanese": "破れる",
      "kana": "われる",
      "sourcePosEvidence": [
        "v1",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "破れる",
        "correctedKana": "やぶれる",
        "romaji": "yabureru",
        "baseForm": "破れる",
        "meanings": {
          "en": "to tear; to rip (source reading conflicts with written form)",
          "zh-TW": "撕裂；破掉（來源讀音與字形不符）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "紙が破れる音がしました。",
        "coreExampleKana": "かみが やぶれる おとが しました。",
        "coreExampleTranslations": {
          "en": "I heard the sound of paper tearing.",
          "zh-TW": "我聽見紙張撕裂的聲音。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Use the intransitive tearing reading for paper in the supplied example. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E7%A0%B4%E3%82%8C%E3%82%8B-649020 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1208020",
      "sourceEntryId": "1208020",
      "japanese": "破れる",
      "kana": "われる",
      "sourcePosEvidence": [
        "v1",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000176",
      "sourceId": "N4-SRC-005",
      "entryId": "1208020",
      "japanese": "破れる",
      "kana": "われる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000176",
      "romaji": "yabureru",
      "baseForm": "破れる",
      "canonicalHeadword": "破れる",
      "meanings": {
        "en": "to tear; to rip (source reading conflicts with written form)",
        "zh-TW": "撕裂；破掉（來源讀音與字形不符）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Use the intransitive tearing reading for paper in the supplied example. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E7%A0%B4%E3%82%8C%E3%82%8B-649020 Independent editorial review remains pending.",
      "coreExampleJapanese": "紙が破れる音がしました。",
      "coreExampleKana": "かみが やぶれる おとが しました。",
      "coreExampleTranslations": {
        "en": "I heard the sound of paper tearing.",
        "zh-TW": "我聽見紙張撕裂的聲音。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "やぶれる"
    },
    "expectedCollision": {
      "headword": "破れる",
      "kana": "やぶれる",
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
      "rationale": "破れる/やぶれる attests intransitive tearing of paper/cloth. Preserve Source005 われる and existing draft やぶれる; Master 割れる/われる is a related break/split identity under original source kana only. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "破れる/やぶれる attests intransitive tearing of paper/cloth. Preserve Source005 われる and existing draft やぶれる; Master 割れる/われる is a related break/split identity under original source kana only."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yabureru matches the pre-existing effective やぶれる, not retained Source005 われる. No new transliteration or source-reading replacement is applied."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "紙が破れる音がしました supports the pre-existing contextual やぶれる reading; full かみがやぶれるおとがしました aligns. SOURCE_READING_CONFLICT stays pending and no new source invalidation or amendment is applied. Raw v1/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to tear; to rip (source reading conflicts with written form)\",\"zh-TW\":\"撕裂；破掉（來源讀音與字形不符）\"}. Both translations plausibly render hearing paper tear. Existing parenthetical conflict notes in bilingual glosses remain retained pending editorial treatment; Master 割れる Chinese placeholder does not prove bilingual equivalence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "紙が破れる音がしました supports the pre-existing contextual やぶれる reading; full かみがやぶれるおとがしました aligns. SOURCE_READING_CONFLICT stays pending and no new source invalidation or amendment is applied."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かみが やぶれる おとが しました。 紙が破れる音がしました supports the pre-existing contextual やぶれる reading; full かみがやぶれるおとがしました aligns. SOURCE_READING_CONFLICT stays pending and no new source invalidation or amendment is applied."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations plausibly render hearing paper tear. Existing parenthetical conflict notes in bilingual glosses remain retained pending editorial treatment; Master 割れる Chinese placeholder does not prove bilingual equivalence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations plausibly render hearing paper tear. Existing parenthetical conflict notes in bilingual glosses remain retained pending editorial treatment; Master 割れる Chinese placeholder does not prove bilingual equivalence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "紙が破れる音がしました supports the pre-existing contextual やぶれる reading; full かみがやぶれるおとがしました aligns. SOURCE_READING_CONFLICT stays pending and no new source invalidation or amendment is applied. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%A0%B4%E3%82%8C%E3%82%8B-649020",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "破れる/やぶれる attests intransitive tearing of paper/cloth. Preserve Source005 われる and existing draft やぶれる; Master 割れる/われる is a related break/split identity under original source kana only."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current  identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 紙が破れる音がしました supports the pre-existing contextual やぶれる reading; full かみがやぶれるおとがしました aligns. SOURCE_READING_CONFLICT stays pending and no new source invalidation or amendment is applied. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V001166",
          "japanese": "割れる",
          "kana": "われる",
          "pos": "V2",
          "meanings": {
            "zh-TW": "待審：break; split",
            "en": "break; split"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original source われる matches Master 割れる break/split, semantically related to physical tearing. Current effective やぶれる has no same-kana match. Retain Master Chinese 待審 placeholder as unverified, not bilingual evidence.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": [
          {
            "masterId": "V001166",
            "locale": "zh-TW",
            "value": "待審：break; split",
            "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
          }
        ]
      }
    ]
  },
  {
    "selectionId": "V170S005D000177",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 273,
      "selectionId": "V170S005D000177",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1208520",
      "sourceEntryId": "1208520",
      "japanese": "渇く",
      "kana": "かわく",
      "sourcePosEvidence": [
        "v5k",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "渇く",
        "correctedKana": "",
        "romaji": "kawaku",
        "baseForm": "渇く",
        "meanings": {
          "en": "to become thirsty; dry out",
          "zh-TW": "口渴；乾燥"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "暑い日は喉が渇くことがあります。",
        "coreExampleKana": "あつい ひは のどが かわくことが あります。",
        "coreExampleTranslations": {
          "en": "On hot days, my throat sometimes gets dry.",
          "zh-TW": "天氣熱時有時會口渴。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1208520",
      "sourceEntryId": "1208520",
      "japanese": "渇く",
      "kana": "かわく",
      "sourcePosEvidence": [
        "v5k",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000177",
      "sourceId": "N4-SRC-005",
      "entryId": "1208520",
      "japanese": "渇く",
      "kana": "かわく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5k",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000177",
      "romaji": "kawaku",
      "baseForm": "渇く",
      "canonicalHeadword": "渇く",
      "meanings": {
        "en": "to become thirsty; dry out",
        "zh-TW": "口渴；乾燥"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "暑い日は喉が渇くことがあります。",
      "coreExampleKana": "あつい ひは のどが かわくことが あります。",
      "coreExampleTranslations": {
        "en": "On hot days, my throat sometimes gets dry.",
        "zh-TW": "天氣熱時有時會口渴。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "渇く",
      "kana": "かわく",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000736"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000736",
        "japanese": "乾く",
        "kana": "かわく",
        "pos": "V1",
        "meanings": {
          "zh-TW": "變乾",
          "en": "dry"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_POLYSEMOUS_SENSES",
      "masterIds": [
        "V000736"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "渇く attests thirst or intense desire and shares an etymological relation with 乾く, whose current Master sense is becoming dry. Selected thirst versus generic drying needs sense-family adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "to become thirsty; to thirst for",
        "zh-TW": "口渴；渴望"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "渇く attests thirst or intense desire and shares an etymological relation with 乾く, whose current Master sense is becoming dry. Selected thirst versus generic drying needs sense-family adjudication."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kawaku compared with source かわく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "暑い日は喉が渇くことがあります selects thirst; あついひはのどがかわくことがあります aligns. No generic object-drying meaning is demonstrated. Raw v5k/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to become thirsty; dry out\",\"zh-TW\":\"口渴；乾燥\"}. The example translations are compatible, but unqualified dry out/乾燥 in the gloss can blur 乾く. Propose to become thirsty; to thirst for and 口渴；渴望, leaving source and example intact."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "暑い日は喉が渇くことがあります selects thirst; あついひはのどがかわくことがあります aligns. No generic object-drying meaning is demonstrated."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あつい ひは のどが かわくことが あります。 暑い日は喉が渇くことがあります selects thirst; あついひはのどがかわくことがあります aligns. No generic object-drying meaning is demonstrated."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The example translations are compatible, but unqualified dry out/乾燥 in the gloss can blur 乾く. Propose to become thirsty; to thirst for and 口渴；渴望, leaving source and example intact."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The example translations are compatible, but unqualified dry out/乾燥 in the gloss can blur 乾く. Propose to become thirsty; to thirst for and 口渴；渴望, leaving source and example intact."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "暑い日は喉が渇くことがあります selects thirst; あついひはのどがかわくことがあります aligns. No generic object-drying meaning is demonstrated. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%B8%87%E3%81%8F-468604",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "渇く attests thirst or intense desire and shares an etymological relation with 乾く, whose current Master sense is becoming dry. Selected thirst versus generic drying needs sense-family adjudication."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000736 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 暑い日は喉が渇くことがあります selects thirst; あついひはのどがかわくことがあります aligns. No generic object-drying meaning is demonstrated. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000178",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 274,
      "selectionId": "V170S005D000178",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1208640",
      "sourceEntryId": "1208640",
      "japanese": "辷る",
      "kana": "すべる",
      "sourcePosEvidence": [
        "v5r",
        "vi",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "辷る",
        "correctedKana": "",
        "romaji": "suberu",
        "baseForm": "辷る",
        "meanings": {
          "en": "to slip; slide",
          "zh-TW": "滑倒；滑行"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "雨の日は道で辷ることがあります。",
        "coreExampleKana": "あめの ひは みちで すべることが あります。",
        "coreExampleTranslations": {
          "en": "You may slip on the road on rainy days.",
          "zh-TW": "下雨天可能在路上滑倒。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1208640",
      "sourceEntryId": "1208640",
      "japanese": "辷る",
      "kana": "すべる",
      "sourcePosEvidence": [
        "v5r",
        "vi",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000178",
      "sourceId": "N4-SRC-005",
      "entryId": "1208640",
      "japanese": "辷る",
      "kana": "すべる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vi",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000178",
      "romaji": "suberu",
      "baseForm": "辷る",
      "canonicalHeadword": "辷る",
      "meanings": {
        "en": "to slip; slide",
        "zh-TW": "滑倒；滑行"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "雨の日は道で辷ることがあります。",
      "coreExampleKana": "あめの ひは みちで すべることが あります。",
      "coreExampleTranslations": {
        "en": "You may slip on the road on rainy days.",
        "zh-TW": "下雨天可能在路上滑倒。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "辷る",
      "kana": "すべる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000890"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000890",
        "japanese": "滑る",
        "kana": "すべる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "滑；滑倒",
          "en": "slide; slip"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000890"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "滑る／辷る explicitly attests すべる for sliding/slipping and identifies 辷 as a Japanese-created character. The selected rainy-road slip sense overlaps Master 滑る. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "滑る／辷る explicitly attests すべる for sliding/slipping and identifies 辷 as a Japanese-created character. The selected rainy-road slip sense overlaps Master 滑る."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "suberu compared with source すべる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "雨の日は道で辷ることがあります uses an ordinary slip event with unusual glyph; あめのひはみちですべることがあります aligns. Source spelling remains unchanged. Raw v5r/vi/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to slip; slide\",\"zh-TW\":\"滑倒；滑行\"}. English may slip and Chinese 可能滑倒 reflect possibility. Slip does not always entail falling, so gloss/example nuance still requires editorial review rather than global equivalence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "雨の日は道で辷ることがあります uses an ordinary slip event with unusual glyph; あめのひはみちですべることがあります aligns. Source spelling remains unchanged."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あめの ひは みちで すべることが あります。 雨の日は道で辷ることがあります uses an ordinary slip event with unusual glyph; あめのひはみちですべることがあります aligns. Source spelling remains unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English may slip and Chinese 可能滑倒 reflect possibility. Slip does not always entail falling, so gloss/example nuance still requires editorial review rather than global equivalence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English may slip and Chinese 可能滑倒 reflect possibility. Slip does not always entail falling, so gloss/example nuance still requires editorial review rather than global equivalence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "雨の日は道で辷ることがあります uses an ordinary slip event with unusual glyph; あめのひはみちですべることがあります aligns. Source spelling remains unchanged. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%BB%91%E3%82%8B-543307",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "滑る／辷る explicitly attests すべる for sliding/slipping and identifies 辷 as a Japanese-created character. The selected rainy-road slip sense overlaps Master 滑る."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000890 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 雨の日は道で辷ることがあります uses an ordinary slip event with unusual glyph; あめのひはみちですべることがあります aligns. Source spelling remains unchanged. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000179",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 275,
      "selectionId": "V170S005D000179",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1208680",
      "sourceEntryId": "1208680",
      "japanese": "滑降",
      "kana": "かっこう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "滑降",
        "correctedKana": "",
        "romaji": "kakkou",
        "baseForm": "滑降",
        "meanings": {
          "en": "downhill skiing; descent",
          "zh-TW": "滑降；下坡"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "山で滑降の練習をしました。",
        "coreExampleKana": "やまで かっこうの れんしゅうを しました。",
        "coreExampleTranslations": {
          "en": "We practiced downhill skiing in the mountains.",
          "zh-TW": "我們在山上練習滑降。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1208680",
      "sourceEntryId": "1208680",
      "japanese": "滑降",
      "kana": "かっこう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000179",
      "sourceId": "N4-SRC-005",
      "entryId": "1208680",
      "japanese": "滑降",
      "kana": "かっこう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000179",
      "romaji": "kakkou",
      "baseForm": "滑降",
      "canonicalHeadword": "滑降",
      "meanings": {
        "en": "downhill skiing; descent",
        "zh-TW": "滑降；下坡"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "山で滑降の練習をしました。",
      "coreExampleKana": "やまで かっこうの れんしゅうを しました。",
      "coreExampleTranslations": {
        "en": "We practiced downhill skiing in the mountains.",
        "zh-TW": "我們在山上練習滑降。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "滑降",
      "kana": "かっこう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000723"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000723",
        "japanese": "格好",
        "kana": "かっこう",
        "pos": "N",
        "meanings": {
          "zh-TW": "樣子；外表",
          "en": "appearance; shape"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000723"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "滑降/かっこう denotes sliding down, especially downhill skiing; Master 格好 appearance/shape is a distinct homophone. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "滑降/かっこう denotes sliding down, especially downhill skiing; Master 格好 appearance/shape is a distinct homophone."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kakkou compared with source かっこう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "山で滑降の練習をしました is coherent sports practice usage; やまでかっこうのれんしゅうをしました aligns. Domain-specific curriculum placement remains pending. Raw n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"downhill skiing; descent\",\"zh-TW\":\"滑降；下坡\"}. English downhill skiing is a plausible contextual specialization, while Chinese 滑降 retains the broader action. The Japanese does not explicitly identify skis or a subject; these remain AI translation/context judgments."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "山で滑降の練習をしました is coherent sports practice usage; やまでかっこうのれんしゅうをしました aligns. Domain-specific curriculum placement remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: やまで かっこうの れんしゅうを しました。 山で滑降の練習をしました is coherent sports practice usage; やまでかっこうのれんしゅうをしました aligns. Domain-specific curriculum placement remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English downhill skiing is a plausible contextual specialization, while Chinese 滑降 retains the broader action. The Japanese does not explicitly identify skis or a subject; these remain AI translation/context judgments."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English downhill skiing is a plausible contextual specialization, while Chinese 滑降 retains the broader action. The Japanese does not explicitly identify skis or a subject; these remain AI translation/context judgments."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "山で滑降の練習をしました is coherent sports practice usage; やまでかっこうのれんしゅうをしました aligns. Domain-specific curriculum placement remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%BB%91%E9%99%8D-45169",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "滑降/かっこう denotes sliding down, especially downhill skiing; Master 格好 appearance/shape is a distinct homophone."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "3f0e37105796bc4ab18c7da387904c452fff0d37",
        "summary": "Current V000723 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 山で滑降の練習をしました is coherent sports practice usage; やまでかっこうのれんしゅうをしました aligns. Domain-specific curriculum placement remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  }
];
