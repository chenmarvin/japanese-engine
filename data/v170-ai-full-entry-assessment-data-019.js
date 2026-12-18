'use strict';
// Individually authored GPT-6 AI recommendations; source/draft snapshots and pending editorial decisions preserved.
module.exports = [
  {
    "selectionId": "V170S005D000355",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 451,
      "selectionId": "V170S005D000355",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1297110",
      "sourceEntryId": "1297110",
      "japanese": "阪",
      "kana": "さか",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "阪",
        "correctedKana": "",
        "romaji": "saka",
        "baseForm": "阪",
        "meanings": {
          "en": "slope; hillside (name character)",
          "zh-TW": "坡；坂（地名用字）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "地名に阪という字が使われます。",
        "coreExampleKana": "ちめいに さかという じが つかわれます。",
        "coreExampleTranslations": {
          "en": "The character 阪 is used in place names.",
          "zh-TW": "「阪」字用於地名。"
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
      "sourceRef": "Source005:1297110",
      "sourceEntryId": "1297110",
      "japanese": "阪",
      "kana": "さか",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000355",
      "sourceId": "N4-SRC-005",
      "entryId": "1297110",
      "japanese": "阪",
      "kana": "さか",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000355",
      "romaji": "saka",
      "baseForm": "阪",
      "canonicalHeadword": "阪",
      "meanings": {
        "en": "slope; hillside (name character)",
        "zh-TW": "坡；坂（地名用字）"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "地名に阪という字が使われます。",
      "coreExampleKana": "ちめいに さかという じが つかわれます。",
      "coreExampleTranslations": {
        "en": "The character 阪 is used in place names.",
        "zh-TW": "「阪」字用於地名。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "阪",
      "kana": "さか",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000808"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000808",
        "japanese": "坂",
        "kana": "さか",
        "pos": "N",
        "meanings": {
          "zh-TW": "坡道；斜坡",
          "en": "slope; hill"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000808"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Publisher 阪 attests さか slope and relation to 坂, matching Master 坂 at selected terrain sense. Place-name use does not create an additional generic slope lexeme. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Publisher 阪 attests さか slope and relation to 坂, matching Master 坂 at selected terrain sense. Place-name use does not create an additional generic slope lexeme."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "saka compared with source さか. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "地名に阪という字が使われます and ちめいにさかというじがつかわれます align to a character mention. They neither demonstrate ordinary slope usage nor establish that every place name reads 阪 as さか. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"slope; hillside (name character)\",\"zh-TW\":\"坡；坂（地名用字）\"}. Slope/hillside and 坡 glosses align at selected identity; both translations accurately describe a name character. Parenthetical name-character context is not a substitute for a lexical slope example."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "地名に阪という字が使われます and ちめいにさかというじがつかわれます align to a character mention. They neither demonstrate ordinary slope usage nor establish that every place name reads 阪 as さか."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ちめいに さかという じが つかわれます。 地名に阪という字が使われます and ちめいにさかというじがつかわれます align to a character mention. They neither demonstrate ordinary slope usage nor establish that every place name reads 阪 as さか."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Slope/hillside and 坡 glosses align at selected identity; both translations accurately describe a name character. Parenthetical name-character context is not a substitute for a lexical slope example."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Slope/hillside and 坡 glosses align at selected identity; both translations accurately describe a name character. Parenthetical name-character context is not a substitute for a lexical slope example."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "地名に阪という字が使われます and ちめいにさかというじがつかわれます align to a character mention. They neither demonstrate ordinary slope usage nor establish that every place name reads 阪 as さか. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/阪-605971",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Publisher 阪 attests さか slope and relation to 坂, matching Master 坂 at selected terrain sense. Place-name use does not create an additional generic slope lexeme."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000808 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 地名に阪という字が使われます and ちめいにさかというじがつかわれます align to a character mention. They neither demonstrate ordinary slope usage nor establish that every place name reads 阪 as さか. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000356",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 452,
      "selectionId": "V170S005D000356",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1297220",
      "sourceEntryId": "1297220",
      "japanese": "崎",
      "kana": "さき",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "崎",
        "correctedKana": "",
        "romaji": "saki",
        "baseForm": "崎",
        "meanings": {
          "en": "cape; promontory",
          "zh-TW": "海角；岬"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "海に突き出た崎を歩きました。",
        "coreExampleKana": "うみに つきでた さきを あるきました。",
        "coreExampleTranslations": {
          "en": "I walked along a cape projecting into the sea.",
          "zh-TW": "我沿著伸向海中的岬角走。"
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
      "sourceRef": "Source005:1297220",
      "sourceEntryId": "1297220",
      "japanese": "崎",
      "kana": "さき",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000356",
      "sourceId": "N4-SRC-005",
      "entryId": "1297220",
      "japanese": "崎",
      "kana": "さき",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000356",
      "romaji": "saki",
      "baseForm": "崎",
      "canonicalHeadword": "崎",
      "meanings": {
        "en": "cape; promontory",
        "zh-TW": "海角；岬"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "海に突き出た崎を歩きました。",
      "coreExampleKana": "うみに つきでた さきを あるきました。",
      "coreExampleTranslations": {
        "en": "I walked along a cape projecting into the sea.",
        "zh-TW": "我沿著伸向海中的岬角走。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "崎",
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
      "rationale": "Inspected JMdict-derived 崎/さき is cape/promontory, distinct from Master 先 ahead/earlier. Separate みさき reading exists; source さき is not invalidated or automatically replaced. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected JMdict-derived 崎/さき is cape/promontory, distinct from Master 先 ahead/earlier. Separate みさき reading exists; source さき is not invalidated or automatically replaced."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "saki compared with source さき. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "海に突き出た崎を歩きました and うみにつきでたさきをあるきました select walking along a projecting cape. Raw noun is retained; landscape-register/curriculum choice remains pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"cape; promontory\",\"zh-TW\":\"海角；岬\"}. Cape/promontory and 海角/岬 plus both translations agree. English along and Chinese 沿著 are natural route renderings of を歩く, with omitted speaker inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "海に突き出た崎を歩きました and うみにつきでたさきをあるきました select walking along a projecting cape. Raw noun is retained; landscape-register/curriculum choice remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: うみに つきでた さきを あるきました。 海に突き出た崎を歩きました and うみにつきでたさきをあるきました select walking along a projecting cape. Raw noun is retained; landscape-register/curriculum choice remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Cape/promontory and 海角/岬 plus both translations agree. English along and Chinese 沿著 are natural route renderings of を歩く, with omitted speaker inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Cape/promontory and 海角/岬 plus both translations agree. English along and Chinese 沿著 are natural route renderings of を歩く, with omitted speaker inferred."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "海に突き出た崎を歩きました and うみにつきでたさきをあるきました select walking along a projecting cape. Raw noun is retained; landscape-register/curriculum choice remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/崎",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 崎/さき is cape/promontory, distinct from Master 先 ahead/earlier. Separate みさき reading exists; source さき is not invalidated or automatically replaced."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000391 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 海に突き出た崎を歩きました and うみにつきでたさきをあるきました select walking along a projecting cape. Raw noun is retained; landscape-register/curriculum choice remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000357",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 453,
      "selectionId": "V170S005D000357",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1297240",
      "sourceEntryId": "1297240",
      "japanese": "作",
      "kana": "さく",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "作",
        "correctedKana": "",
        "romaji": "saku",
        "baseForm": "作",
        "meanings": {
          "en": "work; creation",
          "zh-TW": "作品；創作"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この作は有名です。",
        "coreExampleKana": "この さくは ゆうめいです。",
        "coreExampleTranslations": {
          "en": "This work is famous.",
          "zh-TW": "這部作品很有名。"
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
      "sourceRef": "Source005:1297240",
      "sourceEntryId": "1297240",
      "japanese": "作",
      "kana": "さく",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000357",
      "sourceId": "N4-SRC-005",
      "entryId": "1297240",
      "japanese": "作",
      "kana": "さく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000357",
      "romaji": "saku",
      "baseForm": "作",
      "canonicalHeadword": "作",
      "meanings": {
        "en": "work; creation",
        "zh-TW": "作品；創作"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "この作は有名です。",
      "coreExampleKana": "この さくは ゆうめいです。",
      "coreExampleTranslations": {
        "en": "This work is famous.",
        "zh-TW": "這部作品很有名。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "作",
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
      "rationale": "作/さく independently denotes a work/creation and has suffix uses; distinct from Master 咲く blooming verb. Agricultural yields and artistic ingenuity are additional unselected senses. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "作/さく independently denotes a work/creation and has suffix uses; distinct from Master 咲く blooming verb. Agricultural yields and artistic ingenuity are additional unselected senses."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "saku compared with source さく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この作は有名です and このさくはゆうめいです select a famous work. The noun example does not illustrate an author-name suffix or settle formal/literary curriculum placement. Raw n/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"work; creation\",\"zh-TW\":\"作品；創作\"}. Work/creation and 作品/創作 fit selected artifact, and translations align. Chinese 部 classifies a work idiomatically; no medium, author or historical work is identified."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この作は有名です and このさくはゆうめいです select a famous work. The noun example does not illustrate an author-name suffix or settle formal/literary curriculum placement."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この さくは ゆうめいです。 この作は有名です and このさくはゆうめいです select a famous work. The noun example does not illustrate an author-name suffix or settle formal/literary curriculum placement."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Work/creation and 作品/創作 fit selected artifact, and translations align. Chinese 部 classifies a work idiomatically; no medium, author or historical work is identified."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Work/creation and 作品/創作 fit selected artifact, and translations align. Chinese 部 classifies a work idiomatically; no medium, author or historical work is identified."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この作は有名です and このさくはゆうめいです select a famous work. The noun example does not illustrate an author-name suffix or settle formal/literary curriculum placement. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/作-22253",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "作/さく independently denotes a work/creation and has suffix uses; distinct from Master 咲く blooming verb. Agricultural yields and artistic ingenuity are additional unselected senses."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000296 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この作は有名です and このさくはゆうめいです select a famous work. The noun example does not illustrate an author-name suffix or settle formal/literary curriculum placement. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000358",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 454,
      "selectionId": "V170S005D000358",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1298250",
      "sourceEntryId": "1298250",
      "japanese": "柵",
      "kana": "さく",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "柵",
        "correctedKana": "",
        "romaji": "saku",
        "baseForm": "柵",
        "meanings": {
          "en": "fence; barrier",
          "zh-TW": "柵欄；圍欄"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "庭に柵を作りました。",
        "coreExampleKana": "にわに さくを つくりました。",
        "coreExampleTranslations": {
          "en": "I built a fence in the yard.",
          "zh-TW": "我在庭院建了一道柵欄。"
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
      "sourceRef": "Source005:1298250",
      "sourceEntryId": "1298250",
      "japanese": "柵",
      "kana": "さく",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000358",
      "sourceId": "N4-SRC-005",
      "entryId": "1298250",
      "japanese": "柵",
      "kana": "さく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000358",
      "romaji": "saku",
      "baseForm": "柵",
      "canonicalHeadword": "柵",
      "meanings": {
        "en": "fence; barrier",
        "zh-TW": "柵欄；圍欄"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "庭に柵を作りました。",
      "coreExampleKana": "にわに さくを つくりました。",
      "coreExampleTranslations": {
        "en": "I built a fence in the yard.",
        "zh-TW": "我在庭院建了一道柵欄。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "柵",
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
      "rationale": "柵/さく fence/barrier is distinct from Master 咲く blooming. Historical fortification and alternate しがらみ reading are not the selected garden fence. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "柵/さく fence/barrier is distinct from Master 咲く blooming. Historical fortification and alternate しがらみ reading are not the selected garden fence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "saku compared with source さく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "庭に柵を作りました and にわにさくをつくりました align, including に location and object を. Raw noun is retained; material and construction method are unspecified. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"fence; barrier\",\"zh-TW\":\"柵欄；圍欄\"}. Fence/barrier and 柵欄/圍欄 plus both translations agree. English yard and Chinese 庭院 are contextual 庭 renderings; speaker is inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "庭に柵を作りました and にわにさくをつくりました align, including に location and object を. Raw noun is retained; material and construction method are unspecified."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: にわに さくを つくりました。 庭に柵を作りました and にわにさくをつくりました align, including に location and object を. Raw noun is retained; material and construction method are unspecified."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Fence/barrier and 柵欄/圍欄 plus both translations agree. English yard and Chinese 庭院 are contextual 庭 renderings; speaker is inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Fence/barrier and 柵欄/圍欄 plus both translations agree. English yard and Chinese 庭院 are contextual 庭 renderings; speaker is inferred."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "庭に柵を作りました and にわにさくをつくりました align, including に location and object を. Raw noun is retained; material and construction method are unspecified. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/柵-68672",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "柵/さく fence/barrier is distinct from Master 咲く blooming. Historical fortification and alternate しがらみ reading are not the selected garden fence."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000296 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 庭に柵を作りました and にわにさくをつくりました align, including に location and object を. Raw noun is retained; material and construction method are unspecified. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000359",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 455,
      "selectionId": "V170S005D000359",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1298260",
      "sourceEntryId": "1298260",
      "japanese": "策",
      "kana": "さく",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "策",
        "correctedKana": "",
        "romaji": "saku",
        "baseForm": "策",
        "meanings": {
          "en": "plan; measure",
          "zh-TW": "策略；對策"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "新しい策を考えました。",
        "coreExampleKana": "あたらしい さくを かんがえました。",
        "coreExampleTranslations": {
          "en": "I thought of a new strategy.",
          "zh-TW": "我想出了一個新策略。"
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
      "sourceRef": "Source005:1298260",
      "sourceEntryId": "1298260",
      "japanese": "策",
      "kana": "さく",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000359",
      "sourceId": "N4-SRC-005",
      "entryId": "1298260",
      "japanese": "策",
      "kana": "さく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000359",
      "romaji": "saku",
      "baseForm": "策",
      "canonicalHeadword": "策",
      "meanings": {
        "en": "plan; measure",
        "zh-TW": "策略；對策"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "新しい策を考えました。",
      "coreExampleKana": "あたらしい さくを かんがえました。",
      "coreExampleTranslations": {
        "en": "I thought of a new strategy.",
        "zh-TW": "我想出了一個新策略。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "策",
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
      "rationale": "策/さく is a plan/measure/strategy, distinct from Master 咲く. Independent noun is attested alongside compound/suffix and historical whip/document senses; curriculum granularity remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "策/さく is a plan/measure/strategy, distinct from Master 咲く. Independent noun is attested alongside compound/suffix and historical whip/document senses; curriculum granularity remains pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "saku compared with source さく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "新しい策を考えました and あたらしいさくをかんがえました select devising a strategy, not agricultural 作 or fencing 柵. Raw n/n-suf remains intact. Raw n/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"plan; measure\",\"zh-TW\":\"策略；對策\"}. Plan/measure and 策略/對策 agree with strategy translations. 一個/a is count interpretation; no claim of implementation or success is added."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "新しい策を考えました and あたらしいさくをかんがえました select devising a strategy, not agricultural 作 or fencing 柵. Raw n/n-suf remains intact."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あたらしい さくを かんがえました。 新しい策を考えました and あたらしいさくをかんがえました select devising a strategy, not agricultural 作 or fencing 柵. Raw n/n-suf remains intact."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Plan/measure and 策略/對策 agree with strategy translations. 一個/a is count interpretation; no claim of implementation or success is added."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Plan/measure and 策略/對策 agree with strategy translations. 一個/a is count interpretation; no claim of implementation or success is added."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "新しい策を考えました and あたらしいさくをかんがえました select devising a strategy, not agricultural 作 or fencing 柵. Raw n/n-suf remains intact. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/策-509500",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "策/さく is a plan/measure/strategy, distinct from Master 咲く. Independent noun is attested alongside compound/suffix and historical whip/document senses; curriculum granularity remains pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000296 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 新しい策を考えました and あたらしいさくをかんがえました select devising a strategy, not agricultural 作 or fencing 柵. Raw n/n-suf remains intact. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000360",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 456,
      "selectionId": "V170S005D000360",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1298670",
      "sourceEntryId": "1298670",
      "japanese": "刷る",
      "kana": "する",
      "sourcePosEvidence": [
        "v5r",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "刷る",
        "correctedKana": "",
        "romaji": "suru",
        "baseForm": "刷る",
        "meanings": {
          "en": "to print; rub",
          "zh-TW": "印刷；拓印"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "紙に模様を刷る方法を学びます。",
        "coreExampleKana": "かみに もようを する ほうほうを まなびます。",
        "coreExampleTranslations": {
          "en": "I learn how to print patterns on paper.",
          "zh-TW": "我學習如何在紙上印圖案。"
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
      "sourceRef": "Source005:1298670",
      "sourceEntryId": "1298670",
      "japanese": "刷る",
      "kana": "する",
      "sourcePosEvidence": [
        "v5r",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000360",
      "sourceId": "N4-SRC-005",
      "entryId": "1298670",
      "japanese": "刷る",
      "kana": "する",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000360",
      "romaji": "suru",
      "baseForm": "刷る",
      "canonicalHeadword": "刷る",
      "meanings": {
        "en": "to print; rub",
        "zh-TW": "印刷；拓印"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "紙に模様を刷る方法を学びます。",
      "coreExampleKana": "かみに もようを する ほうほうを まなびます。",
      "coreExampleTranslations": {
        "en": "I learn how to print patterns on paper.",
        "zh-TW": "我學習如何在紙上印圖案。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "刷る",
      "kana": "する",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000018"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000018",
        "japanese": "する",
        "kana": "する",
        "pos": "V3",
        "meanings": {
          "zh-TW": "做",
          "en": "do"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000018"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 刷る/する is godan-r transitive printing/patterning, distinct from irregular Master する do. Current unqualified English rub can confuse 擦る; propose print/imprint wording without a new inflection rule. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "to print; to imprint a pattern",
        "zh-TW": "印刷；印製圖案"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected JMdict-derived 刷る/する is godan-r transitive printing/patterning, distinct from irregular Master する do. Current unqualified English rub can confuse 擦る; propose print/imprint wording without a new inflection rule."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "suru compared with source する. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "紙に模様を刷る方法を学びます and かみにもようをするほうほうをまなびます align to learning to print patterns on paper. Raw v5r/vt differs from the homophonous irregular verb despite identical dictionary form/romaji. Raw v5r/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to print; rub\",\"zh-TW\":\"印刷；拓印\"}. English print and Chinese 印刷/拓印 overlap for imprinting, while general rub is insufficiently scoped. Both example translations agree; propose print/imprint and 印刷/印製 glosses, with current/source evidence retained."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "紙に模様を刷る方法を学びます and かみにもようをするほうほうをまなびます align to learning to print patterns on paper. Raw v5r/vt differs from the homophonous irregular verb despite identical dictionary form/romaji."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かみに もようを する ほうほうを まなびます。 紙に模様を刷る方法を学びます and かみにもようをするほうほうをまなびます align to learning to print patterns on paper. Raw v5r/vt differs from the homophonous irregular verb despite identical dictionary form/romaji."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English print and Chinese 印刷/拓印 overlap for imprinting, while general rub is insufficiently scoped. Both example translations agree; propose print/imprint and 印刷/印製 glosses, with current/source evidence retained."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English print and Chinese 印刷/拓印 overlap for imprinting, while general rub is insufficiently scoped. Both example translations agree; propose print/imprint and 印刷/印製 glosses, with current/source evidence retained."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "紙に模様を刷る方法を学びます and かみにもようをするほうほうをまなびます align to learning to print patterns on paper. Raw v5r/vt differs from the homophonous irregular verb despite identical dictionary form/romaji. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/刷る",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 刷る/する is godan-r transitive printing/patterning, distinct from irregular Master する do. Current unqualified English rub can confuse 擦る; propose print/imprint wording without a new inflection rule."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000018 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 紙に模様を刷る方法を学びます and かみにもようをするほうほうをまなびます align to learning to print patterns on paper. Raw v5r/vt differs from the homophonous irregular verb despite identical dictionary form/romaji. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied AI proposal against current content before a later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000361",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 457,
      "selectionId": "V170S005D000361",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1298790",
      "sourceEntryId": "1298790",
      "japanese": "録る",
      "kana": "とる",
      "sourcePosEvidence": [
        "v5r",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "録る",
        "correctedKana": "",
        "romaji": "toru",
        "baseForm": "録る",
        "meanings": {
          "en": "to record; capture",
          "zh-TW": "錄製；錄音"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "音声を録る予定です。",
        "coreExampleKana": "おんせいを とる よていです。",
        "coreExampleTranslations": {
          "en": "I plan to record audio.",
          "zh-TW": "我打算錄音。"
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
      "sourceRef": "Source005:1298790",
      "sourceEntryId": "1298790",
      "japanese": "録る",
      "kana": "とる",
      "sourcePosEvidence": [
        "v5r",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000361",
      "sourceId": "N4-SRC-005",
      "entryId": "1298790",
      "japanese": "録る",
      "kana": "とる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000361",
      "romaji": "toru",
      "baseForm": "録る",
      "canonicalHeadword": "録る",
      "meanings": {
        "en": "to record; capture",
        "zh-TW": "錄製；錄音"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "音声を録る予定です。",
      "coreExampleKana": "おんせいを とる よていです。",
      "coreExampleTranslations": {
        "en": "I plan to record audio.",
        "zh-TW": "我打算錄音。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "録る",
      "kana": "とる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000012",
        "V000437"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000012",
        "japanese": "取る",
        "kana": "とる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "拿；取得",
          "en": "take; get"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_DOMAIN_SENSES",
      "masterIds": [
        "V000012"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Publisher 取る family includes recording and photograph capture; selected 録る audio recording is related to Master 取る obtaining and 撮る photographing/filming but not automatically identical. Orthographic media-sense restrictions need adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Publisher 取る family includes recording and photograph capture; selected 録る audio recording is related to Master 取る obtaining and 撮る photographing/filming but not automatically identical. Orthographic media-sense restrictions need adjudication."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "toru compared with source とる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "音声を録る予定です and おんせいをとるよていです select planned audio capture, not a photograph or completed recording. Raw godan-r/transitive and romaji toru remain intact. Raw v5r/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to record; capture\",\"zh-TW\":\"錄製；錄音\"}. Record/capture and 錄製/錄音 fit selected audio, with capture broader in English. Both translations preserve intention and infer a speaker; neither claims a recording actually exists."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "音声を録る予定です and おんせいをとるよていです select planned audio capture, not a photograph or completed recording. Raw godan-r/transitive and romaji toru remain intact."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: おんせいを とる よていです。 音声を録る予定です and おんせいをとるよていです select planned audio capture, not a photograph or completed recording. Raw godan-r/transitive and romaji toru remain intact."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Record/capture and 錄製/錄音 fit selected audio, with capture broader in English. Both translations preserve intention and infer a speaker; neither claims a recording actually exists."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Record/capture and 錄製/錄音 fit selected audio, with capture broader in English. Both translations preserve intention and infer a speaker; neither claims a recording actually exists."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "音声を録る予定です and おんせいをとるよていです select planned audio capture, not a photograph or completed recording. Raw godan-r/transitive and romaji toru remain intact. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/取る-586141",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Publisher 取る family includes recording and photograph capture; selected 録る audio recording is related to Master 取る obtaining and 撮る photographing/filming but not automatically identical. Orthographic media-sense restrictions need adjudication."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000012 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 音声を録る予定です and おんせいをとるよていです select planned audio capture, not a photograph or completed recording. Raw godan-r/transitive and romaji toru remain intact. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000437",
          "japanese": "撮る",
          "kana": "とる",
          "pos": "V1",
          "meanings": {
            "zh-TW": "拍攝；照相",
            "en": "take a photograph; film"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "SAME_KANA",
        "rationale": "Master 撮る photographing/filming overlaps media capture with 録る audio recording. Distinct media conventions and curriculum scopes remain pending, separately from Master 取る general acquisition.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000362",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 458,
      "selectionId": "V170S005D000362",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1299060",
      "sourceEntryId": "1299060",
      "japanese": "殺気",
      "kana": "さっき",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "殺気",
        "correctedKana": "",
        "romaji": "sakki",
        "baseForm": "殺気",
        "meanings": {
          "en": "bloodlust; threatening atmosphere",
          "zh-TW": "殺氣；兇惡氣息"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "部屋に殺気が漂っていました。",
        "coreExampleKana": "へやに さっきが ただよって いました。",
        "coreExampleTranslations": {
          "en": "A threatening atmosphere filled the room.",
          "zh-TW": "房間裡瀰漫著殺氣。"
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
      "sourceRef": "Source005:1299060",
      "sourceEntryId": "1299060",
      "japanese": "殺気",
      "kana": "さっき",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000362",
      "sourceId": "N4-SRC-005",
      "entryId": "1299060",
      "japanese": "殺気",
      "kana": "さっき",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000362",
      "romaji": "sakki",
      "baseForm": "殺気",
      "canonicalHeadword": "殺気",
      "meanings": {
        "en": "bloodlust; threatening atmosphere",
        "zh-TW": "殺氣；兇惡氣息"
      },
      "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
      "coreExampleJapanese": "部屋に殺気が漂っていました。",
      "coreExampleKana": "へやに さっきが ただよって いました。",
      "coreExampleTranslations": {
        "en": "A threatening atmosphere filled the room.",
        "zh-TW": "房間裡瀰漫著殺氣。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "殺気",
      "kana": "さっき",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000814"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000814",
        "japanese": "さっき",
        "kana": "さっき",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "剛才",
          "en": "a short while ago"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000814"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 殺気/さっき includes threatening atmosphere/bloodlust, distinct from Master さっき a short while ago. Register and learner suitability remain pending, not inferred from kana. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected JMdict-derived 殺気/さっき includes threatening atmosphere/bloodlust, distinct from Master さっき a short while ago. Register and learner suitability remain pending, not inferred from kana."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sakki compared with source さっき. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "部屋に殺気が漂っていました and へやにさっきがただよっていました align to an ominous room atmosphere. Small っ and past continuing 漂っていた are retained; no actual violent act is implied. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"bloodlust; threatening atmosphere\",\"zh-TW\":\"殺氣；兇惡氣息\"}. Bloodlust/threatening atmosphere and 殺氣/兇惡氣息 fit the selected atmospheric sense. English filled and Chinese 瀰漫 are idiomatic renderings; no specific threat or person is identified."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "部屋に殺気が漂っていました and へやにさっきがただよっていました align to an ominous room atmosphere. Small っ and past continuing 漂っていた are retained; no actual violent act is implied."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: へやに さっきが ただよって いました。 部屋に殺気が漂っていました and へやにさっきがただよっていました align to an ominous room atmosphere. Small っ and past continuing 漂っていた are retained; no actual violent act is implied."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Bloodlust/threatening atmosphere and 殺氣/兇惡氣息 fit the selected atmospheric sense. English filled and Chinese 瀰漫 are idiomatic renderings; no specific threat or person is identified."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Bloodlust/threatening atmosphere and 殺氣/兇惡氣息 fit the selected atmospheric sense. English filled and Chinese 瀰漫 are idiomatic renderings; no specific threat or person is identified."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "部屋に殺気が漂っていました and へやにさっきがただよっていました align to an ominous room atmosphere. Small っ and past continuing 漂っていた are retained; no actual violent act is implied. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/殺気",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 殺気/さっき includes threatening atmosphere/bloodlust, distinct from Master さっき a short while ago. Register and learner suitability remain pending, not inferred from kana."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000814 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 部屋に殺気が漂っていました and へやにさっきがただよっていました align to an ominous room atmosphere. Small っ and past continuing 漂っていた are retained; no actual violent act is implied. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000363",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 459,
      "selectionId": "V170S005D000363",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1302070",
      "sourceEntryId": "1302070",
      "japanese": "詣る",
      "kana": "まいる",
      "sourcePosEvidence": [
        "aux-v",
        "exp",
        "v5r",
        "vi",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "詣る",
        "correctedKana": "",
        "romaji": "mairu",
        "baseForm": "詣る",
        "meanings": {
          "en": "to visit; go (humble)",
          "zh-TW": "前往；參拜（謙讓）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "神社に詣る人が多いです。",
        "coreExampleKana": "じんじゃに まいる ひとが おおいです。",
        "coreExampleTranslations": {
          "en": "Many people visit the shrine.",
          "zh-TW": "有許多人去神社參拜。"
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
      "sourceRef": "Source005:1302070",
      "sourceEntryId": "1302070",
      "japanese": "詣る",
      "kana": "まいる",
      "sourcePosEvidence": [
        "aux-v",
        "exp",
        "v5r",
        "vi",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000363",
      "sourceId": "N4-SRC-005",
      "entryId": "1302070",
      "japanese": "詣る",
      "kana": "まいる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "aux-v",
        "exp",
        "v5r",
        "vi",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000363",
      "romaji": "mairu",
      "baseForm": "詣る",
      "canonicalHeadword": "詣る",
      "meanings": {
        "en": "to visit; go (humble)",
        "zh-TW": "前往；參拜（謙讓）"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "神社に詣る人が多いです。",
      "coreExampleKana": "じんじゃに まいる ひとが おおいです。",
      "coreExampleTranslations": {
        "en": "Many people visit the shrine.",
        "zh-TW": "有許多人去神社參拜。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "詣る",
      "kana": "まいる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001084"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001084",
        "japanese": "参る",
        "kana": "まいる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "待審：go; come (humble)",
          "en": "go; come (humble)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_DOMAIN_SENSES",
      "masterIds": [
        "V001084"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001084",
          "locale": "zh-TW",
          "value": "待審：go; come (humble)",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "Inspected JMdict-derived 詣る/まいる family includes shrine/grave visiting alongside humble go/come. Master 参る selected humble motion overlaps but shrine worship/register requires a separate selected-sense decision; its Chinese 待審 placeholder is unverified. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected JMdict-derived 詣る/まいる family includes shrine/grave visiting alongside humble go/come. Master 参る selected humble motion overlaps but shrine worship/register requires a separate selected-sense decision; its Chinese 待審 placeholder is unverified."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "mairu compared with source まいる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "神社に詣る人が多いです and じんじゃにまいるひとがおおいです select many shrine visitors. Raw aux-v/exp/v5r/vi/vt stays unchanged; this example demonstrates neither every humble auxiliary nor every transitivity label. Raw aux-v/exp/v5r/vi/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to visit; go (humble)\",\"zh-TW\":\"前往；參拜（謙讓）\"}. Visit/go and 前往/參拜 broadly fit. Chinese 參拜 makes worship explicit while English visit is broader; no blanket claim that all 詣る family senses license every spelling is made."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "神社に詣る人が多いです and じんじゃにまいるひとがおおいです select many shrine visitors. Raw aux-v/exp/v5r/vi/vt stays unchanged; this example demonstrates neither every humble auxiliary nor every transitivity label."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: じんじゃに まいる ひとが おおいです。 神社に詣る人が多いです and じんじゃにまいるひとがおおいです select many shrine visitors. Raw aux-v/exp/v5r/vi/vt stays unchanged; this example demonstrates neither every humble auxiliary nor every transitivity label."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Visit/go and 前往/參拜 broadly fit. Chinese 參拜 makes worship explicit while English visit is broader; no blanket claim that all 詣る family senses license every spelling is made."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Visit/go and 前往/參拜 broadly fit. Chinese 參拜 makes worship explicit while English visit is broader; no blanket claim that all 詣る family senses license every spelling is made."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "神社に詣る人が多いです and じんじゃにまいるひとがおおいです select many shrine visitors. Raw aux-v/exp/v5r/vi/vt stays unchanged; this example demonstrates neither every humble auxiliary nor every transitivity label. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/詣る",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 詣る/まいる family includes shrine/grave visiting alongside humble go/come. Master 参る selected humble motion overlaps but shrine worship/register requires a separate selected-sense decision; its Chinese 待審 placeholder is unverified."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V001084 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 神社に詣る人が多いです and じんじゃにまいるひとがおおいです select many shrine visitors. Raw aux-v/exp/v5r/vi/vt stays unchanged; this example demonstrates neither every humble auxiliary nor every transitivity label. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000364",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 460,
      "selectionId": "V170S005D000364",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1303620",
      "sourceEntryId": "1303620",
      "japanese": "散步",
      "kana": "さんぽ",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "散步",
        "correctedKana": "",
        "romaji": "sanpo",
        "baseForm": "散步",
        "meanings": {
          "en": "walk; stroll (variant character)",
          "zh-TW": "散步；散步（異體字）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "朝の散步は気持ちがいいです。",
        "coreExampleKana": "あさの さんぽは きもちが いいです。",
        "coreExampleTranslations": {
          "en": "A morning walk feels pleasant.",
          "zh-TW": "早晨散步很舒服。"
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
      "sourceRef": "Source005:1303620",
      "sourceEntryId": "1303620",
      "japanese": "散步",
      "kana": "さんぽ",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000364",
      "sourceId": "N4-SRC-005",
      "entryId": "1303620",
      "japanese": "散步",
      "kana": "さんぽ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000364",
      "romaji": "sanpo",
      "baseForm": "散步",
      "canonicalHeadword": "散步",
      "meanings": {
        "en": "walk; stroll (variant character)",
        "zh-TW": "散步；散步（異體字）"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "朝の散步は気持ちがいいです。",
      "coreExampleKana": "あさの さんぽは きもちが いいです。",
      "coreExampleTranslations": {
        "en": "A morning walk feels pleasant.",
        "zh-TW": "早晨散步很舒服。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "散步",
      "kana": "さんぽ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000394"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000394",
        "japanese": "散歩",
        "kana": "さんぽ",
        "pos": "N",
        "meanings": {
          "zh-TW": "散步",
          "en": "walk; stroll"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000394"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 散步/さんぽ walking/strolling matches Master 散歩. 步 old-form evidence remains intact; a variant glyph does not create a new lexical sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JMdict-derived 散步/さんぽ walking/strolling matches Master 散歩. 步 old-form evidence remains intact; a variant glyph does not create a new lexical sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sanpo compared with source さんぽ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "朝の散步は気持ちがいいです and あさのさんぽはきもちがいいです align to a pleasant morning walk. Raw n/vi/vs remains; this nominal use does not illustrate a new suru rule. Raw n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"walk; stroll (variant character)\",\"zh-TW\":\"散步；散步（異體字）\"}. Walk/stroll and current repeated 散步 wording are semantically aligned, though Chinese annotation is redundant. Both translations fit pleasant feeling; no actual health benefit is asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "朝の散步は気持ちがいいです and あさのさんぽはきもちがいいです align to a pleasant morning walk. Raw n/vi/vs remains; this nominal use does not illustrate a new suru rule."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あさの さんぽは きもちが いいです。 朝の散步は気持ちがいいです and あさのさんぽはきもちがいいです align to a pleasant morning walk. Raw n/vi/vs remains; this nominal use does not illustrate a new suru rule."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Walk/stroll and current repeated 散步 wording are semantically aligned, though Chinese annotation is redundant. Both translations fit pleasant feeling; no actual health benefit is asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Walk/stroll and current repeated 散步 wording are semantically aligned, though Chinese annotation is redundant. Both translations fit pleasant feeling; no actual health benefit is asserted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "朝の散步は気持ちがいいです and あさのさんぽはきもちがいいです align to a pleasant morning walk. Raw n/vi/vs remains; this nominal use does not illustrate a new suru rule. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/散步",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 散步/さんぽ walking/strolling matches Master 散歩. 步 old-form evidence remains intact; a variant glyph does not create a new lexical sense."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000394 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 朝の散步は気持ちがいいです and あさのさんぽはきもちがいいです align to a pleasant morning walk. Raw n/vi/vs remains; this nominal use does not illustrate a new suru rule. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000365",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 461,
      "selectionId": "V170S005D000365",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1304260",
      "sourceEntryId": "1304260",
      "japanese": "酸",
      "kana": "さん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "酸",
        "correctedKana": "",
        "romaji": "san",
        "baseForm": "酸",
        "meanings": {
          "en": "acid; acidity",
          "zh-TW": "酸；酸性物質"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この液体には酸が含まれます。",
        "coreExampleKana": "この えきたいには さんが ふくまれます。",
        "coreExampleTranslations": {
          "en": "This liquid contains acid.",
          "zh-TW": "這種液體含有酸。"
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
      "sourceRef": "Source005:1304260",
      "sourceEntryId": "1304260",
      "japanese": "酸",
      "kana": "さん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000365",
      "sourceId": "N4-SRC-005",
      "entryId": "1304260",
      "japanese": "酸",
      "kana": "さん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000365",
      "romaji": "san",
      "baseForm": "酸",
      "canonicalHeadword": "酸",
      "meanings": {
        "en": "acid; acidity",
        "zh-TW": "酸；酸性物質"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "この液体には酸が含まれます。",
      "coreExampleKana": "この えきたいには さんが ふくまれます。",
      "coreExampleTranslations": {
        "en": "This liquid contains acid.",
        "zh-TW": "這種液體含有酸。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "酸",
      "kana": "さん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000393"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000393",
        "japanese": "三",
        "kana": "さん",
        "pos": "N",
        "meanings": {
          "zh-TW": "三",
          "en": "three"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000393"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "酸/さん acid is distinct from Master 三 numeral three. Chemistry/taste polysemy and curriculum scope remain pending; an acid is not merely any sour food. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "酸/さん acid is distinct from Master 三 numeral three. Chemistry/taste polysemy and curriculum scope remain pending; an acid is not merely any sour food."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "san compared with source さん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この液体には酸が含まれます and このえきたいにはさんがふくまれます align to acid contained in a liquid. Passive 含まれる and raw noun are preserved without inventing concentration or compound identity. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"acid; acidity\",\"zh-TW\":\"酸；酸性物質\"}. Acid/acidity and 酸/酸性物質 fit selected acid substance, but acidity as a property is broader than this object. Both translations agree and make no handling or safety claim."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この液体には酸が含まれます and このえきたいにはさんがふくまれます align to acid contained in a liquid. Passive 含まれる and raw noun are preserved without inventing concentration or compound identity."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この えきたいには さんが ふくまれます。 この液体には酸が含まれます and このえきたいにはさんがふくまれます align to acid contained in a liquid. Passive 含まれる and raw noun are preserved without inventing concentration or compound identity."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Acid/acidity and 酸/酸性物質 fit selected acid substance, but acidity as a property is broader than this object. Both translations agree and make no handling or safety claim."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Acid/acidity and 酸/酸性物質 fit selected acid substance, but acidity as a property is broader than this object. Both translations agree and make no handling or safety claim."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この液体には酸が含まれます and このえきたいにはさんがふくまれます align to acid contained in a liquid. Passive 含まれる and raw noun are preserved without inventing concentration or compound identity. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/酸-70294",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "酸/さん acid is distinct from Master 三 numeral three. Chemistry/taste polysemy and curriculum scope remain pending; an acid is not merely any sour food."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000393 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この液体には酸が含まれます and このえきたいにはさんがふくまれます align to acid contained in a liquid. Passive 含まれる and raw noun are preserved without inventing concentration or compound identity. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000366",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 462,
      "selectionId": "V170S005D000366",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1304390",
      "sourceEntryId": "1304390",
      "japanese": "酸味",
      "kana": "すみ",
      "sourcePosEvidence": [
        "adj-no",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "酸味",
        "correctedKana": "さんみ",
        "romaji": "sanmi",
        "baseForm": "酸味",
        "meanings": {
          "en": "sourness (source reading disputed)",
          "zh-TW": "酸味（來源讀音待核）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この果物には酸味があります。",
        "coreExampleKana": "この くだものには さんみが あります。",
        "coreExampleTranslations": {
          "en": "This fruit has a sour taste.",
          "zh-TW": "這種水果有酸味。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align the headword romanization to さんみ already used in the example; すみ is also a dictionary-attested reading. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E9%85%B8%E5%91%B3-514910 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1304390",
      "sourceEntryId": "1304390",
      "japanese": "酸味",
      "kana": "すみ",
      "sourcePosEvidence": [
        "adj-no",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000366",
      "sourceId": "N4-SRC-005",
      "entryId": "1304390",
      "japanese": "酸味",
      "kana": "すみ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000366",
      "romaji": "sanmi",
      "baseForm": "酸味",
      "canonicalHeadword": "酸味",
      "meanings": {
        "en": "sourness (source reading disputed)",
        "zh-TW": "酸味（來源讀音待核）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align the headword romanization to さんみ already used in the example; すみ is also a dictionary-attested reading. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E9%85%B8%E5%91%B3-514910 Independent editorial review remains pending.",
      "coreExampleJapanese": "この果物には酸味があります。",
      "coreExampleKana": "この くだものには さんみが あります。",
      "coreExampleTranslations": {
        "en": "This fruit has a sour taste.",
        "zh-TW": "這種水果有酸味。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "さんみ"
    },
    "expectedCollision": {
      "headword": "酸味",
      "kana": "さんみ",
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
      "rationale": "Publisher 酸味 attests both さんみ and historical すみ for sour taste. Preserve original すみ and pre-existing contextual さんみ amendment; no effective same-kana Master match, while original-source Master 隅 corner is separately distinct. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Publisher 酸味 attests both さんみ and historical すみ for sour taste. Preserve original すみ and pre-existing contextual さんみ amendment; no effective same-kana Master match, while original-source Master 隅 corner is separately distinct."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sanmi compared with source すみ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この果物には酸味があります and このくだものにはさんみがあります align to fruit sourness; romaji sanmi follows the current amendment. SOURCE_READING_CONFLICT remains pending, not a declaration that source すみ is unattested. Raw adj-no/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"sourness (source reading disputed)\",\"zh-TW\":\"酸味（來源讀音待核）\"}. Sourness/酸味 and both fruit translations agree. Source-dispute annotation is provenance rather than lexical invalidation; no measured acidity or claim that the fruit is spoiled is added."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この果物には酸味があります and このくだものにはさんみがあります align to fruit sourness; romaji sanmi follows the current amendment. SOURCE_READING_CONFLICT remains pending, not a declaration that source すみ is unattested."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この くだものには さんみが あります。 この果物には酸味があります and このくだものにはさんみがあります align to fruit sourness; romaji sanmi follows the current amendment. SOURCE_READING_CONFLICT remains pending, not a declaration that source すみ is unattested."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Sourness/酸味 and both fruit translations agree. Source-dispute annotation is provenance rather than lexical invalidation; no measured acidity or claim that the fruit is spoiled is added."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Sourness/酸味 and both fruit translations agree. Source-dispute annotation is provenance rather than lexical invalidation; no measured acidity or claim that the fruit is spoiled is added."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この果物には酸味があります and このくだものにはさんみがあります align to fruit sourness; romaji sanmi follows the current amendment. SOURCE_READING_CONFLICT remains pending, not a declaration that source すみ is unattested. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/酸味-514910",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Publisher 酸味 attests both さんみ and historical すみ for sour taste. Preserve original すみ and pre-existing contextual さんみ amendment; no effective same-kana Master match, while original-source Master 隅 corner is separately distinct."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current  identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この果物には酸味があります and このくだものにはさんみがあります align to fruit sourness; romaji sanmi follows the current amendment. SOURCE_READING_CONFLICT remains pending, not a declaration that source すみ is unattested. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them.",
      "All original Source005 evidence, existing amendments and pending flags survive; AI assessment is not editorial ACCEPT."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000891",
          "japanese": "隅",
          "kana": "すみ",
          "pos": "N",
          "meanings": {
            "zh-TW": "角落",
            "en": "corner"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original すみ is dictionary-attested sour taste, distinct from Master 隅 corner. Current さんみ amendment and original reading both remain preserved and pending.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000367",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 463,
      "selectionId": "V170S005D000367",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1304400",
      "sourceEntryId": "1304400",
      "japanese": "斬る",
      "kana": "きる",
      "sourcePosEvidence": [
        "v5r",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "斬る",
        "correctedKana": "",
        "romaji": "kiru",
        "baseForm": "斬る",
        "meanings": {
          "en": "to cut; slash",
          "zh-TW": "砍；斬"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "刀で竹を斬る場面があります。",
        "coreExampleKana": "かたなで たけを きる ばめんが あります。",
        "coreExampleTranslations": {
          "en": "There is a scene of cutting bamboo with a sword.",
          "zh-TW": "有一幕用刀斬竹子的場景。"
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
      "sourceRef": "Source005:1304400",
      "sourceEntryId": "1304400",
      "japanese": "斬る",
      "kana": "きる",
      "sourcePosEvidence": [
        "v5r",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000367",
      "sourceId": "N4-SRC-005",
      "entryId": "1304400",
      "japanese": "斬る",
      "kana": "きる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000367",
      "romaji": "kiru",
      "baseForm": "斬る",
      "canonicalHeadword": "斬る",
      "meanings": {
        "en": "to cut; slash",
        "zh-TW": "砍；斬"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "刀で竹を斬る場面があります。",
      "coreExampleKana": "かたなで たけを きる ばめんが あります。",
      "coreExampleTranslations": {
        "en": "There is a scene of cutting bamboo with a sword.",
        "zh-TW": "有一幕用刀斬竹子的場景。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "斬る",
      "kana": "きる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000138",
        "V000342"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000138",
        "japanese": "切る",
        "kana": "きる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "切",
          "en": "cut"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_DOMAIN_SENSES",
      "masterIds": [
        "V000138"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Publisher 斬る/きる sword-slashing overlaps generic Master 切る cutting but has narrower implement/action scope; Master 着る wearing is separately distinct. Variant/sense curriculum adjudication remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Publisher 斬る/きる sword-slashing overlaps generic Master 切る cutting but has narrower implement/action scope; Master 着る wearing is separately distinct. Variant/sense curriculum adjudication remains pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kiru compared with source きる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "刀で竹を斬る場面があります and かたなでたけをきるばめんがあります select a bamboo-cutting scene. Raw godan-r/transitive differs from 着る ichidan despite same kana; no human target or real event is invented. Raw v5r/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to cut; slash\",\"zh-TW\":\"砍；斬\"}. Cut/slash and 砍/斬 fit the selected scene. English sword and Chinese 刀 interpret the implement; both scene-existence translations align without a claim that someone was harmed."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "刀で竹を斬る場面があります and かたなでたけをきるばめんがあります select a bamboo-cutting scene. Raw godan-r/transitive differs from 着る ichidan despite same kana; no human target or real event is invented."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かたなで たけを きる ばめんが あります。 刀で竹を斬る場面があります and かたなでたけをきるばめんがあります select a bamboo-cutting scene. Raw godan-r/transitive differs from 着る ichidan despite same kana; no human target or real event is invented."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Cut/slash and 砍/斬 fit the selected scene. English sword and Chinese 刀 interpret the implement; both scene-existence translations align without a claim that someone was harmed."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Cut/slash and 砍/斬 fit the selected scene. English sword and Chinese 刀 interpret the implement; both scene-existence translations align without a claim that someone was harmed."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "刀で竹を斬る場面があります and かたなでたけをきるばめんがあります select a bamboo-cutting scene. Raw godan-r/transitive differs from 着る ichidan despite same kana; no human target or real event is invented. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/斬る-705158",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Publisher 斬る/きる sword-slashing overlaps generic Master 切る cutting but has narrower implement/action scope; Master 着る wearing is separately distinct. Variant/sense curriculum adjudication remains pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000138 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 刀で竹を斬る場面があります and かたなでたけをきるばめんがあります select a bamboo-cutting scene. Raw godan-r/transitive differs from 着る ichidan despite same kana; no human target or real event is invented. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000342",
          "japanese": "着る",
          "kana": "きる",
          "pos": "V2",
          "meanings": {
            "zh-TW": "穿（上身衣物）",
            "en": "wear; put on"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "SAME_KANA",
        "rationale": "Master 着る wearing ichidan differs from selected 斬る slashing godan; separately compared 切る cutting has related narrower action scope.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000368",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 464,
      "selectionId": "V170S005D000368",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1304420",
      "sourceEntryId": "1304420",
      "japanese": "暫く",
      "kana": "しばらく",
      "sourcePosEvidence": [
        "adv",
        "int",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "暫く",
        "correctedKana": "",
        "romaji": "shibaraku",
        "baseForm": "暫く",
        "meanings": {
          "en": "for a while",
          "zh-TW": "暫時；一會兒"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "暫くここで待ってください。",
        "coreExampleKana": "しばらく ここで まって ください。",
        "coreExampleTranslations": {
          "en": "Please wait here for a while.",
          "zh-TW": "請在這裡稍等。"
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
      "sourceRef": "Source005:1304420",
      "sourceEntryId": "1304420",
      "japanese": "暫く",
      "kana": "しばらく",
      "sourcePosEvidence": [
        "adv",
        "int",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000368",
      "sourceId": "N4-SRC-005",
      "entryId": "1304420",
      "japanese": "暫く",
      "kana": "しばらく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv",
        "int",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000368",
      "romaji": "shibaraku",
      "baseForm": "暫く",
      "canonicalHeadword": "暫く",
      "meanings": {
        "en": "for a while",
        "zh-TW": "暫時；一會兒"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "暫くここで待ってください。",
      "coreExampleKana": "しばらく ここで まって ください。",
      "coreExampleTranslations": {
        "en": "Please wait here for a while.",
        "zh-TW": "請在這裡稍等。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "暫く",
      "kana": "しばらく",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000839"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000839",
        "japanese": "しばらく",
        "kana": "しばらく",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "一會兒；暫時",
          "en": "for a while"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000839"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "暫く/しばらく duration adverb matches Master しばらく. Dictionary has other greeting/interjection uses, not selected by waiting context; raw adv/int/vs remains separate evidence. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "暫く/しばらく duration adverb matches Master しばらく. Dictionary has other greeting/interjection uses, not selected by waiting context; raw adv/int/vs remains separate evidence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "shibaraku compared with source しばらく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "暫くここで待ってください and しばらくここでまってください align to a polite wait-for-a-while request. Full reading includes 待って gemination; no precise duration is supplied. Raw adv/int/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"for a while\",\"zh-TW\":\"暫時；一會兒\"}. For a while/暫時一會兒 and both translations agree. Chinese 稍等 chooses short-wait politeness, not a measured time guarantee."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "暫くここで待ってください and しばらくここでまってください align to a polite wait-for-a-while request. Full reading includes 待って gemination; no precise duration is supplied."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: しばらく ここで まって ください。 暫くここで待ってください and しばらくここでまってください align to a polite wait-for-a-while request. Full reading includes 待って gemination; no precise duration is supplied."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "For a while/暫時一會兒 and both translations agree. Chinese 稍等 chooses short-wait politeness, not a measured time guarantee."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "For a while/暫時一會兒 and both translations agree. Chinese 稍等 chooses short-wait politeness, not a measured time guarantee."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "暫くここで待ってください and しばらくここでまってください align to a polite wait-for-a-while request. Full reading includes 待って gemination; no precise duration is supplied. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/暫く-522958",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "暫く/しばらく duration adverb matches Master しばらく. Dictionary has other greeting/interjection uses, not selected by waiting context; raw adv/int/vs remains separate evidence."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000839 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 暫くここで待ってください and しばらくここでまってください align to a polite wait-for-a-while request. Full reading includes 待って gemination; no precise duration is supplied. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000369",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 465,
      "selectionId": "V170S005D000369",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1304510",
      "sourceEntryId": "1304510",
      "japanese": "遺る",
      "kana": "のこる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "遺る",
        "correctedKana": "",
        "romaji": "nokoru",
        "baseForm": "遺る",
        "meanings": {
          "en": "to remain; be left",
          "zh-TW": "留下；殘留"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "昔の建物が遺る町です。",
        "coreExampleKana": "むかしの たてものが のこる まちです。",
        "coreExampleTranslations": {
          "en": "It is a town where old buildings remain.",
          "zh-TW": "這是一座保留舊建築的城鎮。"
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
      "sourceRef": "Source005:1304510",
      "sourceEntryId": "1304510",
      "japanese": "遺る",
      "kana": "のこる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000369",
      "sourceId": "N4-SRC-005",
      "entryId": "1304510",
      "japanese": "遺る",
      "kana": "のこる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000369",
      "romaji": "nokoru",
      "baseForm": "遺る",
      "canonicalHeadword": "遺る",
      "meanings": {
        "en": "to remain; be left",
        "zh-TW": "留下；殘留"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "昔の建物が遺る町です。",
      "coreExampleKana": "むかしの たてものが のこる まちです。",
      "coreExampleTranslations": {
        "en": "It is a town where old buildings remain.",
        "zh-TW": "這是一座保留舊建築的城鎮。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "遺る",
      "kana": "のこる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001011"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001011",
        "japanese": "残る",
        "kana": "のこる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "待審：remain",
          "en": "remain"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001011"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001011",
          "locale": "zh-TW",
          "value": "待審：remain",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "Publisher 残る family supports remaining/being left, matching Master 残る selected sense. Exact 遺る glyph usage still needs display adjudication; Master Chinese 待審 remains unverified, so rejection concerns selected-sense extra-slot identity only. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Publisher 残る family supports remaining/being left, matching Master 残る selected sense. Exact 遺る glyph usage still needs display adjudication; Master Chinese 待審 remains unverified, so rejection concerns selected-sense extra-slot identity only."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "nokoru compared with source のこる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "昔の建物が遺る町です and むかしのたてものがのこるまちです align to old buildings remaining in a town. Raw godan-r/intransitive is retained; no claim of historical preservation status follows. Raw v5r/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to remain; be left\",\"zh-TW\":\"留下；殘留\"}. Remain/be left and 留下殘留 fit. English old buildings remain is close; Chinese 保留 suggests preservation/retention beyond mere remaining. Complete bilingual precision and Master Chinese approval are not claimed."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "昔の建物が遺る町です and むかしのたてものがのこるまちです align to old buildings remaining in a town. Raw godan-r/intransitive is retained; no claim of historical preservation status follows."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: むかしの たてものが のこる まちです。 昔の建物が遺る町です and むかしのたてものがのこるまちです align to old buildings remaining in a town. Raw godan-r/intransitive is retained; no claim of historical preservation status follows."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Remain/be left and 留下殘留 fit. English old buildings remain is close; Chinese 保留 suggests preservation/retention beyond mere remaining. Complete bilingual precision and Master Chinese approval are not claimed."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Remain/be left and 留下殘留 fit. English old buildings remain is close; Chinese 保留 suggests preservation/retention beyond mere remaining. Complete bilingual precision and Master Chinese approval are not claimed."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "昔の建物が遺る町です and むかしのたてものがのこるまちです align to old buildings remaining in a town. Raw godan-r/intransitive is retained; no claim of historical preservation status follows. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/残る-596807",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Publisher 残る family supports remaining/being left, matching Master 残る selected sense. Exact 遺る glyph usage still needs display adjudication; Master Chinese 待審 remains unverified, so rejection concerns selected-sense extra-slot identity only."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V001011 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 昔の建物が遺る町です and むかしのたてものがのこるまちです align to old buildings remaining in a town. Raw godan-r/intransitive is retained; no claim of historical preservation status follows. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000370",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 466,
      "selectionId": "V170S005D000370",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1305990",
      "sourceEntryId": "1305990",
      "japanese": "遣う",
      "kana": "つかう",
      "sourcePosEvidence": [
        "v5u",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "遣う",
        "correctedKana": "",
        "romaji": "tsukau",
        "baseForm": "遣う",
        "meanings": {
          "en": "to use; spend",
          "zh-TW": "使用；花費"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "時間を大切に遣うようにします。",
        "coreExampleKana": "じかんを たいせつに つかうように します。",
        "coreExampleTranslations": {
          "en": "I try to use my time carefully.",
          "zh-TW": "我努力珍惜時間。"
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
      "sourceRef": "Source005:1305990",
      "sourceEntryId": "1305990",
      "japanese": "遣う",
      "kana": "つかう",
      "sourcePosEvidence": [
        "v5u",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000370",
      "sourceId": "N4-SRC-005",
      "entryId": "1305990",
      "japanese": "遣う",
      "kana": "つかう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5u",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000370",
      "romaji": "tsukau",
      "baseForm": "遣う",
      "canonicalHeadword": "遣う",
      "meanings": {
        "en": "to use; spend",
        "zh-TW": "使用；花費"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "時間を大切に遣うようにします。",
      "coreExampleKana": "じかんを たいせつに つかうように します。",
      "coreExampleTranslations": {
        "en": "I try to use my time carefully.",
        "zh-TW": "我努力珍惜時間。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "遣う",
      "kana": "つかう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000124"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000124",
        "japanese": "使う",
        "kana": "つかう",
        "pos": "V1",
        "meanings": {
          "zh-TW": "使用",
          "en": "use"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_DOMAIN_SENSES",
      "masterIds": [
        "V000124"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Publisher 使う family includes employing/spending resources; selected 遣う time expenditure overlaps Master 使う but spelling/sense nuance and broader spending scope need adjudication rather than automatic equivalence. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Publisher 使う family includes employing/spending resources; selected 遣う time expenditure overlaps Master 使う but spelling/sense nuance and broader spending scope need adjudication rather than automatic equivalence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tsukau compared with source つかう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "時間を大切に遣うようにします and じかんをたいせつにつかうようにします align to trying to use time carefully. Raw godan-u/transitive is preserved; neither money expenditure nor a completed achievement is selected. Raw v5u/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to use; spend\",\"zh-TW\":\"使用；花費\"}. Use/spend and 使用/花費 fit time-resource usage. English my infers possessor; Chinese 珍惜 is an idiomatic value emphasis rather than literal spending. Both broadly fit the intention."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "時間を大切に遣うようにします and じかんをたいせつにつかうようにします align to trying to use time carefully. Raw godan-u/transitive is preserved; neither money expenditure nor a completed achievement is selected."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: じかんを たいせつに つかうように します。 時間を大切に遣うようにします and じかんをたいせつにつかうようにします align to trying to use time carefully. Raw godan-u/transitive is preserved; neither money expenditure nor a completed achievement is selected."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Use/spend and 使用/花費 fit time-resource usage. English my infers possessor; Chinese 珍惜 is an idiomatic value emphasis rather than literal spending. Both broadly fit the intention."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Use/spend and 使用/花費 fit time-resource usage. English my infers possessor; Chinese 珍惜 is an idiomatic value emphasis rather than literal spending. Both broadly fit the intention."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "時間を大切に遣うようにします and じかんをたいせつにつかうようにします align to trying to use time carefully. Raw godan-u/transitive is preserved; neither money expenditure nor a completed achievement is selected. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/使う-570808",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Publisher 使う family includes employing/spending resources; selected 遣う time expenditure overlaps Master 使う but spelling/sense nuance and broader spending scope need adjudication rather than automatic equivalence."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000124 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 時間を大切に遣うようにします and じかんをたいせつにつかうようにします align to trying to use time carefully. Raw godan-u/transitive is preserved; neither money expenditure nor a completed achievement is selected. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000371",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 467,
      "selectionId": "V170S005D000371",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1306470",
      "sourceEntryId": "1306470",
      "japanese": "刺す",
      "kana": "さす",
      "sourcePosEvidence": [
        "v5s",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "刺す",
        "correctedKana": "",
        "romaji": "sasu",
        "baseForm": "刺す",
        "meanings": {
          "en": "to pierce; stab",
          "zh-TW": "刺；扎"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "針で布を刺す作業をします。",
        "coreExampleKana": "はりで ぬのを さす さぎょうを します。",
        "coreExampleTranslations": {
          "en": "I do work piercing fabric with a needle.",
          "zh-TW": "我用針穿刺布料。"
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
      "sourceRef": "Source005:1306470",
      "sourceEntryId": "1306470",
      "japanese": "刺す",
      "kana": "さす",
      "sourcePosEvidence": [
        "v5s",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000371",
      "sourceId": "N4-SRC-005",
      "entryId": "1306470",
      "japanese": "刺す",
      "kana": "さす",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5s",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000371",
      "romaji": "sasu",
      "baseForm": "刺す",
      "canonicalHeadword": "刺す",
      "meanings": {
        "en": "to pierce; stab",
        "zh-TW": "刺；扎"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "針で布を刺す作業をします。",
      "coreExampleKana": "はりで ぬのを さす さぎょうを します。",
      "coreExampleTranslations": {
        "en": "I do work piercing fabric with a needle.",
        "zh-TW": "我用針穿刺布料。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "刺す",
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
      "rationale": "刺す/さす pierce/stab is distinct in selected needle sense from Master 差す umbrella use. Related etymological/orthographic families do not eliminate selected action and instrument distinctions. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "刺す/さす pierce/stab is distinct in selected needle sense from Master 差す umbrella use. Related etymological/orthographic families do not eliminate selected action and instrument distinctions."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sasu compared with source さす. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "針で布を刺す作業をします and はりでぬのをさすさぎょうをします align to piercing fabric with a needle. Raw godan-s/transitive stays unchanged; no injury or violent use is selected. Raw v5s/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to pierce; stab\",\"zh-TW\":\"刺；扎\"}. Pierce/stab and 刺/扎 agree in selected fabric action. English do work and Chinese direct action differ in explicit task framing but retain needle and fabric; no sewing outcome is claimed."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "針で布を刺す作業をします and はりでぬのをさすさぎょうをします align to piercing fabric with a needle. Raw godan-s/transitive stays unchanged; no injury or violent use is selected."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: はりで ぬのを さす さぎょうを します。 針で布を刺す作業をします and はりでぬのをさすさぎょうをします align to piercing fabric with a needle. Raw godan-s/transitive stays unchanged; no injury or violent use is selected."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Pierce/stab and 刺/扎 agree in selected fabric action. English do work and Chinese direct action differ in explicit task framing but retain needle and fabric; no sewing outcome is claimed."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Pierce/stab and 刺/扎 agree in selected fabric action. English do work and Chinese direct action differ in explicit task framing but retain needle and fabric; no sewing outcome is claimed."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "針で布を刺す作業をします and はりでぬのをさすさぎょうをします align to piercing fabric with a needle. Raw godan-s/transitive stays unchanged; no injury or violent use is selected. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/刺す-510682",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "刺す/さす pierce/stab is distinct in selected needle sense from Master 差す umbrella use. Related etymological/orthographic families do not eliminate selected action and instrument distinctions."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000297 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 針で布を刺す作業をします and はりでぬのをさすさぎょうをします align to piercing fabric with a needle. Raw godan-s/transitive stays unchanged; no injury or violent use is selected. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000372",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 468,
      "selectionId": "V170S005D000372",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1307320",
      "sourceEntryId": "1307320",
      "japanese": "４日",
      "kana": "よっか",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "４日",
        "correctedKana": "",
        "romaji": "yokka",
        "baseForm": "４日",
        "meanings": {
          "en": "fourth day; four days",
          "zh-TW": "四日；四號"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "４日に会議があります。",
        "coreExampleKana": "よっかに かいぎが あります。",
        "coreExampleTranslations": {
          "en": "There is a meeting on the fourth.",
          "zh-TW": "四號有會議。"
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
      "sourceRef": "Source005:1307320",
      "sourceEntryId": "1307320",
      "japanese": "４日",
      "kana": "よっか",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000372",
      "sourceId": "N4-SRC-005",
      "entryId": "1307320",
      "japanese": "４日",
      "kana": "よっか",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000372",
      "romaji": "yokka",
      "baseForm": "４日",
      "canonicalHeadword": "４日",
      "meanings": {
        "en": "fourth day; four days",
        "zh-TW": "四日；四號"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "４日に会議があります。",
      "coreExampleKana": "よっかに かいぎが あります。",
      "coreExampleTranslations": {
        "en": "There is a meeting on the fourth.",
        "zh-TW": "四號有會議。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "4日",
      "kana": "よっか",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000462"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000462",
        "japanese": "四日",
        "kana": "よっか",
        "pos": "N",
        "meanings": {
          "zh-TW": "四日；四號",
          "en": "four days; fourth day"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000462"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Publisher 四日/よっか supports fourth calendar day and four-day duration, matching Master 四日. Source full-width ４ is preserved; no general digit-normalization rule is introduced. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Publisher 四日/よっか supports fourth calendar day and four-day duration, matching Master 四日. Source full-width ４ is preserved; no general digit-normalization rule is introduced."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yokka compared with source よっか. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "４日に会議があります and よっかにかいぎがあります select a calendar fourth, not four days of meetings. Small っ and one-based day distinction are retained. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"fourth day; four days\",\"zh-TW\":\"四日；四號\"}. Fourth day/four days and 四日/四號 span dictionary scope. Current translations correctly select on the fourth/四號; no month or duration is supplied."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "４日に会議があります and よっかにかいぎがあります select a calendar fourth, not four days of meetings. Small っ and one-based day distinction are retained."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: よっかに かいぎが あります。 ４日に会議があります and よっかにかいぎがあります select a calendar fourth, not four days of meetings. Small っ and one-based day distinction are retained."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Fourth day/four days and 四日/四號 span dictionary scope. Current translations correctly select on the fourth/四號; no month or duration is supplied."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Fourth day/four days and 四日/四號 span dictionary scope. Current translations correctly select on the fourth/四號; no month or duration is supplied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "４日に会議があります and よっかにかいぎがあります select a calendar fourth, not four days of meetings. Small っ and one-based day distinction are retained. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/四日-653588",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Publisher 四日/よっか supports fourth calendar day and four-day duration, matching Master 四日. Source full-width ４ is preserved; no general digit-normalization rule is introduced."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000462 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: ４日に会議があります and よっかにかいぎがあります select a calendar fourth, not four days of meetings. Small っ and one-based day distinction are retained. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000373",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 469,
      "selectionId": "V170S005D000373",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1307500",
      "sourceEntryId": "1307500",
      "japanese": "創まる",
      "kana": "はじまる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "創まる",
        "correctedKana": "",
        "romaji": "hajimaru",
        "baseForm": "創まる",
        "meanings": {
          "en": "to begin (unusual spelling)",
          "zh-TW": "開始（罕見寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "物語が創まる場面です。",
        "coreExampleKana": "ものがたりが はじまる ばめんです。",
        "coreExampleTranslations": {
          "en": "This is where the story begins.",
          "zh-TW": "這是故事開始的場景。"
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
      "sourceRef": "Source005:1307500",
      "sourceEntryId": "1307500",
      "japanese": "創まる",
      "kana": "はじまる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000373",
      "sourceId": "N4-SRC-005",
      "entryId": "1307500",
      "japanese": "創まる",
      "kana": "はじまる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000373",
      "romaji": "hajimaru",
      "baseForm": "創まる",
      "canonicalHeadword": "創まる",
      "meanings": {
        "en": "to begin (unusual spelling)",
        "zh-TW": "開始（罕見寫法）"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "物語が創まる場面です。",
      "coreExampleKana": "ものがたりが はじまる ばめんです。",
      "coreExampleTranslations": {
        "en": "This is where the story begins.",
        "zh-TW": "這是故事開始的場景。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "NONSTANDARD_ORTHOGRAPHY"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "創まる",
      "kana": "はじまる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000226"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000226",
        "japanese": "始まる",
        "kana": "はじまる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "開始",
          "en": "begin; start"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000226"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived lookup for 創まる leads to beginning/start family, matching Master 始まる at selected onset. Exact unusual spelling/display licensing remains limited evidence; preserve NONSTANDARD_ORTHOGRAPHY, not an unattested-source claim. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JMdict-derived lookup for 創まる leads to beginning/start family, matching Master 始まる at selected onset. Exact unusual spelling/display licensing remains limited evidence; preserve NONSTANDARD_ORTHOGRAPHY, not an unattested-source claim."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hajimaru compared with source はじまる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "物語が創まる場面です and ものがたりがはじまるばめんです select a story's beginning. Raw godan-r/intransitive is distinct from transitive 始める; source spelling is retained. Raw v5r/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to begin (unusual spelling)\",\"zh-TW\":\"開始（罕見寫法）\"}. Begin/開始 and both scene translations align. This is where is a natural English scene interpretation; no historical author or actual narrative source is fabricated."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "物語が創まる場面です and ものがたりがはじまるばめんです select a story's beginning. Raw godan-r/intransitive is distinct from transitive 始める; source spelling is retained."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ものがたりが はじまる ばめんです。 物語が創まる場面です and ものがたりがはじまるばめんです select a story's beginning. Raw godan-r/intransitive is distinct from transitive 始める; source spelling is retained."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Begin/開始 and both scene translations align. This is where is a natural English scene interpretation; no historical author or actual narrative source is fabricated."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Begin/開始 and both scene translations align. This is where is a natural English scene interpretation; no historical author or actual narrative source is fabricated."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "物語が創まる場面です and ものがたりがはじまるばめんです select a story's beginning. Raw godan-r/intransitive is distinct from transitive 始める; source spelling is retained. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/創まる",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived lookup for 創まる leads to beginning/start family, matching Master 始まる at selected onset. Exact unusual spelling/display licensing remains limited evidence; preserve NONSTANDARD_ORTHOGRAPHY, not an unattested-source claim."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000226 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 物語が創まる場面です and ものがたりがはじまるばめんです select a story's beginning. Raw godan-r/intransitive is distinct from transitive 始める; source spelling is retained. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: NONSTANDARD_ORTHOGRAPHY. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000374",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 470,
      "selectionId": "V170S005D000374",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1307550",
      "sourceEntryId": "1307550",
      "japanese": "創める",
      "kana": "はじめる",
      "sourcePosEvidence": [
        "aux-v",
        "v1",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "創める",
        "correctedKana": "",
        "romaji": "hajimeru",
        "baseForm": "創める",
        "meanings": {
          "en": "to start (unusual spelling)",
          "zh-TW": "開始；創始（罕見寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "新しい事業を創める計画です。",
        "coreExampleKana": "あたらしい じぎょうを はじめる けいかくです。",
        "coreExampleTranslations": {
          "en": "It is a plan to start a new business.",
          "zh-TW": "這是一項創辦新事業的計畫。"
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
      "sourceRef": "Source005:1307550",
      "sourceEntryId": "1307550",
      "japanese": "創める",
      "kana": "はじめる",
      "sourcePosEvidence": [
        "aux-v",
        "v1",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000374",
      "sourceId": "N4-SRC-005",
      "entryId": "1307550",
      "japanese": "創める",
      "kana": "はじめる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "aux-v",
        "v1",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000374",
      "romaji": "hajimeru",
      "baseForm": "創める",
      "canonicalHeadword": "創める",
      "meanings": {
        "en": "to start (unusual spelling)",
        "zh-TW": "開始；創始（罕見寫法）"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "新しい事業を創める計画です。",
      "coreExampleKana": "あたらしい じぎょうを はじめる けいかくです。",
      "coreExampleTranslations": {
        "en": "It is a plan to start a new business.",
        "zh-TW": "這是一項創辦新事業的計畫。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "NONSTANDARD_ORTHOGRAPHY"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "創める",
      "kana": "はじめる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000158"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000158",
        "japanese": "始める",
        "kana": "はじめる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "開始",
          "en": "begin; start"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000158"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 創める/はじめる family includes establishing a business, matching Master 始める selected start sense. Unusual orthography stays flagged; selected identity does not approve routine display. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JMdict-derived 創める/はじめる family includes establishing a business, matching Master 始める selected start sense. Unusual orthography stays flagged; selected identity does not approve routine display."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hajimeru compared with source はじめる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "新しい事業を創める計画です and あたらしいじぎょうをはじめるけいかくです align to a plan for a new enterprise. Raw aux-v/v1/vt remains; no auxiliary stem construction is illustrated. Raw aux-v/v1/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to start (unusual spelling)\",\"zh-TW\":\"開始；創始（罕見寫法）\"}. Start/開始創始 and both translations agree. A plan is not completed business creation, and Chinese 一項/English it supply natural discourse framing."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "新しい事業を創める計画です and あたらしいじぎょうをはじめるけいかくです align to a plan for a new enterprise. Raw aux-v/v1/vt remains; no auxiliary stem construction is illustrated."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あたらしい じぎょうを はじめる けいかくです。 新しい事業を創める計画です and あたらしいじぎょうをはじめるけいかくです align to a plan for a new enterprise. Raw aux-v/v1/vt remains; no auxiliary stem construction is illustrated."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Start/開始創始 and both translations agree. A plan is not completed business creation, and Chinese 一項/English it supply natural discourse framing."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Start/開始創始 and both translations agree. A plan is not completed business creation, and Chinese 一項/English it supply natural discourse framing."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "新しい事業を創める計画です and あたらしいじぎょうをはじめるけいかくです align to a plan for a new enterprise. Raw aux-v/v1/vt remains; no auxiliary stem construction is illustrated. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/創める",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 創める/はじめる family includes establishing a business, matching Master 始める selected start sense. Unusual orthography stays flagged; selected identity does not approve routine display."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000158 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 新しい事業を創める計画です and あたらしいじぎょうをはじめるけいかくです align to a plan for a new enterprise. Raw aux-v/v1/vt remains; no auxiliary stem construction is illustrated. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: NONSTANDARD_ORTHOGRAPHY. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000375",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 471,
      "selectionId": "V170S005D000375",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1307630",
      "sourceEntryId": "1307630",
      "japanese": "姐",
      "kana": "あね",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "姐",
        "correctedKana": "",
        "romaji": "ane",
        "baseForm": "姐",
        "meanings": {
          "en": "older sister (uncommon character)",
          "zh-TW": "姊姊（罕見字形）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "私の姐は先生です。",
        "coreExampleKana": "わたしの あねは せんせいです。",
        "coreExampleTranslations": {
          "en": "My older sister is a teacher.",
          "zh-TW": "我的姊姊是老師。"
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
      "sourceRef": "Source005:1307630",
      "sourceEntryId": "1307630",
      "japanese": "姐",
      "kana": "あね",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000375",
      "sourceId": "N4-SRC-005",
      "entryId": "1307630",
      "japanese": "姐",
      "kana": "あね",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000375",
      "romaji": "ane",
      "baseForm": "姐",
      "canonicalHeadword": "姐",
      "meanings": {
        "en": "older sister (uncommon character)",
        "zh-TW": "姊姊（罕見字形）"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "私の姐は先生です。",
      "coreExampleKana": "わたしの あねは せんせいです。",
      "coreExampleTranslations": {
        "en": "My older sister is a teacher.",
        "zh-TW": "我的姊姊是老師。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "姐",
      "kana": "あね",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000026"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000026",
        "japanese": "姉",
        "kana": "あね",
        "pos": "N",
        "meanings": {
          "zh-TW": "姊姊（自己的）",
          "en": "older sister; my older sister"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000026"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Publisher 姉 supports own older sister; selected 姐/あね family matches Master 姉. Exact uncommon glyph display and other 姐 readings/registers remain separate editorial evidence, not assumed interchangeable in every context. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Publisher 姉 supports own older sister; selected 姐/あね family matches Master 姉. Exact uncommon glyph display and other 姐 readings/registers remain separate editorial evidence, not assumed interchangeable in every context."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ane compared with source あね. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "私の姐は先生です and わたしのあねはせんせいです align to the speaker's older sister as teacher. Own-family reference is selected, not address to another person's sister or social-title 姐さん. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"older sister (uncommon character)\",\"zh-TW\":\"姊姊（罕見字形）\"}. Older sister/姊姊 and both translations agree. English teacher selects a common 先生 interpretation; no school, age difference or kinship by marriage is specified."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "私の姐は先生です and わたしのあねはせんせいです align to the speaker's older sister as teacher. Own-family reference is selected, not address to another person's sister or social-title 姐さん."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: わたしの あねは せんせいです。 私の姐は先生です and わたしのあねはせんせいです align to the speaker's older sister as teacher. Own-family reference is selected, not address to another person's sister or social-title 姐さん."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Older sister/姊姊 and both translations agree. English teacher selects a common 先生 interpretation; no school, age difference or kinship by marriage is specified."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Older sister/姊姊 and both translations agree. English teacher selects a common 先生 interpretation; no school, age difference or kinship by marriage is specified."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "私の姐は先生です and わたしのあねはせんせいです align to the speaker's older sister as teacher. Own-family reference is selected, not address to another person's sister or social-title 姐さん. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/姉-426247",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Publisher 姉 supports own older sister; selected 姐/あね family matches Master 姉. Exact uncommon glyph display and other 姐 readings/registers remain separate editorial evidence, not assumed interchangeable in every context."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000026 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 私の姐は先生です and わたしのあねはせんせいです align to the speaker's older sister as teacher. Own-family reference is selected, not address to another person's sister or social-title 姐さん. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000376",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 472,
      "selectionId": "V170S005D000376",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1307770",
      "sourceEntryId": "1307770",
      "japanese": "児",
      "kana": "こ",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "児",
        "correctedKana": "",
        "romaji": "ko",
        "baseForm": "児",
        "meanings": {
          "en": "child; infant (compound element)",
          "zh-TW": "兒童；孩子（構詞字）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "児という漢字を練習しました。",
        "coreExampleKana": "じという かんじを れんしゅうしました。",
        "coreExampleTranslations": {
          "en": "I practiced the kanji 児.",
          "zh-TW": "我練習了「児」這個漢字。"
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
      "sourceRef": "Source005:1307770",
      "sourceEntryId": "1307770",
      "japanese": "児",
      "kana": "こ",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000376",
      "sourceId": "N4-SRC-005",
      "entryId": "1307770",
      "japanese": "児",
      "kana": "こ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000376",
      "romaji": "ko",
      "baseForm": "児",
      "canonicalHeadword": "児",
      "meanings": {
        "en": "child; infant (compound element)",
        "zh-TW": "兒童；孩子（構詞字）"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "児という漢字を練習しました。",
      "coreExampleKana": "じという かんじを れんしゅうしました。",
      "coreExampleTranslations": {
        "en": "I practiced the kanji 児.",
        "zh-TW": "我練習了「児」這個漢字。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "児",
      "kana": "こ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000792"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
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
    "masterComparison": {
      "relationship": "RELATED_DOMAIN_SENSES",
      "masterIds": [
        "V000792"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "漢字ペディア explicitly attests independent 児/こ child/infant/own child; it is not inherently limited to a bound compound element. Master 子/こ child overlaps, while orthographic/register/suffix scope and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "INDEPENDENT_NOUN_ATTESTED_CURRENT_CHARACTER_READING_MISMATCH",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "child; infant (こ noun; variant spelling)",
        "zh-TW": "孩子；幼兒（こ 名詞，異體寫法）"
      },
      "coreExampleJapanese": "この児は元気です。",
      "coreExampleKana": "この こは げんきです。",
      "coreExampleTranslations": {
        "en": "This child is energetic.",
        "zh-TW": "這個孩子很有精神。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "漢字ペディア explicitly attests independent 児/こ child/infant/own child; it is not inherently limited to a bound compound element. Master 子/こ child overlaps, while orthographic/register/suffix scope and curriculum remain pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ko compared with source こ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "Current 児という漢字を練習しました and じというかんじをれんしゅうしました mention character practice with じ, not lexical こ. Romaji ko preserves source reading and SOURCE_READING_CONFLICT stays pending. Proposed-only この児は元気です／このこはげんきです illustrates a noun without changing source or current draft. Raw n/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"child; infant (compound element)\",\"zh-TW\":\"兒童；孩子（構詞字）\"}. Current child/infant glosses overstate compound-only status. Propose context-qualified noun/variant glosses and complete bilingual child-is-energetic example. Both original translations fit kanji practice; they do not prove current lexical こ usage or authorize a duplicate slot."
      },
      "japaneseExample": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "Current 児という漢字を練習しました and じというかんじをれんしゅうしました mention character practice with じ, not lexical こ. Romaji ko preserves source reading and SOURCE_READING_CONFLICT stays pending. Proposed-only この児は元気です／このこはげんきです illustrates a noun without changing source or current draft."
      },
      "exampleKana": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: じという かんじを れんしゅうしました。 Current 児という漢字を練習しました and じというかんじをれんしゅうしました mention character practice with じ, not lexical こ. Romaji ko preserves source reading and SOURCE_READING_CONFLICT stays pending. Proposed-only この児は元気です／このこはげんきです illustrates a noun without changing source or current draft."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current child/infant glosses overstate compound-only status. Propose context-qualified noun/variant glosses and complete bilingual child-is-energetic example. Both original translations fit kanji practice; they do not prove current lexical こ usage or authorize a duplicate slot."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current child/infant glosses overstate compound-only status. Propose context-qualified noun/variant glosses and complete bilingual child-is-energetic example. Both original translations fit kanji practice; they do not prove current lexical こ usage or authorize a duplicate slot."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Current 児という漢字を練習しました and じというかんじをれんしゅうしました mention character practice with じ, not lexical こ. Romaji ko preserves source reading and SOURCE_READING_CONFLICT stays pending. Proposed-only この児は元気です／このこはげんきです illustrates a noun without changing source or current draft. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kotoba/0002864800",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-24",
        "summary": "漢字ペディア explicitly attests independent 児/こ child/infant/own child; it is not inherently limited to a bound compound element. Master 子/こ child overlaps, while orthographic/register/suffix scope and curriculum remain pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000792 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: Current 児という漢字を練習しました and じというかんじをれんしゅうしました mention character practice with じ, not lexical こ. Romaji ko preserves source reading and SOURCE_READING_CONFLICT stays pending. Proposed-only この児は元気です／このこはげんきです illustrates a noun without changing source or current draft. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them.",
      "Recheck the unapplied AI proposal against current content before a later amendment.",
      "Dictionary supports independent こ noun, not an inherently bound-only label. Current じ character-practice example and source-reading flag remain unchanged; propose-only replacement does not clear them."
    ]
  },
  {
    "selectionId": "V170S005D000377",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 473,
      "selectionId": "V170S005D000377",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1307850",
      "sourceEntryId": "1307850",
      "japanese": "子ども",
      "kana": "こども",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "子ども",
        "correctedKana": "",
        "romaji": "kodomo",
        "baseForm": "子ども",
        "meanings": {
          "en": "child; children",
          "zh-TW": "小孩；兒童"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "子どもが公園で遊んでいます。",
        "coreExampleKana": "こどもが こうえんで あそんで います。",
        "coreExampleTranslations": {
          "en": "Children are playing in the park.",
          "zh-TW": "孩子們正在公園玩耍。"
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
      "sourceRef": "Source005:1307850",
      "sourceEntryId": "1307850",
      "japanese": "子ども",
      "kana": "こども",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000377",
      "sourceId": "N4-SRC-005",
      "entryId": "1307850",
      "japanese": "子ども",
      "kana": "こども",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000377",
      "romaji": "kodomo",
      "baseForm": "子ども",
      "canonicalHeadword": "子ども",
      "meanings": {
        "en": "child; children",
        "zh-TW": "小孩；兒童"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "子どもが公園で遊んでいます。",
      "coreExampleKana": "こどもが こうえんで あそんで います。",
      "coreExampleTranslations": {
        "en": "Children are playing in the park.",
        "zh-TW": "孩子們正在公園玩耍。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "子ども",
      "kana": "こども",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000111"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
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
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000111"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 子ども/こども child/children matches Master 子供. Mixed spelling is a normal lexical variant; independent curricular slot is not established by the spelling difference. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JMdict-derived 子ども/こども child/children matches Master 子供. Mixed spelling is a normal lexical variant; independent curricular slot is not established by the spelling difference."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kodomo compared with source こども. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "子どもが公園で遊んでいます and こどもがこうえんであそんでいます align to ongoing park play. Raw noun and current display remain unchanged. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"child; children\",\"zh-TW\":\"小孩；兒童\"}. Child/children and 小孩/兒童 fit. Both translations choose plural children/孩子們 although Japanese leaves number unspecified; this is a contextual translation choice, not a count in source evidence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "子どもが公園で遊んでいます and こどもがこうえんであそんでいます align to ongoing park play. Raw noun and current display remain unchanged."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こどもが こうえんで あそんで います。 子どもが公園で遊んでいます and こどもがこうえんであそんでいます align to ongoing park play. Raw noun and current display remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Child/children and 小孩/兒童 fit. Both translations choose plural children/孩子們 although Japanese leaves number unspecified; this is a contextual translation choice, not a count in source evidence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Child/children and 小孩/兒童 fit. Both translations choose plural children/孩子們 although Japanese leaves number unspecified; this is a contextual translation choice, not a count in source evidence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "子どもが公園で遊んでいます and こどもがこうえんであそんでいます align to ongoing park play. Raw noun and current display remain unchanged. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/子ども",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 子ども/こども child/children matches Master 子供. Mixed spelling is a normal lexical variant; independent curricular slot is not established by the spelling difference."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000111 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 子どもが公園で遊んでいます and こどもがこうえんであそんでいます align to ongoing park play. Raw noun and current display remain unchanged. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000378",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 474,
      "selectionId": "V170S005D000378",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1308080",
      "sourceEntryId": "1308080",
      "japanese": "市",
      "kana": "いち",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "市",
        "correctedKana": "",
        "romaji": "ichi",
        "baseForm": "市",
        "meanings": {
          "en": "market; fair",
          "zh-TW": "市場；市集"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "毎月ここで市が開かれます。",
        "coreExampleKana": "まいつき ここで いちが ひらかれます。",
        "coreExampleTranslations": {
          "en": "A market is held here every month.",
          "zh-TW": "這裡每個月都舉辦市集。"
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
      "sourceRef": "Source005:1308080",
      "sourceEntryId": "1308080",
      "japanese": "市",
      "kana": "いち",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000378",
      "sourceId": "N4-SRC-005",
      "entryId": "1308080",
      "japanese": "市",
      "kana": "いち",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000378",
      "romaji": "ichi",
      "baseForm": "市",
      "canonicalHeadword": "市",
      "meanings": {
        "en": "market; fair",
        "zh-TW": "市場；市集"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "毎月ここで市が開かれます。",
      "coreExampleKana": "まいつき ここで いちが ひらかれます。",
      "coreExampleTranslations": {
        "en": "A market is held here every month.",
        "zh-TW": "這裡每個月都舉辦市集。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "市",
      "kana": "いち",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000518"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000518",
        "japanese": "一",
        "kana": "いち",
        "pos": "N",
        "meanings": {
          "zh-TW": "一；一個",
          "en": "one"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000518"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 市/いち means market/fair, distinct from Master 一 one. Separate 市/し city reading is not automatically substituted; market-register/curriculum choice remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "Inspected JMdict-derived 市/いち means market/fair, distinct from Master 一 one. Separate 市/し city reading is not automatically substituted; market-register/curriculum choice remains pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ichi compared with source いち. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "毎月ここで市が開かれます and まいつきここでいちがひらかれます align to a monthly market being held. Passive 開かれる and location ここで are retained; no specific market exists in source evidence. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"market; fair\",\"zh-TW\":\"市場；市集\"}. Market/fair and 市場/市集 plus both monthly-held translations agree. No duration, goods, organizer or real event schedule is asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "毎月ここで市が開かれます and まいつきここでいちがひらかれます align to a monthly market being held. Passive 開かれる and location ここで are retained; no specific market exists in source evidence."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: まいつき ここで いちが ひらかれます。 毎月ここで市が開かれます and まいつきここでいちがひらかれます align to a monthly market being held. Passive 開かれる and location ここで are retained; no specific market exists in source evidence."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Market/fair and 市場/市集 plus both monthly-held translations agree. No duration, goods, organizer or real event schedule is asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Market/fair and 市場/市集 plus both monthly-held translations agree. No duration, goods, organizer or real event schedule is asserted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "毎月ここで市が開かれます and まいつきここでいちがひらかれます align to a monthly market being held. Passive 開かれる and location ここで are retained; no specific market exists in source evidence. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/市",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 市/いち means market/fair, distinct from Master 一 one. Separate 市/し city reading is not automatically substituted; market-register/curriculum choice remains pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000518 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 毎月ここで市が開かれます and まいつきここでいちがひらかれます align to a monthly market being held. Passive 開かれる and location ここで are retained; no specific market exists in source evidence. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000379",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 475,
      "selectionId": "V170S005D000379",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1309260",
      "sourceEntryId": "1309260",
      "japanese": "思いだす",
      "kana": "おもいだす",
      "sourcePosEvidence": [
        "v5s",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "思いだす",
        "correctedKana": "",
        "romaji": "omoidasu",
        "baseForm": "思いだす",
        "meanings": {
          "en": "to remember; recall",
          "zh-TW": "想起；回憶"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "昔の友達を思いだすことがあります。",
        "coreExampleKana": "むかしの ともだちを おもいだすことが あります。",
        "coreExampleTranslations": {
          "en": "I sometimes remember old friends.",
          "zh-TW": "我有時會想起老朋友。"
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
      "sourceRef": "Source005:1309260",
      "sourceEntryId": "1309260",
      "japanese": "思いだす",
      "kana": "おもいだす",
      "sourcePosEvidence": [
        "v5s",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000379",
      "sourceId": "N4-SRC-005",
      "entryId": "1309260",
      "japanese": "思いだす",
      "kana": "おもいだす",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5s",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000379",
      "romaji": "omoidasu",
      "baseForm": "思いだす",
      "canonicalHeadword": "思いだす",
      "meanings": {
        "en": "to remember; recall",
        "zh-TW": "想起；回憶"
      },
      "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
      "coreExampleJapanese": "昔の友達を思いだすことがあります。",
      "coreExampleKana": "むかしの ともだちを おもいだすことが あります。",
      "coreExampleTranslations": {
        "en": "I sometimes remember old friends.",
        "zh-TW": "我有時會想起老朋友。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "思いだす",
      "kana": "おもいだす",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000696"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000696",
        "japanese": "思い出す",
        "kana": "おもいだす",
        "pos": "V1",
        "meanings": {
          "zh-TW": "想起；回想",
          "en": "remember; recall"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000696"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected JMdict-derived 思いだす/おもいだす recall/remember matches Master 思い出す. Mixed kana/kanji spelling does not create an additional lexical sense or a new compound-verb morphology rule. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected JMdict-derived 思いだす/おもいだす recall/remember matches Master 思い出す. Mixed kana/kanji spelling does not create an additional lexical sense or a new compound-verb morphology rule."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "omoidasu compared with source おもいだす. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "昔の友達を思いだすことがあります and むかしのともだちをおもいだすことがあります align to sometimes recalling old friends. Raw godan-s/transitive stays unchanged; memory is occasional, not an intentional request. Raw v5s/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to remember; recall\",\"zh-TW\":\"想起；回憶\"}. Remember/recall and 想起/回憶 plus both translations agree. Friends plural and speaker are contextual inferences; old describes earlier acquaintance, not necessarily elderly people."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "昔の友達を思いだすことがあります and むかしのともだちをおもいだすことがあります align to sometimes recalling old friends. Raw godan-s/transitive stays unchanged; memory is occasional, not an intentional request."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: むかしの ともだちを おもいだすことが あります。 昔の友達を思いだすことがあります and むかしのともだちをおもいだすことがあります align to sometimes recalling old friends. Raw godan-s/transitive stays unchanged; memory is occasional, not an intentional request."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Remember/recall and 想起/回憶 plus both translations agree. Friends plural and speaker are contextual inferences; old describes earlier acquaintance, not necessarily elderly people."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Remember/recall and 想起/回憶 plus both translations agree. Friends plural and speaker are contextual inferences; old describes earlier acquaintance, not necessarily elderly people."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "昔の友達を思いだすことがあります and むかしのともだちをおもいだすことがあります align to sometimes recalling old friends. Raw godan-s/transitive stays unchanged; memory is occasional, not an intentional request. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/思いだす",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JMdict-derived 思いだす/おもいだす recall/remember matches Master 思い出す. Mixed kana/kanji spelling does not create an additional lexical sense or a new compound-verb morphology rule."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
        "summary": "Current V000696 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 昔の友達を思いだすことがあります and むかしのともだちをおもいだすことがあります align to sometimes recalling old friends. Raw godan-s/transitive stays unchanged; memory is occasional, not an intentional request. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  }
];
