'use strict';
// Authored batch-12 GPT-6 AI recommendations, not editorial decisions. Sources and pending flags remain intact.
module.exports = [
  {
    "selectionId": "V170S005D000180",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 276,
      "selectionId": "V170S005D000180",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1208840",
      "sourceEntryId": "1208840",
      "japanese": "且つ",
      "kana": "かつ",
      "sourcePosEvidence": [
        "adv",
        "conj"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "且つ",
        "correctedKana": "",
        "romaji": "katsu",
        "baseForm": "且つ",
        "meanings": {
          "en": "and; moreover",
          "zh-TW": "而且；並且"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この方法は簡単で且つ便利です。",
        "coreExampleKana": "この ほうほうは かんたんで かつ べんりです。",
        "coreExampleTranslations": {
          "en": "This method is simple and convenient.",
          "zh-TW": "這個方法簡單而且方便。"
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
      "sourceRef": "Source005:1208840",
      "sourceEntryId": "1208840",
      "japanese": "且つ",
      "kana": "かつ",
      "sourcePosEvidence": [
        "adv",
        "conj"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000180",
      "sourceId": "N4-SRC-005",
      "entryId": "1208840",
      "japanese": "且つ",
      "kana": "かつ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv",
        "conj"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000180",
      "romaji": "katsu",
      "baseForm": "且つ",
      "canonicalHeadword": "且つ",
      "meanings": {
        "en": "and; moreover",
        "zh-TW": "而且；並且"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "この方法は簡単で且つ便利です。",
      "coreExampleKana": "この ほうほうは かんたんで かつ べんりです。",
      "coreExampleTranslations": {
        "en": "This method is simple and convenient.",
        "zh-TW": "這個方法簡單而且方便。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "且つ",
      "kana": "かつ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000722"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000722",
        "japanese": "勝つ",
        "kana": "かつ",
        "pos": "V1",
        "meanings": {
          "zh-TW": "獲勝",
          "en": "win"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000722"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "且つ/かつ separately marks addition or concurrent actions; Master 勝つ is the winning verb. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "且つ/かつ separately marks addition or concurrent actions; Master 勝つ is the winning verb."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "katsu compared with source かつ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この方法は簡単で且つ便利です coordinates two na-adjective predicates in a somewhat written register. Full このほうほうはかんたんでかつべんりです aligns. Curriculum/register placement remains pending. Raw adv/conj evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"and; moreover\",\"zh-TW\":\"而且；並且\"}. Both translations preserve simple and convenient; they need not add an English moreover to be coherent. Source adv/conj alternatives remain raw evidence, not controlled decisions."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この方法は簡単で且つ便利です coordinates two na-adjective predicates in a somewhat written register. Full このほうほうはかんたんでかつべんりです aligns. Curriculum/register placement remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この ほうほうは かんたんで かつ べんりです。 この方法は簡単で且つ便利です coordinates two na-adjective predicates in a somewhat written register. Full このほうほうはかんたんでかつべんりです aligns. Curriculum/register placement remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve simple and convenient; they need not add an English moreover to be coherent. Source adv/conj alternatives remain raw evidence, not controlled decisions."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve simple and convenient; they need not add an English moreover to be coherent. Source adv/conj alternatives remain raw evidence, not controlled decisions."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この方法は簡単で且つ便利です coordinates two na-adjective predicates in a somewhat written register. Full このほうほうはかんたんでかつべんりです aligns. Curriculum/register placement remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%B8%94%E3%81%A4-464062",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "且つ/かつ separately marks addition or concurrent actions; Master 勝つ is the winning verb."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000722 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この方法は簡単で且つ便利です coordinates two na-adjective predicates in a somewhat written register. Full このほうほうはかんたんでかつべんりです aligns. Curriculum/register placement remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000181",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 277,
      "selectionId": "V170S005D000181",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1208910",
      "sourceEntryId": "1208910",
      "japanese": "鞄",
      "kana": "かばん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "鞄",
        "correctedKana": "",
        "romaji": "kaban",
        "baseForm": "鞄",
        "meanings": {
          "en": "bag; briefcase",
          "zh-TW": "包包；書包"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "鞄に本を入れました。",
        "coreExampleKana": "かばんに ほんを いれました。",
        "coreExampleTranslations": {
          "en": "I put a book in my bag.",
          "zh-TW": "我把書放進包包。"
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
      "sourceRef": "Source005:1208910",
      "sourceEntryId": "1208910",
      "japanese": "鞄",
      "kana": "かばん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000181",
      "sourceId": "N4-SRC-005",
      "entryId": "1208910",
      "japanese": "鞄",
      "kana": "かばん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000181",
      "romaji": "kaban",
      "baseForm": "鞄",
      "canonicalHeadword": "鞄",
      "meanings": {
        "en": "bag; briefcase",
        "zh-TW": "包包；書包"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "鞄に本を入れました。",
      "coreExampleKana": "かばんに ほんを いれました。",
      "coreExampleTranslations": {
        "en": "I put a book in my bag.",
        "zh-TW": "我把書放進包包。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "鞄",
      "kana": "かばん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000541"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000541",
        "japanese": "かばん",
        "kana": "かばん",
        "pos": "N",
        "meanings": {
          "zh-TW": "包；書包",
          "en": "bag"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000541"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "鞄/かばん denotes a portable bag, the same selected sense as Master かばん. Its kanji is not an extra lexical identity. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "鞄/かばん denotes a portable bag, the same selected sense as Master かばん. Its kanji is not an extra lexical identity."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaban compared with source かばん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "鞄に本を入れました uses bag as the destination of putting a book. Full かばんにほんをいれました aligns; the source glyph remains preserved. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"bag; briefcase\",\"zh-TW\":\"包包；書包\"}. Both translations convey a book put into a bag, with first-person and possessive details inferred from omitted context rather than dictionary-certified."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "鞄に本を入れました uses bag as the destination of putting a book. Full かばんにほんをいれました aligns; the source glyph remains preserved."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かばんに ほんを いれました。 鞄に本を入れました uses bag as the destination of putting a book. Full かばんにほんをいれました aligns; the source glyph remains preserved."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations convey a book put into a bag, with first-person and possessive details inferred from omitted context rather than dictionary-certified."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations convey a book put into a bag, with first-person and possessive details inferred from omitted context rather than dictionary-certified."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "鞄に本を入れました uses bag as the destination of putting a book. Full かばんにほんをいれました aligns; the source glyph remains preserved. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%9E%84-465636",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "鞄/かばん denotes a portable bag, the same selected sense as Master かばん. Its kanji is not an extra lexical identity."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000541 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 鞄に本を入れました uses bag as the destination of putting a book. Full かばんにほんをいれました aligns; the source glyph remains preserved. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000182",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 278,
      "selectionId": "V170S005D000182",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1209240",
      "sourceEntryId": "1209240",
      "japanese": "咬む",
      "kana": "かむ",
      "sourcePosEvidence": [
        "v5m",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "咬む",
        "correctedKana": "",
        "romaji": "kamu",
        "baseForm": "咬む",
        "meanings": {
          "en": "to bite; chew",
          "zh-TW": "咬；咀嚼"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "食べ物をよく咬むことが大切です。",
        "coreExampleKana": "たべものを よく かむことが たいせつです。",
        "coreExampleTranslations": {
          "en": "It is important to chew food well.",
          "zh-TW": "充分咀嚼食物很重要。"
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
      "sourceRef": "Source005:1209240",
      "sourceEntryId": "1209240",
      "japanese": "咬む",
      "kana": "かむ",
      "sourcePosEvidence": [
        "v5m",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000182",
      "sourceId": "N4-SRC-005",
      "entryId": "1209240",
      "japanese": "咬む",
      "kana": "かむ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5m",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000182",
      "romaji": "kamu",
      "baseForm": "咬む",
      "canonicalHeadword": "咬む",
      "meanings": {
        "en": "to bite; chew",
        "zh-TW": "咬；咀嚼"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "食べ物をよく咬むことが大切です。",
      "coreExampleKana": "たべものを よく かむことが たいせつです。",
      "coreExampleTranslations": {
        "en": "It is important to chew food well.",
        "zh-TW": "充分咀嚼食物很重要。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "咬む",
      "kana": "かむ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000731"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000731",
        "japanese": "噛む",
        "kana": "かむ",
        "pos": "V1",
        "meanings": {
          "zh-TW": "咬；咀嚼",
          "en": "bite; chew"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000731"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "噛む／咬む／嚼む attests chewing/biting. The selected food-chewing sense overlaps Master 噛む/かむ. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "噛む／咬む／嚼む attests chewing/biting. The selected food-chewing sense overlaps Master 噛む/かむ."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kamu compared with source かむ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "食べ物をよく咬むことが大切です uses transitive chewing nominalized by こと. たべものをよくかむことがたいせつです aligns in full; spelling nuance does not require another selected-sense slot. Raw v5m/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to bite; chew\",\"zh-TW\":\"咬；咀嚼\"}. Both translations preserve importance and thorough chewing without adding a named subject."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "食べ物をよく咬むことが大切です uses transitive chewing nominalized by こと. たべものをよくかむことがたいせつです aligns in full; spelling nuance does not require another selected-sense slot."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: たべものを よく かむことが たいせつです。 食べ物をよく咬むことが大切です uses transitive chewing nominalized by こと. たべものをよくかむことがたいせつです aligns in full; spelling nuance does not require another selected-sense slot."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve importance and thorough chewing without adding a named subject."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve importance and thorough chewing without adding a named subject."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "食べ物をよく咬むことが大切です uses transitive chewing nominalized by こと. たべものをよくかむことがたいせつです aligns in full; spelling nuance does not require another selected-sense slot. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%99%9B%E3%82%80-466684",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "噛む／咬む／嚼む attests chewing/biting. The selected food-chewing sense overlaps Master 噛む/かむ."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000731 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 食べ物をよく咬むことが大切です uses transitive chewing nominalized by こと. たべものをよくかむことがたいせつです aligns in full; spelling nuance does not require another selected-sense slot. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000183",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 279,
      "selectionId": "V170S005D000183",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1212010",
      "sourceEntryId": "1212010",
      "japanese": "干る",
      "kana": "ひる",
      "sourcePosEvidence": [
        "v1",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "干る",
        "correctedKana": "",
        "romaji": "hiru",
        "baseForm": "干る",
        "meanings": {
          "en": "to dry; become dry",
          "zh-TW": "乾燥；晾乾"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "洗濯物が干るまで待ちます。",
        "coreExampleKana": "せんたくものが ひるまで まちます。",
        "coreExampleTranslations": {
          "en": "I wait until the laundry dries.",
          "zh-TW": "我等衣服晾乾。"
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
      "sourceRef": "Source005:1212010",
      "sourceEntryId": "1212010",
      "japanese": "干る",
      "kana": "ひる",
      "sourcePosEvidence": [
        "v1",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000183",
      "sourceId": "N4-SRC-005",
      "entryId": "1212010",
      "japanese": "干る",
      "kana": "ひる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000183",
      "romaji": "hiru",
      "baseForm": "干る",
      "canonicalHeadword": "干る",
      "meanings": {
        "en": "to dry; become dry",
        "zh-TW": "乾燥；晾乾"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "洗濯物が干るまで待ちます。",
      "coreExampleKana": "せんたくものが ひるまで まちます。",
      "coreExampleTranslations": {
        "en": "I wait until the laundry dries.",
        "zh-TW": "我等衣服晾乾。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "干る",
      "kana": "ひる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000105"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000105",
        "japanese": "昼",
        "kana": "ひる",
        "pos": "N",
        "meanings": {
          "zh-TW": "白天；中午",
          "en": "daytime; noon"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000105"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "干る/ひる is an attested intransitive drying/receding verb with 上一段 classification; Master 昼/ひる is daytime. Master 乾く overlaps drying, while 干す is transitive airing/drying. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "干る/ひる is an attested intransitive drying/receding verb with 上一段 classification; Master 昼/ひる is daytime. Master 乾く overlaps drying, while 干す is transitive airing/drying."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hiru compared with source ひる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "洗濯物が干るまで待ちます is interpretable with this attested verb, but its present teaching/register suitability relative to modern 乾く/干す requires review. せんたくものがひるまでまちます aligns; do not infer a productive conjugation rule from dictionary labels. Raw v1/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to dry; become dry\",\"zh-TW\":\"乾燥；晾乾\"}. The translations describe waiting for laundry to dry; Chinese 晾乾 can imply airing, whereas Japanese supplies no agent drying it. Retain content and defer sense/POS/example selection."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "洗濯物が干るまで待ちます is interpretable with this attested verb, but its present teaching/register suitability relative to modern 乾く/干す requires review. せんたくものがひるまでまちます aligns; do not infer a productive conjugation rule from dictionary labels."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: せんたくものが ひるまで まちます。 洗濯物が干るまで待ちます is interpretable with this attested verb, but its present teaching/register suitability relative to modern 乾く/干す requires review. せんたくものがひるまでまちます aligns; do not infer a productive conjugation rule from dictionary labels."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The translations describe waiting for laundry to dry; Chinese 晾乾 can imply airing, whereas Japanese supplies no agent drying it. Retain content and defer sense/POS/example selection."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The translations describe waiting for laundry to dry; Chinese 晾乾 can imply airing, whereas Japanese supplies no agent drying it. Retain content and defer sense/POS/example selection."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "洗濯物が干るまで待ちます is interpretable with this attested verb, but its present teaching/register suitability relative to modern 乾く/干す requires review. せんたくものがひるまでまちます aligns; do not infer a productive conjugation rule from dictionary labels. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%B9%B2%E3%82%8B-614125",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "干る/ひる is an attested intransitive drying/receding verb with 上一段 classification; Master 昼/ひる is daytime. Master 乾く overlaps drying, while 干す is transitive airing/drying."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000105 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 洗濯物が干るまで待ちます is interpretable with this attested verb, but its present teaching/register suitability relative to modern 乾く/干す requires review. せんたくものがひるまでまちます aligns; do not infer a productive conjugation rule from dictionary labels. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000736",
          "japanese": "乾く",
          "kana": "かわく",
          "pos": "V1",
          "meanings": {
            "zh-TW": "變乾",
            "en": "dry"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 乾く covers becoming dry, semantically related to intransitive 干る. Archaic/register and selected example teaching decisions remain pending.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      },
      {
        "masterSnapshot": {
          "id": "V001387",
          "japanese": "干す",
          "kana": "ほす",
          "pos": "V1",
          "meanings": {
            "zh-TW": "晾乾；曬乾；晾曬",
            "en": "to dry; air"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 干す is transitive drying/airing, whereas source 干る is intransitive. Laundry context does not authorize collapsing their argument structures or lexemes.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000184",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 280,
      "selectionId": "V170S005D000184",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1212110",
      "sourceEntryId": "1212110",
      "japanese": "幹事",
      "kana": "かんじ",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "幹事",
        "correctedKana": "",
        "romaji": "kanji",
        "baseForm": "幹事",
        "meanings": {
          "en": "organizer; coordinator",
          "zh-TW": "幹事；召集人"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "会議の幹事に連絡しました。",
        "coreExampleKana": "かいぎの かんじに れんらくしました。",
        "coreExampleTranslations": {
          "en": "I contacted the meeting organizer.",
          "zh-TW": "我聯絡了會議幹事。"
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
      "sourceRef": "Source005:1212110",
      "sourceEntryId": "1212110",
      "japanese": "幹事",
      "kana": "かんじ",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000184",
      "sourceId": "N4-SRC-005",
      "entryId": "1212110",
      "japanese": "幹事",
      "kana": "かんじ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000184",
      "romaji": "kanji",
      "baseForm": "幹事",
      "canonicalHeadword": "幹事",
      "meanings": {
        "en": "organizer; coordinator",
        "zh-TW": "幹事；召集人"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "会議の幹事に連絡しました。",
      "coreExampleKana": "かいぎの かんじに れんらくしました。",
      "coreExampleTranslations": {
        "en": "I contacted the meeting organizer.",
        "zh-TW": "我聯絡了會議幹事。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "幹事",
      "kana": "かんじ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000329"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000329",
        "japanese": "漢字",
        "kana": "かんじ",
        "pos": "N",
        "meanings": {
          "zh-TW": "漢字",
          "en": "kanji; Chinese character"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000329"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "広辞典 defines 幹事/かんじ as an administrative officer or organizer, distinct from Master 漢字. The inspected noun evidence does not independently establish the source vi/vs alternatives. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "広辞典 defines 幹事/かんじ as an administrative officer or organizer, distinct from Master 漢字. The inspected noun evidence does not independently establish the source vi/vs alternatives."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kanji compared with source かんじ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "会議の幹事に連絡しました uses a person-role noun; かいぎのかんじにれんらくしました aligns. Preserve raw n/vi/vs and leave controlled POS null, pending source/POS adjudication. Raw n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"organizer; coordinator\",\"zh-TW\":\"幹事；召集人\"}. Meeting organizer and 會議幹事 are coherent for the supplied contact event; no actual human coordinator or reviewer is identified."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "会議の幹事に連絡しました uses a person-role noun; かいぎのかんじにれんらくしました aligns. Preserve raw n/vi/vs and leave controlled POS null, pending source/POS adjudication."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かいぎの かんじに れんらくしました。 会議の幹事に連絡しました uses a person-role noun; かいぎのかんじにれんらくしました aligns. Preserve raw n/vi/vs and leave controlled POS null, pending source/POS adjudication."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Meeting organizer and 會議幹事 are coherent for the supplied contact event; no actual human coordinator or reviewer is identified."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Meeting organizer and 會議幹事 are coherent for the supplied contact event; no actual human coordinator or reviewer is identified."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "会議の幹事に連絡しました uses a person-role noun; かいぎのかんじにれんらくしました aligns. Preserve raw n/vi/vs and leave controlled POS null, pending source/POS adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://imidas.jp/kojiten/detail/W-06-2-165-06.html",
        "dictionary": "広辞典（集英社 imidas）",
        "verifiedOn": "2026-10-24",
        "summary": "広辞典 defines 幹事/かんじ as an administrative officer or organizer, distinct from Master 漢字. The inspected noun evidence does not independently establish the source vi/vs alternatives."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000329 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 会議の幹事に連絡しました uses a person-role noun; かいぎのかんじにれんらくしました aligns. Preserve raw n/vi/vs and leave controlled POS null, pending source/POS adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000185",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 281,
      "selectionId": "V170S005D000185",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1212250",
      "sourceEntryId": "1212250",
      "japanese": "感じ",
      "kana": "かんじ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "感じ",
        "correctedKana": "",
        "romaji": "kanji",
        "baseForm": "感じ",
        "meanings": {
          "en": "feeling; impression",
          "zh-TW": "感覺；印象"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この店はいい感じです。",
        "coreExampleKana": "この みせは いい かんじです。",
        "coreExampleTranslations": {
          "en": "This shop has a nice atmosphere.",
          "zh-TW": "這家店的氣氛不錯。"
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
      "sourceRef": "Source005:1212250",
      "sourceEntryId": "1212250",
      "japanese": "感じ",
      "kana": "かんじ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000185",
      "sourceId": "N4-SRC-005",
      "entryId": "1212250",
      "japanese": "感じ",
      "kana": "かんじ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000185",
      "romaji": "kanji",
      "baseForm": "感じ",
      "canonicalHeadword": "感じ",
      "meanings": {
        "en": "feeling; impression",
        "zh-TW": "感覺；印象"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "この店はいい感じです。",
      "coreExampleKana": "この みせは いい かんじです。",
      "coreExampleTranslations": {
        "en": "This shop has a nice atmosphere.",
        "zh-TW": "這家店的氣氛不錯。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "感じ",
      "kana": "かんじ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000329"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000329",
        "japanese": "漢字",
        "kana": "かんじ",
        "pos": "N",
        "meanings": {
          "zh-TW": "漢字",
          "en": "kanji; Chinese character"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000329"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "感じ covers sensation, impression and characteristic atmosphere. Master 漢字/かんじ denotes written characters. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "感じ covers sensation, impression and characteristic atmosphere. Master 漢字/かんじ denotes written characters."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kanji compared with source かんじ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この店はいい感じです selects a favorable impression/atmosphere and uses noun predicate construction. このみせはいいかんじです aligns; colloquial scope and curriculum remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"feeling; impression\",\"zh-TW\":\"感覺；印象\"}. Nice atmosphere and 氣氛不錯 plausibly interpret the shop's favorable feel. The Japanese could refer to a broader impression, so translations remain contextual AI judgments."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この店はいい感じです selects a favorable impression/atmosphere and uses noun predicate construction. このみせはいいかんじです aligns; colloquial scope and curriculum remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この みせは いい かんじです。 この店はいい感じです selects a favorable impression/atmosphere and uses noun predicate construction. このみせはいいかんじです aligns; colloquial scope and curriculum remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Nice atmosphere and 氣氛不錯 plausibly interpret the shop's favorable feel. The Japanese could refer to a broader impression, so translations remain contextual AI judgments."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Nice atmosphere and 氣氛不錯 plausibly interpret the shop's favorable feel. The Japanese could refer to a broader impression, so translations remain contextual AI judgments."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この店はいい感じです selects a favorable impression/atmosphere and uses noun predicate construction. このみせはいいかんじです aligns; colloquial scope and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%84%9F%E3%81%98-469956",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "感じ covers sensation, impression and characteristic atmosphere. Master 漢字/かんじ denotes written characters."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000329 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この店はいい感じです selects a favorable impression/atmosphere and uses noun predicate construction. このみせはいいかんじです aligns; colloquial scope and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000186",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 282,
      "selectionId": "V170S005D000186",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1212490",
      "sourceEntryId": "1212490",
      "japanese": "感嘆",
      "kana": "かんたん",
      "sourcePosEvidence": [
        "adj-no",
        "n",
        "vi",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "感嘆",
        "correctedKana": "",
        "romaji": "kantan",
        "baseForm": "感嘆",
        "meanings": {
          "en": "admiration; exclamation",
          "zh-TW": "感嘆；讚嘆"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "美しい景色に感嘆しました。",
        "coreExampleKana": "うつくしい けしきに かんたんしました。",
        "coreExampleTranslations": {
          "en": "I marveled at the beautiful scenery.",
          "zh-TW": "我對美麗的風景感到讚嘆。"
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
      "sourceRef": "Source005:1212490",
      "sourceEntryId": "1212490",
      "japanese": "感嘆",
      "kana": "かんたん",
      "sourcePosEvidence": [
        "adj-no",
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000186",
      "sourceId": "N4-SRC-005",
      "entryId": "1212490",
      "japanese": "感嘆",
      "kana": "かんたん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000186",
      "romaji": "kantan",
      "baseForm": "感嘆",
      "canonicalHeadword": "感嘆",
      "meanings": {
        "en": "admiration; exclamation",
        "zh-TW": "感嘆；讚嘆"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "美しい景色に感嘆しました。",
      "coreExampleKana": "うつくしい けしきに かんたんしました。",
      "coreExampleTranslations": {
        "en": "I marveled at the beautiful scenery.",
        "zh-TW": "我對美麗的風景感到讚嘆。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "感嘆",
      "kana": "かんたん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000742"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000742",
        "japanese": "簡単",
        "kana": "かんたん",
        "pos": "A-na",
        "meanings": {
          "zh-TW": "簡單；容易",
          "en": "simple; easy"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000742"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "感嘆/かんたん denotes admiration or marveling with noun/suru usage, distinct from Master 簡単 simple/easy. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "感嘆/かんたん denotes admiration or marveling with noun/suru usage, distinct from Master 簡単 simple/easy."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kantan compared with source かんたん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "美しい景色に感嘆しました uses に plus admiration suru. Full うつくしいけしきにかんたんしました aligns. Register and curriculum placement remain pending. Raw adj-no/n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"admiration; exclamation\",\"zh-TW\":\"感嘆；讚嘆\"}. Marveled and 讚嘆 preserve admiration for beautiful scenery. The English/Chinese first-person subject is inferred from an omitted Japanese subject."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "美しい景色に感嘆しました uses に plus admiration suru. Full うつくしいけしきにかんたんしました aligns. Register and curriculum placement remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: うつくしい けしきに かんたんしました。 美しい景色に感嘆しました uses に plus admiration suru. Full うつくしいけしきにかんたんしました aligns. Register and curriculum placement remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Marveled and 讚嘆 preserve admiration for beautiful scenery. The English/Chinese first-person subject is inferred from an omitted Japanese subject."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Marveled and 讚嘆 preserve admiration for beautiful scenery. The English/Chinese first-person subject is inferred from an omitted Japanese subject."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "美しい景色に感嘆しました uses に plus admiration suru. Full うつくしいけしきにかんたんしました aligns. Register and curriculum placement remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%84%9F%E5%98%86-470762",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "感嘆/かんたん denotes admiration or marveling with noun/suru usage, distinct from Master 簡単 simple/easy."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000742 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 美しい景色に感嘆しました uses に plus admiration suru. Full うつくしいけしきにかんたんしました aligns. Register and curriculum placement remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000187",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 283,
      "selectionId": "V170S005D000187",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1213770",
      "sourceEntryId": "1213770",
      "japanese": "看る",
      "kana": "みる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "看る",
        "correctedKana": "",
        "romaji": "miru",
        "baseForm": "看る",
        "meanings": {
          "en": "to watch over; examine",
          "zh-TW": "照看；診察"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "医師が患者を看る仕事は大切です。",
        "coreExampleKana": "いしが かんじゃを みる しごとは たいせつです。",
        "coreExampleTranslations": {
          "en": "The work of caring for patients is important.",
          "zh-TW": "醫師照看病人的工作很重要。"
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
      "sourceRef": "Source005:1213770",
      "sourceEntryId": "1213770",
      "japanese": "看る",
      "kana": "みる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000187",
      "sourceId": "N4-SRC-005",
      "entryId": "1213770",
      "japanese": "看る",
      "kana": "みる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000187",
      "romaji": "miru",
      "baseForm": "看る",
      "canonicalHeadword": "看る",
      "meanings": {
        "en": "to watch over; examine",
        "zh-TW": "照看；診察"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "医師が患者を看る仕事は大切です。",
      "coreExampleKana": "いしが かんじゃを みる しごとは たいせつです。",
      "coreExampleTranslations": {
        "en": "The work of caring for patients is important.",
        "zh-TW": "醫師照看病人的工作很重要。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "看る",
      "kana": "みる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000002"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000002",
        "japanese": "見る",
        "kana": "みる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "看",
          "en": "see; watch"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_POLYSEMOUS_SENSES",
      "masterIds": [
        "V000002"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "見る explicitly permits 看る for looking after or handling and distinguishes 診る diagnosis in another sense. Current Master 見る selects see/watch; caring/examination boundaries need sense-family adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "coreExampleTranslations": {
        "en": "The work of doctors caring for patients is important.",
        "zh-TW": "醫師照看病人的工作很重要。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "見る explicitly permits 看る for looking after or handling and distinguishes 診る diagnosis in another sense. Current Master 見る selects see/watch; caring/examination boundaries need sense-family adjudication."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "miru compared with source みる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "医師が患者を看る仕事は大切です is interpretable as doctors' work caring for patients, but lexical care versus diagnosis and sentence style require review. いしがかんじゃをみるしごとはたいせつです aligns. Raw v1/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to watch over; examine\",\"zh-TW\":\"照看；診察\"}. Chinese retains 醫師; English omits the expressly named doctor. Propose The work of doctors caring for patients is important. No blanket 看る=diagnose equivalence or reviewed correction is claimed."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "医師が患者を看る仕事は大切です is interpretable as doctors' work caring for patients, but lexical care versus diagnosis and sentence style require review. いしがかんじゃをみるしごとはたいせつです aligns."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いしが かんじゃを みる しごとは たいせつです。 医師が患者を看る仕事は大切です is interpretable as doctors' work caring for patients, but lexical care versus diagnosis and sentence style require review. いしがかんじゃをみるしごとはたいせつです aligns."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Chinese retains 醫師; English omits the expressly named doctor. Propose The work of doctors caring for patients is important. No blanket 看る=diagnose equivalence or reviewed correction is claimed."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Chinese retains 醫師; English omits the expressly named doctor. Propose The work of doctors caring for patients is important. No blanket 看る=diagnose equivalence or reviewed correction is claimed."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "医師が患者を看る仕事は大切です is interpretable as doctors' work caring for patients, but lexical care versus diagnosis and sentence style require review. いしがかんじゃをみるしごとはたいせつです aligns. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%A6%8B%E3%82%8B-640426",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "見る explicitly permits 看る for looking after or handling and distinguishes 診る diagnosis in another sense. Current Master 見る selects see/watch; caring/examination boundaries need sense-family adjudication."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000002 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 医師が患者を看る仕事は大切です is interpretable as doctors' work caring for patients, but lexical care versus diagnosis and sentence style require review. いしがかんじゃをみるしごとはたいせつです aligns. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000188",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 284,
      "selectionId": "V170S005D000188",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1214330",
      "sourceEntryId": "1214330",
      "japanese": "簡短",
      "kana": "かんたん",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "簡短",
        "correctedKana": "",
        "romaji": "kantan",
        "baseForm": "簡短",
        "meanings": {
          "en": "brief; concise",
          "zh-TW": "簡短；簡潔"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "簡短な説明をお願いします。",
        "coreExampleKana": "かんたんな せつめいを おねがいします。",
        "coreExampleTranslations": {
          "en": "Please give a brief explanation.",
          "zh-TW": "請做簡短說明。"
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
      "sourceRef": "Source005:1214330",
      "sourceEntryId": "1214330",
      "japanese": "簡短",
      "kana": "かんたん",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000188",
      "sourceId": "N4-SRC-005",
      "entryId": "1214330",
      "japanese": "簡短",
      "kana": "かんたん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000188",
      "romaji": "kantan",
      "baseForm": "簡短",
      "canonicalHeadword": "簡短",
      "meanings": {
        "en": "brief; concise",
        "zh-TW": "簡短；簡潔"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "簡短な説明をお願いします。",
      "coreExampleKana": "かんたんな せつめいを おねがいします。",
      "coreExampleTranslations": {
        "en": "Please give a brief explanation.",
        "zh-TW": "請做簡短說明。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "簡短",
      "kana": "かんたん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000742"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000742",
        "japanese": "簡単",
        "kana": "かんたん",
        "pos": "A-na",
        "meanings": {
          "zh-TW": "簡單；容易",
          "en": "simple; easy"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_POLYSEMOUS_SENSES",
      "masterIds": [
        "V000742"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "字通 attests 簡短/かんたん with a terse cross-reference to 簡単. This does not by itself establish that the selected brief/concise sense is identical to Master 簡単's simple/easy gloss. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "字通 attests 簡短/かんたん with a terse cross-reference to 簡単. This does not by itself establish that the selected brief/concise sense is identical to Master 簡単's simple/easy gloss."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kantan compared with source かんたん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "簡短な説明をお願いします selects brevity with a na modifier; かんたんなせつめいをおねがいします aligns. Exact Japanese usage/register and brief-versus-easy curriculum treatment remain pending. Raw adj-na/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"brief; concise\",\"zh-TW\":\"簡短；簡潔\"}. Both translations consistently request a brief explanation, not necessarily an easy one. Preserve that distinction rather than automatically rejecting on the dictionary cross-reference."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "簡短な説明をお願いします selects brevity with a na modifier; かんたんなせつめいをおねがいします aligns. Exact Japanese usage/register and brief-versus-easy curriculum treatment remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かんたんな せつめいを おねがいします。 簡短な説明をお願いします selects brevity with a na modifier; かんたんなせつめいをおねがいします aligns. Exact Japanese usage/register and brief-versus-easy curriculum treatment remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations consistently request a brief explanation, not necessarily an easy one. Preserve that distinction rather than automatically rejecting on the dictionary cross-reference."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations consistently request a brief explanation, not necessarily an easy one. Preserve that distinction rather than automatically rejecting on the dictionary cross-reference."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "簡短な説明をお願いします selects brevity with a na modifier; かんたんなせつめいをおねがいします aligns. Exact Japanese usage/register and brief-versus-easy curriculum treatment remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%B0%A1%E7%9F%AD-2801394",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "字通 attests 簡短/かんたん with a terse cross-reference to 簡単. This does not by itself establish that the selected brief/concise sense is identical to Master 簡単's simple/easy gloss."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000742 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 簡短な説明をお願いします selects brevity with a na modifier; かんたんなせつめいをおねがいします aligns. Exact Japanese usage/register and brief-versus-easy curriculum treatment remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000189",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 285,
      "selectionId": "V170S005D000189",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1215260",
      "sourceEntryId": "1215260",
      "japanese": "間にあう",
      "kana": "まにあう",
      "sourcePosEvidence": [
        "v5u",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "間にあう",
        "correctedKana": "",
        "romaji": "maniau",
        "baseForm": "間にあう",
        "meanings": {
          "en": "to be in time",
          "zh-TW": "趕得上；來得及"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "電車に間にあうように走ります。",
        "coreExampleKana": "でんしゃに まにあうように はしります。",
        "coreExampleTranslations": {
          "en": "I run so I can catch the train.",
          "zh-TW": "我跑步以便趕上電車。"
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
      "sourceRef": "Source005:1215260",
      "sourceEntryId": "1215260",
      "japanese": "間にあう",
      "kana": "まにあう",
      "sourcePosEvidence": [
        "v5u",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000189",
      "sourceId": "N4-SRC-005",
      "entryId": "1215260",
      "japanese": "間にあう",
      "kana": "まにあう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5u",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000189",
      "romaji": "maniau",
      "baseForm": "間にあう",
      "canonicalHeadword": "間にあう",
      "meanings": {
        "en": "to be in time",
        "zh-TW": "趕得上；來得及"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "電車に間にあうように走ります。",
      "coreExampleKana": "でんしゃに まにあうように はしります。",
      "coreExampleTranslations": {
        "en": "I run so I can catch the train.",
        "zh-TW": "我跑步以便趕上電車。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "間にあう",
      "kana": "まにあう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001090"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001090",
        "japanese": "間に合う",
        "kana": "まにあう",
        "pos": "V1",
        "meanings": {
          "zh-TW": "待審：be in time",
          "en": "be in time"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001090"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001090",
          "locale": "zh-TW",
          "value": "待審：be in time",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "間に合う/まにあう includes not being late for a fixed time. Source mixed 間にあう selects the same sense as Master 間に合う V001090. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "間に合う/まにあう includes not being late for a fixed time. Source mixed 間にあう selects the same sense as Master 間に合う V001090."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "maniau compared with source まにあう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "電車に間にあうように走ります uses a goal/intention clause; でんしゃにまにあうようにはしります aligns. Source spelling is retained, not silently normalized. Raw v5u/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to be in time\",\"zh-TW\":\"趕得上；來得及\"}. Both translations express running to catch the train. Master Chinese 待審：be in time remains unverified and cannot prove bilingual equivalence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "電車に間にあうように走ります uses a goal/intention clause; でんしゃにまにあうようにはしります aligns. Source spelling is retained, not silently normalized."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: でんしゃに まにあうように はしります。 電車に間にあうように走ります uses a goal/intention clause; でんしゃにまにあうようにはしります aligns. Source spelling is retained, not silently normalized."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations express running to catch the train. Master Chinese 待審：be in time remains unverified and cannot prove bilingual equivalence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations express running to catch the train. Master Chinese 待審：be in time remains unverified and cannot prove bilingual equivalence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "電車に間にあうように走ります uses a goal/intention clause; でんしゃにまにあうようにはしります aligns. Source spelling is retained, not silently normalized. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%96%93%E3%81%AB%E5%90%88%E3%81%86-635423",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "間に合う/まにあう includes not being late for a fixed time. Source mixed 間にあう selects the same sense as Master 間に合う V001090."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V001090 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 電車に間にあうように走ります uses a goal/intention clause; でんしゃにまにあうようにはしります aligns. Source spelling is retained, not silently normalized. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000190",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 286,
      "selectionId": "V170S005D000190",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1215770",
      "sourceEntryId": "1215770",
      "japanese": "関",
      "kana": "せき",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "関",
        "correctedKana": "",
        "romaji": "seki",
        "baseForm": "関",
        "meanings": {
          "en": "barrier; checkpoint",
          "zh-TW": "關卡；屏障"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "古い関の跡を見学しました。",
        "coreExampleKana": "ふるい せきの あとを けんがくしました。",
        "coreExampleTranslations": {
          "en": "We visited the ruins of an old checkpoint.",
          "zh-TW": "我們參觀了古代關卡的遺址。"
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
      "sourceRef": "Source005:1215770",
      "sourceEntryId": "1215770",
      "japanese": "関",
      "kana": "せき",
      "sourcePosEvidence": [
        "n",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000190",
      "sourceId": "N4-SRC-005",
      "entryId": "1215770",
      "japanese": "関",
      "kana": "せき",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000190",
      "romaji": "seki",
      "baseForm": "関",
      "canonicalHeadword": "関",
      "meanings": {
        "en": "barrier; checkpoint",
        "zh-TW": "關卡；屏障"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "古い関の跡を見学しました。",
      "coreExampleKana": "ふるい せきの あとを けんがくしました。",
      "coreExampleTranslations": {
        "en": "We visited the ruins of an old checkpoint.",
        "zh-TW": "我們參觀了古代關卡的遺址。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "関",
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
      "rationale": "関/せき separately denotes a checkpoint or barrier, unlike Master 席 seat. The prominent カン character heading does not replace the せき lexical reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "関/せき separately denotes a checkpoint or barrier, unlike Master 席 seat. The prominent カン character heading does not replace the せき lexical reading."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "seki compared with source せき. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "古い関の跡を見学しました selects historical checkpoint remains; ふるいせきのあとをけんがくしました aligns. Raw suffix alternatives are not demonstrated by this standalone noun example. Raw n/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"barrier; checkpoint\",\"zh-TW\":\"關卡；屏障\"}. Both translations preserve a visit to old checkpoint ruins. Chinese 古代 is more specifically historical than simply old; historical/curriculum context remains pending."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "古い関の跡を見学しました selects historical checkpoint remains; ふるいせきのあとをけんがくしました aligns. Raw suffix alternatives are not demonstrated by this standalone noun example."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ふるい せきの あとを けんがくしました。 古い関の跡を見学しました selects historical checkpoint remains; ふるいせきのあとをけんがくしました aligns. Raw suffix alternatives are not demonstrated by this standalone noun example."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve a visit to old checkpoint ruins. Chinese 古代 is more specifically historical than simply old; historical/curriculum context remains pending."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve a visit to old checkpoint ruins. Chinese 古代 is more specifically historical than simply old; historical/curriculum context remains pending."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "古い関の跡を見学しました selects historical checkpoint remains; ふるいせきのあとをけんがくしました aligns. Raw suffix alternatives are not demonstrated by this standalone noun example. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%96%A2-86733",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "関/せき separately denotes a checkpoint or barrier, unlike Master 席 seat. The prominent カン character heading does not replace the せき lexical reading."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000899 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 古い関の跡を見学しました selects historical checkpoint remains; ふるいせきのあとをけんがくしました aligns. Raw suffix alternatives are not demonstrated by this standalone noun example. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000191",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 287,
      "selectionId": "V170S005D000191",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1217070",
      "sourceEntryId": "1217070",
      "japanese": "玩具",
      "kana": "おもちゃ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "玩具",
        "correctedKana": "",
        "romaji": "omocha",
        "baseForm": "玩具",
        "meanings": {
          "en": "toy",
          "zh-TW": "玩具"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "子どもが玩具で遊んでいます。",
        "coreExampleKana": "こどもが おもちゃで あそんで います。",
        "coreExampleTranslations": {
          "en": "A child is playing with a toy.",
          "zh-TW": "小朋友正在玩玩具。"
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
      "sourceRef": "Source005:1217070",
      "sourceEntryId": "1217070",
      "japanese": "玩具",
      "kana": "おもちゃ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000191",
      "sourceId": "N4-SRC-005",
      "entryId": "1217070",
      "japanese": "玩具",
      "kana": "おもちゃ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000191",
      "romaji": "omocha",
      "baseForm": "玩具",
      "canonicalHeadword": "玩具",
      "meanings": {
        "en": "toy",
        "zh-TW": "玩具"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "子どもが玩具で遊んでいます。",
      "coreExampleKana": "こどもが おもちゃで あそんで います。",
      "coreExampleTranslations": {
        "en": "A child is playing with a toy.",
        "zh-TW": "小朋友正在玩玩具。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "玩具",
      "kana": "おもちゃ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000697"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000697",
        "japanese": "おもちゃ",
        "kana": "おもちゃ",
        "pos": "N",
        "meanings": {
          "zh-TW": "玩具",
          "en": "toy"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000697"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "玩具 has an explicit おもちゃ subentry as well as がんぐ. The selected child's toy sense overlaps Master おもちゃ. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "玩具 has an explicit おもちゃ subentry as well as がんぐ. The selected child's toy sense overlaps Master おもちゃ."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "omocha compared with source おもちゃ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "子どもが玩具で遊んでいます selects toy play; こどもがおもちゃであそんでいます aligns. Preserve source おもちゃ and do not substitute another attested reading from the same glyphs. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"toy\",\"zh-TW\":\"玩具\"}. Both translations preserve ongoing child play; English singular child/toy is a plausible unmarked-number interpretation."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "子どもが玩具で遊んでいます selects toy play; こどもがおもちゃであそんでいます aligns. Preserve source おもちゃ and do not substitute another attested reading from the same glyphs."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こどもが おもちゃで あそんで います。 子どもが玩具で遊んでいます selects toy play; こどもがおもちゃであそんでいます aligns. Preserve source おもちゃ and do not substitute another attested reading from the same glyphs."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve ongoing child play; English singular child/toy is a plausible unmarked-number interpretation."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve ongoing child play; English singular child/toy is a plausible unmarked-number interpretation."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "子どもが玩具で遊んでいます selects toy play; こどもがおもちゃであそんでいます aligns. Preserve source おもちゃ and do not substitute another attested reading from the same glyphs. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%8E%A9%E5%85%B7-48633",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "玩具 has an explicit おもちゃ subentry as well as がんぐ. The selected child's toy sense overlaps Master おもちゃ."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000697 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 子どもが玩具で遊んでいます selects toy play; こどもがおもちゃであそんでいます aligns. Preserve source おもちゃ and do not substitute another attested reading from the same glyphs. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000192",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 288,
      "selectionId": "V170S005D000192",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1218380",
      "sourceEntryId": "1218380",
      "japanese": "危い",
      "kana": "あぶない",
      "sourcePosEvidence": [
        "adj-i",
        "int"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "危い",
        "correctedKana": "",
        "romaji": "abunai",
        "baseForm": "危い",
        "meanings": {
          "en": "dangerous",
          "zh-TW": "危險的"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この道は夜になると危いです。",
        "coreExampleKana": "この みちは よるに なると あぶないです。",
        "coreExampleTranslations": {
          "en": "This road is dangerous at night.",
          "zh-TW": "這條路晚上很危險。"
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
      "sourceRef": "Source005:1218380",
      "sourceEntryId": "1218380",
      "japanese": "危い",
      "kana": "あぶない",
      "sourcePosEvidence": [
        "adj-i",
        "int"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000192",
      "sourceId": "N4-SRC-005",
      "entryId": "1218380",
      "japanese": "危い",
      "kana": "あぶない",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i",
        "int"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000192",
      "romaji": "abunai",
      "baseForm": "危い",
      "canonicalHeadword": "危い",
      "meanings": {
        "en": "dangerous",
        "zh-TW": "危險的"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "この道は夜になると危いです。",
      "coreExampleKana": "この みちは よるに なると あぶないです。",
      "coreExampleTranslations": {
        "en": "This road is dangerous at night.",
        "zh-TW": "這條路晚上很危險。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "危い",
      "kana": "あぶない",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000202"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000202",
        "japanese": "危ない",
        "kana": "あぶない",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "危險的",
          "en": "dangerous"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000202"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "JapanDict's JMdict-derived entry for exact 危い binds the dangerous sense to あぶない and marks the kanji form search-only. Master 危ない selects the same danger sense; search-only status is display guidance, not proof of an invalid word. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "JapanDict's JMdict-derived entry for exact 危い binds the dangerous sense to あぶない and marks the kanji form search-only. Master 危ない selects the same danger sense; search-only status is display guidance, not proof of an invalid word."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "abunai compared with source あぶない. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この道は夜になると危いです is interpretable but uses a search-only written form in normal example display. このみちはよるになるとあぶないです aligns. Editorial display/reconciliation remains pending. Raw adj-i/int evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"dangerous\",\"zh-TW\":\"危險的\"}. Both translations preserve danger at night. No source spelling replacement, new content risk closure or human approval follows."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この道は夜になると危いです is interpretable but uses a search-only written form in normal example display. このみちはよるになるとあぶないです aligns. Editorial display/reconciliation remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この みちは よるに なると あぶないです。 この道は夜になると危いです is interpretable but uses a search-only written form in normal example display. このみちはよるになるとあぶないです aligns. Editorial display/reconciliation remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve danger at night. No source spelling replacement, new content risk closure or human approval follows."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve danger at night. No source spelling replacement, new content risk closure or human approval follows."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この道は夜になると危いです is interpretable but uses a search-only written form in normal example display. このみちはよるになるとあぶないです aligns. Editorial display/reconciliation remains pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/%E5%8D%B1%E3%81%84",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "JapanDict's JMdict-derived entry for exact 危い binds the dangerous sense to あぶない and marks the kanji form search-only. Master 危ない selects the same danger sense; search-only status is display guidance, not proof of an invalid word."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK recommends forms as lookup keys rather than regular entry display; it does not classify all such forms as invalid."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000202 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この道は夜になると危いです is interpretable but uses a search-only written form in normal example display. このみちはよるになるとあぶないです aligns. Editorial display/reconciliation remains pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1218380",
      "sourceForm": "危い",
      "sourceKana": "あぶない",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/%E5%8D%B1%E3%81%84",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000193",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 289,
      "selectionId": "V170S005D000193",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1218760",
      "sourceEntryId": "1218760",
      "japanese": "悦ぶ",
      "kana": "よろこぶ",
      "sourcePosEvidence": [
        "v5b",
        "vi",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "悦ぶ",
        "correctedKana": "",
        "romaji": "yorokobu",
        "baseForm": "悦ぶ",
        "meanings": {
          "en": "to be pleased; rejoice",
          "zh-TW": "高興；喜悅"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "友達が合格して悦ぶ姿を見ました。",
        "coreExampleKana": "ともだちが ごうかくして よろこぶ すがたを みました。",
        "coreExampleTranslations": {
          "en": "I saw my friend rejoice after passing.",
          "zh-TW": "我看到朋友考上後高興的樣子。"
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
      "sourceRef": "Source005:1218760",
      "sourceEntryId": "1218760",
      "japanese": "悦ぶ",
      "kana": "よろこぶ",
      "sourcePosEvidence": [
        "v5b",
        "vi",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000193",
      "sourceId": "N4-SRC-005",
      "entryId": "1218760",
      "japanese": "悦ぶ",
      "kana": "よろこぶ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5b",
        "vi",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000193",
      "romaji": "yorokobu",
      "baseForm": "悦ぶ",
      "canonicalHeadword": "悦ぶ",
      "meanings": {
        "en": "to be pleased; rejoice",
        "zh-TW": "高興；喜悅"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "友達が合格して悦ぶ姿を見ました。",
      "coreExampleKana": "ともだちが ごうかくして よろこぶ すがたを みました。",
      "coreExampleTranslations": {
        "en": "I saw my friend rejoice after passing.",
        "zh-TW": "我看到朋友考上後高興的樣子。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "悦ぶ",
      "kana": "よろこぶ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001146"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001146",
        "japanese": "喜ぶ",
        "kana": "よろこぶ",
        "pos": "V1",
        "meanings": {
          "zh-TW": "待審：be delighted",
          "en": "be delighted"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001146"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001146",
          "locale": "zh-TW",
          "value": "待審：be delighted",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "喜ぶ／悦ぶ explicitly attests being pleased or rejoicing, overlapping Master 喜ぶ/よろこぶ in the selected passing-success sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "喜ぶ／悦ぶ explicitly attests being pleased or rejoicing, overlapping Master 喜ぶ/よろこぶ in the selected passing-success sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yorokobu compared with source よろこぶ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "友達が合格して悦ぶ姿を見ました uses rejoicing in a clause modifying 姿; ともだちがごうかくしてよろこぶすがたをみました aligns. No new morphology rule follows. Raw v5b/vi/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to be pleased; rejoice\",\"zh-TW\":\"高興；喜悅\"}. English after passing is broad; Chinese 考上 assumes an admission/pass context, an AI contextual interpretation. Master Chinese 待審：be delighted remains unverified."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "友達が合格して悦ぶ姿を見ました uses rejoicing in a clause modifying 姿; ともだちがごうかくしてよろこぶすがたをみました aligns. No new morphology rule follows."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ともだちが ごうかくして よろこぶ すがたを みました。 友達が合格して悦ぶ姿を見ました uses rejoicing in a clause modifying 姿; ともだちがごうかくしてよろこぶすがたをみました aligns. No new morphology rule follows."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English after passing is broad; Chinese 考上 assumes an admission/pass context, an AI contextual interpretation. Master Chinese 待審：be delighted remains unverified."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English after passing is broad; Chinese 考上 assumes an admission/pass context, an AI contextual interpretation. Master Chinese 待審：be delighted remains unverified."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "友達が合格して悦ぶ姿を見ました uses rejoicing in a clause modifying 姿; ともだちがごうかくしてよろこぶすがたをみました aligns. No new morphology rule follows. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%96%9C%E3%81%B6-655266",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "喜ぶ／悦ぶ explicitly attests being pleased or rejoicing, overlapping Master 喜ぶ/よろこぶ in the selected passing-success sense."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V001146 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 友達が合格して悦ぶ姿を見ました uses rejoicing in a clause modifying 姿; ともだちがごうかくしてよろこぶすがたをみました aligns. No new morphology rule follows. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000194",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 290,
      "selectionId": "V170S005D000194",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1219300",
      "sourceEntryId": "1219300",
      "japanese": "奇怪",
      "kana": "きかい",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "奇怪",
        "correctedKana": "",
        "romaji": "kikai",
        "baseForm": "奇怪",
        "meanings": {
          "en": "strange; bizarre",
          "zh-TW": "奇怪；怪異"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "奇怪な音が聞こえました。",
        "coreExampleKana": "きかいな おとが きこえました。",
        "coreExampleTranslations": {
          "en": "I heard a strange sound.",
          "zh-TW": "我聽見奇怪的聲音。"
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
      "sourceRef": "Source005:1219300",
      "sourceEntryId": "1219300",
      "japanese": "奇怪",
      "kana": "きかい",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000194",
      "sourceId": "N4-SRC-005",
      "entryId": "1219300",
      "japanese": "奇怪",
      "kana": "きかい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000194",
      "romaji": "kikai",
      "baseForm": "奇怪",
      "canonicalHeadword": "奇怪",
      "meanings": {
        "en": "strange; bizarre",
        "zh-TW": "奇怪；怪異"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "奇怪な音が聞こえました。",
      "coreExampleKana": "きかいな おとが きこえました。",
      "coreExampleTranslations": {
        "en": "I heard a strange sound.",
        "zh-TW": "我聽見奇怪的聲音。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "奇怪",
      "kana": "きかい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000743"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000743",
        "japanese": "機会",
        "kana": "きかい",
        "pos": "N",
        "meanings": {
          "zh-TW": "機會",
          "en": "opportunity"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000743"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "奇怪/きかい denotes extraordinary strangeness or dubiousness; Master 機会 is opportunity. Current provisional 機械/きかい is also a distinct homophone, not automatic duplicate evidence. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "奇怪/きかい denotes extraordinary strangeness or dubiousness; Master 機会 is opportunity. Current provisional 機械/きかい is also a distinct homophone, not automatic duplicate evidence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kikai compared with source きかい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "奇怪な音が聞こえました selects an eerie/bizarre sound with a na modifier. きかいなおとがきこえました aligns. Register, sense intensity and curriculum remain pending. Raw adj-na/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"strange; bizarre\",\"zh-TW\":\"奇怪；怪異\"}. Strange/奇怪 conveys the selected sense, though bizarre could emphasize 奇怪's intensity. Hearing implies a perceiver but does not explicitly name I in Japanese."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "奇怪な音が聞こえました selects an eerie/bizarre sound with a na modifier. きかいなおとがきこえました aligns. Register, sense intensity and curriculum remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: きかいな おとが きこえました。 奇怪な音が聞こえました selects an eerie/bizarre sound with a na modifier. きかいなおとがきこえました aligns. Register, sense intensity and curriculum remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Strange/奇怪 conveys the selected sense, though bizarre could emphasize 奇怪's intensity. Hearing implies a perceiver but does not explicitly name I in Japanese."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Strange/奇怪 conveys the selected sense, though bizarre could emphasize 奇怪's intensity. Hearing implies a perceiver but does not explicitly name I in Japanese."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "奇怪な音が聞こえました selects an eerie/bizarre sound with a na modifier. きかいなおとがきこえました aligns. Register, sense intensity and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%A5%87%E6%80%AA-472384",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "奇怪/きかい denotes extraordinary strangeness or dubiousness; Master 機会 is opportunity. Current provisional 機械/きかい is also a distinct homophone, not automatic duplicate evidence."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000743 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 奇怪な音が聞こえました selects an eerie/bizarre sound with a na modifier. きかいなおとがきこえました aligns. Register, sense intensity and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000195",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 291,
      "selectionId": "V170S005D000195",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1219510",
      "sourceEntryId": "1219510",
      "japanese": "欣しい",
      "kana": "うれしい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "欣しい",
        "correctedKana": "",
        "romaji": "ureshii",
        "baseForm": "欣しい",
        "meanings": {
          "en": "happy; glad",
          "zh-TW": "高興的；欣喜的"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "合格の知らせは欣しいです。",
        "coreExampleKana": "ごうかくの しらせは うれしいです。",
        "coreExampleTranslations": {
          "en": "I am happy about the news of passing.",
          "zh-TW": "我對考上的消息感到高興。"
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
      "sourceRef": "Source005:1219510",
      "sourceEntryId": "1219510",
      "japanese": "欣しい",
      "kana": "うれしい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000195",
      "sourceId": "N4-SRC-005",
      "entryId": "1219510",
      "japanese": "欣しい",
      "kana": "うれしい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000195",
      "romaji": "ureshii",
      "baseForm": "欣しい",
      "canonicalHeadword": "欣しい",
      "meanings": {
        "en": "happy; glad",
        "zh-TW": "高興的；欣喜的"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "合格の知らせは欣しいです。",
      "coreExampleKana": "ごうかくの しらせは うれしいです。",
      "coreExampleTranslations": {
        "en": "I am happy about the news of passing.",
        "zh-TW": "我對考上的消息感到高興。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "欣しい",
      "kana": "うれしい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000660"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000660",
        "japanese": "うれしい",
        "kana": "うれしい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "高興；開心",
          "en": "glad; happy"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000660"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "JapanDict's JMdict-derived exact 欣しい entry has reading うれしい, happy/glad meaning and search-only kanji status. It overlaps Master うれしい in the selected glad-at-news sense; the tag does not prove invalidity. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "JapanDict's JMdict-derived exact 欣しい entry has reading うれしい, happy/glad meaning and search-only kanji status. It overlaps Master うれしい in the selected glad-at-news sense; the tag does not prove invalidity."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ureshii compared with source うれしい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "合格の知らせは欣しいです is interpretable as news that makes one glad but its normal teaching display and expression need review. ごうかくのしらせはうれしいです aligns; source form remains intact. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"happy; glad\",\"zh-TW\":\"高興的；欣喜的\"}. Both translations reflect happiness about passing news; Chinese 考上 is contextual. No current source flag is invented solely from search-only metadata."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "合格の知らせは欣しいです is interpretable as news that makes one glad but its normal teaching display and expression need review. ごうかくのしらせはうれしいです aligns; source form remains intact."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ごうかくの しらせは うれしいです。 合格の知らせは欣しいです is interpretable as news that makes one glad but its normal teaching display and expression need review. ごうかくのしらせはうれしいです aligns; source form remains intact."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations reflect happiness about passing news; Chinese 考上 is contextual. No current source flag is invented solely from search-only metadata."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations reflect happiness about passing news; Chinese 考上 is contextual. No current source flag is invented solely from search-only metadata."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "合格の知らせは欣しいです is interpretable as news that makes one glad but its normal teaching display and expression need review. ごうかくのしらせはうれしいです aligns; source form remains intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/%E6%AC%A3%E3%81%97%E3%81%84",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "JapanDict's JMdict-derived exact 欣しい entry has reading うれしい, happy/glad meaning and search-only kanji status. It overlaps Master うれしい in the selected glad-at-news sense; the tag does not prove invalidity."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK recommends forms as lookup keys rather than regular entry display; it does not classify all such forms as invalid."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000660 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "UNVERIFIED",
        "url": "https://www.edrdg.org/jmwsgi/entr.py?q=1219510&sid=&svc=jmdict",
        "verifiedOn": null,
        "summary": "Direct JMdictDB content was behind the site access/password page; entry content was not inspected there. Exact form, ID and sK tag were instead inspected on the cited JapanDict mirror."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 合格の知らせは欣しいです is interpretable as news that makes one glad but its normal teaching display and expression need review. ごうかくのしらせはうれしいです aligns; source form remains intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1219510",
      "sourceForm": "欣しい",
      "sourceKana": "うれしい",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/%E6%AC%A3%E3%81%97%E3%81%84",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000196",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 292,
      "selectionId": "V170S005D000196",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1219680",
      "sourceEntryId": "1219680",
      "japanese": "倚る",
      "kana": "よる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "倚る",
        "correctedKana": "",
        "romaji": "yoru",
        "baseForm": "倚る",
        "meanings": {
          "en": "to lean on; rely on",
          "zh-TW": "倚靠；依賴"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "壁に倚るのはやめてください。",
        "coreExampleKana": "かべに よるのは やめてください。",
        "coreExampleTranslations": {
          "en": "Please stop leaning against the wall.",
          "zh-TW": "請不要靠在牆上。"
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
      "sourceRef": "Source005:1219680",
      "sourceEntryId": "1219680",
      "japanese": "倚る",
      "kana": "よる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000196",
      "sourceId": "N4-SRC-005",
      "entryId": "1219680",
      "japanese": "倚る",
      "kana": "よる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000196",
      "romaji": "yoru",
      "baseForm": "倚る",
      "canonicalHeadword": "倚る",
      "meanings": {
        "en": "to lean on; rely on",
        "zh-TW": "倚靠；依賴"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "壁に倚るのはやめてください。",
      "coreExampleKana": "かべに よるのは やめてください。",
      "coreExampleTranslations": {
        "en": "Please stop leaning against the wall.",
        "zh-TW": "請不要靠在牆上。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "倚る",
      "kana": "よる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000106",
        "V001170"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000106",
        "japanese": "夜",
        "kana": "よる",
        "pos": "N",
        "meanings": {
          "zh-TW": "晚上；夜晚",
          "en": "night; evening"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000106"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "寄る explicitly permits 倚る for leaning against something; the same entry also covers stopping by. Master 夜 is unrelated, while Master 寄る selects visit/stop by, a related polysemous family rather than universal sense identity. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "寄る explicitly permits 倚る for leaning against something; the same entry also covers stopping by. Master 夜 is unrelated, while Master 寄る selects visit/stop by, a related polysemous family rather than universal sense identity."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yoru compared with source よる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "壁に倚るのはやめてください selects physical leaning with nominalized verb plus stop request; かべによるのはやめてください aligns. Register and chosen glyph remain pending. Raw v5r/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to lean on; rely on\",\"zh-TW\":\"倚靠；依賴\"}. Both translations preserve stop leaning against the wall. Master 寄る Chinese 待審：visit; stop by remains unverified; it cannot establish equivalence of the leaning translation."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "壁に倚るのはやめてください selects physical leaning with nominalized verb plus stop request; かべによるのはやめてください aligns. Register and chosen glyph remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かべに よるのは やめてください。 壁に倚るのはやめてください selects physical leaning with nominalized verb plus stop request; かべによるのはやめてください aligns. Register and chosen glyph remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve stop leaning against the wall. Master 寄る Chinese 待審：visit; stop by remains unverified; it cannot establish equivalence of the leaning translation."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve stop leaning against the wall. Master 寄る Chinese 待審：visit; stop by remains unverified; it cannot establish equivalence of the leaning translation."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "壁に倚るのはやめてください selects physical leaning with nominalized verb plus stop request; かべによるのはやめてください aligns. Register and chosen glyph remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%AF%84%E3%82%8B-654466",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "寄る explicitly permits 倚る for leaning against something; the same entry also covers stopping by. Master 夜 is unrelated, while Master 寄る selects visit/stop by, a related polysemous family rather than universal sense identity."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000106 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 壁に倚るのはやめてください selects physical leaning with nominalized verb plus stop request; かべによるのはやめてください aligns. Register and chosen glyph remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V001170",
          "japanese": "寄る",
          "kana": "よる",
          "pos": "V1",
          "meanings": {
            "zh-TW": "待審：visit; stop by",
            "en": "visit; stop by"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "SAME_KANA",
        "rationale": "Master 寄る selects visit/stop by; dictionary 倚る leaning is a related polysemous sense, not the same selected sense. Preserve the Chinese 待審 placeholder and defer sense-family adjudication.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": [
          {
            "masterId": "V001170",
            "locale": "zh-TW",
            "value": "待審：visit; stop by",
            "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
          }
        ]
      }
    ]
  },
  {
    "selectionId": "V170S005D000197",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 293,
      "selectionId": "V170S005D000197",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1219950",
      "sourceEntryId": "1219950",
      "japanese": "幾",
      "kana": "いく",
      "sourcePosEvidence": [
        "pref"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "幾",
        "correctedKana": "",
        "romaji": "iku",
        "baseForm": "幾",
        "meanings": {
          "en": "how many; several",
          "zh-TW": "多少；幾個"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "幾つ必要ですか。",
        "coreExampleKana": "いくつ ひつようですか。",
        "coreExampleTranslations": {
          "en": "How many do you need?",
          "zh-TW": "你需要幾個？"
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
      "sourceRef": "Source005:1219950",
      "sourceEntryId": "1219950",
      "japanese": "幾",
      "kana": "いく",
      "sourcePosEvidence": [
        "pref"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000197",
      "sourceId": "N4-SRC-005",
      "entryId": "1219950",
      "japanese": "幾",
      "kana": "いく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "pref"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000197",
      "romaji": "iku",
      "baseForm": "幾",
      "canonicalHeadword": "幾",
      "meanings": {
        "en": "how many; several",
        "zh-TW": "多少；幾個"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "幾つ必要ですか。",
      "coreExampleKana": "いくつ ひつようですか。",
      "coreExampleTranslations": {
        "en": "How many do you need?",
        "zh-TW": "你需要幾個？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "幾",
      "kana": "いく",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000016"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000016",
        "japanese": "行く",
        "kana": "いく",
        "pos": "V1",
        "meanings": {
          "zh-TW": "去",
          "en": "go"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000016"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "NINJAL identifies いく・幾 as a prefix for interrogative or indefinite quantity. 幾つ separately attests how many/how old; Master 行く go is unrelated, while Master 幾つ covers the full question word. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "NINJAL identifies いく・幾 as a prefix for interrogative or indefinite quantity. 幾つ separately attests how many/how old; Master 行く go is unrelated, while Master 幾つ covers the full question word."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "iku compared with source いく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "幾つ/いくつ demonstrates prefix plus following つ within a question, not an independent noun 幾/いく. Whole いくつひつようですか aligns. Prefix teaching versus Master 幾つ question-word linkage remains pending. Raw pref evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"how many; several\",\"zh-TW\":\"多少；幾個\"}. Both translations ask how many are needed, inferring the addressee as you. Several is a prefix sense used in other contexts, not the reading selected by this direct question."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "幾つ/いくつ demonstrates prefix plus following つ within a question, not an independent noun 幾/いく. Whole いくつひつようですか aligns. Prefix teaching versus Master 幾つ question-word linkage remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いくつ ひつようですか。 幾つ/いくつ demonstrates prefix plus following つ within a question, not an independent noun 幾/いく. Whole いくつひつようですか aligns. Prefix teaching versus Master 幾つ question-word linkage remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations ask how many are needed, inferring the addressee as you. Several is a prefix sense used in other contexts, not the reading selected by this direct question."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations ask how many are needed, inferring the addressee as you. Several is a prefix sense used in other contexts, not the reading selected by this direct question."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "幾つ/いくつ demonstrates prefix plus following つ within a question, not an independent noun 幾/いく. Whole いくつひつようですか aligns. Prefix teaching versus Master 幾つ question-word linkage remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://mmsrv.ninjal.ac.jp/kamus/data/item1100.html",
        "dictionary": "NINJAL 日本語インドネシア語辞典",
        "verifiedOn": "2026-10-24",
        "summary": "NINJAL identifies いく・幾 as a prefix for interrogative or indefinite quantity. 幾つ separately attests how many/how old; Master 行く go is unrelated, while Master 幾つ covers the full question word."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%B9%BE%E3%81%A4-431490",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "幾つ separately attests how many/how old and the supplied whole question word; prefix treatment is supported separately by NINJAL."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000016 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 幾つ/いくつ demonstrates prefix plus following つ within a question, not an independent noun 幾/いく. Whole いくつひつようですか aligns. Prefix teaching versus Master 幾つ question-word linkage remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000269",
          "japanese": "幾つ",
          "kana": "いくつ",
          "pos": "Q",
          "meanings": {
            "zh-TW": "幾個；幾歲",
            "en": "how many; how old"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 幾つ/いくつ already covers the whole example question word. Separate prefix 幾/いく teaching should be linked/adjudicated rather than counted as duplicate-free because kana differ.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ],
    "targetUsageEvidence": {
      "kind": "BOUND_PREFIX_IN_EXAMPLE",
      "sourceHeadword": "幾",
      "sourceKana": "いく",
      "sourcePos": "pref",
      "exampleJapaneseSegment": "幾つ",
      "exampleKanaSegment": "いくつ",
      "standaloneEvidenceClaimed": false,
      "adjudicated": false,
      "dictionaryUrl": "https://mmsrv.ninjal.ac.jp/kamus/data/item1100.html",
      "rationale": "NINJAL explicitly classifies 幾 as a prefix; inspected 幾つ lexical evidence supports the whole supplied question word. This marks prefix-plus-following-host context only, not a standalone noun or a new production morphology rule; Master 幾つ linkage remains pending."
    }
  },
  {
    "selectionId": "V170S005D000198",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 294,
      "selectionId": "V170S005D000198",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1220210",
      "sourceEntryId": "1220210",
      "japanese": "机",
      "kana": "つき",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "机",
        "correctedKana": "つくえ",
        "romaji": "tsukue",
        "baseForm": "机",
        "meanings": {
          "en": "desk; table (source reading disputed)",
          "zh-TW": "書桌；桌子（來源讀音待核）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "机の上に本があります。",
        "coreExampleKana": "つくえの うえに ほんが あります。",
        "coreExampleTranslations": {
          "en": "There is a book on the desk.",
          "zh-TW": "桌上有一本書。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Use the standalone desk reading that matches the example and gloss. Dictionary evidence (2026-10-19): https://www.kanjipedia.jp/kotoba/0001184800 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1220210",
      "sourceEntryId": "1220210",
      "japanese": "机",
      "kana": "つき",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000198",
      "sourceId": "N4-SRC-005",
      "entryId": "1220210",
      "japanese": "机",
      "kana": "つき",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000198",
      "romaji": "tsukue",
      "baseForm": "机",
      "canonicalHeadword": "机",
      "meanings": {
        "en": "desk; table (source reading disputed)",
        "zh-TW": "書桌；桌子（來源讀音待核）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Use the standalone desk reading that matches the example and gloss. Dictionary evidence (2026-10-19): https://www.kanjipedia.jp/kotoba/0001184800 Independent editorial review remains pending.",
      "coreExampleJapanese": "机の上に本があります。",
      "coreExampleKana": "つくえの うえに ほんが あります。",
      "coreExampleTranslations": {
        "en": "There is a book on the desk.",
        "zh-TW": "桌上有一本書。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "つくえ"
    },
    "expectedCollision": {
      "headword": "机",
      "kana": "つくえ",
      "exactMasterIds": [
        "V000147"
      ],
      "sameKanaMasterIds": [
        "V000147"
      ],
      "blockers": [
        "CANONICAL_MASTER_COLLISION",
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000147",
        "japanese": "机",
        "kana": "つくえ",
        "pos": "N",
        "meanings": {
          "zh-TW": "桌子；書桌",
          "en": "desk"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000147"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "机 explicitly attests つくえ desk and a separate つき alternate name. Retain source つき and pre-existing draft つくえ; effective desk identity exactly matches Master 机 V000147. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "机 explicitly attests つくえ desk and a separate つき alternate name. Retain source つき and pre-existing draft つくえ; effective desk identity exactly matches Master 机 V000147."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tsukue matches pre-existing effective つくえ, not retained source つき. No new transliteration or source-reading replacement is applied."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "机の上に本があります demonstrates contextual つくえ in the full kana つくえのうえにほんがあります. SOURCE_READING_CONFLICT stays pending; a prior scoped duplicate recommendation is not a full-entry editorial approval. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"desk; table (source reading disputed)\",\"zh-TW\":\"書桌；桌子（來源讀音待核）\"}. Both translations preserve a book on a desk. Existing disputed-reading gloss notes remain retained rather than silently edited; original つき is not declared invalid."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "机の上に本があります demonstrates contextual つくえ in the full kana つくえのうえにほんがあります. SOURCE_READING_CONFLICT stays pending; a prior scoped duplicate recommendation is not a full-entry editorial approval."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: つくえの うえに ほんが あります。 机の上に本があります demonstrates contextual つくえ in the full kana つくえのうえにほんがあります. SOURCE_READING_CONFLICT stays pending; a prior scoped duplicate recommendation is not a full-entry editorial approval."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve a book on a desk. Existing disputed-reading gloss notes remain retained rather than silently edited; original つき is not declared invalid."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve a book on a desk. Existing disputed-reading gloss notes remain retained rather than silently edited; original つき is not declared invalid."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "机の上に本があります demonstrates contextual つくえ in the full kana つくえのうえにほんがあります. SOURCE_READING_CONFLICT stays pending; a prior scoped duplicate recommendation is not a full-entry editorial approval. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%9C%BA-99156",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "机 explicitly attests つくえ desk and a separate つき alternate name. Retain source つき and pre-existing draft つくえ; effective desk identity exactly matches Master 机 V000147."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000147 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 机の上に本があります demonstrates contextual つくえ in the full kana つくえのうえにほんがあります. SOURCE_READING_CONFLICT stays pending; a prior scoped duplicate recommendation is not a full-entry editorial approval. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000199",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 295,
      "selectionId": "V170S005D000199",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1220670",
      "sourceEntryId": "1220670",
      "japanese": "棄権",
      "kana": "きけん",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "棄権",
        "correctedKana": "",
        "romaji": "kiken",
        "baseForm": "棄権",
        "meanings": {
          "en": "abstention; withdrawal",
          "zh-TW": "棄權；退出"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "選手はけがで棄権しました。",
        "coreExampleKana": "せんしゅは けがで きけんしました。",
        "coreExampleTranslations": {
          "en": "The athlete withdrew due to injury.",
          "zh-TW": "選手因受傷而棄權。"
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
      "sourceRef": "Source005:1220670",
      "sourceEntryId": "1220670",
      "japanese": "棄権",
      "kana": "きけん",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000199",
      "sourceId": "N4-SRC-005",
      "entryId": "1220670",
      "japanese": "棄権",
      "kana": "きけん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000199",
      "romaji": "kiken",
      "baseForm": "棄権",
      "canonicalHeadword": "棄権",
      "meanings": {
        "en": "abstention; withdrawal",
        "zh-TW": "棄權；退出"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "選手はけがで棄権しました。",
      "coreExampleKana": "せんしゅは けがで きけんしました。",
      "coreExampleTranslations": {
        "en": "The athlete withdrew due to injury.",
        "zh-TW": "選手因受傷而棄權。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "棄権",
      "kana": "きけん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000744"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000744",
        "japanese": "危険",
        "kana": "きけん",
        "pos": "A-na",
        "meanings": {
          "zh-TW": "危險",
          "en": "dangerous; danger"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000744"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "棄権/きけん attests giving up a right or withdrawing from competition; Master 危険 danger is a distinct homophone. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "棄権/きけん attests giving up a right or withdrawing from competition; Master 危険 danger is a distinct homophone."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kiken compared with source きけん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "選手はけがで棄権しました selects athlete withdrawal because of injury; せんしゅはけができけんしました aligns. The source transitivity alternatives remain unadjudicated by this objectless example. Raw n/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"abstention; withdrawal\",\"zh-TW\":\"棄權；退出\"}. Both translations preserve athlete withdrawal and injury. The example does not select voting abstention, though that remains a lexical sense."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "選手はけがで棄権しました selects athlete withdrawal because of injury; せんしゅはけができけんしました aligns. The source transitivity alternatives remain unadjudicated by this objectless example."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: せんしゅは けがで きけんしました。 選手はけがで棄権しました selects athlete withdrawal because of injury; せんしゅはけができけんしました aligns. The source transitivity alternatives remain unadjudicated by this objectless example."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve athlete withdrawal and injury. The example does not select voting abstention, though that remains a lexical sense."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve athlete withdrawal and injury. The example does not select voting abstention, though that remains a lexical sense."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "選手はけがで棄権しました selects athlete withdrawal because of injury; せんしゅはけができけんしました aligns. The source transitivity alternatives remain unadjudicated by this objectless example. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%A3%84%E6%A8%A9-50241",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "棄権/きけん attests giving up a right or withdrawing from competition; Master 危険 danger is a distinct homophone."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000744 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 選手はけがで棄権しました selects athlete withdrawal because of injury; せんしゅはけができけんしました aligns. The source transitivity alternatives remain unadjudicated by this objectless example. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000200",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 296,
      "selectionId": "V170S005D000200",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1220810",
      "sourceEntryId": "1220810",
      "japanese": "機械",
      "kana": "きかい",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "機械",
        "correctedKana": "",
        "romaji": "kikai",
        "baseForm": "機械",
        "meanings": {
          "en": "machine; machinery",
          "zh-TW": "機械；機器"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この機械は静かです。",
        "coreExampleKana": "この きかいは しずかです。",
        "coreExampleTranslations": {
          "en": "This machine is quiet.",
          "zh-TW": "這台機器很安靜。"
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
      "sourceRef": "Source005:1220810",
      "sourceEntryId": "1220810",
      "japanese": "機械",
      "kana": "きかい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000200",
      "sourceId": "N4-SRC-005",
      "entryId": "1220810",
      "japanese": "機械",
      "kana": "きかい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000200",
      "romaji": "kikai",
      "baseForm": "機械",
      "canonicalHeadword": "機械",
      "meanings": {
        "en": "machine; machinery",
        "zh-TW": "機械；機器"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "この機械は静かです。",
      "coreExampleKana": "この きかいは しずかです。",
      "coreExampleTranslations": {
        "en": "This machine is quiet.",
        "zh-TW": "這台機器很安靜。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "機械",
      "kana": "きかい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000743"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000743",
        "japanese": "機会",
        "kana": "きかい",
        "pos": "N",
        "meanings": {
          "zh-TW": "機會",
          "en": "opportunity"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000743"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "機械/きかい denotes a machine or apparatus; its separate book-title entry is irrelevant. Master 機会 opportunity is distinct and provisional 奇怪 strange is another distinct homophone. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "機械/きかい denotes a machine or apparatus; its separate book-title entry is irrelevant. Master 機会 opportunity is distinct and provisional 奇怪 strange is another distinct homophone."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kikai compared with source きかい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この機械は静かです is a noun/topic with quiet predicate; このきかいはしずかです aligns. Technological/curriculum scope remains pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"machine; machinery\",\"zh-TW\":\"機械；機器\"}. Both translations preserve this machine being quiet. No particular machine type, operating state or technical capability is supplied."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この機械は静かです is a noun/topic with quiet predicate; このきかいはしずかです aligns. Technological/curriculum scope remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この きかいは しずかです。 この機械は静かです is a noun/topic with quiet predicate; このきかいはしずかです aligns. Technological/curriculum scope remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve this machine being quiet. No particular machine type, operating state or technical capability is supplied."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve this machine being quiet. No particular machine type, operating state or technical capability is supplied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この機械は静かです is a noun/topic with quiet predicate; このきかいはしずかです aligns. Technological/curriculum scope remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%A9%9F%E6%A2%B0-49964",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "機械/きかい denotes a machine or apparatus; its separate book-title entry is irrelevant. Master 機会 opportunity is distinct and provisional 奇怪 strange is another distinct homophone."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000743 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この機械は静かです is a noun/topic with quiet predicate; このきかいはしずかです aligns. Technological/curriculum scope remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000201",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 297,
      "selectionId": "V170S005D000201",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1221130",
      "sourceEntryId": "1221130",
      "japanese": "機能",
      "kana": "きのう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "機能",
        "correctedKana": "",
        "romaji": "kinou",
        "baseForm": "機能",
        "meanings": {
          "en": "function; capability",
          "zh-TW": "功能；機能"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "新しい機能を試しました。",
        "coreExampleKana": "あたらしい きのうを ためしました。",
        "coreExampleTranslations": {
          "en": "I tried the new feature.",
          "zh-TW": "我試用了新功能。"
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
      "sourceRef": "Source005:1221130",
      "sourceEntryId": "1221130",
      "japanese": "機能",
      "kana": "きのう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000201",
      "sourceId": "N4-SRC-005",
      "entryId": "1221130",
      "japanese": "機能",
      "kana": "きのう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000201",
      "romaji": "kinou",
      "baseForm": "機能",
      "canonicalHeadword": "機能",
      "meanings": {
        "en": "function; capability",
        "zh-TW": "功能；機能"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "新しい機能を試しました。",
      "coreExampleKana": "あたらしい きのうを ためしました。",
      "coreExampleTranslations": {
        "en": "I tried the new feature.",
        "zh-TW": "我試用了新功能。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "機能",
      "kana": "きのう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000103"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000103",
        "japanese": "昨日",
        "kana": "きのう",
        "pos": "N",
        "meanings": {
          "zh-TW": "昨天",
          "en": "yesterday"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000103"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "JapanDict's JMdict-derived 機能/きのう entry supports function, capability and feature with noun/suru possibilities. Master 昨日 means yesterday. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "JapanDict's JMdict-derived 機能/きのう entry supports function, capability and feature with noun/suru possibilities. Master 昨日 means yesterday."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kinou compared with source きのう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "新しい機能を試しました selects a new feature/function noun as object, not suru conjugation. あたらしいきのうをためしました aligns; curriculum/register and controlled POS remain pending. Raw n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"function; capability\",\"zh-TW\":\"功能；機能\"}. Both translations plausibly use new feature/function, with an omitted subject rendered first person. The displayed external JLPT label is not adopted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "新しい機能を試しました selects a new feature/function noun as object, not suru conjugation. あたらしいきのうをためしました aligns; curriculum/register and controlled POS remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あたらしい きのうを ためしました。 新しい機能を試しました selects a new feature/function noun as object, not suru conjugation. あたらしいきのうをためしました aligns; curriculum/register and controlled POS remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations plausibly use new feature/function, with an omitted subject rendered first person. The displayed external JLPT label is not adopted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations plausibly use new feature/function, with an omitted subject rendered first person. The displayed external JLPT label is not adopted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "新しい機能を試しました selects a new feature/function noun as object, not suru conjugation. あたらしいきのうをためしました aligns; curriculum/register and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/%E6%A9%9F%E8%83%BD",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "JapanDict's JMdict-derived 機能/きのう entry supports function, capability and feature with noun/suru possibilities. Master 昨日 means yesterday."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000103 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 新しい機能を試しました selects a new feature/function noun as object, not suru conjugation. あたらしいきのうをためしました aligns; curriculum/register and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000202",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 298,
      "selectionId": "V170S005D000202",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1221210",
      "sourceEntryId": "1221210",
      "japanese": "機雷",
      "kana": "きらい",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "機雷",
        "correctedKana": "",
        "romaji": "kirai",
        "baseForm": "機雷",
        "meanings": {
          "en": "naval mine",
          "zh-TW": "水雷；海雷"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "海で機雷が発見されました。",
        "coreExampleKana": "うみで きらいが はっけんされました。",
        "coreExampleTranslations": {
          "en": "A naval mine was found at sea.",
          "zh-TW": "海上發現了一枚水雷。"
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
      "sourceRef": "Source005:1221210",
      "sourceEntryId": "1221210",
      "japanese": "機雷",
      "kana": "きらい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000202",
      "sourceId": "N4-SRC-005",
      "entryId": "1221210",
      "japanese": "機雷",
      "kana": "きらい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000202",
      "romaji": "kirai",
      "baseForm": "機雷",
      "canonicalHeadword": "機雷",
      "meanings": {
        "en": "naval mine",
        "zh-TW": "水雷；海雷"
      },
      "reviewNote": "Provisional Source005 meaning and spelling; validate historical usage, modern teaching form, homographs, and curriculum suitability.",
      "coreExampleJapanese": "海で機雷が発見されました。",
      "coreExampleKana": "うみで きらいが はっけんされました。",
      "coreExampleTranslations": {
        "en": "A naval mine was found at sea.",
        "zh-TW": "海上發現了一枚水雷。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "機雷",
      "kana": "きらい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000069"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000069",
        "japanese": "嫌い",
        "kana": "きらい",
        "pos": "A-na",
        "meanings": {
          "zh-TW": "討厭的；不喜歡的",
          "en": "disliked; not fond of"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000069"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "機雷/きらい denotes a naval mine separately from the same-title novel; Master 嫌い dislike is distinct. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "機雷/きらい denotes a naval mine separately from the same-title novel; Master 嫌い dislike is distinct."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kirai compared with source きらい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "海で機雷が発見されました uses passive discovery of a naval mine; うみできらいがはっけんされました aligns. Military-domain curriculum suitability remains pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"naval mine\",\"zh-TW\":\"水雷；海雷\"}. English at sea and Chinese 海上 render location. Chinese 一枚 is an inferred count/classifier, not expressly stated; no historical discovery is asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "海で機雷が発見されました uses passive discovery of a naval mine; うみできらいがはっけんされました aligns. Military-domain curriculum suitability remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: うみで きらいが はっけんされました。 海で機雷が発見されました uses passive discovery of a naval mine; うみできらいがはっけんされました aligns. Military-domain curriculum suitability remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English at sea and Chinese 海上 render location. Chinese 一枚 is an inferred count/classifier, not expressly stated; no historical discovery is asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English at sea and Chinese 海上 render location. Chinese 一枚 is an inferred count/classifier, not expressly stated; no historical discovery is asserted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "海で機雷が発見されました uses passive discovery of a naval mine; うみできらいがはっけんされました aligns. Military-domain curriculum suitability remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%A9%9F%E9%9B%B7-53543",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "機雷/きらい denotes a naval mine separately from the same-title novel; Master 嫌い dislike is distinct."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000069 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 海で機雷が発見されました uses passive discovery of a naval mine; うみできらいがはっけんされました aligns. Military-domain curriculum suitability remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000203",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 299,
      "selectionId": "V170S005D000203",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1221240",
      "sourceEntryId": "1221240",
      "japanese": "帰す",
      "kana": "かえす",
      "sourcePosEvidence": [
        "v5s",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "帰す",
        "correctedKana": "",
        "romaji": "kaesu",
        "baseForm": "帰す",
        "meanings": {
          "en": "to send back; return",
          "zh-TW": "歸還；讓返回"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "子どもを家に帰す時間です。",
        "coreExampleKana": "こどもを いえに かえす じかんです。",
        "coreExampleTranslations": {
          "en": "It is time to send the children home.",
          "zh-TW": "該讓孩子們回家了。"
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
      "sourceRef": "Source005:1221240",
      "sourceEntryId": "1221240",
      "japanese": "帰す",
      "kana": "かえす",
      "sourcePosEvidence": [
        "v5s",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000203",
      "sourceId": "N4-SRC-005",
      "entryId": "1221240",
      "japanese": "帰す",
      "kana": "かえす",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5s",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000203",
      "romaji": "kaesu",
      "baseForm": "帰す",
      "canonicalHeadword": "帰す",
      "meanings": {
        "en": "to send back; return",
        "zh-TW": "歸還；讓返回"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "子どもを家に帰す時間です。",
      "coreExampleKana": "こどもを いえに かえす じかんです。",
      "coreExampleTranslations": {
        "en": "It is time to send the children home.",
        "zh-TW": "該讓孩子們回家了。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "帰す",
      "kana": "かえす",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000178"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000178",
        "japanese": "返す",
        "kana": "かえす",
        "pos": "V1",
        "meanings": {
          "zh-TW": "歸還；還回",
          "en": "return; give back"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_POLYSEMOUS_SENSES",
      "masterIds": [
        "V000178"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Agency for Cultural Affairs examples distinguish 帰す sending back to an original place from 返す returning something to its owner. Master 返す selects give back; Master 帰る is related return/go home with different transitivity. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "to send back; return",
        "zh-TW": "讓回去；送回"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "OFFICIAL_USAGE_AND_AI_READING_CONSIDERED",
        "basis": "OFFICIAL_USAGE_GUIDANCE_AND_AI_COMPARISON",
        "rationale": "Agency for Cultural Affairs examples distinguish 帰す sending back to an original place from 返す returning something to its owner. Master 返す selects give back; Master 帰る is related return/go home with different transitivity."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaesu compared with source かえす. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "子どもを家に帰す時間です selects sending children home; こどもをいえにかえすじかんです aligns. The guideline is usage evidence, not a universal prohibition on every spelling alternative. Raw v5s/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to send back; return\",\"zh-TW\":\"歸還；讓返回\"}. English send the children home and Chinese 讓孩子們回家 select the intended human-return sense. Propose Chinese gloss 讓回去；送回 instead of unqualified 歸還; number and plurality are contextual judgments."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "子どもを家に帰す時間です selects sending children home; こどもをいえにかえすじかんです aligns. The guideline is usage evidence, not a universal prohibition on every spelling alternative."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こどもを いえに かえす じかんです。 子どもを家に帰す時間です selects sending children home; こどもをいえにかえすじかんです aligns. The guideline is usage evidence, not a universal prohibition on every spelling alternative."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English send the children home and Chinese 讓孩子們回家 select the intended human-return sense. Propose Chinese gloss 讓回去；送回 instead of unqualified 歸還; number and plurality are contextual judgments."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English send the children home and Chinese 讓孩子們回家 select the intended human-return sense. Propose Chinese gloss 讓回去；送回 instead of unqualified 歸還; number and plurality are contextual judgments."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "子どもを家に帰す時間です selects sending children home; こどもをいえにかえすじかんです aligns. The guideline is usage evidence, not a universal prohibition on every spelling alternative. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "OFFICIAL_LANGUAGE_GUIDANCE",
        "url": "https://www.bunka.go.jp/seisaku/bunkashingikai/kokugo/shoiinkai/iinkai_07/pdf/shiryo_2.pdf",
        "dictionary": "文化庁 異字同訓 使い分け例",
        "verifiedOn": "2026-10-24",
        "summary": "Agency for Cultural Affairs examples distinguish 帰す sending back to an original place from 返す returning something to its owner. Master 返す selects give back; Master 帰る is related return/go home with different transitivity."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%BF%94%E3%81%99-458915",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "返す includes returning borrowed things to an owner; the selected send-home 帰す usage is distinguished in the separately inspected official guidance."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000178 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 子どもを家に帰す時間です selects sending children home; こどもをいえにかえすじかんです aligns. The guideline is usage evidence, not a universal prohibition on every spelling alternative. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000017",
          "japanese": "帰る",
          "kana": "かえる",
          "pos": "V1",
          "meanings": {
            "zh-TW": "回去；回家",
            "en": "return; go home"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 帰る go home/return is intransitive, while 帰す sends someone back. The lexical transitivity/derivational family needs curricular adjudication, not assumed universal interchangeability.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000204",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 300,
      "selectionId": "V170S005D000204",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1221250",
      "sourceEntryId": "1221250",
      "japanese": "還り",
      "kana": "かえり",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "還り",
        "correctedKana": "",
        "romaji": "kaeri",
        "baseForm": "還り",
        "meanings": {
          "en": "return; homecoming",
          "zh-TW": "歸途；回家"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "仕事の還りに買い物をします。",
        "coreExampleKana": "しごとの かえりに かいものを します。",
        "coreExampleTranslations": {
          "en": "I shop on my way home from work.",
          "zh-TW": "我下班回家途中買東西。"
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
      "sourceRef": "Source005:1221250",
      "sourceEntryId": "1221250",
      "japanese": "還り",
      "kana": "かえり",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000204",
      "sourceId": "N4-SRC-005",
      "entryId": "1221250",
      "japanese": "還り",
      "kana": "かえり",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000204",
      "romaji": "kaeri",
      "baseForm": "還り",
      "canonicalHeadword": "還り",
      "meanings": {
        "en": "return; homecoming",
        "zh-TW": "歸途；回家"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "仕事の還りに買い物をします。",
      "coreExampleKana": "しごとの かえりに かいものを します。",
      "coreExampleTranslations": {
        "en": "I shop on my way home from work.",
        "zh-TW": "我下班回家途中買東西。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "還り",
      "kana": "かえり",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000710"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000710",
        "japanese": "帰り",
        "kana": "かえり",
        "pos": "N",
        "meanings": {
          "zh-TW": "回程；回家路上",
          "en": "return; way home"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000710"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "帰り／還り explicitly attests returning or the way home. The selected work-home journey overlaps Master 帰り/かえり. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "帰り／還り explicitly attests returning or the way home. The selected work-home journey overlaps Master 帰り/かえり."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaeri compared with source かえり. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "仕事の還りに買い物をします selects the homeward trip; しごとのかえりにかいものをします aligns. Source glyph remains preserved; variant presentation still requires editorial reconciliation. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"return; homecoming\",\"zh-TW\":\"歸途；回家\"}. Both translations express shopping on the way home from work. No separate historical return sense is selected."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "仕事の還りに買い物をします selects the homeward trip; しごとのかえりにかいものをします aligns. Source glyph remains preserved; variant presentation still requires editorial reconciliation."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: しごとの かえりに かいものを します。 仕事の還りに買い物をします selects the homeward trip; しごとのかえりにかいものをします aligns. Source glyph remains preserved; variant presentation still requires editorial reconciliation."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations express shopping on the way home from work. No separate historical return sense is selected."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations express shopping on the way home from work. No separate historical return sense is selected."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "仕事の還りに買い物をします selects the homeward trip; しごとのかえりにかいものをします aligns. Source glyph remains preserved; variant presentation still requires editorial reconciliation. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%B8%B0%E3%82%8A-458953",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "帰り／還り explicitly attests returning or the way home. The selected work-home journey overlaps Master 帰り/かえり."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "0c5912814721b6238c00e5b211aed9128ebcf13f",
        "summary": "Current V000710 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 仕事の還りに買い物をします selects the homeward trip; しごとのかえりにかいものをします aligns. Source glyph remains preserved; variant presentation still requires editorial reconciliation. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  }
];
