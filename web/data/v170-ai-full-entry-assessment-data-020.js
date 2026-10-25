'use strict';
// Individually authored GPT-6 AI recommendations; source/draft snapshots and pending editorial decisions preserved.
module.exports = [
  {
    "selectionId": "V170S005D000380",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 476,
      "selectionId": "V170S005D000380",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1309670",
      "sourceEntryId": "1309670",
      "japanese": "指す",
      "kana": "さす",
      "sourcePosEvidence": [
        "v5s",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "指す",
        "correctedKana": "",
        "romaji": "sasu",
        "baseForm": "指す",
        "meanings": {
          "en": "to point; indicate",
          "zh-TW": "指向；指出"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "地図の場所を指すことができます。",
        "coreExampleKana": "ちずの ばしょを さすことが できます。",
        "coreExampleTranslations": {
          "en": "I can point to the location on the map.",
          "zh-TW": "我可以指出地圖上的位置。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1309670",
      "sourceEntryId": "1309670",
      "japanese": "指す",
      "kana": "さす",
      "sourcePosEvidence": [
        "v5s",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000380",
      "sourceId": "N4-SRC-005",
      "entryId": "1309670",
      "japanese": "指す",
      "kana": "さす",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5s",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000380",
      "romaji": "sasu",
      "baseForm": "指す",
      "canonicalHeadword": "指す",
      "meanings": {
        "en": "to point; indicate",
        "zh-TW": "指向；指出"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "地図の場所を指すことができます。",
      "coreExampleKana": "ちずの ばしょを さすことが できます。",
      "coreExampleTranslations": {
        "en": "I can point to the location on the map.",
        "zh-TW": "我可以指出地圖上的位置。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "指す",
      "kana": "さす",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000297"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000297",
        "japanese": "差す",
        "kana": "さす",
        "pos": "V1",
        "meanings": {
          "zh-TW": "撐（傘）；舉起",
          "en": "hold up; open (an umbrella)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000297"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 指す/さす point/indicate differs in selected action from Master 差す holding/opening an umbrella. Related verb families do not settle a separate curricular slot. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected JMdict-derived 指す/さす point/indicate differs in selected action from Master 差す holding/opening an umbrella. Related verb families do not settle a separate curricular slot."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sasu compared with source さす. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "地図の場所を指すことができます and ちずのばしょをさすことができます align to ability to point to a map location. Raw godan-s/transitive is retained; shogi or nomination senses are not selected. Raw v5s/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to point; indicate\",\"zh-TW\":\"指向；指出\"}. Point/indicate and 指向/指出 plus both ability translations agree. Speaker I/我 and English the are inferred; no actual location or navigation result is asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "地図の場所を指すことができます and ちずのばしょをさすことができます align to ability to point to a map location. Raw godan-s/transitive is retained; shogi or nomination senses are not selected."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ちずの ばしょを さすことが できます。 地図の場所を指すことができます and ちずのばしょをさすことができます align to ability to point to a map location. Raw godan-s/transitive is retained; shogi or nomination senses are not selected."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Point/indicate and 指向/指出 plus both ability translations agree. Speaker I/我 and English the are inferred; no actual location or navigation result is asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Point/indicate and 指向/指出 plus both ability translations agree. Speaker I/我 and English the are inferred; no actual location or navigation result is asserted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "地図の場所を指すことができます and ちずのばしょをさすことができます align to ability to point to a map location. Raw godan-s/transitive is retained; shogi or nomination senses are not selected. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/指す",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 指す/さす point/indicate differs in selected action from Master 差す holding/opening an umbrella. Related verb families do not settle a separate curricular slot."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000297 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 地図の場所を指すことができます and ちずのばしょをさすことができます align to ability to point to a map location. Raw godan-s/transitive is retained; shogi or nomination senses are not selected. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000381",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 477,
      "selectionId": "V170S005D000381",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1310050",
      "sourceEntryId": "1310050",
      "japanese": "指環",
      "kana": "ゆびわ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "指環",
        "correctedKana": "",
        "romaji": "yubiwa",
        "baseForm": "指環",
        "meanings": {
          "en": "ring (jewelry)",
          "zh-TW": "戒指"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "銀の指環を買いました。",
        "coreExampleKana": "ぎんの ゆびわを かいました。",
        "coreExampleTranslations": {
          "en": "I bought a silver ring.",
          "zh-TW": "我買了一枚銀戒指。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1310050",
      "sourceEntryId": "1310050",
      "japanese": "指環",
      "kana": "ゆびわ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000381",
      "sourceId": "N4-SRC-005",
      "entryId": "1310050",
      "japanese": "指環",
      "kana": "ゆびわ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000381",
      "romaji": "yubiwa",
      "baseForm": "指環",
      "canonicalHeadword": "指環",
      "meanings": {
        "en": "ring (jewelry)",
        "zh-TW": "戒指"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "銀の指環を買いました。",
      "coreExampleKana": "ぎんの ゆびわを かいました。",
      "coreExampleTranslations": {
        "en": "I bought a silver ring.",
        "zh-TW": "我買了一枚銀戒指。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "指環",
      "kana": "ゆびわ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001136"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001136",
        "japanese": "指輪",
        "kana": "ゆびわ",
        "pos": "N",
        "meanings": {
          "zh-TW": "待審：ring",
          "en": "ring"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001136"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001136",
          "locale": "zh-TW",
          "value": "待審：ring",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "Inspected JMdict-derived 指環/ゆびわ finger ring matches Master 指輪 jewelry. Existing Master Chinese 待審 placeholder remains unverified; selected-sense identity is narrower than complete bilingual equivalence. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JMdict-derived 指環/ゆびわ finger ring matches Master 指輪 jewelry. Existing Master Chinese 待審 placeholder remains unverified; selected-sense identity is narrower than complete bilingual equivalence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yubiwa compared with source ゆびわ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "銀の指環を買いました and ぎんのゆびわをかいました align to purchasing a silver ring. Raw noun and variant glyph are preserved; no marriage or gift context is invented. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"ring (jewelry)\",\"zh-TW\":\"戒指\"}. Jewelry ring/戒指 and both translations fit silver material. Count one/a is a natural inference from unmarked Japanese number, not an explicit quantity or Master Chinese review."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "銀の指環を買いました and ぎんのゆびわをかいました align to purchasing a silver ring. Raw noun and variant glyph are preserved; no marriage or gift context is invented."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ぎんの ゆびわを かいました。 銀の指環を買いました and ぎんのゆびわをかいました align to purchasing a silver ring. Raw noun and variant glyph are preserved; no marriage or gift context is invented."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Jewelry ring/戒指 and both translations fit silver material. Count one/a is a natural inference from unmarked Japanese number, not an explicit quantity or Master Chinese review."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Jewelry ring/戒指 and both translations fit silver material. Count one/a is a natural inference from unmarked Japanese number, not an explicit quantity or Master Chinese review."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "銀の指環を買いました and ぎんのゆびわをかいました align to purchasing a silver ring. Raw noun and variant glyph are preserved; no marriage or gift context is invented. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/指環",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 指環/ゆびわ finger ring matches Master 指輪 jewelry. Existing Master Chinese 待審 placeholder remains unverified; selected-sense identity is narrower than complete bilingual equivalence."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V001136 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 銀の指環を買いました and ぎんのゆびわをかいました align to purchasing a silver ring. Raw noun and variant glyph are preserved; no marriage or gift context is invented. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000382",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 478,
      "selectionId": "V170S005D000382",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1310460",
      "sourceEntryId": "1310460",
      "japanese": "上手い",
      "kana": "うまい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "上手い",
        "correctedKana": "",
        "romaji": "umai",
        "baseForm": "上手い",
        "meanings": {
          "en": "skilled; tasty",
          "zh-TW": "擅長的；好吃的"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "彼は料理が上手いです。",
        "coreExampleKana": "かれは りょうりが うまいです。",
        "coreExampleTranslations": {
          "en": "He is good at cooking.",
          "zh-TW": "他很會做菜。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1310460",
      "sourceEntryId": "1310460",
      "japanese": "上手い",
      "kana": "うまい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000382",
      "sourceId": "N4-SRC-005",
      "entryId": "1310460",
      "japanese": "上手い",
      "kana": "うまい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000382",
      "romaji": "umai",
      "baseForm": "上手い",
      "canonicalHeadword": "上手い",
      "meanings": {
        "en": "skilled; tasty",
        "zh-TW": "擅長的；好吃的"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "彼は料理が上手いです。",
      "coreExampleKana": "かれは りょうりが うまいです。",
      "coreExampleTranslations": {
        "en": "He is good at cooking.",
        "zh-TW": "他很會做菜。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "上手い",
      "kana": "うまい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000657"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000657",
        "japanese": "うまい",
        "kana": "うまい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "厲害；好吃",
          "en": "skillful; delicious"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000657"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 上手い/うまい skillful sense matches Master うまい. Broader tasty meaning requires sense-specific spelling care; the example does not establish every orthography for every うまい sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JMdict-derived 上手い/うまい skillful sense matches Master うまい. Broader tasty meaning requires sense-specific spelling care; the example does not establish every orthography for every うまい sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "umai compared with source うまい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "彼は料理が上手いです and かれはりょうりがうまいです align to his cooking skill. Raw i-adjective is retained; this is not proof that a particular dish tastes good. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"skilled; tasty\",\"zh-TW\":\"擅長的；好吃的\"}. Skilled/tasty and 擅長/好吃 span multiple senses, while both translations correctly choose good at cooking. Selected-sense identity does not certify the unselected tasty glyph/gloss scope."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼は料理が上手いです and かれはりょうりがうまいです align to his cooking skill. Raw i-adjective is retained; this is not proof that a particular dish tastes good."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かれは りょうりが うまいです。 彼は料理が上手いです and かれはりょうりがうまいです align to his cooking skill. Raw i-adjective is retained; this is not proof that a particular dish tastes good."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Skilled/tasty and 擅長/好吃 span multiple senses, while both translations correctly choose good at cooking. Selected-sense identity does not certify the unselected tasty glyph/gloss scope."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Skilled/tasty and 擅長/好吃 span multiple senses, while both translations correctly choose good at cooking. Selected-sense identity does not certify the unselected tasty glyph/gloss scope."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "彼は料理が上手いです and かれはりょうりがうまいです align to his cooking skill. Raw i-adjective is retained; this is not proof that a particular dish tastes good. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/上手い",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 上手い/うまい skillful sense matches Master うまい. Broader tasty meaning requires sense-specific spelling care; the example does not establish every orthography for every うまい sense."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000657 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 彼は料理が上手いです and かれはりょうりがうまいです align to his cooking skill. Raw i-adjective is retained; this is not proof that a particular dish tastes good. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000383",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 479,
      "selectionId": "V170S005D000383",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1310620",
      "sourceEntryId": "1310620",
      "japanese": "留まる",
      "kana": "とまる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "留まる",
        "correctedKana": "",
        "romaji": "tomaru",
        "baseForm": "留まる",
        "meanings": {
          "en": "to stop; remain",
          "zh-TW": "停止；停留"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "駅に留まる列車があります。",
        "coreExampleKana": "えきに とまる れっしゃが あります。",
        "coreExampleTranslations": {
          "en": "Some trains remain at the station.",
          "zh-TW": "有些列車停留在車站。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1310620",
      "sourceEntryId": "1310620",
      "japanese": "留まる",
      "kana": "とまる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000383",
      "sourceId": "N4-SRC-005",
      "entryId": "1310620",
      "japanese": "留まる",
      "kana": "とまる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000383",
      "romaji": "tomaru",
      "baseForm": "留まる",
      "canonicalHeadword": "留まる",
      "meanings": {
        "en": "to stop; remain",
        "zh-TW": "停止；停留"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "駅に留まる列車があります。",
      "coreExampleKana": "えきに とまる れっしゃが あります。",
      "coreExampleTranslations": {
        "en": "Some trains remain at the station.",
        "zh-TW": "有些列車停留在車站。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "留まる",
      "kana": "とまる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000432"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000432",
        "japanese": "止まる",
        "kana": "とまる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "停；停止",
          "en": "stop; come to a stop"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_DOMAIN_SENSES",
      "masterIds": [
        "V000432"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected 留まる/とまる dictionary family includes stopping while other readings/senses involve remaining. Related Master 止まる stopping needs selected-sense/display adjudication; do not automatically read source as とどまる. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected 留まる/とまる dictionary family includes stopping while other readings/senses involve remaining. Related Master 止まる stopping needs selected-sense/display adjudication; do not automatically read source as とどまる."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tomaru compared with source とまる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "駅に留まる列車があります and えきにとまるれっしゃがあります are interpretable as trains stopping/staying at a station, but the remain gloss/translation versus stop reading and spelling need context. Raw godan-r/intransitive stays unchanged. Raw v5r/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to stop; remain\",\"zh-TW\":\"停止；停留\"}. Stop/remain and 停止/停留 cover related states; both translations select remaining and plural trains, neither forced by the Japanese. Defer teaching precision rather than certify all variants as equivalent."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "駅に留まる列車があります and えきにとまるれっしゃがあります are interpretable as trains stopping/staying at a station, but the remain gloss/translation versus stop reading and spelling need context. Raw godan-r/intransitive stays unchanged."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: えきに とまる れっしゃが あります。 駅に留まる列車があります and えきにとまるれっしゃがあります are interpretable as trains stopping/staying at a station, but the remain gloss/translation versus stop reading and spelling need context. Raw godan-r/intransitive stays unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Stop/remain and 停止/停留 cover related states; both translations select remaining and plural trains, neither forced by the Japanese. Defer teaching precision rather than certify all variants as equivalent."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Stop/remain and 停止/停留 cover related states; both translations select remaining and plural trains, neither forced by the Japanese. Defer teaching precision rather than certify all variants as equivalent."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "駅に留まる列車があります and えきにとまるれっしゃがあります are interpretable as trains stopping/staying at a station, but the remain gloss/translation versus stop reading and spelling need context. Raw godan-r/intransitive stays unchanged. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/留まる",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected 留まる/とまる dictionary family includes stopping while other readings/senses involve remaining. Related Master 止まる stopping needs selected-sense/display adjudication; do not automatically read source as とどまる."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000432 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 駅に留まる列車があります and えきにとまるれっしゃがあります are interpretable as trains stopping/staying at a station, but the remain gloss/translation versus stop reading and spelling need context. Raw godan-r/intransitive stays unchanged. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000384",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 480,
      "selectionId": "V170S005D000384",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1310640",
      "sourceEntryId": "1310640",
      "japanese": "已む",
      "kana": "やむ",
      "sourcePosEvidence": [
        "v5m",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "已む",
        "correctedKana": "",
        "romaji": "yamu",
        "baseForm": "已む",
        "meanings": {
          "en": "to cease; stop (unusual spelling)",
          "zh-TW": "停止；終止（罕見寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "雨が已むまで待ちます。",
        "coreExampleKana": "あめが やむまで まちます。",
        "coreExampleTranslations": {
          "en": "I wait until the rain stops.",
          "zh-TW": "我等到雨停。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1310640",
      "sourceEntryId": "1310640",
      "japanese": "已む",
      "kana": "やむ",
      "sourcePosEvidence": [
        "v5m",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000384",
      "sourceId": "N4-SRC-005",
      "entryId": "1310640",
      "japanese": "已む",
      "kana": "やむ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5m",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000384",
      "romaji": "yamu",
      "baseForm": "已む",
      "canonicalHeadword": "已む",
      "meanings": {
        "en": "to cease; stop (unusual spelling)",
        "zh-TW": "停止；終止（罕見寫法）"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "雨が已むまで待ちます。",
      "coreExampleKana": "あめが やむまで まちます。",
      "coreExampleTranslations": {
        "en": "I wait until the rain stops.",
        "zh-TW": "我等到雨停。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "NONSTANDARD_ORTHOGRAPHY"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "已む",
      "kana": "やむ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001129"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001129",
        "japanese": "止む",
        "kana": "やむ",
        "pos": "V1",
        "meanings": {
          "zh-TW": "待審：stop",
          "en": "stop"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001129"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001129",
          "locale": "zh-TW",
          "value": "待審：stop",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "Inspected JMdict-derived 已む/やむ cease/stop family matches Master 止む selected cessation. NONSTANDARD_ORTHOGRAPHY remains pending; attested family evidence is not regular-display approval. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JMdict-derived 已む/やむ cease/stop family matches Master 止む selected cessation. NONSTANDARD_ORTHOGRAPHY remains pending; attested family evidence is not regular-display approval."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yamu compared with source やむ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "雨が已むまで待ちます and あめがやむまでまちます align to waiting for rain to cease. Raw godan-m/intransitive remains distinct from transitive やめる; no reading rewrite is applied. Raw v5m/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to cease; stop (unusual spelling)\",\"zh-TW\":\"停止；終止（罕見寫法）\"}. Cease/stop and 停止/終止 fit. Both translations preserve waiting until rain stops; English tense choice is a natural contextual rendering and no forecast is made."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "雨が已むまで待ちます and あめがやむまでまちます align to waiting for rain to cease. Raw godan-m/intransitive remains distinct from transitive やめる; no reading rewrite is applied."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あめが やむまで まちます。 雨が已むまで待ちます and あめがやむまでまちます align to waiting for rain to cease. Raw godan-m/intransitive remains distinct from transitive やめる; no reading rewrite is applied."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Cease/stop and 停止/終止 fit. Both translations preserve waiting until rain stops; English tense choice is a natural contextual rendering and no forecast is made."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Cease/stop and 停止/終止 fit. Both translations preserve waiting until rain stops; English tense choice is a natural contextual rendering and no forecast is made."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "雨が已むまで待ちます and あめがやむまでまちます align to waiting for rain to cease. Raw godan-m/intransitive remains distinct from transitive やめる; no reading rewrite is applied. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/已む",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 已む/やむ cease/stop family matches Master 止む selected cessation. NONSTANDARD_ORTHOGRAPHY remains pending; attested family evidence is not regular-display approval."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V001129 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 雨が已むまで待ちます and あめがやむまでまちます align to waiting for rain to cease. Raw godan-m/intransitive remains distinct from transitive やめる; no reading rewrite is applied. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: NONSTANDARD_ORTHOGRAPHY. AI evidence does not close them.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000385",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 481,
      "selectionId": "V170S005D000385",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1310670",
      "sourceEntryId": "1310670",
      "japanese": "留める",
      "kana": "とめる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "留める",
        "correctedKana": "",
        "romaji": "tomeru",
        "baseForm": "留める",
        "meanings": {
          "en": "to stop; keep in place",
          "zh-TW": "停止；留住"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "ここに車を留めることはできません。",
        "coreExampleKana": "ここに くるまを とめることは できません。",
        "coreExampleTranslations": {
          "en": "You cannot park a car here.",
          "zh-TW": "這裡不能停車。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1310670",
      "sourceEntryId": "1310670",
      "japanese": "留める",
      "kana": "とめる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000385",
      "sourceId": "N4-SRC-005",
      "entryId": "1310670",
      "japanese": "留める",
      "kana": "とめる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000385",
      "romaji": "tomeru",
      "baseForm": "留める",
      "canonicalHeadword": "留める",
      "meanings": {
        "en": "to stop; keep in place",
        "zh-TW": "停止；留住"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "ここに車を留めることはできません。",
      "coreExampleKana": "ここに くるまを とめることは できません。",
      "coreExampleTranslations": {
        "en": "You cannot park a car here.",
        "zh-TW": "這裡不能停車。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "留める",
      "kana": "とめる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000992"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000992",
        "japanese": "止める",
        "kana": "とめる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "使停止；停下",
          "en": "stop something"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_DOMAIN_SENSES",
      "masterIds": [
        "V000992"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected 留める page contains distinct とどめる and とめる entries; source ID 1310670 is the latter, with stop/park especially 止める/停める and fastening especially 留める. Related Master 止める stopping requires sense-specific spelling adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected 留める page contains distinct とどめる and とめる entries; source ID 1310670 is the latter, with stop/park especially 止める/停める and fastening especially 留める. Related Master 止める stopping requires sense-specific spelling adjudication."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tomeru compared with source とめる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "ここに車を留めることはできません and ここにくるまをとめることはできません select inability/prohibition to park here. Raw ichidan/transitive and source とめる remain; source is not changed to とどめる or automatically normalized to 停める. Raw v1/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to stop; keep in place\",\"zh-TW\":\"停止；留住\"}. Stop/keep in place and 停止/留住 broadly overlap but underdescribe selected parking. Both translations interpret cannot as parking prohibition; pragmatic context and orthographic preference remain pending."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "ここに車を留めることはできません and ここにくるまをとめることはできません select inability/prohibition to park here. Raw ichidan/transitive and source とめる remain; source is not changed to とどめる or automatically normalized to 停める."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ここに くるまを とめることは できません。 ここに車を留めることはできません and ここにくるまをとめることはできません select inability/prohibition to park here. Raw ichidan/transitive and source とめる remain; source is not changed to とどめる or automatically normalized to 停める."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Stop/keep in place and 停止/留住 broadly overlap but underdescribe selected parking. Both translations interpret cannot as parking prohibition; pragmatic context and orthographic preference remain pending."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Stop/keep in place and 停止/留住 broadly overlap but underdescribe selected parking. Both translations interpret cannot as parking prohibition; pragmatic context and orthographic preference remain pending."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "ここに車を留めることはできません and ここにくるまをとめることはできません select inability/prohibition to park here. Raw ichidan/transitive and source とめる remain; source is not changed to とどめる or automatically normalized to 停める. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/留める",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected 留める page contains distinct とどめる and とめる entries; source ID 1310670 is the latter, with stop/park especially 止める/停める and fastening especially 留める. Related Master 止める stopping requires sense-specific spelling adjudication."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000992 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: ここに車を留めることはできません and ここにくるまをとめることはできません select inability/prohibition to park here. Raw ichidan/transitive and source とめる remain; source is not changed to とどめる or automatically normalized to 停める. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000386",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 482,
      "selectionId": "V170S005D000386",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1310680",
      "sourceEntryId": "1310680",
      "japanese": "已める",
      "kana": "やめる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "已める",
        "correctedKana": "",
        "romaji": "yameru",
        "baseForm": "已める",
        "meanings": {
          "en": "to quit; stop (unusual spelling)",
          "zh-TW": "停止；放棄（罕見寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "無理をするのを已めることにしました。",
        "coreExampleKana": "むりを するのを やめることに しました。",
        "coreExampleTranslations": {
          "en": "I decided to stop pushing myself too hard.",
          "zh-TW": "我決定不再勉強自己。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1310680",
      "sourceEntryId": "1310680",
      "japanese": "已める",
      "kana": "やめる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000386",
      "sourceId": "N4-SRC-005",
      "entryId": "1310680",
      "japanese": "已める",
      "kana": "やめる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000386",
      "romaji": "yameru",
      "baseForm": "已める",
      "canonicalHeadword": "已める",
      "meanings": {
        "en": "to quit; stop (unusual spelling)",
        "zh-TW": "停止；放棄（罕見寫法）"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "無理をするのを已めることにしました。",
      "coreExampleKana": "むりを するのを やめることに しました。",
      "coreExampleTranslations": {
        "en": "I decided to stop pushing myself too hard.",
        "zh-TW": "我決定不再勉強自己。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "NONSTANDARD_ORTHOGRAPHY"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "已める",
      "kana": "やめる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001130"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001130",
        "japanese": "止める",
        "kana": "やめる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "待審：stop; quit",
          "en": "stop; quit"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001130"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001130",
          "locale": "zh-TW",
          "value": "待審：stop; quit",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "Inspected JMdict-derived 已める/やめる discontinuing/quitting matches Master 止める/やめる selected cessation; Master Chinese 待審 remains unverified. NONSTANDARD_ORTHOGRAPHY is preserved, not resolved by dictionary-family evidence. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JMdict-derived 已める/やめる discontinuing/quitting matches Master 止める/やめる selected cessation; Master Chinese 待審 remains unverified. NONSTANDARD_ORTHOGRAPHY is preserved, not resolved by dictionary-family evidence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yameru compared with source やめる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "無理をするのを已めることにしました and むりをするのをやめることにしました align to deciding to stop overexerting. Raw ichidan/transitive is distinct from intransitive やむ and homographic とめる. Raw v1/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to quit; stop (unusual spelling)\",\"zh-TW\":\"停止；放棄（罕見寫法）\"}. Quit/stop and 停止/放棄 fit the selected action. Both translations preserve decision and self-overexertion; neither claims actual cessation or medical effect, nor complete Master bilingual approval."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "無理をするのを已めることにしました and むりをするのをやめることにしました align to deciding to stop overexerting. Raw ichidan/transitive is distinct from intransitive やむ and homographic とめる."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: むりを するのを やめることに しました。 無理をするのを已めることにしました and むりをするのをやめることにしました align to deciding to stop overexerting. Raw ichidan/transitive is distinct from intransitive やむ and homographic とめる."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Quit/stop and 停止/放棄 fit the selected action. Both translations preserve decision and self-overexertion; neither claims actual cessation or medical effect, nor complete Master bilingual approval."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Quit/stop and 停止/放棄 fit the selected action. Both translations preserve decision and self-overexertion; neither claims actual cessation or medical effect, nor complete Master bilingual approval."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "無理をするのを已めることにしました and むりをするのをやめることにしました align to deciding to stop overexerting. Raw ichidan/transitive is distinct from intransitive やむ and homographic とめる. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/已める",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 已める/やめる discontinuing/quitting matches Master 止める/やめる selected cessation; Master Chinese 待審 remains unverified. NONSTANDARD_ORTHOGRAPHY is preserved, not resolved by dictionary-family evidence."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V001130 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 無理をするのを已めることにしました and むりをするのをやめることにしました align to deciding to stop overexerting. Raw ichidan/transitive is distinct from intransitive やむ and homographic とめる. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: NONSTANDARD_ORTHOGRAPHY. AI evidence does not close them.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000387",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 483,
      "selectionId": "V170S005D000387",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1310720",
      "sourceEntryId": "1310720",
      "japanese": "死",
      "kana": "し",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "死",
        "correctedKana": "",
        "romaji": "shi",
        "baseForm": "死",
        "meanings": {
          "en": "death",
          "zh-TW": "死亡；死"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "死について考える本を読みました。",
        "coreExampleKana": "しについて かんがえる ほんを よみました。",
        "coreExampleTranslations": {
          "en": "I read a book about death.",
          "zh-TW": "我讀了一本探討死亡的書。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1310720",
      "sourceEntryId": "1310720",
      "japanese": "死",
      "kana": "し",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000387",
      "sourceId": "N4-SRC-005",
      "entryId": "1310720",
      "japanese": "死",
      "kana": "し",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000387",
      "romaji": "shi",
      "baseForm": "死",
      "canonicalHeadword": "死",
      "meanings": {
        "en": "death",
        "zh-TW": "死亡；死"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "死について考える本を読みました。",
      "coreExampleKana": "しについて かんがえる ほんを よみました。",
      "coreExampleTranslations": {
        "en": "I read a book about death.",
        "zh-TW": "我讀了一本探討死亡的書。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "死",
      "kana": "し",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000565"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000565",
        "japanese": "四",
        "kana": "し",
        "pos": "N",
        "meanings": {
          "zh-TW": "四",
          "en": "four"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000565"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 死/し is death, distinct from Master 四 numeral four. Baseball and historical punishment subentries are not selected; curriculum/register remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected JMdict-derived 死/し is death, distinct from Master 四 numeral four. Baseball and historical punishment subentries are not selected; curriculum/register remains pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "shi compared with source し. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "死について考える本を読みました and しについてかんがえるほんをよみました align to reading a book reflecting on death. Raw noun remains intact; the sentence is literary discussion, with no actual death or personal crisis asserted. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"death\",\"zh-TW\":\"死亡；死\"}. Death/死亡 and both translations broadly align. English about death condenses 考える本 while Chinese 探討 retains exploration; speaker and one-book count are contextual inferences."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "死について考える本を読みました and しについてかんがえるほんをよみました align to reading a book reflecting on death. Raw noun remains intact; the sentence is literary discussion, with no actual death or personal crisis asserted."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: しについて かんがえる ほんを よみました。 死について考える本を読みました and しについてかんがえるほんをよみました align to reading a book reflecting on death. Raw noun remains intact; the sentence is literary discussion, with no actual death or personal crisis asserted."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Death/死亡 and both translations broadly align. English about death condenses 考える本 while Chinese 探討 retains exploration; speaker and one-book count are contextual inferences."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Death/死亡 and both translations broadly align. English about death condenses 考える本 while Chinese 探討 retains exploration; speaker and one-book count are contextual inferences."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "死について考える本を読みました and しについてかんがえるほんをよみました align to reading a book reflecting on death. Raw noun remains intact; the sentence is literary discussion, with no actual death or personal crisis asserted. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/死",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 死/し is death, distinct from Master 四 numeral four. Baseball and historical punishment subentries are not selected; curriculum/register remains pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000565 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 死について考える本を読みました and しについてかんがえるほんをよみました align to reading a book reflecting on death. Raw noun remains intact; the sentence is literary discussion, with no actual death or personal crisis asserted. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000388",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 484,
      "selectionId": "V170S005D000388",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1311180",
      "sourceEntryId": "1311180",
      "japanese": "私見",
      "kana": "しけん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "私見",
        "correctedKana": "",
        "romaji": "shiken",
        "baseForm": "私見",
        "meanings": {
          "en": "personal opinion",
          "zh-TW": "個人見解"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "これは私見ですが、改善が必要です。",
        "coreExampleKana": "これは しけんですが かいぜんが ひつようです。",
        "coreExampleTranslations": {
          "en": "This is my personal view, but improvement is needed.",
          "zh-TW": "這是我的個人看法，但需要改善。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1311180",
      "sourceEntryId": "1311180",
      "japanese": "私見",
      "kana": "しけん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000388",
      "sourceId": "N4-SRC-005",
      "entryId": "1311180",
      "japanese": "私見",
      "kana": "しけん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000388",
      "romaji": "shiken",
      "baseForm": "私見",
      "canonicalHeadword": "私見",
      "meanings": {
        "en": "personal opinion",
        "zh-TW": "個人見解"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "これは私見ですが、改善が必要です。",
      "coreExampleKana": "これは しけんですが かいぜんが ひつようです。",
      "coreExampleTranslations": {
        "en": "This is my personal view, but improvement is needed.",
        "zh-TW": "這是我的個人看法，但需要改善。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "私見",
      "kana": "しけん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000829"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000829",
        "japanese": "試験",
        "kana": "しけん",
        "pos": "N",
        "meanings": {
          "zh-TW": "考試",
          "en": "examination"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000829"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 私見/しけん is a personal view/opinion, distinct from Master 試験 exam. Formal self-qualification/register and curriculum need adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected JMdict-derived 私見/しけん is a personal view/opinion, distinct from Master 試験 exam. Formal self-qualification/register and curriculum need adjudication."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "shiken compared with source しけん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "これは私見ですが、改善が必要です and これはしけんですがかいぜんがひつようです align to presenting improvement as one's view. Raw noun is retained; が introduces a discourse qualification rather than evidence of an actual dispute. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"personal opinion\",\"zh-TW\":\"個人見解\"}. Personal opinion/個人見解 and both translations fit. My/我的 is licensed by 私見's self-view sense; the example is an opinion, not project evidence that a specific system needs improvement."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "これは私見ですが、改善が必要です and これはしけんですがかいぜんがひつようです align to presenting improvement as one's view. Raw noun is retained; が introduces a discourse qualification rather than evidence of an actual dispute."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: これは しけんですが かいぜんが ひつようです。 これは私見ですが、改善が必要です and これはしけんですがかいぜんがひつようです align to presenting improvement as one's view. Raw noun is retained; が introduces a discourse qualification rather than evidence of an actual dispute."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Personal opinion/個人見解 and both translations fit. My/我的 is licensed by 私見's self-view sense; the example is an opinion, not project evidence that a specific system needs improvement."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Personal opinion/個人見解 and both translations fit. My/我的 is licensed by 私見's self-view sense; the example is an opinion, not project evidence that a specific system needs improvement."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "これは私見ですが、改善が必要です and これはしけんですがかいぜんがひつようです align to presenting improvement as one's view. Raw noun is retained; が introduces a discourse qualification rather than evidence of an actual dispute. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/私見",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 私見/しけん is a personal view/opinion, distinct from Master 試験 exam. Formal self-qualification/register and curriculum need adjudication."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000829 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: これは私見ですが、改善が必要です and これはしけんですがかいぜんがひつようです align to presenting improvement as one's view. Raw noun is retained; が introduces a discourse qualification rather than evidence of an actual dispute. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000389",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 485,
      "selectionId": "V170S005D000389",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1312420",
      "sourceEntryId": "1312420",
      "japanese": "仕合",
      "kana": "しあい",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "仕合",
        "correctedKana": "",
        "romaji": "shiai",
        "baseForm": "仕合",
        "meanings": {
          "en": "match; contest (variant spelling)",
          "zh-TW": "比賽（異體寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "明日の仕合に備えます。",
        "coreExampleKana": "あしたの しあいに そなえます。",
        "coreExampleTranslations": {
          "en": "I prepare for tomorrow's match.",
          "zh-TW": "我為明天的比賽做準備。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1312420",
      "sourceEntryId": "1312420",
      "japanese": "仕合",
      "kana": "しあい",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000389",
      "sourceId": "N4-SRC-005",
      "entryId": "1312420",
      "japanese": "仕合",
      "kana": "しあい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000389",
      "romaji": "shiai",
      "baseForm": "仕合",
      "canonicalHeadword": "仕合",
      "meanings": {
        "en": "match; contest (variant spelling)",
        "zh-TW": "比賽（異體寫法）"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "明日の仕合に備えます。",
      "coreExampleKana": "あしたの しあいに そなえます。",
      "coreExampleTranslations": {
        "en": "I prepare for tomorrow's match.",
        "zh-TW": "我為明天的比賽做準備。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "仕合",
      "kana": "しあい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000826"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000826",
        "japanese": "試合",
        "kana": "しあい",
        "pos": "N",
        "meanings": {
          "zh-TW": "比賽",
          "en": "match; game"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000826"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 仕合/しあい contest/match matches Master 試合 at selected sporting/competitive sense. Spelling variant does not establish a separate additional vocabulary slot. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JMdict-derived 仕合/しあい contest/match matches Master 試合 at selected sporting/competitive sense. Spelling variant does not establish a separate additional vocabulary slot."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "shiai compared with source しあい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "明日の仕合に備えます and あしたのしあいにそなえます align to preparing for tomorrow's match. Raw n/vi/vs is retained; current nominal use does not demonstrate every する pattern. Raw n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"match; contest (variant spelling)\",\"zh-TW\":\"比賽（異體寫法）\"}. Match/contest and 比賽 plus both translations agree. Speaker is inferred and no sport, actual scheduled fixture or match result is supplied."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "明日の仕合に備えます and あしたのしあいにそなえます align to preparing for tomorrow's match. Raw n/vi/vs is retained; current nominal use does not demonstrate every する pattern."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あしたの しあいに そなえます。 明日の仕合に備えます and あしたのしあいにそなえます align to preparing for tomorrow's match. Raw n/vi/vs is retained; current nominal use does not demonstrate every する pattern."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Match/contest and 比賽 plus both translations agree. Speaker is inferred and no sport, actual scheduled fixture or match result is supplied."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Match/contest and 比賽 plus both translations agree. Speaker is inferred and no sport, actual scheduled fixture or match result is supplied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "明日の仕合に備えます and あしたのしあいにそなえます align to preparing for tomorrow's match. Raw n/vi/vs is retained; current nominal use does not demonstrate every する pattern. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/仕合",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 仕合/しあい contest/match matches Master 試合 at selected sporting/competitive sense. Spelling variant does not establish a separate additional vocabulary slot."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000826 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 明日の仕合に備えます and あしたのしあいにそなえます align to preparing for tomorrow's match. Raw n/vi/vs is retained; current nominal use does not demonstrate every する pattern. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000390",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 486,
      "selectionId": "V170S005D000390",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1312610",
      "sourceEntryId": "1312610",
      "japanese": "誌",
      "kana": "し",
      "sourcePosEvidence": [
        "ctr",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "誌",
        "correctedKana": "",
        "romaji": "shi",
        "baseForm": "誌",
        "meanings": {
          "en": "magazine; journal",
          "zh-TW": "雜誌；刊物"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この誌に記事を書きました。",
        "coreExampleKana": "この しに きじを かきました。",
        "coreExampleTranslations": {
          "en": "I wrote an article for this magazine.",
          "zh-TW": "我為這本雜誌寫了文章。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1312610",
      "sourceEntryId": "1312610",
      "japanese": "誌",
      "kana": "し",
      "sourcePosEvidence": [
        "ctr",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000390",
      "sourceId": "N4-SRC-005",
      "entryId": "1312610",
      "japanese": "誌",
      "kana": "し",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "ctr",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000390",
      "romaji": "shi",
      "baseForm": "誌",
      "canonicalHeadword": "誌",
      "meanings": {
        "en": "magazine; journal",
        "zh-TW": "雜誌；刊物"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "この誌に記事を書きました。",
      "coreExampleKana": "この しに きじを かきました。",
      "coreExampleTranslations": {
        "en": "I wrote an article for this magazine.",
        "zh-TW": "我為這本雜誌寫了文章。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "誌",
      "kana": "し",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000565"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000565",
        "japanese": "四",
        "kana": "し",
        "pos": "N",
        "meanings": {
          "zh-TW": "四",
          "en": "four"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000565"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 誌/し is magazine/journal abbreviation used as noun suffix/counter, distinct from Master 四. Raw ctr/n-suf does not authorize an ordinary standalone-noun lesson without usage evidence. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "counter for magazines/journals; publication suffix",
        "zh-TW": "刊物量詞；雜誌／刊物後綴"
      },
      "coreExampleJapanese": "三誌を読み比べました。",
      "coreExampleKana": "さんしを よみくらべました。",
      "coreExampleTranslations": {
        "en": "I read and compared three magazines.",
        "zh-TW": "我比較閱讀了三份雜誌。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected JMdict-derived 誌/し is magazine/journal abbreviation used as noun suffix/counter, distinct from Master 四. Raw ctr/n-suf does not authorize an ordinary standalone-noun lesson without usage evidence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "shi compared with source し. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "Current この誌に記事を書きました and このしにきじをかきました read a nominal magazine reference but are awkward as introductory bound-form evidence. Proposed-only 三誌を読み比べました／さんしをよみくらべました supplies numeral-counter context; current text remains intact. Raw ctr/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"magazine; journal\",\"zh-TW\":\"雜誌；刊物\"}. Current magazine/journal and 雜誌/刊物 omit counter/suffix function. Propose explicit counter/publication-suffix glosses and complete three-magazine comparison translations; this is an unapplied AI recommendation, not standalone or productive-counter approval."
      },
      "japaneseExample": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "Current この誌に記事を書きました and このしにきじをかきました read a nominal magazine reference but are awkward as introductory bound-form evidence. Proposed-only 三誌を読み比べました／さんしをよみくらべました supplies numeral-counter context; current text remains intact."
      },
      "exampleKana": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この しに きじを かきました。 Current この誌に記事を書きました and このしにきじをかきました read a nominal magazine reference but are awkward as introductory bound-form evidence. Proposed-only 三誌を読み比べました／さんしをよみくらべました supplies numeral-counter context; current text remains intact."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current magazine/journal and 雜誌/刊物 omit counter/suffix function. Propose explicit counter/publication-suffix glosses and complete three-magazine comparison translations; this is an unapplied AI recommendation, not standalone or productive-counter approval."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current magazine/journal and 雜誌/刊物 omit counter/suffix function. Propose explicit counter/publication-suffix glosses and complete three-magazine comparison translations; this is an unapplied AI recommendation, not standalone or productive-counter approval."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Current この誌に記事を書きました and このしにきじをかきました read a nominal magazine reference but are awkward as introductory bound-form evidence. Proposed-only 三誌を読み比べました／さんしをよみくらべました supplies numeral-counter context; current text remains intact. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/誌",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 誌/し is magazine/journal abbreviation used as noun suffix/counter, distinct from Master 四. Raw ctr/n-suf does not authorize an ordinary standalone-noun lesson without usage evidence."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000565 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: Current この誌に記事を書きました and このしにきじをかきました read a nominal magazine reference but are awkward as introductory bound-form evidence. Proposed-only 三誌を読み比べました／さんしをよみくらべました supplies numeral-counter context; current text remains intact. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied AI proposal against current content before a later amendment."
    ],
    "targetUsageEvidence": {
      "kind": "COUNTER_IN_NUMERAL_EXAMPLE",
      "sourceHeadword": "誌",
      "sourceKana": "し",
      "sourcePos": "ctr",
      "exampleJapaneseSegment": "三誌",
      "exampleKanaSegment": "さんし",
      "exampleScope": "PROPOSED_EXAMPLE_ONLY",
      "standaloneEvidenceClaimed": false,
      "adjudicated": false,
      "dictionaryUrl": "https://www.japandict.com/誌",
      "rationale": "Current この誌に記事を書きました and このしにきじをかきました read a nominal magazine reference but are awkward as introductory bound-form evidence. Proposed-only 三誌を読み比べました／さんしをよみくらべました supplies numeral-counter context; current text remains intact. Evidence scope is PROPOSED_EXAMPLE_ONLY; no content application, productive morphology or editorial approval."
    }
  },
  {
    "selectionId": "V170S005D000391",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 487,
      "selectionId": "V170S005D000391",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1312970",
      "sourceEntryId": "1312970",
      "japanese": "飼う",
      "kana": "かう",
      "sourcePosEvidence": [
        "v5u",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "飼う",
        "correctedKana": "",
        "romaji": "kau",
        "baseForm": "飼う",
        "meanings": {
          "en": "to raise; keep (animals)",
          "zh-TW": "飼養；養育"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "家で猫を飼うことにしました。",
        "coreExampleKana": "いえで ねこを かうことに しました。",
        "coreExampleTranslations": {
          "en": "I decided to keep a cat at home.",
          "zh-TW": "我決定在家養貓。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1312970",
      "sourceEntryId": "1312970",
      "japanese": "飼う",
      "kana": "かう",
      "sourcePosEvidence": [
        "v5u",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000391",
      "sourceId": "N4-SRC-005",
      "entryId": "1312970",
      "japanese": "飼う",
      "kana": "かう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5u",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000391",
      "romaji": "kau",
      "baseForm": "飼う",
      "canonicalHeadword": "飼う",
      "meanings": {
        "en": "to raise; keep (animals)",
        "zh-TW": "飼養；養育"
      },
      "reviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
      "coreExampleJapanese": "家で猫を飼うことにしました。",
      "coreExampleKana": "いえで ねこを かうことに しました。",
      "coreExampleTranslations": {
        "en": "I decided to keep a cat at home.",
        "zh-TW": "我決定在家養貓。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "飼う",
      "kana": "かう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000010"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000010",
        "japanese": "買う",
        "kana": "かう",
        "pos": "V1",
        "meanings": {
          "zh-TW": "買",
          "en": "buy"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000010"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 飼う/かう keep/raise animals differs from Master 買う purchasing. Keeping and buying can co-occur but are separate selected actions; curriculum choice remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected JMdict-derived 飼う/かう keep/raise animals differs from Master 買う purchasing. Keeping and buying can co-occur but are separate selected actions; curriculum choice remains pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kau compared with source かう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "家で猫を飼うことにしました and いえでねこをかうことにしました align to deciding to keep a cat at home. HEADWORD_SURFACE_REQUIRES_INSPECTION stays pending even though current literal 飼う is visible; AI reading does not close production flags. Raw v5u/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to raise; keep (animals)\",\"zh-TW\":\"飼養；養育\"}. Keep/raise animals and 飼養/養育 fit cat keeping. Both translations preserve the decision; English a cat chooses count and neither buying the animal nor actual adoption is implied."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "家で猫を飼うことにしました and いえでねこをかうことにしました align to deciding to keep a cat at home. HEADWORD_SURFACE_REQUIRES_INSPECTION stays pending even though current literal 飼う is visible; AI reading does not close production flags."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いえで ねこを かうことに しました。 家で猫を飼うことにしました and いえでねこをかうことにしました align to deciding to keep a cat at home. HEADWORD_SURFACE_REQUIRES_INSPECTION stays pending even though current literal 飼う is visible; AI reading does not close production flags."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Keep/raise animals and 飼養/養育 fit cat keeping. Both translations preserve the decision; English a cat chooses count and neither buying the animal nor actual adoption is implied."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Keep/raise animals and 飼養/養育 fit cat keeping. Both translations preserve the decision; English a cat chooses count and neither buying the animal nor actual adoption is implied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "家で猫を飼うことにしました and いえでねこをかうことにしました align to deciding to keep a cat at home. HEADWORD_SURFACE_REQUIRES_INSPECTION stays pending even though current literal 飼う is visible; AI reading does not close production flags. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/飼う",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 飼う/かう keep/raise animals differs from Master 買う purchasing. Keeping and buying can co-occur but are separate selected actions; curriculum choice remains pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000010 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 家で猫を飼うことにしました and いえでねこをかうことにしました align to deciding to keep a cat at home. HEADWORD_SURFACE_REQUIRES_INSPECTION stays pending even though current literal 飼う is visible; AI reading does not close production flags. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000392",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 488,
      "selectionId": "V170S005D000392",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1313000",
      "sourceEntryId": "1313000",
      "japanese": "齒",
      "kana": "は",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "齒",
        "correctedKana": "",
        "romaji": "ha",
        "baseForm": "齒",
        "meanings": {
          "en": "tooth (historical spelling)",
          "zh-TW": "牙齒（舊字形）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "齒を毎日磨きます。",
        "coreExampleKana": "はを まいにち みがきます。",
        "coreExampleTranslations": {
          "en": "I brush my teeth every day.",
          "zh-TW": "我每天刷牙。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1313000",
      "sourceEntryId": "1313000",
      "japanese": "齒",
      "kana": "は",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000392",
      "sourceId": "N4-SRC-005",
      "entryId": "1313000",
      "japanese": "齒",
      "kana": "は",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000392",
      "romaji": "ha",
      "baseForm": "齒",
      "canonicalHeadword": "齒",
      "meanings": {
        "en": "tooth (historical spelling)",
        "zh-TW": "牙齒（舊字形）"
      },
      "reviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
      "coreExampleJapanese": "齒を毎日磨きます。",
      "coreExampleKana": "はを まいにち みがきます。",
      "coreExampleTranslations": {
        "en": "I brush my teeth every day.",
        "zh-TW": "我每天刷牙。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "齒",
      "kana": "は",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000225",
        "V001168"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000225",
        "japanese": "歯",
        "kana": "は",
        "pos": "N",
        "meanings": {
          "zh-TW": "牙齒",
          "en": "tooth; teeth"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000225"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 齒/は tooth family matches Master 歯 selected dental sense; Master 葉 leaf is separately distinct. Its Chinese 待審 placeholder remains unverified, with source old glyph retained. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JMdict-derived 齒/は tooth family matches Master 歯 selected dental sense; Master 葉 leaf is separately distinct. Its Chinese 待審 placeholder remains unverified, with source old glyph retained."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ha compared with source は. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "齒を毎日磨きます and はをまいにちみがきます align to daily tooth brushing. Raw noun is preserved; number is unspecified and no automatic old-to-new glyph conversion is applied. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"tooth (historical spelling)\",\"zh-TW\":\"牙齒（舊字形）\"}. Tooth/牙齒 and both translations agree at selected sense. English teeth plural is contextual, not a source count; dictionary comparison does not approve the unrelated Master leaf Chinese placeholder."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "齒を毎日磨きます and はをまいにちみがきます align to daily tooth brushing. Raw noun is preserved; number is unspecified and no automatic old-to-new glyph conversion is applied."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: はを まいにち みがきます。 齒を毎日磨きます and はをまいにちみがきます align to daily tooth brushing. Raw noun is preserved; number is unspecified and no automatic old-to-new glyph conversion is applied."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Tooth/牙齒 and both translations agree at selected sense. English teeth plural is contextual, not a source count; dictionary comparison does not approve the unrelated Master leaf Chinese placeholder."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Tooth/牙齒 and both translations agree at selected sense. English teeth plural is contextual, not a source count; dictionary comparison does not approve the unrelated Master leaf Chinese placeholder."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "齒を毎日磨きます and はをまいにちみがきます align to daily tooth brushing. Raw noun is preserved; number is unspecified and no automatic old-to-new glyph conversion is applied. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/齒",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 齒/は tooth family matches Master 歯 selected dental sense; Master 葉 leaf is separately distinct. Its Chinese 待審 placeholder remains unverified, with source old glyph retained."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000225 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 齒を毎日磨きます and はをまいにちみがきます align to daily tooth brushing. Raw noun is preserved; number is unspecified and no automatic old-to-new glyph conversion is applied. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V001168",
          "japanese": "葉",
          "kana": "は",
          "pos": "N",
          "meanings": {
            "zh-TW": "待審：leaf",
            "en": "leaf"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "SAME_KANA",
        "rationale": "Master 葉/は leaf differs from selected 齒 tooth. Its Chinese 待審 placeholder remains unverified, even though primary Master 歯 tooth is compared separately.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": [
          {
            "masterId": "V001168",
            "locale": "zh-TW",
            "value": "待審：leaf",
            "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
          }
        ]
      }
    ]
  },
  {
    "selectionId": "V170S005D000393",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 489,
      "selectionId": "V170S005D000393",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1313080",
      "sourceEntryId": "1313080",
      "japanese": "齒醫者",
      "kana": "はいしゃ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "齒醫者",
        "correctedKana": "",
        "romaji": "haisha",
        "baseForm": "齒醫者",
        "meanings": {
          "en": "dentist (historical spelling)",
          "zh-TW": "牙醫（舊字形）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "明日齒醫者に行きます。",
        "coreExampleKana": "あした はいしゃに いきます。",
        "coreExampleTranslations": {
          "en": "I am going to the dentist tomorrow.",
          "zh-TW": "我明天要去看牙醫。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1313080",
      "sourceEntryId": "1313080",
      "japanese": "齒醫者",
      "kana": "はいしゃ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000393",
      "sourceId": "N4-SRC-005",
      "entryId": "1313080",
      "japanese": "齒醫者",
      "kana": "はいしゃ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000393",
      "romaji": "haisha",
      "baseForm": "齒醫者",
      "canonicalHeadword": "齒醫者",
      "meanings": {
        "en": "dentist (historical spelling)",
        "zh-TW": "牙醫（舊字形）"
      },
      "reviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
      "coreExampleJapanese": "明日齒醫者に行きます。",
      "coreExampleKana": "あした はいしゃに いきます。",
      "coreExampleTranslations": {
        "en": "I am going to the dentist tomorrow.",
        "zh-TW": "我明天要去看牙醫。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "齒醫者",
      "kana": "はいしゃ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000317"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000317",
        "japanese": "歯医者",
        "kana": "はいしゃ",
        "pos": "N",
        "meanings": {
          "zh-TW": "牙醫",
          "en": "dentist"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000317"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 齒醫者/はいしゃ dental-practitioner family matches Master 歯医者. Historical glyph sequence is retained as source evidence, not an additional lexical identity or a display normalization rule. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JMdict-derived 齒醫者/はいしゃ dental-practitioner family matches Master 歯医者. Historical glyph sequence is retained as source evidence, not an additional lexical identity or a display normalization rule."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "haisha compared with source はいしゃ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "明日齒醫者に行きます and あしたはいしゃにいきます align to going to a dentist tomorrow. Raw noun remains; a planned visit does not specify treatment or establish a real appointment. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"dentist (historical spelling)\",\"zh-TW\":\"牙醫（舊字形）\"}. Dentist/牙醫 and both translations agree. English the and Chinese 看 introduce natural practitioner-visit framing; no dental diagnosis is supplied."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "明日齒醫者に行きます and あしたはいしゃにいきます align to going to a dentist tomorrow. Raw noun remains; a planned visit does not specify treatment or establish a real appointment."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あした はいしゃに いきます。 明日齒醫者に行きます and あしたはいしゃにいきます align to going to a dentist tomorrow. Raw noun remains; a planned visit does not specify treatment or establish a real appointment."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Dentist/牙醫 and both translations agree. English the and Chinese 看 introduce natural practitioner-visit framing; no dental diagnosis is supplied."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Dentist/牙醫 and both translations agree. English the and Chinese 看 introduce natural practitioner-visit framing; no dental diagnosis is supplied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "明日齒醫者に行きます and あしたはいしゃにいきます align to going to a dentist tomorrow. Raw noun remains; a planned visit does not specify treatment or establish a real appointment. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/齒醫者",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 齒醫者/はいしゃ dental-practitioner family matches Master 歯医者. Historical glyph sequence is retained as source evidence, not an additional lexical identity or a display normalization rule."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000317 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 明日齒醫者に行きます and あしたはいしゃにいきます align to going to a dentist tomorrow. Raw noun remains; a planned visit does not specify treatment or establish a real appointment. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000394",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 490,
      "selectionId": "V170S005D000394",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1314210",
      "sourceEntryId": "1314210",
      "japanese": "事典",
      "kana": "じてん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "事典",
        "correctedKana": "",
        "romaji": "jiten",
        "baseForm": "事典",
        "meanings": {
          "en": "encyclopedia",
          "zh-TW": "百科辭典"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "事典で歴史を調べました。",
        "coreExampleKana": "じてんで れきしを しらべました。",
        "coreExampleTranslations": {
          "en": "I researched history in an encyclopedia.",
          "zh-TW": "我用百科辭典查歷史。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1314210",
      "sourceEntryId": "1314210",
      "japanese": "事典",
      "kana": "じてん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000394",
      "sourceId": "N4-SRC-005",
      "entryId": "1314210",
      "japanese": "事典",
      "kana": "じてん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000394",
      "romaji": "jiten",
      "baseForm": "事典",
      "canonicalHeadword": "事典",
      "meanings": {
        "en": "encyclopedia",
        "zh-TW": "百科辭典"
      },
      "reviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
      "coreExampleJapanese": "事典で歴史を調べました。",
      "coreExampleKana": "じてんで れきしを しらべました。",
      "coreExampleTranslations": {
        "en": "I researched history in an encyclopedia.",
        "zh-TW": "我用百科辭典查歷史。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "事典",
      "kana": "じてん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000837"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000837",
        "japanese": "辞典",
        "kana": "じてん",
        "pos": "N",
        "meanings": {
          "zh-TW": "辭典",
          "en": "dictionary"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_DOMAIN_SENSES",
      "masterIds": [
        "V000837"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected 事典/じてん is an encyclopedia explaining things/topics, related but distinct from Master 辞典 lexical dictionary. Shared reference-book domain needs curricular granularity adjudication, not kana-only duplicate rejection. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected 事典/じてん is an encyclopedia explaining things/topics, related but distinct from Master 辞典 lexical dictionary. Shared reference-book domain needs curricular granularity adjudication, not kana-only duplicate rejection."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "jiten compared with source じてん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "事典で歴史を調べました and じてんでれきしをしらべました align to researching history using an encyclopedia. Raw noun is retained; no actual encyclopedia title, fact or citation is claimed. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"encyclopedia\",\"zh-TW\":\"百科辭典\"}. Encyclopedia/百科辭典 and both translations agree. Chinese 辭典 in the compound is a conventional translation, not proof that every 辞典/事典 meaning is identical."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "事典で歴史を調べました and じてんでれきしをしらべました align to researching history using an encyclopedia. Raw noun is retained; no actual encyclopedia title, fact or citation is claimed."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: じてんで れきしを しらべました。 事典で歴史を調べました and じてんでれきしをしらべました align to researching history using an encyclopedia. Raw noun is retained; no actual encyclopedia title, fact or citation is claimed."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Encyclopedia/百科辭典 and both translations agree. Chinese 辭典 in the compound is a conventional translation, not proof that every 辞典/事典 meaning is identical."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Encyclopedia/百科辭典 and both translations agree. Chinese 辭典 in the compound is a conventional translation, not proof that every 辞典/事典 meaning is identical."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "事典で歴史を調べました and じてんでれきしをしらべました align to researching history using an encyclopedia. Raw noun is retained; no actual encyclopedia title, fact or citation is claimed. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/事典",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected 事典/じてん is an encyclopedia explaining things/topics, related but distinct from Master 辞典 lexical dictionary. Shared reference-book domain needs curricular granularity adjudication, not kana-only duplicate rejection."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/事典-503113",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected 事典/じてん is an encyclopedia explaining things/topics, related but distinct from Master 辞典 lexical dictionary. Shared reference-book domain needs curricular granularity adjudication, not kana-only duplicate rejection."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000837 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 事典で歴史を調べました and じてんでれきしをしらべました align to researching history using an encyclopedia. Raw noun is retained; no actual encyclopedia title, fact or citation is claimed. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000395",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 491,
      "selectionId": "V170S005D000395",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1314400",
      "sourceEntryId": "1314400",
      "japanese": "事ム所",
      "kana": "じむしょ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "事ム所",
        "correctedKana": "",
        "romaji": "jimusho",
        "baseForm": "事ム所",
        "meanings": {
          "en": "office (unusual spelling)",
          "zh-TW": "事務所（罕見寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この事ム所は駅の近くです。",
        "coreExampleKana": "この じむしょは えきの ちかくです。",
        "coreExampleTranslations": {
          "en": "This office is near the station.",
          "zh-TW": "這間辦公室靠近車站。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1314400",
      "sourceEntryId": "1314400",
      "japanese": "事ム所",
      "kana": "じむしょ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000395",
      "sourceId": "N4-SRC-005",
      "entryId": "1314400",
      "japanese": "事ム所",
      "kana": "じむしょ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000395",
      "romaji": "jimusho",
      "baseForm": "事ム所",
      "canonicalHeadword": "事ム所",
      "meanings": {
        "en": "office (unusual spelling)",
        "zh-TW": "事務所（罕見寫法）"
      },
      "reviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
      "coreExampleJapanese": "この事ム所は駅の近くです。",
      "coreExampleKana": "この じむしょは えきの ちかくです。",
      "coreExampleTranslations": {
        "en": "This office is near the station.",
        "zh-TW": "這間辦公室靠近車站。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "NONSTANDARD_ORTHOGRAPHY"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "事ム所",
      "kana": "じむしょ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000842"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000842",
        "japanese": "事務所",
        "kana": "じむしょ",
        "pos": "N",
        "meanings": {
          "zh-TW": "辦公室",
          "en": "office"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000842"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 事ム所/じむしょ office family matches Master 事務所. Mixed kanji/katakana source form and NONSTANDARD_ORTHOGRAPHY remain intact; family identity is not regular-display approval. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JMdict-derived 事ム所/じむしょ office family matches Master 事務所. Mixed kanji/katakana source form and NONSTANDARD_ORTHOGRAPHY remain intact; family identity is not regular-display approval."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "jimusho compared with source じむしょ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この事ム所は駅の近くです and このじむしょはえきのちかくです align to an office near a station. Raw noun and ム glyph remain unchanged; the example supplies no actual location. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"office (unusual spelling)\",\"zh-TW\":\"事務所（罕見寫法）\"}. Office/事務所 and both translations agree. Chinese 辦公室 is a natural equivalent; the article/classifier and station definiteness are contextual."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この事ム所は駅の近くです and このじむしょはえきのちかくです align to an office near a station. Raw noun and ム glyph remain unchanged; the example supplies no actual location."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この じむしょは えきの ちかくです。 この事ム所は駅の近くです and このじむしょはえきのちかくです align to an office near a station. Raw noun and ム glyph remain unchanged; the example supplies no actual location."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Office/事務所 and both translations agree. Chinese 辦公室 is a natural equivalent; the article/classifier and station definiteness are contextual."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Office/事務所 and both translations agree. Chinese 辦公室 is a natural equivalent; the article/classifier and station definiteness are contextual."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この事ム所は駅の近くです and このじむしょはえきのちかくです align to an office near a station. Raw noun and ム glyph remain unchanged; the example supplies no actual location. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/事ム所",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 事ム所/じむしょ office family matches Master 事務所. Mixed kanji/katakana source form and NONSTANDARD_ORTHOGRAPHY remain intact; family identity is not regular-display approval."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000842 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この事ム所は駅の近くです and このじむしょはえきのちかくです align to an office near a station. Raw noun and ム glyph remain unchanged; the example supplies no actual location. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: NONSTANDARD_ORTHOGRAPHY. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000396",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 492,
      "selectionId": "V170S005D000396",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1314510",
      "sourceEntryId": "1314510",
      "japanese": "事由",
      "kana": "じゆう",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "事由",
        "correctedKana": "",
        "romaji": "jiyuu",
        "baseForm": "事由",
        "meanings": {
          "en": "reason; grounds",
          "zh-TW": "理由；原因"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "欠席の事由を説明しました。",
        "coreExampleKana": "けっせきの じゆうを せつめいしました。",
        "coreExampleTranslations": {
          "en": "I explained the reason for my absence.",
          "zh-TW": "我說明了缺席原因。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1314510",
      "sourceEntryId": "1314510",
      "japanese": "事由",
      "kana": "じゆう",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000396",
      "sourceId": "N4-SRC-005",
      "entryId": "1314510",
      "japanese": "事由",
      "kana": "じゆう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000396",
      "romaji": "jiyuu",
      "baseForm": "事由",
      "canonicalHeadword": "事由",
      "meanings": {
        "en": "reason; grounds",
        "zh-TW": "理由；原因"
      },
      "reviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
      "coreExampleJapanese": "欠席の事由を説明しました。",
      "coreExampleKana": "けっせきの じゆうを せつめいしました。",
      "coreExampleTranslations": {
        "en": "I explained the reason for my absence.",
        "zh-TW": "我說明了缺席原因。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "事由",
      "kana": "じゆう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000847"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000847",
        "japanese": "自由",
        "kana": "じゆう",
        "pos": "A-na",
        "meanings": {
          "zh-TW": "自由的；自由",
          "en": "free; freedom"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000847"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "漢字ペディア explicitly attests 事由/じゆう reasons/grounds, including 欠席の事由 and separate legal-facts sense. Distinct from Master 自由 freedom; related Master 理由 reason is separately compared with its Chinese 待審 limitation. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "漢字ペディア explicitly attests 事由/じゆう reasons/grounds, including 欠席の事由 and separate legal-facts sense. Distinct from Master 自由 freedom; related Master 理由 reason is separately compared with its Chinese 待審 limitation."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "jiyuu compared with source じゆう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "欠席の事由を説明しました and けっせきのじゆうをせつめいしました align, including 欠席 small っ. Romaji jiyuu and source reading agree; retained SOURCE_READING_CONFLICT is not cleared by this AI assessment. Formal/curriculum scope remains pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"reason; grounds\",\"zh-TW\":\"理由；原因\"}. Reason/grounds and 理由/原因 fit ordinary absence reasons. Both translations align and infer speaker/possessor. Legal causative-fact scope is not automatically certified by this sentence; current reading's attestation does not fabricate editorial approval."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "欠席の事由を説明しました and けっせきのじゆうをせつめいしました align, including 欠席 small っ. Romaji jiyuu and source reading agree; retained SOURCE_READING_CONFLICT is not cleared by this AI assessment. Formal/curriculum scope remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: けっせきの じゆうを せつめいしました。 欠席の事由を説明しました and けっせきのじゆうをせつめいしました align, including 欠席 small っ. Romaji jiyuu and source reading agree; retained SOURCE_READING_CONFLICT is not cleared by this AI assessment. Formal/curriculum scope remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Reason/grounds and 理由/原因 fit ordinary absence reasons. Both translations align and infer speaker/possessor. Legal causative-fact scope is not automatically certified by this sentence; current reading's attestation does not fabricate editorial approval."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Reason/grounds and 理由/原因 fit ordinary absence reasons. Both translations align and infer speaker/possessor. Legal causative-fact scope is not automatically certified by this sentence; current reading's attestation does not fabricate editorial approval."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "欠席の事由を説明しました and けっせきのじゆうをせつめいしました align, including 欠席 small っ. Romaji jiyuu and source reading agree; retained SOURCE_READING_CONFLICT is not cleared by this AI assessment. Formal/curriculum scope remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/事由",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "漢字ペディア explicitly attests 事由/じゆう reasons/grounds, including 欠席の事由 and separate legal-facts sense. Distinct from Master 自由 freedom; related Master 理由 reason is separately compared with its Chinese 待審 limitation."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kotoba/0002868600",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-24",
        "summary": "Explicit ジユウ reading, ordinary reasons including 欠席の事由, and separate legal causal-facts sense. No JLPT or editorial approval established."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000847 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "PRIMARY_OFFICIAL_GLOSSARY",
        "url": "https://www.mhlw.go.jp/yougosyu/english/index.html",
        "verifiedOn": "2026-10-25",
        "summary": "Inspected employment glossary category 5 entry 03: explicit 事由/じゆう, Japanese 理由 definition and English Reason. This is contextual gloss support, not certification of the current absence example."
      },
      {
        "type": "PRIMARY_OFFICIAL_GLOSSARY",
        "url": "https://www.mhlw.go.jp/yougosyu/traditional_chinese/index.html",
        "verifiedOn": "2026-10-25",
        "summary": "Inspected actual Traditional Chinese page, not the Simplified Chinese page: term 事由 and definition 理由。 Source translation does not repair the existing Master 理由 Chinese placeholder."
      },
      {
        "type": "PRIMARY_OFFICIAL_WRITING_GUIDANCE",
        "url": "https://www.city.yame.fukuoka.jp/section/reiki/reiki_honbun/q012RG00000078.html",
        "verifiedOn": "2026-10-25",
        "summary": "Inspected local official-writing terminology unification example under 別記第1 5(4). Its scope is municipal drafting, not universal synonymy or legal interchangeability."
      },
      {
        "type": "PRIMARY_PEDAGOGY_PRESENTATION",
        "url": "https://alce.jp/annual/2016/iori.pdf",
        "verifiedOn": "2026-10-25",
        "summary": "Inspected PDF text, title/date slide and PDF page 16. Presentation reports 2017-02-25 despite the URL directory 2016. It distinguishes understanding/production and lists 事由/理由 as an example pair without explicit individual role assignments."
      },
      {
        "type": "UNVERIFIED",
        "url": "https://tabunka.tokyo-tsunagari.or.jp/info/files/forum_h23.pdf",
        "verifiedOn": null,
        "attemptedOn": "2026-10-25",
        "summary": "Related 2012 forum report full-document retrieval returned HTTP 503; search snippet is not treated as inspected/verified primary text."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 欠席の事由を説明しました and けっせきのじゆうをせつめいしました align, including 欠席 small っ. Romaji jiyuu and source reading agree; retained SOURCE_READING_CONFLICT is not cleared by this AI assessment. Formal/curriculum scope remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence. A separately dated 2026-10-25 scoped register/curriculum supplement proposes formal receptive recognition and productive 理由 priority from four inspected documents; this AI learning-role proposal does not approve a vocabulary slot or current draft.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them.",
      "Adjudicate the AI-proposed receptive/formal versus productive learning role and separate-slot suitability; retain legal-sense distinctions and existing Master 理由 Chinese limitation. Four inspected documents support the scoped rationale, not current-example translation certification or JLPT membership."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V001148",
          "japanese": "理由",
          "kana": "りゆう",
          "pos": "N",
          "meanings": {
            "zh-TW": "待審：reason",
            "en": "reason"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 理由/りゆう reason overlaps 事由/じゆう reasons/grounds. Formal/legal versus general explanatory scope and curriculum require adjudication; Master Chinese 待審 remains unverified.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": [
          {
            "masterId": "V001148",
            "locale": "zh-TW",
            "value": "待審：reason",
            "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
          }
        ]
      }
    ],
    "curriculumRegisterEvidence": {
      "kind": "SCOPED_REGISTER_AND_LEARNING_ROLE_EVIDENCE",
      "scope": "ONE_ENTRY_FOUR_INSPECTED_DOCUMENTS",
      "sourceEntryId": "1314510",
      "sourceForm": "事由",
      "sourceKana": "じゆう",
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "inspectedOn": "2026-10-25",
      "evidenceAddedAgainstCommit": "e73212578acc4d332ab7ffe92e9039aa31a23795",
      "glossary": {
        "publisher": "厚生労働省",
        "title": "雇用管理に役立つ多言語用語集",
        "section": "5.異動・退職・休職・解雇",
        "entryNumber": "03",
        "japaneseTerm": "事由",
        "japaneseReading": "じゆう",
        "japaneseDefinition": "理由（りゆう）。",
        "english": {
          "url": "https://www.mhlw.go.jp/yougosyu/english/index.html",
          "term": "Reason",
          "definition": "Reason."
        },
        "traditionalChinese": {
          "url": "https://www.mhlw.go.jp/yougosyu/traditional_chinese/index.html",
          "term": "事由",
          "definition": "理由。"
        },
        "scope": "EMPLOYMENT_GLOSSARY_ENTRY_ONLY",
        "currentExampleTranslationsCertified": false
      },
      "municipalGuidance": {
        "publisher": "八女市",
        "title": "八女市公文例規程",
        "url": "https://www.city.yame.fukuoka.jp/section/reiki/reiki_honbun/q012RG00000078.html",
        "section": "別記第1 5(4)",
        "quote": "事由、理由→理由",
        "scope": "LOCAL_OFFICIAL_WRITING_GUIDANCE_ONLY",
        "universalInterchangeabilityClaimed": false
      },
      "pedagogy": {
        "author": "庵 功雄",
        "title": "大学における英語中心主義を生き延びるための留学生日本語教育と＜やさしい日本語＞",
        "url": "https://alce.jp/annual/2016/iori.pdf",
        "reportedPresentationDate": "2017-02-25",
        "pdfPageNumber": 16,
        "pdfPageNumberIsOneBased": true,
        "contrastLabels": [
          "理解レベル",
          "産出レベル"
        ],
        "examplePair": [
          "事由",
          "理由"
        ],
        "scope": "PRESENTATION_FRAMEWORK_AND_EXAMPLE_PAIR_ONLY",
        "individualWordRolesExplicitlyAssigned": false,
        "pdfTextInspected": true
      },
      "aiLearningRoleProposal": {
        "reviewerType": "AI",
        "reviewerId": "GPT-6",
        "basis": "AI_PEDAGOGICAL_SYNTHESIS_NOT_AUTHOR_QUOTATION",
        "confidence": "MEDIUM",
        "proposedRole": "RECEPTIVE_FORMAL_RECOGNITION_WITH_PRODUCTIVE_RIYUU_PRIORITY",
        "learningObjective": {
          "en": "Recognize 事由 in formal employment/administrative contexts; prioritize 理由 when expressing a general reason.",
          "zh-TW": "辨識就業及行政等正式語境中的「事由」；表達一般理由時優先練習「理由」。"
        },
        "appliesToAllLegalSenses": false,
        "jlptLevel": "UNVERIFIED",
        "slotAllocationApproved": false,
        "adjudicated": false
      },
      "relatedMasterSnapshot": {
        "id": "V001148",
        "japanese": "理由",
        "kana": "りゆう",
        "pos": "N",
        "meanings": {
          "zh-TW": "待審：reason",
          "en": "reason"
        }
      },
      "relatedMasterLocaleLimitations": [
        {
          "masterId": "V001148",
          "locale": "zh-TW",
          "value": "待審：reason",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "masterBilingualValidationPerformed": false,
      "originalSource005Licensing": "NOT_RECONSTRUCTED",
      "currentDraftChangeApplied": false,
      "riskClosureApplied": false,
      "sourcePreserved": true,
      "adjudicated": false,
      "failedRelatedReference": {
        "url": "https://tabunka.tokyo-tsunagari.or.jp/info/files/forum_h23.pdf",
        "attemptedOn": "2026-10-25",
        "verifiedOn": null,
        "status": "HTTP_503_UNVERIFIED",
        "fullDocumentInspected": false,
        "snippetUsedAsVerifiedEvidence": false
      },
      "rationale": "GPT-6 AI recommendation: the inspected employment glossary supports the reading and reason/理由 correspondence, municipal guidance favors 理由 within its own writing scope, and the 2017 slides explicitly contrast comprehension/production using this pair. Propose formal receptive recognition with productive 理由 priority as an AI synthesis, not an explicit role assignment by the slide author or a universal legal substitution. Do not certify the current absence example, assign JLPT level, approve a slot, repair Master Chinese 待審 or reconstruct original source licensing."
    }
  },
  {
    "selectionId": "V170S005D000397",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 493,
      "selectionId": "V170S005D000397",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1315140",
      "sourceEntryId": "1315140",
      "japanese": "字引き",
      "kana": "じびき",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "字引き",
        "correctedKana": "",
        "romaji": "jibiki",
        "baseForm": "字引き",
        "meanings": {
          "en": "dictionary; lexicon",
          "zh-TW": "字典；詞典"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "字引きで漢字を調べます。",
        "coreExampleKana": "じびきで かんじを しらべます。",
        "coreExampleTranslations": {
          "en": "I look up kanji in a dictionary.",
          "zh-TW": "我用字典查漢字。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1315140",
      "sourceEntryId": "1315140",
      "japanese": "字引き",
      "kana": "じびき",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000397",
      "sourceId": "N4-SRC-005",
      "entryId": "1315140",
      "japanese": "字引き",
      "kana": "じびき",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000397",
      "romaji": "jibiki",
      "baseForm": "字引き",
      "canonicalHeadword": "字引き",
      "meanings": {
        "en": "dictionary; lexicon",
        "zh-TW": "字典；詞典"
      },
      "reviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
      "coreExampleJapanese": "字引きで漢字を調べます。",
      "coreExampleKana": "じびきで かんじを しらべます。",
      "coreExampleTranslations": {
        "en": "I look up kanji in a dictionary.",
        "zh-TW": "我用字典查漢字。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "字引き",
      "kana": "じびき",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000299"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000299",
        "japanese": "字引",
        "kana": "じびき",
        "pos": "N",
        "meanings": {
          "zh-TW": "字典；辭典",
          "en": "dictionary"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000299"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 字引き/じびき dictionary matches Master 字引 selected lookup tool. Okurigana difference does not create a new lexical slot; register and display remain editorial. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JMdict-derived 字引き/じびき dictionary matches Master 字引 selected lookup tool. Okurigana difference does not create a new lexical slot; register and display remain editorial."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "jibiki compared with source じびき. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "字引きで漢字を調べます and じびきでかんじをしらべます align to using a dictionary to look up kanji. Raw noun remains; the example does not establish an actual lexical definition. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"dictionary; lexicon\",\"zh-TW\":\"字典；詞典\"}. Dictionary/lexicon and 字典/詞典 plus both translations agree. Speaker is inferred and the indefinite tool translation does not name a particular dictionary."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "字引きで漢字を調べます and じびきでかんじをしらべます align to using a dictionary to look up kanji. Raw noun remains; the example does not establish an actual lexical definition."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: じびきで かんじを しらべます。 字引きで漢字を調べます and じびきでかんじをしらべます align to using a dictionary to look up kanji. Raw noun remains; the example does not establish an actual lexical definition."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Dictionary/lexicon and 字典/詞典 plus both translations agree. Speaker is inferred and the indefinite tool translation does not name a particular dictionary."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Dictionary/lexicon and 字典/詞典 plus both translations agree. Speaker is inferred and the indefinite tool translation does not name a particular dictionary."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "字引きで漢字を調べます and じびきでかんじをしらべます align to using a dictionary to look up kanji. Raw noun remains; the example does not establish an actual lexical definition. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/字引き",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 字引き/じびき dictionary matches Master 字引 selected lookup tool. Okurigana difference does not create a new lexical slot; register and display remain editorial."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000299 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 字引きで漢字を調べます and じびきでかんじをしらべます align to using a dictionary to look up kanji. Raw noun remains; the example does not establish an actual lexical definition. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000398",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 494,
      "selectionId": "V170S005D000398",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1316140",
      "sourceEntryId": "1316140",
      "japanese": "土圭",
      "kana": "とけい",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "土圭",
        "correctedKana": "",
        "romaji": "tokei",
        "baseForm": "土圭",
        "meanings": {
          "en": "clock; watch (archaic spelling)",
          "zh-TW": "時鐘；手錶（古字形）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "古い文書に土圭という語があります。",
        "coreExampleKana": "ふるい ぶんしょに とけいという ごが あります。",
        "coreExampleTranslations": {
          "en": "The term 土圭 appears in an old document.",
          "zh-TW": "舊文件中出現「土圭」一詞。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1316140",
      "sourceEntryId": "1316140",
      "japanese": "土圭",
      "kana": "とけい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000398",
      "sourceId": "N4-SRC-005",
      "entryId": "1316140",
      "japanese": "土圭",
      "kana": "とけい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000398",
      "romaji": "tokei",
      "baseForm": "土圭",
      "canonicalHeadword": "土圭",
      "meanings": {
        "en": "clock; watch (archaic spelling)",
        "zh-TW": "時鐘；手錶（古字形）"
      },
      "reviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
      "coreExampleJapanese": "古い文書に土圭という語があります。",
      "coreExampleKana": "ふるい ぶんしょに とけいという ごが あります。",
      "coreExampleTranslations": {
        "en": "The term 土圭 appears in an old document.",
        "zh-TW": "舊文件中出現「土圭」一詞。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "NONSTANDARD_ORTHOGRAPHY"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "土圭",
      "kana": "とけい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000117"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000117",
        "japanese": "時計",
        "kana": "とけい",
        "pos": "N",
        "meanings": {
          "zh-TW": "時鐘；手錶",
          "en": "clock; watch"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000117"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 土圭/とけい clock/watch family matches Master 時計 selected timepiece. This does not adjudicate separate historical 土圭/どけい sundial terminology or regular-display suitability; NONSTANDARD_ORTHOGRAPHY stays pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JMdict-derived 土圭/とけい clock/watch family matches Master 時計 selected timepiece. This does not adjudicate separate historical 土圭/どけい sundial terminology or regular-display suitability; NONSTANDARD_ORTHOGRAPHY stays pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tokei compared with source とけい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "古い文書に土圭という語があります and ふるいぶんしょにとけいというごがあります align to a written-term mention, not ordinary time-telling usage. No actual historical document has been provided or inspected. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"clock; watch (archaic spelling)\",\"zh-TW\":\"時鐘；手錶（古字形）\"}. Clock/watch and 時鐘/手錶 match selected identity. Both translations correctly express an old-document mention but do not prove such a document exists or that all 土圭 readings mean a modern watch."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "古い文書に土圭という語があります and ふるいぶんしょにとけいというごがあります align to a written-term mention, not ordinary time-telling usage. No actual historical document has been provided or inspected."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ふるい ぶんしょに とけいという ごが あります。 古い文書に土圭という語があります and ふるいぶんしょにとけいというごがあります align to a written-term mention, not ordinary time-telling usage. No actual historical document has been provided or inspected."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Clock/watch and 時鐘/手錶 match selected identity. Both translations correctly express an old-document mention but do not prove such a document exists or that all 土圭 readings mean a modern watch."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Clock/watch and 時鐘/手錶 match selected identity. Both translations correctly express an old-document mention but do not prove such a document exists or that all 土圭 readings mean a modern watch."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "古い文書に土圭という語があります and ふるいぶんしょにとけいというごがあります align to a written-term mention, not ordinary time-telling usage. No actual historical document has been provided or inspected. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/土圭",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 土圭/とけい clock/watch family matches Master 時計 selected timepiece. This does not adjudicate separate historical 土圭/どけい sundial terminology or regular-display suitability; NONSTANDARD_ORTHOGRAPHY stays pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000117 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 古い文書に土圭という語があります and ふるいぶんしょにとけいというごがあります align to a written-term mention, not ordinary time-telling usage. No actual historical document has been provided or inspected. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: NONSTANDARD_ORTHOGRAPHY. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000399",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 495,
      "selectionId": "V170S005D000399",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1316340",
      "sourceEntryId": "1316340",
      "japanese": "時点",
      "kana": "じてん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "時点",
        "correctedKana": "",
        "romaji": "jiten",
        "baseForm": "時点",
        "meanings": {
          "en": "point in time",
          "zh-TW": "時間點；時點"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "現時点では決まっていません。",
        "coreExampleKana": "げんじてんでは きまって いません。",
        "coreExampleTranslations": {
          "en": "It has not been decided at this point.",
          "zh-TW": "目前這個時間點還沒決定。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1316340",
      "sourceEntryId": "1316340",
      "japanese": "時点",
      "kana": "じてん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000399",
      "sourceId": "N4-SRC-005",
      "entryId": "1316340",
      "japanese": "時点",
      "kana": "じてん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000399",
      "romaji": "jiten",
      "baseForm": "時点",
      "canonicalHeadword": "時点",
      "meanings": {
        "en": "point in time",
        "zh-TW": "時間點；時點"
      },
      "reviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
      "coreExampleJapanese": "現時点では決まっていません。",
      "coreExampleKana": "げんじてんでは きまって いません。",
      "coreExampleTranslations": {
        "en": "It has not been decided at this point.",
        "zh-TW": "目前這個時間點還沒決定。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "時点",
      "kana": "じてん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000837"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000837",
        "japanese": "辞典",
        "kana": "じてん",
        "pos": "N",
        "meanings": {
          "zh-TW": "辭典",
          "en": "dictionary"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000837"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 時点/じてん is a point in time, distinct from Master 辞典 lexical dictionary. Temporal abstraction/curriculum and relation to 次点 homophone remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected JMdict-derived 時点/じてん is a point in time, distinct from Master 辞典 lexical dictionary. Temporal abstraction/curriculum and relation to 次点 homophone remain pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "jiten compared with source じてん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "現時点では決まっていません and げんじてんではきまっていません select current point in time inside 現時点, not an independently exemplified bare 時点 noun. This AI example-boundary observation is separate from the existing three controlled production gaps. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"point in time\",\"zh-TW\":\"時間點；時點\"}. Point in time/時間點 and both not-yet-decided translations align. Subject it is inferred; no actual pending project decision is being evidenced by this illustrative sentence."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "現時点では決まっていません and げんじてんではきまっていません select current point in time inside 現時点, not an independently exemplified bare 時点 noun. This AI example-boundary observation is separate from the existing three controlled production gaps."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: げんじてんでは きまって いません。 現時点では決まっていません and げんじてんではきまっていません select current point in time inside 現時点, not an independently exemplified bare 時点 noun. This AI example-boundary observation is separate from the existing three controlled production gaps."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Point in time/時間點 and both not-yet-decided translations align. Subject it is inferred; no actual pending project decision is being evidenced by this illustrative sentence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Point in time/時間點 and both not-yet-decided translations align. Subject it is inferred; no actual pending project decision is being evidenced by this illustrative sentence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "現時点では決まっていません and げんじてんではきまっていません select current point in time inside 現時点, not an independently exemplified bare 時点 noun. This AI example-boundary observation is separate from the existing three controlled production gaps. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/時点",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 時点/じてん is a point in time, distinct from Master 辞典 lexical dictionary. Temporal abstraction/curriculum and relation to 次点 homophone remain pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000837 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 現時点では決まっていません and げんじてんではきまっていません select current point in time inside 現時点, not an independently exemplified bare 時点 noun. This AI example-boundary observation is separate from the existing three controlled production gaps. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000400",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 496,
      "selectionId": "V170S005D000400",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1316480",
      "sourceEntryId": "1316480",
      "japanese": "次官",
      "kana": "じかん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "次官",
        "correctedKana": "",
        "romaji": "jikan",
        "baseForm": "次官",
        "meanings": {
          "en": "vice-minister; deputy minister",
          "zh-TW": "次官；副部長"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "外務次官が会議に出席しました。",
        "coreExampleKana": "がいむじかんが かいぎに しゅっせきしました。",
        "coreExampleTranslations": {
          "en": "The vice-minister attended the meeting.",
          "zh-TW": "副部長出席了會議。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1316480",
      "sourceEntryId": "1316480",
      "japanese": "次官",
      "kana": "じかん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000400",
      "sourceId": "N4-SRC-005",
      "entryId": "1316480",
      "japanese": "次官",
      "kana": "じかん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000400",
      "romaji": "jikan",
      "baseForm": "次官",
      "canonicalHeadword": "次官",
      "meanings": {
        "en": "vice-minister; deputy minister",
        "zh-TW": "次官；副部長"
      },
      "reviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
      "coreExampleJapanese": "外務次官が会議に出席しました。",
      "coreExampleKana": "がいむじかんが かいぎに しゅっせきしました。",
      "coreExampleTranslations": {
        "en": "The vice-minister attended the meeting.",
        "zh-TW": "副部長出席了會議。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "次官",
      "kana": "じかん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000107"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000107",
        "japanese": "時間",
        "kana": "じかん",
        "pos": "N",
        "meanings": {
          "zh-TW": "時間；小時",
          "en": "time; hours"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000107"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Publisher 次官/じかん is an official below a chief, including Japan's senior administrative official, distinct from Master 時間 time. Vice-minister, undersecretary and 副部長 are jurisdiction-dependent; do not assert universal title equivalence with 副大臣. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "senior official below a chief; administrative vice-minister (Japanese ministry context)",
        "zh-TW": "長官之下的高階官員；事務次官（日本省廳語境）"
      },
      "coreExampleTranslations": {
        "en": "The foreign-affairs vice-minister attended the meeting.",
        "zh-TW": "外務次官出席了會議。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Publisher 次官/じかん is an official below a chief, including Japan's senior administrative official, distinct from Master 時間 time. Vice-minister, undersecretary and 副部長 are jurisdiction-dependent; do not assert universal title equivalence with 副大臣."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "jikan compared with source じかん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "外務次官が会議に出席しました and がいむじかんがかいぎにしゅっせきしました align to a foreign-affairs official attending. Small っ in 出席 and raw noun are retained; current 次官 is in 外務次官 rather than an independent bare example. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"vice-minister; deputy minister\",\"zh-TW\":\"次官；副部長\"}. Current translations omit 外務 foreign-affairs scope and generic deputy-minister gloss may conflate offices. Propose context-qualified bilingual title glosses and translations retaining foreign affairs; exact office/jurisdiction and curriculum remain pending."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "外務次官が会議に出席しました and がいむじかんがかいぎにしゅっせきしました align to a foreign-affairs official attending. Small っ in 出席 and raw noun are retained; current 次官 is in 外務次官 rather than an independent bare example."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: がいむじかんが かいぎに しゅっせきしました。 外務次官が会議に出席しました and がいむじかんがかいぎにしゅっせきしました align to a foreign-affairs official attending. Small っ in 出席 and raw noun are retained; current 次官 is in 外務次官 rather than an independent bare example."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current translations omit 外務 foreign-affairs scope and generic deputy-minister gloss may conflate offices. Propose context-qualified bilingual title glosses and translations retaining foreign affairs; exact office/jurisdiction and curriculum remain pending."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current translations omit 外務 foreign-affairs scope and generic deputy-minister gloss may conflate offices. Propose context-qualified bilingual title glosses and translations retaining foreign affairs; exact office/jurisdiction and curriculum remain pending."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "外務次官が会議に出席しました and がいむじかんがかいぎにしゅっせきしました align to a foreign-affairs official attending. Small っ in 出席 and raw noun are retained; current 次官 is in 外務次官 rather than an independent bare example. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/次官",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Publisher 次官/じかん is an official below a chief, including Japan's senior administrative official, distinct from Master 時間 time. Vice-minister, undersecretary and 副部長 are jurisdiction-dependent; do not assert universal title equivalence with 副大臣."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/次官-83663",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Publisher 次官/じかん is an official below a chief, including Japan's senior administrative official, distinct from Master 時間 time. Vice-minister, undersecretary and 副部長 are jurisdiction-dependent; do not assert universal title equivalence with 副大臣."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000107 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 外務次官が会議に出席しました and がいむじかんがかいぎにしゅっせきしました align to a foreign-affairs official attending. Small っ in 出席 and raw noun are retained; current 次官 is in 外務次官 rather than an independent bare example. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied AI proposal against current content before a later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000401",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 497,
      "selectionId": "V170S005D000401",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1316670",
      "sourceEntryId": "1316670",
      "japanese": "次代",
      "kana": "じだい",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "次代",
        "correctedKana": "",
        "romaji": "jidai",
        "baseForm": "次代",
        "meanings": {
          "en": "next generation; coming era",
          "zh-TW": "下一個時代；次世代"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "次代を担う人材を育てます。",
        "coreExampleKana": "じだいを になう じんざいを そだてます。",
        "coreExampleTranslations": {
          "en": "We develop people who will lead the next generation.",
          "zh-TW": "我們培養肩負下一個時代的人才。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1316670",
      "sourceEntryId": "1316670",
      "japanese": "次代",
      "kana": "じだい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000401",
      "sourceId": "N4-SRC-005",
      "entryId": "1316670",
      "japanese": "次代",
      "kana": "じだい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000401",
      "romaji": "jidai",
      "baseForm": "次代",
      "canonicalHeadword": "次代",
      "meanings": {
        "en": "next generation; coming era",
        "zh-TW": "下一個時代；次世代"
      },
      "reviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
      "coreExampleJapanese": "次代を担う人材を育てます。",
      "coreExampleKana": "じだいを になう じんざいを そだてます。",
      "coreExampleTranslations": {
        "en": "We develop people who will lead the next generation.",
        "zh-TW": "我們培養肩負下一個時代的人才。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "次代",
      "kana": "じだい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000832"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000832",
        "japanese": "時代",
        "kana": "じだい",
        "pos": "N",
        "meanings": {
          "zh-TW": "時代",
          "en": "era"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_DOMAIN_SENSES",
      "masterIds": [
        "V000832"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Publisher 次代/じだい is the next era/generation, related but narrower than Master 時代 generic era. Temporal-next scope and separate curricular slot need adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Publisher 次代/じだい is the next era/generation, related but narrower than Master 時代 generic era. Temporal-next scope and separate curricular slot need adjudication."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "jidai compared with source じだい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "次代を担う人材を育てます and じだいをになうじんざいをそだてます align to developing people to bear the coming era's responsibilities. Raw noun stays; dictionary supports 次代をになう collocation. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"next generation; coming era\",\"zh-TW\":\"下一個時代；次世代\"}. Next generation/coming era and 下一個時代/次世代 fit. English lead is stronger than bear responsibility, while Chinese 肩負 is closer. We/我們 is inferred and no quantified educational result is asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "次代を担う人材を育てます and じだいをになうじんざいをそだてます align to developing people to bear the coming era's responsibilities. Raw noun stays; dictionary supports 次代をになう collocation."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: じだいを になう じんざいを そだてます。 次代を担う人材を育てます and じだいをになうじんざいをそだてます align to developing people to bear the coming era's responsibilities. Raw noun stays; dictionary supports 次代をになう collocation."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Next generation/coming era and 下一個時代/次世代 fit. English lead is stronger than bear responsibility, while Chinese 肩負 is closer. We/我們 is inferred and no quantified educational result is asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Next generation/coming era and 下一個時代/次世代 fit. English lead is stronger than bear responsibility, while Chinese 肩負 is closer. We/我們 is inferred and no quantified educational result is asserted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "次代を担う人材を育てます and じだいをになうじんざいをそだてます align to developing people to bear the coming era's responsibilities. Raw noun stays; dictionary supports 次代をになう collocation. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/次代",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Publisher 次代/じだい is the next era/generation, related but narrower than Master 時代 generic era. Temporal-next scope and separate curricular slot need adjudication."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/次代-520298",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Publisher 次代/じだい is the next era/generation, related but narrower than Master 時代 generic era. Temporal-next scope and separate curricular slot need adjudication."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000832 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 次代を担う人材を育てます and じだいをになうじんざいをそだてます align to developing people to bear the coming era's responsibilities. Raw noun stays; dictionary supports 次代をになう collocation. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000402",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 498,
      "selectionId": "V170S005D000402",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1316740",
      "sourceEntryId": "1316740",
      "japanese": "次点",
      "kana": "じてん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "次点",
        "correctedKana": "",
        "romaji": "jiten",
        "baseForm": "次点",
        "meanings": {
          "en": "next-highest score; highest-ranked unsuccessful candidate (election)",
          "zh-TW": "次高分；最高票落選者（選舉）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "選挙で次点となりました。",
        "coreExampleKana": "せんきょで じてんと なりました。",
        "coreExampleTranslations": {
          "en": "They were the highest-ranked unsuccessful candidate in the election.",
          "zh-TW": "他是選舉中得票最高的落選者。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review. Provisional sense amendment: Distinguish the general next-highest-score sense from the electoral sense: the candidate immediately below the successful candidates is not necessarily second overall. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E6%AC%A1%E7%82%B9-521956 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1316740",
      "sourceEntryId": "1316740",
      "japanese": "次点",
      "kana": "じてん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000402",
      "sourceId": "N4-SRC-005",
      "entryId": "1316740",
      "japanese": "次点",
      "kana": "じてん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000402",
      "romaji": "jiten",
      "baseForm": "次点",
      "canonicalHeadword": "次点",
      "meanings": {
        "en": "next-highest score; highest-ranked unsuccessful candidate (election)",
        "zh-TW": "次高分；最高票落選者（選舉）"
      },
      "reviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review. Provisional sense amendment: Distinguish the general next-highest-score sense from the electoral sense: the candidate immediately below the successful candidates is not necessarily second overall. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E6%AC%A1%E7%82%B9-521956 Independent editorial review remains pending.",
      "coreExampleJapanese": "選挙で次点となりました。",
      "coreExampleKana": "せんきょで じてんと なりました。",
      "coreExampleTranslations": {
        "en": "They were the highest-ranked unsuccessful candidate in the election.",
        "zh-TW": "他是選舉中得票最高的落選者。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "MEANING_REQUIRES_REVIEW"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "次点",
      "kana": "じてん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000837"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000837",
        "japanese": "辞典",
        "kana": "じてん",
        "pos": "N",
        "meanings": {
          "zh-TW": "辭典",
          "en": "dictionary"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000837"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Publisher 次点/じてん distinguishes next-highest score from highest unsuccessful position immediately after winners. Election sense is not necessarily second overall; distinct from Master 辞典. Preserve the entire pre-existing sense amendment and original 2026-10-19 citation. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Publisher 次点/じてん distinguishes next-highest score from highest unsuccessful position immediately after winners. Election sense is not necessarily second overall; distinct from Master 辞典. Preserve the entire pre-existing sense amendment and original 2026-10-19 citation."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "jiten compared with source じてん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "選挙で次点となりました and せんきょでじてんとなりました align to the electoral sense. Raw noun and MEANING_REQUIRES_REVIEW remain pending; this assessment neither reapplies the prior amendment nor invents source translations or a new approval. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"next-highest score; highest-ranked unsuccessful candidate (election)\",\"zh-TW\":\"次高分；最高票落選者（選舉）\"}. Current amended bilingual glosses/translations agree on highest-ranked unsuccessful candidate, unlike retained pre-amendment second-place wording. English they leaves gender/number open and Chinese 他 supplies male singular interpretation; source Japanese does not specify either."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "選挙で次点となりました and せんきょでじてんとなりました align to the electoral sense. Raw noun and MEANING_REQUIRES_REVIEW remain pending; this assessment neither reapplies the prior amendment nor invents source translations or a new approval."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: せんきょで じてんと なりました。 選挙で次点となりました and せんきょでじてんとなりました align to the electoral sense. Raw noun and MEANING_REQUIRES_REVIEW remain pending; this assessment neither reapplies the prior amendment nor invents source translations or a new approval."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current amended bilingual glosses/translations agree on highest-ranked unsuccessful candidate, unlike retained pre-amendment second-place wording. English they leaves gender/number open and Chinese 他 supplies male singular interpretation; source Japanese does not specify either."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current amended bilingual glosses/translations agree on highest-ranked unsuccessful candidate, unlike retained pre-amendment second-place wording. English they leaves gender/number open and Chinese 他 supplies male singular interpretation; source Japanese does not specify either."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "選挙で次点となりました and せんきょでじてんとなりました align to the electoral sense. Raw noun and MEANING_REQUIRES_REVIEW remain pending; this assessment neither reapplies the prior amendment nor invents source translations or a new approval. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/次点",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Publisher 次点/じてん distinguishes next-highest score from highest unsuccessful position immediately after winners. Election sense is not necessarily second overall; distinct from Master 辞典. Preserve the entire pre-existing sense amendment and original 2026-10-19 citation."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/次点-521956",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Publisher 次点/じてん distinguishes next-highest score from highest unsuccessful position immediately after winners. Election sense is not necessarily second overall; distinct from Master 辞典. Preserve the entire pre-existing sense amendment and original 2026-10-19 citation."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000837 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 選挙で次点となりました and せんきょでじてんとなりました align to the electoral sense. Raw noun and MEANING_REQUIRES_REVIEW remain pending; this assessment neither reapplies the prior amendment nor invents source translations or a new approval. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: MEANING_REQUIRES_REVIEW. AI evidence does not close them.",
      "All original Source005 evidence, existing amendments and pending flags survive; AI assessment is not editorial ACCEPT."
    ],
    "expectedSenseAmendment": {
      "selectionId": "V170S005D000402",
      "headword": "次点",
      "kana": "じてん",
      "romaji": "jiten",
      "sourceMeanings": {
        "en": "runner-up; second place",
        "zh-TW": "次名；第二順位"
      },
      "meanings": {
        "en": "next-highest score; highest-ranked unsuccessful candidate (election)",
        "zh-TW": "次高分；最高票落選者（選舉）"
      },
      "exampleJapanese": "選挙で次点となりました。",
      "exampleKana": "せんきょで じてんと なりました。",
      "sourceTranslations": {
        "en": "They finished second in the election.",
        "zh-TW": "他在選舉中名列第二。"
      },
      "translations": {
        "en": "They were the highest-ranked unsuccessful candidate in the election.",
        "zh-TW": "他是選舉中得票最高的落選者。"
      },
      "citation": {
        "url": "https://kotobank.jp/word/%E6%AC%A1%E7%82%B9-521956",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "accessedOn": "2026-10-19"
      },
      "rationale": "Distinguish the general next-highest-score sense from the electoral sense: the candidate immediately below the successful candidates is not necessarily second overall.",
      "status": "PROVISIONAL_AMENDMENT_PENDING_REVIEW",
      "reviewerApproved": false,
      "eligibleForPromotion": false
    }
  },
  {
    "selectionId": "V170S005D000403",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 499,
      "selectionId": "V170S005D000403",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1317580",
      "sourceEntryId": "1317580",
      "japanese": "自己",
      "kana": "じこ",
      "sourcePosEvidence": [
        "adj-no",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "自己",
        "correctedKana": "",
        "romaji": "jiko",
        "baseForm": "自己",
        "meanings": {
          "en": "oneself; self",
          "zh-TW": "自己；自我"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "自己紹介をしてください。",
        "coreExampleKana": "じこしょうかいを して ください。",
        "coreExampleTranslations": {
          "en": "Please introduce yourself.",
          "zh-TW": "請自我介紹。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1317580",
      "sourceEntryId": "1317580",
      "japanese": "自己",
      "kana": "じこ",
      "sourcePosEvidence": [
        "adj-no",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000403",
      "sourceId": "N4-SRC-005",
      "entryId": "1317580",
      "japanese": "自己",
      "kana": "じこ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000403",
      "romaji": "jiko",
      "baseForm": "自己",
      "canonicalHeadword": "自己",
      "meanings": {
        "en": "oneself; self",
        "zh-TW": "自己；自我"
      },
      "reviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
      "coreExampleJapanese": "自己紹介をしてください。",
      "coreExampleKana": "じこしょうかいを して ください。",
      "coreExampleTranslations": {
        "en": "Please introduce yourself.",
        "zh-TW": "請自我介紹。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "自己",
      "kana": "じこ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000830"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000830",
        "japanese": "事故",
        "kana": "じこ",
        "pos": "N",
        "meanings": {
          "zh-TW": "事故",
          "en": "accident"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000830"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 自己/じこ means oneself/self, distinct from Master 事故 accident. Related Master 自分/じぶん needs semantic/curricular comparison despite different readings. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected JMdict-derived 自己/じこ means oneself/self, distinct from Master 事故 accident. Related Master 自分/じぶん needs semantic/curricular comparison despite different readings."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "jiko compared with source じこ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "自己紹介をしてください and じこしょうかいをしてください select a polite self-introduction request inside 自己紹介. Current compound example does not independently establish every 自己 noun/の-modifier usage; this is separate from controlled mechanical gaps. Raw adj-no/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"oneself; self\",\"zh-TW\":\"自己；自我\"}. Oneself/self and 自己/自我 fit. Both translations naturally render introduce yourself, rather than every abstract-self sense; no person's actual identity or introduction is supplied."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "自己紹介をしてください and じこしょうかいをしてください select a polite self-introduction request inside 自己紹介. Current compound example does not independently establish every 自己 noun/の-modifier usage; this is separate from controlled mechanical gaps."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: じこしょうかいを して ください。 自己紹介をしてください and じこしょうかいをしてください select a polite self-introduction request inside 自己紹介. Current compound example does not independently establish every 自己 noun/の-modifier usage; this is separate from controlled mechanical gaps."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Oneself/self and 自己/自我 fit. Both translations naturally render introduce yourself, rather than every abstract-self sense; no person's actual identity or introduction is supplied."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Oneself/self and 自己/自我 fit. Both translations naturally render introduce yourself, rather than every abstract-self sense; no person's actual identity or introduction is supplied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "自己紹介をしてください and じこしょうかいをしてください select a polite self-introduction request inside 自己紹介. Current compound example does not independently establish every 自己 noun/の-modifier usage; this is separate from controlled mechanical gaps. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/自己",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 自己/じこ means oneself/self, distinct from Master 事故 accident. Related Master 自分/じぶん needs semantic/curricular comparison despite different readings."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000830 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 自己紹介をしてください and じこしょうかいをしてください select a polite self-introduction request inside 自己紹介. Current compound example does not independently establish every 自己 noun/の-modifier usage; this is separate from controlled mechanical gaps. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000569",
          "japanese": "自分",
          "kana": "じぶん",
          "pos": "N",
          "meanings": {
            "zh-TW": "自己",
            "en": "oneself"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 自分/じぶん oneself overlaps 自己 self, despite different kana. Reflexive/pronominal versus abstract-self/modifier usage and curriculum remain pending.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000404",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 500,
      "selectionId": "V170S005D000404",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1317970",
      "sourceEntryId": "1317970",
      "japanese": "自信",
      "kana": "じしん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "自信",
        "correctedKana": "",
        "romaji": "jishin",
        "baseForm": "自信",
        "meanings": {
          "en": "confidence",
          "zh-TW": "自信"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "日本語を話す自信がつきました。",
        "coreExampleKana": "にほんごを はなす じしんが つきました。",
        "coreExampleTranslations": {
          "en": "I gained confidence in speaking Japanese.",
          "zh-TW": "我對說日語更有信心了。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1317970",
      "sourceEntryId": "1317970",
      "japanese": "自信",
      "kana": "じしん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000404",
      "sourceId": "N4-SRC-005",
      "entryId": "1317970",
      "japanese": "自信",
      "kana": "じしん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000404",
      "romaji": "jishin",
      "baseForm": "自信",
      "canonicalHeadword": "自信",
      "meanings": {
        "en": "confidence",
        "zh-TW": "自信"
      },
      "reviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
      "coreExampleJapanese": "日本語を話す自信がつきました。",
      "coreExampleKana": "にほんごを はなす じしんが つきました。",
      "coreExampleTranslations": {
        "en": "I gained confidence in speaking Japanese.",
        "zh-TW": "我對說日語更有信心了。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "自信",
      "kana": "じしん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000831"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000831",
        "japanese": "地震",
        "kana": "じしん",
        "pos": "N",
        "meanings": {
          "zh-TW": "地震",
          "en": "earthquake"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000831"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 自信/じしん is confidence in oneself, distinct from Master 地震 earthquake. General proficiency confidence and curricular placement remain pending, not assumed by same kana. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected JMdict-derived 自信/じしん is confidence in oneself, distinct from Master 地震 earthquake. General proficiency confidence and curricular placement remain pending, not assumed by same kana."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "jishin compared with source じしん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "日本語を話す自信がつきました and にほんごをはなすじしんがつきました align to gaining confidence speaking Japanese. Raw noun and つきました remain; no exam result or measured fluency is stated. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"confidence\",\"zh-TW\":\"自信\"}. Confidence/自信 and both translations agree broadly. Chinese 更有信心 chooses a comparative gain while English gained preserves onset; speaker is inferred and actual proficiency is not established."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "日本語を話す自信がつきました and にほんごをはなすじしんがつきました align to gaining confidence speaking Japanese. Raw noun and つきました remain; no exam result or measured fluency is stated."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: にほんごを はなす じしんが つきました。 日本語を話す自信がつきました and にほんごをはなすじしんがつきました align to gaining confidence speaking Japanese. Raw noun and つきました remain; no exam result or measured fluency is stated."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Confidence/自信 and both translations agree broadly. Chinese 更有信心 chooses a comparative gain while English gained preserves onset; speaker is inferred and actual proficiency is not established."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Confidence/自信 and both translations agree broadly. Chinese 更有信心 chooses a comparative gain while English gained preserves onset; speaker is inferred and actual proficiency is not established."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "日本語を話す自信がつきました and にほんごをはなすじしんがつきました align to gaining confidence speaking Japanese. Raw noun and つきました remain; no exam result or measured fluency is stated. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/自信",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 自信/じしん is confidence in oneself, distinct from Master 地震 earthquake. General proficiency confidence and curricular placement remain pending, not assumed by same kana."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000831 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 日本語を話す自信がつきました and にほんごをはなすじしんがつきました align to gaining confidence speaking Japanese. Raw noun and つきました remain; no exam result or measured fluency is stated. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  }
];
