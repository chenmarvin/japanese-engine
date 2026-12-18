'use strict';
// Authored GPT-6 AI recommendations, not editorial decisions. Native source and pending flags remain intact.
module.exports = [
  {
    "selectionId": "V170S005D000055",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 151,
      "selectionId": "V170S005D000055",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1074260",
      "sourceEntryId": "1074260",
      "japanese": "洋袴",
      "kana": "ズボン",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "洋袴",
        "correctedKana": "",
        "romaji": "zubon",
        "baseForm": "洋袴",
        "meanings": {
          "en": "trousers; pants",
          "zh-TW": "長褲"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "新しい洋袴を買いました。",
        "coreExampleKana": "あたらしい ズボンを かいました。",
        "coreExampleTranslations": {
          "en": "I bought new trousers.",
          "zh-TW": "我買了新長褲。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical or rare kanji spelling: check modern orthography, duplicate Master equivalents, kana fidelity, and curriculum suitability before approval.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1074260",
      "sourceEntryId": "1074260",
      "japanese": "洋袴",
      "kana": "ズボン",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000055",
      "sourceId": "N4-SRC-005",
      "entryId": "1074260",
      "japanese": "洋袴",
      "kana": "ズボン",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000055",
      "romaji": "zubon",
      "baseForm": "洋袴",
      "canonicalHeadword": "洋袴",
      "meanings": {
        "en": "trousers; pants",
        "zh-TW": "長褲"
      },
      "reviewNote": "Historical or rare kanji spelling: check modern orthography, duplicate Master equivalents, kana fidelity, and curriculum suitability before approval.",
      "coreExampleJapanese": "新しい洋袴を買いました。",
      "coreExampleKana": "あたらしい ズボンを かいました。",
      "coreExampleTranslations": {
        "en": "I bought new trousers.",
        "zh-TW": "我買了新長褲。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "洋袴",
      "kana": "ズボン",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000506"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000506",
        "japanese": "ズボン",
        "kana": "ズボン",
        "pos": "N",
        "meanings": {
          "zh-TW": "褲子",
          "en": "trousers; pants"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000506"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "洋袴 is explicitly attested as a written form of ズボン in the 精選日本国語大辞典 supplementary note. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "洋袴 is explicitly attested as a written form of ズボン in the 精選日本国語大辞典 supplementary note."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "zubon compared with source ズボン. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "Buying new trousers uses the garment noun as the object of 買いました; modern katakana is the useful default, and the unusual written form is not a new selected sense. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "洋袴 is explicitly attested as a written form of ズボン in the 精選日本国語大辞典 supplementary note. New trousers / 新長褲 preserves 新しい and past buying; the omitted subject permits I/我 as a pedagogical inference."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "Buying new trousers uses the garment noun as the object of 買いました; modern katakana is the useful default, and the unusual written form is not a new selected sense."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あたらしい ズボンを かいました。 Buying new trousers uses the garment noun as the object of 買いました; modern katakana is the useful default, and the unusual written form is not a new selected sense."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "New trousers / 新長褲 preserves 新しい and past buying; the omitted subject permits I/我 as a pedagogical inference."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "New trousers / 新長褲 preserves 新しい and past buying; the omitted subject permits I/我 as a pedagogical inference."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Buying new trousers uses the garment noun as the object of 買いました; modern katakana is the useful default, and the unusual written form is not a new selected sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%9A%E3%81%BC%E3%82%93-2053812",
        "dictionary": "精選版 日本国語大辞典・補注（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "洋袴 is explicitly attested as a written form of ズボン in the 精選日本国語大辞典 supplementary note."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000506 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 洋袴 is explicitly attested as a written form of ズボン in the 精選日本国語大辞典 supplementary note. Buying new trousers uses the garment noun as the object of 買いました; modern katakana is the useful default, and the unusual written form is not a new selected sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000056",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 152,
      "selectionId": "V170S005D000056",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1108180",
      "sourceEntryId": "1108180",
      "japanese": "ＦＡＸ",
      "kana": "ファックス",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "ＦＡＸ",
        "correctedKana": "",
        "romaji": "fakkusu",
        "baseForm": "ＦＡＸ",
        "meanings": {
          "en": "fax; facsimile",
          "zh-TW": "傳真"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "書類をＦＡＸで送ります。",
        "coreExampleKana": "しょるいを ファックスで おくります。",
        "coreExampleTranslations": {
          "en": "I will send the documents by fax.",
          "zh-TW": "我要用傳真寄送文件。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical or rare kanji spelling: check modern orthography, duplicate Master equivalents, kana fidelity, and curriculum suitability before approval.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1108180",
      "sourceEntryId": "1108180",
      "japanese": "ＦＡＸ",
      "kana": "ファックス",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000056",
      "sourceId": "N4-SRC-005",
      "entryId": "1108180",
      "japanese": "ＦＡＸ",
      "kana": "ファックス",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000056",
      "romaji": "fakkusu",
      "baseForm": "ＦＡＸ",
      "canonicalHeadword": "ＦＡＸ",
      "meanings": {
        "en": "fax; facsimile",
        "zh-TW": "傳真"
      },
      "reviewNote": "Historical or rare kanji spelling: check modern orthography, duplicate Master equivalents, kana fidelity, and curriculum suitability before approval.",
      "coreExampleJapanese": "書類をＦＡＸで送ります。",
      "coreExampleKana": "しょるいを ファックスで おくります。",
      "coreExampleTranslations": {
        "en": "I will send the documents by fax.",
        "zh-TW": "我要用傳真寄送文件。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "FAX",
      "kana": "ファックス",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001054"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001054",
        "japanese": "ファックス",
        "kana": "ファックス",
        "pos": "N",
        "meanings": {
          "zh-TW": "待審：fax",
          "en": "fax"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001054"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001054",
          "locale": "zh-TW",
          "value": "待審：fax",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "The ファックス entry attests facsimile communication; fullwidth ＦＡＸ is retained in source while canonical inspection normalizes Latin width to FAX. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "The ファックス entry attests facsimile communication; fullwidth ＦＡＸ is retained in source while canonical inspection normalizes Latin width to FAX."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "fakkusu compared with source ファックス. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "書類をＦＡＸで送ります uses the noun as the means of sending. Raw n/vs/vt does not make this a suru-verb example. Raw n/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "The ファックス entry attests facsimile communication; fullwidth ＦＡＸ is retained in source while canonical inspection normalizes Latin width to FAX. Documents / 文件 and by fax / 用傳真 align. Chinese 我要 supplies intention compatible with a contextual nonpast, not uniquely asserted by Japanese. Existing Master Chinese 待審：fax is not verified translation evidence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "書類をＦＡＸで送ります uses the noun as the means of sending. Raw n/vs/vt does not make this a suru-verb example."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: しょるいを ファックスで おくります。 書類をＦＡＸで送ります uses the noun as the means of sending. Raw n/vs/vt does not make this a suru-verb example."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Documents / 文件 and by fax / 用傳真 align. Chinese 我要 supplies intention compatible with a contextual nonpast, not uniquely asserted by Japanese. Existing Master Chinese 待審：fax is not verified translation evidence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Documents / 文件 and by fax / 用傳真 align. Chinese 我要 supplies intention compatible with a contextual nonpast, not uniquely asserted by Japanese. Existing Master Chinese 待審：fax is not verified translation evidence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "書類をＦＡＸで送ります uses the noun as the means of sending. Raw n/vs/vt does not make this a suru-verb example. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%B5%E3%81%82%E3%81%A4%E3%81%8F%E3%81%99-3217300",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The ファックス entry attests facsimile communication; fullwidth ＦＡＸ is retained in source while canonical inspection normalizes Latin width to FAX."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V001054 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: The ファックス entry attests facsimile communication; fullwidth ＦＡＸ is retained in source while canonical inspection normalizes Latin width to FAX. 書類をＦＡＸで送ります uses the noun as the means of sending. Raw n/vs/vt does not make this a suru-verb example. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000057",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 153,
      "selectionId": "V170S005D000057",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1149830",
      "sourceEntryId": "1149830",
      "japanese": "亜米利加",
      "kana": "アメリカ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "亜米利加",
        "correctedKana": "",
        "romaji": "amerika",
        "baseForm": "亜米利加",
        "meanings": {
          "en": "America; United States",
          "zh-TW": "美國"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "兄は亜米利加で働いています。",
        "coreExampleKana": "あには アメリカで はたらいて います。",
        "coreExampleTranslations": {
          "en": "My older brother works in America.",
          "zh-TW": "我哥哥在美國工作。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Historical or rare kanji spelling: check modern orthography, duplicate Master equivalents, kana fidelity, and curriculum suitability before approval.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1149830",
      "sourceEntryId": "1149830",
      "japanese": "亜米利加",
      "kana": "アメリカ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000057",
      "sourceId": "N4-SRC-005",
      "entryId": "1149830",
      "japanese": "亜米利加",
      "kana": "アメリカ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000057",
      "romaji": "amerika",
      "baseForm": "亜米利加",
      "canonicalHeadword": "亜米利加",
      "meanings": {
        "en": "America; United States",
        "zh-TW": "美國"
      },
      "reviewNote": "Historical or rare kanji spelling: check modern orthography, duplicate Master equivalents, kana fidelity, and curriculum suitability before approval.",
      "coreExampleJapanese": "兄は亜米利加で働いています。",
      "coreExampleKana": "あには アメリカで はたらいて います。",
      "coreExampleTranslations": {
        "en": "My older brother works in America.",
        "zh-TW": "我哥哥在美國工作。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "亜米利加",
      "kana": "アメリカ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000618"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000618",
        "japanese": "アメリカ",
        "kana": "アメリカ",
        "pos": "N",
        "meanings": {
          "zh-TW": "美國；美洲",
          "en": "America"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000618"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "漢字ペディア explicitly lists 亜米利加/アメリカ for the Americas and, separately, the United States. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "漢字ペディア explicitly lists 亜米利加/アメリカ for the Americas and, separately, the United States."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "amerika compared with source アメリカ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "兄は亜米利加で働いています selects the US gloss here; rare ateji does not supply another slot beyond Master アメリカ. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "漢字ペディア explicitly lists 亜米利加/アメリカ for the Americas and, separately, the United States. My older brother / 哥哥 and works in America / 在美國工作 align under the selected US interpretation; the dictionary does not restrict all アメリカ to the US."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "兄は亜米利加で働いています selects the US gloss here; rare ateji does not supply another slot beyond Master アメリカ."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あには アメリカで はたらいて います。 兄は亜米利加で働いています selects the US gloss here; rare ateji does not supply another slot beyond Master アメリカ."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "My older brother / 哥哥 and works in America / 在美國工作 align under the selected US interpretation; the dictionary does not restrict all アメリカ to the US."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "My older brother / 哥哥 and works in America / 在美國工作 align under the selected US interpretation; the dictionary does not restrict all アメリカ to the US."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "兄は亜米利加で働いています selects the US gloss here; rare ateji does not supply another slot beyond Master アメリカ. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kotoba/0000002100",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-23",
        "summary": "漢字ペディア explicitly lists 亜米利加/アメリカ for the Americas and, separately, the United States."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000618 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 漢字ペディア explicitly lists 亜米利加/アメリカ for the Americas and, separately, the United States. 兄は亜米利加で働いています selects the US gloss here; rare ateji does not supply another slot beyond Master アメリカ. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000058",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 154,
      "selectionId": "V170S005D000058",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1151230",
      "sourceEntryId": "1151230",
      "japanese": "悪",
      "kana": "あく",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "悪",
        "correctedKana": "",
        "romaji": "aku",
        "baseForm": "悪",
        "meanings": {
          "en": "evil; wrongdoing",
          "zh-TW": "惡；邪惡"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "悪を許してはいけません。",
        "coreExampleKana": "あくを ゆるしては いけません。",
        "coreExampleTranslations": {
          "en": "We must not tolerate evil.",
          "zh-TW": "我們不應容忍邪惡。"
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
      "sourceRef": "Source005:1151230",
      "sourceEntryId": "1151230",
      "japanese": "悪",
      "kana": "あく",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000058",
      "sourceId": "N4-SRC-005",
      "entryId": "1151230",
      "japanese": "悪",
      "kana": "あく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000058",
      "romaji": "aku",
      "baseForm": "悪",
      "canonicalHeadword": "悪",
      "meanings": {
        "en": "evil; wrongdoing",
        "zh-TW": "惡；邪惡"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "悪を許してはいけません。",
      "coreExampleKana": "あくを ゆるしては いけません。",
      "coreExampleTranslations": {
        "en": "We must not tolerate evil.",
        "zh-TW": "我們不應容忍邪惡。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "悪",
      "kana": "あく",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000509"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000509",
        "japanese": "開く",
        "kana": "あく",
        "pos": "V1",
        "meanings": {
          "zh-TW": "開；打開（自動詞）",
          "en": "to open; to become open"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000509"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "悪/あく is attested as a noun for evil or wrongdoing; Master 開く/あく is the different opening verb. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "悪/あく is attested as a noun for evil or wrongdoing; Master 開く/あく is the different opening verb."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "aku compared with source あく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "悪を許してはいけません prohibits tolerating evil; separate-slot and curriculum decisions remain pending despite the distinct noun sense. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "悪/あく is attested as a noun for evil or wrongdoing; Master 開く/あく is the different opening verb. Must not tolerate evil / 不應容忍邪惡 preserves the negative obligation. We/我們 is inferred from an omitted subject."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "悪を許してはいけません prohibits tolerating evil; separate-slot and curriculum decisions remain pending despite the distinct noun sense."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あくを ゆるしては いけません。 悪を許してはいけません prohibits tolerating evil; separate-slot and curriculum decisions remain pending despite the distinct noun sense."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Must not tolerate evil / 不應容忍邪惡 preserves the negative obligation. We/我們 is inferred from an omitted subject."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Must not tolerate evil / 不應容忍邪惡 preserves the negative obligation. We/我們 is inferred from an omitted subject."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "悪を許してはいけません prohibits tolerating evil; separate-slot and curriculum decisions remain pending despite the distinct noun sense. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%82%AA-24643",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "悪/あく is attested as a noun for evil or wrongdoing; Master 開く/あく is the different opening verb."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000509 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 悪/あく is attested as a noun for evil or wrongdoing; Master 開く/あく is the different opening verb. 悪を許してはいけません prohibits tolerating evil; separate-slot and curriculum decisions remain pending despite the distinct noun sense. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000059",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 155,
      "selectionId": "V170S005D000059",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1151260",
      "sourceEntryId": "1151260",
      "japanese": "惡い",
      "kana": "わるい",
      "sourcePosEvidence": [
        "adj-i",
        "int"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "惡い",
        "correctedKana": "",
        "romaji": "warui",
        "baseForm": "惡い",
        "meanings": {
          "en": "bad",
          "zh-TW": "壞的；不好"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この惡い習慣を直します。",
        "coreExampleKana": "この わるい しゅうかんを なおします。",
        "coreExampleTranslations": {
          "en": "I will correct this bad habit.",
          "zh-TW": "我要改掉這個壞習慣。"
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
      "sourceRef": "Source005:1151260",
      "sourceEntryId": "1151260",
      "japanese": "惡い",
      "kana": "わるい",
      "sourcePosEvidence": [
        "adj-i",
        "int"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000059",
      "sourceId": "N4-SRC-005",
      "entryId": "1151260",
      "japanese": "惡い",
      "kana": "わるい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i",
        "int"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000059",
      "romaji": "warui",
      "baseForm": "惡い",
      "canonicalHeadword": "惡い",
      "meanings": {
        "en": "bad",
        "zh-TW": "壞的；不好"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "この惡い習慣を直します。",
      "coreExampleKana": "この わるい しゅうかんを なおします。",
      "coreExampleTranslations": {
        "en": "I will correct this bad habit.",
        "zh-TW": "我要改掉這個壞習慣。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "惡い",
      "kana": "わるい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000455"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000455",
        "japanese": "悪い",
        "kana": "わるい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "不好的；壞的",
          "en": "bad"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000455"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The 悪い entry supports bad; 漢字ペディア explicitly identifies 惡 as the old form of 悪. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "The 悪い entry supports bad; 漢字ペディア explicitly identifies 惡 as the old form of 悪."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "warui compared with source わるい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この惡い習慣を直します uses the adjective to modify habit. Raw interjection evidence is not exemplified; old glyph use needs orthographic treatment, not another bad-adjective slot. Raw adj-i/int evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "The 悪い entry supports bad; 漢字ペディア explicitly identifies 惡 as the old form of 悪. Correct this bad habit / 改掉這個壞習慣 preserves 直す and badness; future intention is contextual."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この惡い習慣を直します uses the adjective to modify habit. Raw interjection evidence is not exemplified; old glyph use needs orthographic treatment, not another bad-adjective slot."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この わるい しゅうかんを なおします。 この惡い習慣を直します uses the adjective to modify habit. Raw interjection evidence is not exemplified; old glyph use needs orthographic treatment, not another bad-adjective slot."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Correct this bad habit / 改掉這個壞習慣 preserves 直す and badness; future intention is contextual."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Correct this bad habit / 改掉這個壞習慣 preserves 直す and badness; future intention is contextual."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この惡い習慣を直します uses the adjective to modify habit. Raw interjection evidence is not exemplified; old glyph use needs orthographic treatment, not another bad-adjective slot. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%82%AA%E3%81%84-665844",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The 悪い entry supports bad; 漢字ペディア explicitly identifies 惡 as the old form of 悪."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kanji/0000041600",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-23",
        "summary": "悪 character page explicitly lists 惡 as the old form."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000455 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: The 悪い entry supports bad; 漢字ペディア explicitly identifies 惡 as the old form of 悪. この惡い習慣を直します uses the adjective to modify habit. Raw interjection evidence is not exemplified; old glyph use needs orthographic treatment, not another bad-adjective slot. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000060",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 156,
      "selectionId": "V170S005D000060",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1153670",
      "sourceEntryId": "1153670",
      "japanese": "廉い",
      "kana": "やすい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "廉い",
        "correctedKana": "",
        "romaji": "yasui",
        "baseForm": "廉い",
        "meanings": {
          "en": "inexpensive",
          "zh-TW": "便宜的"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この店の野菜は廉いです。",
        "coreExampleKana": "この みせの やさいは やすいです。",
        "coreExampleTranslations": {
          "en": "The vegetables at this shop are inexpensive.",
          "zh-TW": "這家店的蔬菜很便宜。"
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
      "sourceRef": "Source005:1153670",
      "sourceEntryId": "1153670",
      "japanese": "廉い",
      "kana": "やすい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000060",
      "sourceId": "N4-SRC-005",
      "entryId": "1153670",
      "japanese": "廉い",
      "kana": "やすい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000060",
      "romaji": "yasui",
      "baseForm": "廉い",
      "canonicalHeadword": "廉い",
      "meanings": {
        "en": "inexpensive",
        "zh-TW": "便宜的"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "この店の野菜は廉いです。",
      "coreExampleKana": "この みせの やさいは やすいです。",
      "coreExampleTranslations": {
        "en": "The vegetables at this shop are inexpensive.",
        "zh-TW": "這家店的蔬菜很便宜。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "廉い",
      "kana": "やすい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000056"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000056",
        "japanese": "安い",
        "kana": "やすい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "便宜的",
          "en": "cheap; inexpensive"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000056"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The 安い entry explicitly permits 廉い for low price, distinct from the easy-to suffix 易い. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "The 安い entry explicitly permits 廉い for low price, distinct from the easy-to suffix 易い."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yasui compared with source やすい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この店の野菜は廉いです selects inexpensive vegetables; the price sense overlaps Master 安い. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "The 安い entry explicitly permits 廉い for low price, distinct from the easy-to suffix 易い. Vegetables in this shop are inexpensive / 這家店的蔬菜很便宜 aligns with the selected price reading."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この店の野菜は廉いです selects inexpensive vegetables; the price sense overlaps Master 安い."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この みせの やさいは やすいです。 この店の野菜は廉いです selects inexpensive vegetables; the price sense overlaps Master 安い."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Vegetables in this shop are inexpensive / 這家店的蔬菜很便宜 aligns with the selected price reading."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Vegetables in this shop are inexpensive / 這家店的蔬菜很便宜 aligns with the selected price reading."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この店の野菜は廉いです selects inexpensive vegetables; the price sense overlaps Master 安い. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%AE%89%E3%81%84-648307",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The 安い entry explicitly permits 廉い for low price, distinct from the easy-to suffix 易い."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000056 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: The 安い entry explicitly permits 廉い for low price, distinct from the easy-to suffix 易い. この店の野菜は廉いです selects inexpensive vegetables; the price sense overlaps Master 安い. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000061",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 157,
      "selectionId": "V170S005D000061",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1153890",
      "sourceEntryId": "1153890",
      "japanese": "安神",
      "kana": "あんしん",
      "sourcePosEvidence": [
        "adj-na",
        "n",
        "vi",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "安神",
        "correctedKana": "",
        "romaji": "anshin",
        "baseForm": "安神",
        "meanings": {
          "en": "source gloss: peace of mind (kanji and reading require verification)",
          "zh-TW": "來源釋義：安心（漢字與讀音均待核）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "「安神」の読み方を確認します。",
        "coreExampleKana": "「あんじん」の よみかたを かくにんします。",
        "coreExampleTranslations": {
          "en": "I will verify the reading of 安神.",
          "zh-TW": "我將核實「安神」的讀音。"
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
      "sourceRef": "Source005:1153890",
      "sourceEntryId": "1153890",
      "japanese": "安神",
      "kana": "あんしん",
      "sourcePosEvidence": [
        "adj-na",
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000061",
      "sourceId": "N4-SRC-005",
      "entryId": "1153890",
      "japanese": "安神",
      "kana": "あんしん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000061",
      "romaji": "anshin",
      "baseForm": "安神",
      "canonicalHeadword": "安神",
      "meanings": {
        "en": "source gloss: peace of mind (kanji and reading require verification)",
        "zh-TW": "來源釋義：安心（漢字與讀音均待核）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
      "coreExampleJapanese": "「安神」の読み方を確認します。",
      "coreExampleKana": "「あんじん」の よみかたを かくにんします。",
      "coreExampleTranslations": {
        "en": "I will verify the reading of 安神.",
        "zh-TW": "我將核實「安神」的讀音。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "安神",
      "kana": "あんしん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000622"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000622",
        "japanese": "安心",
        "kana": "あんしん",
        "pos": "N",
        "meanings": {
          "zh-TW": "安心；放心",
          "en": "relief; peace of mind"
        }
      }
    ],
    "masterComparison": {
      "relationship": "AMBIGUOUS_SOURCE_SENSE",
      "masterIds": [
        "V000622"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "普及版字通 explicitly attests 安神/あんしん as calming the heart/mind. This does not establish ordinary modern register, every raw POS tag, or the example reading あんじん. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "EXAMPLE_READING_AND_USAGE_EVIDENCE_GAP",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "普及版字通 explicitly attests 安神/あんしん as calming the heart/mind. This does not establish ordinary modern register, every raw POS tag, or the example reading あんじん."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "anshin compared with source あんしん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "The example only says to verify the reading of 安神; its supplied あんじん conflicts with the inspected あんしん entry. A metalinguistic quotation is not a demonstrated peace-of-mind lexical use. Preserve both source あんしん and draft あんじん pending evidence. Raw adj-na/n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "普及版字通 explicitly attests 安神/あんしん as calming the heart/mind. This does not establish ordinary modern register, every raw POS tag, or the example reading あんじん. Current glosses explicitly label the source sense and reading as requiring verification. Example translations describe checking a reading, not lexical reassurance. Do not replace the source with Master 安心 on resemblance alone."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "The example only says to verify the reading of 安神; its supplied あんじん conflicts with the inspected あんしん entry. A metalinguistic quotation is not a demonstrated peace-of-mind lexical use. Preserve both source あんしん and draft あんじん pending evidence."
      },
      "exampleKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: 「あんじん」の よみかたを かくにんします。 The example only says to verify the reading of 安神; its supplied あんじん conflicts with the inspected あんしん entry. A metalinguistic quotation is not a demonstrated peace-of-mind lexical use. Preserve both source あんしん and draft あんじん pending evidence."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current glosses explicitly label the source sense and reading as requiring verification. Example translations describe checking a reading, not lexical reassurance. Do not replace the source with Master 安心 on resemblance alone."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current glosses explicitly label the source sense and reading as requiring verification. Example translations describe checking a reading, not lexical reassurance. Do not replace the source with Master 安心 on resemblance alone."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "The example only says to verify the reading of 安神; its supplied あんじん conflicts with the inspected あんしん entry. A metalinguistic quotation is not a demonstrated peace-of-mind lexical use. Preserve both source あんしん and draft あんじん pending evidence. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%AE%89%E7%A5%9E-2791832",
        "dictionary": "普及版 字通（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "普及版字通 explicitly attests 安神/あんしん as calming the heart/mind. This does not establish ordinary modern register, every raw POS tag, or the example reading あんじん."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000622 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 普及版字通 explicitly attests 安神/あんしん as calming the heart/mind. This does not establish ordinary modern register, every raw POS tag, or the example reading あんじん. The example only says to verify the reading of 安神; its supplied あんじん conflicts with the inspected あんしん entry. A metalinguistic quotation is not a demonstrated peace-of-mind lexical use. Preserve both source あんしん and draft あんじん pending evidence. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000062",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 158,
      "selectionId": "V170S005D000062",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1154330",
      "sourceEntryId": "1154330",
      "japanese": "昏い",
      "kana": "くらい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "昏い",
        "correctedKana": "",
        "romaji": "kurai",
        "baseForm": "昏い",
        "meanings": {
          "en": "dark; dim (literary spelling)",
          "zh-TW": "昏暗；陰暗（文學用字）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "外はもう昏いです。",
        "coreExampleKana": "そとは もう くらいです。",
        "coreExampleTranslations": {
          "en": "It is already dark outside.",
          "zh-TW": "外面已經昏暗了。"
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
      "sourceRef": "Source005:1154330",
      "sourceEntryId": "1154330",
      "japanese": "昏い",
      "kana": "くらい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000062",
      "sourceId": "N4-SRC-005",
      "entryId": "1154330",
      "japanese": "昏い",
      "kana": "くらい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000062",
      "romaji": "kurai",
      "baseForm": "昏い",
      "canonicalHeadword": "昏い",
      "meanings": {
        "en": "dark; dim (literary spelling)",
        "zh-TW": "昏暗；陰暗（文學用字）"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "外はもう昏いです。",
      "coreExampleKana": "そとは もう くらいです。",
      "coreExampleTranslations": {
        "en": "It is already dark outside.",
        "zh-TW": "外面已經昏暗了。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "昏い",
      "kana": "くらい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000553"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000553",
        "japanese": "暗い",
        "kana": "くらい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "昏暗的",
          "en": "dark"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000553"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "暗い explicitly lists 昏い among written forms for dark or dim. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "暗い explicitly lists 昏い among written forms for dark or dim."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kurai compared with source くらい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "外はもう昏いです describes it already being dark outside; historical/literary presentation does not add a selected sense beyond Master 暗い. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "暗い explicitly lists 昏い among written forms for dark or dim. Already dark outside / 外面已經很暗 aligns with もう and the dark-state predicate, without supplying a clock time."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "外はもう昏いです describes it already being dark outside; historical/literary presentation does not add a selected sense beyond Master 暗い."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: そとは もう くらいです。 外はもう昏いです describes it already being dark outside; historical/literary presentation does not add a selected sense beyond Master 暗い."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Already dark outside / 外面已經很暗 aligns with もう and the dark-state predicate, without supplying a clock time."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Already dark outside / 外面已經很暗 aligns with もう and the dark-state predicate, without supplying a clock time."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "外はもう昏いです describes it already being dark outside; historical/literary presentation does not add a selected sense beyond Master 暗い. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%9A%97%E3%81%84-485347",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "暗い explicitly lists 昏い among written forms for dark or dim."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000553 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 暗い explicitly lists 昏い among written forms for dark or dim. 外はもう昏いです describes it already being dark outside; historical/literary presentation does not add a selected sense beyond Master 暗い. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000063",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 159,
      "selectionId": "V170S005D000063",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1154340",
      "sourceEntryId": "1154340",
      "japanese": "位",
      "kana": "くらい",
      "sourcePosEvidence": [
        "n",
        "prt",
        "suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "位",
        "correctedKana": "",
        "romaji": "kurai",
        "baseForm": "位",
        "meanings": {
          "en": "rank; position",
          "zh-TW": "位階；地位"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "彼は高い位に就きました。",
        "coreExampleKana": "かれは たかい くらいに つきました。",
        "coreExampleTranslations": {
          "en": "He attained a high rank.",
          "zh-TW": "他獲得了很高的職位。"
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
      "sourceRef": "Source005:1154340",
      "sourceEntryId": "1154340",
      "japanese": "位",
      "kana": "くらい",
      "sourcePosEvidence": [
        "n",
        "prt",
        "suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000063",
      "sourceId": "N4-SRC-005",
      "entryId": "1154340",
      "japanese": "位",
      "kana": "くらい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "prt",
        "suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000063",
      "romaji": "kurai",
      "baseForm": "位",
      "canonicalHeadword": "位",
      "meanings": {
        "en": "rank; position",
        "zh-TW": "位階；地位"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "彼は高い位に就きました。",
      "coreExampleKana": "かれは たかい くらいに つきました。",
      "coreExampleTranslations": {
        "en": "He attained a high rank.",
        "zh-TW": "他獲得了很高的職位。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "位",
      "kana": "くらい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000553"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000553",
        "japanese": "暗い",
        "kana": "くらい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "昏暗的",
          "en": "dark"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000553"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "位/くらい attests rank or position. Master 暗い/くらい is the unrelated dark adjective. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "位/くらい attests rank or position. Master 暗い/くらい is the unrelated dark adjective."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kurai compared with source くらい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "高い位に就きました selects the rank noun, not the approximate-amount particle/suffix also represented in raw tags. Curriculum/POS separation remains pending. Raw n/prt/suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "位/くらい attests rank or position. Master 暗い/くらい is the unrelated dark adjective. Attained a high rank is aligned; Chinese 很高的職位 narrows rank toward an office and needs the intended social context rather than an automatic exact-equivalence claim."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "高い位に就きました selects the rank noun, not the approximate-amount particle/suffix also represented in raw tags. Curriculum/POS separation remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かれは たかい くらいに つきました。 高い位に就きました selects the rank noun, not the approximate-amount particle/suffix also represented in raw tags. Curriculum/POS separation remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Attained a high rank is aligned; Chinese 很高的職位 narrows rank toward an office and needs the intended social context rather than an automatic exact-equivalence claim."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Attained a high rank is aligned; Chinese 很高的職位 narrows rank toward an office and needs the intended social context rather than an automatic exact-equivalence claim."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "高い位に就きました selects the rank noun, not the approximate-amount particle/suffix also represented in raw tags. Curriculum/POS separation remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%BD%8D-429901",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "位/くらい attests rank or position. Master 暗い/くらい is the unrelated dark adjective."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000553 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 位/くらい attests rank or position. Master 暗い/くらい is the unrelated dark adjective. 高い位に就きました selects the rank noun, not the approximate-amount particle/suffix also represented in raw tags. Curriculum/POS separation remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000064",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 160,
      "selectionId": "V170S005D000064",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1155060",
      "sourceEntryId": "1155060",
      "japanese": "已下",
      "kana": "いか",
      "sourcePosEvidence": [
        "adj-no",
        "n",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "已下",
        "correctedKana": "",
        "romaji": "ika",
        "baseForm": "已下",
        "meanings": {
          "en": "below; not exceeding (historical spelling)",
          "zh-TW": "以下；不超過（舊寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "十人以下の会議です。",
        "coreExampleKana": "じゅうにん いかの かいぎです。",
        "coreExampleTranslations": {
          "en": "It is a meeting of ten people or fewer.",
          "zh-TW": "這是十人以下的會議。"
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
      "sourceRef": "Source005:1155060",
      "sourceEntryId": "1155060",
      "japanese": "已下",
      "kana": "いか",
      "sourcePosEvidence": [
        "adj-no",
        "n",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000064",
      "sourceId": "N4-SRC-005",
      "entryId": "1155060",
      "japanese": "已下",
      "kana": "いか",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "n",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000064",
      "romaji": "ika",
      "baseForm": "已下",
      "canonicalHeadword": "已下",
      "meanings": {
        "en": "below; not exceeding (historical spelling)",
        "zh-TW": "以下；不超過（舊寫法）"
      },
      "reviewNote": "Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.",
      "coreExampleJapanese": "十人以下の会議です。",
      "coreExampleKana": "じゅうにん いかの かいぎです。",
      "coreExampleTranslations": {
        "en": "It is a meeting of ten people or fewer.",
        "zh-TW": "這是十人以下的會議。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "已下",
      "kana": "いか",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000626"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000626",
        "japanese": "以下",
        "kana": "いか",
        "pos": "N",
        "meanings": {
          "zh-TW": "以下；不超過",
          "en": "not more than; below"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000626"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "以下／已下 explicitly includes the boundary in numerical comparisons. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "以下／已下 explicitly includes the boundary in numerical comparisons."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ika compared with source いか. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "十人以下 selects ten or fewer; the example uses 以下 while source is 已下. Keep HEADWORD_SURFACE_REQUIRES_INSPECTION pending; an attested variant is not reviewed surface alignment. Raw adj-no/n/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "以下／已下 explicitly includes the boundary in numerical comparisons. Ten or fewer / 十人以下 includes ten. Do not recast this as strictly fewer than ten or confuse 未満."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "十人以下 selects ten or fewer; the example uses 以下 while source is 已下. Keep HEADWORD_SURFACE_REQUIRES_INSPECTION pending; an attested variant is not reviewed surface alignment."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: じゅうにん いかの かいぎです。 十人以下 selects ten or fewer; the example uses 以下 while source is 已下. Keep HEADWORD_SURFACE_REQUIRES_INSPECTION pending; an attested variant is not reviewed surface alignment."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Ten or fewer / 十人以下 includes ten. Do not recast this as strictly fewer than ten or confuse 未満."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Ten or fewer / 十人以下 includes ten. Do not recast this as strictly fewer than ten or confuse 未満."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "十人以下 selects ten or fewer; the example uses 以下 while source is 已下. Keep HEADWORD_SURFACE_REQUIRES_INSPECTION pending; an attested variant is not reviewed surface alignment. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%BB%A5%E4%B8%8B-430846",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "以下／已下 explicitly includes the boundary in numerical comparisons."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000626 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 以下／已下 explicitly includes the boundary in numerical comparisons. 十人以下 selects ten or fewer; the example uses 以下 while source is 已下. Keep HEADWORD_SURFACE_REQUIRES_INSPECTION pending; an attested variant is not reviewed surface alignment. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000065",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 161,
      "selectionId": "V170S005D000065",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1155120",
      "sourceEntryId": "1155120",
      "japanese": "已上",
      "kana": "いじょう",
      "sourcePosEvidence": [
        "adj-no",
        "conj",
        "exp",
        "n",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "已上",
        "correctedKana": "",
        "romaji": "ijou",
        "baseForm": "已上",
        "meanings": {
          "en": "above; at least (historical spelling)",
          "zh-TW": "以上；至少（舊寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "十八歳以上が対象です。",
        "coreExampleKana": "じゅうはっさい いじょうが たいしょうです。",
        "coreExampleTranslations": {
          "en": "People aged eighteen or older are eligible.",
          "zh-TW": "對象為十八歲以上者。"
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
      "sourceRef": "Source005:1155120",
      "sourceEntryId": "1155120",
      "japanese": "已上",
      "kana": "いじょう",
      "sourcePosEvidence": [
        "adj-no",
        "conj",
        "exp",
        "n",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000065",
      "sourceId": "N4-SRC-005",
      "entryId": "1155120",
      "japanese": "已上",
      "kana": "いじょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "conj",
        "exp",
        "n",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000065",
      "romaji": "ijou",
      "baseForm": "已上",
      "canonicalHeadword": "已上",
      "meanings": {
        "en": "above; at least (historical spelling)",
        "zh-TW": "以上；至少（舊寫法）"
      },
      "reviewNote": "Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.",
      "coreExampleJapanese": "十八歳以上が対象です。",
      "coreExampleKana": "じゅうはっさい いじょうが たいしょうです。",
      "coreExampleTranslations": {
        "en": "People aged eighteen or older are eligible.",
        "zh-TW": "對象為十八歲以上者。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "已上",
      "kana": "いじょう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000633"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000633",
        "japanese": "以上",
        "kana": "いじょう",
        "pos": "N",
        "meanings": {
          "zh-TW": "以上；至少",
          "en": "at least; more than"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000633"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "以上／已上 includes the boundary in numerical lower limits. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "以上／已上 includes the boundary in numerical lower limits."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ijou compared with source いじょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "十八歳以上が対象です selects eligibility at eighteen or older; example 以上 differs from source 已上 and the existing surface flag remains pending. Raw adj-no/conj/exp/n/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "以上／已上 includes the boundary in numerical lower limits. Eighteen or older / 十八歲以上 includes eighteen. Master English more than is not endorsed as precise for this inclusive example."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "十八歳以上が対象です selects eligibility at eighteen or older; example 以上 differs from source 已上 and the existing surface flag remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: じゅうはっさい いじょうが たいしょうです。 十八歳以上が対象です selects eligibility at eighteen or older; example 以上 differs from source 已上 and the existing surface flag remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Eighteen or older / 十八歲以上 includes eighteen. Master English more than is not endorsed as precise for this inclusive example."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Eighteen or older / 十八歲以上 includes eighteen. Master English more than is not endorsed as precise for this inclusive example."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "十八歳以上が対象です selects eligibility at eighteen or older; example 以上 differs from source 已上 and the existing surface flag remains pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%BB%A5%E4%B8%8A-432324",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "以上／已上 includes the boundary in numerical lower limits."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000633 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 以上／已上 includes the boundary in numerical lower limits. 十八歳以上が対象です selects eligibility at eighteen or older; example 以上 differs from source 已上 and the existing surface flag remains pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000066",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 162,
      "selectionId": "V170S005D000066",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1156410",
      "sourceEntryId": "1156410",
      "japanese": "意外",
      "kana": "いがい",
      "sourcePosEvidence": [
        "adj-na",
        "adv-to",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "意外",
        "correctedKana": "",
        "romaji": "igai",
        "baseForm": "意外",
        "meanings": {
          "en": "unexpected; surprising",
          "zh-TW": "意外；出乎意料"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "結果は意外でした。",
        "coreExampleKana": "けっかは いがいでした。",
        "coreExampleTranslations": {
          "en": "The result was unexpected.",
          "zh-TW": "結果出乎意料。"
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
      "sourceRef": "Source005:1156410",
      "sourceEntryId": "1156410",
      "japanese": "意外",
      "kana": "いがい",
      "sourcePosEvidence": [
        "adj-na",
        "adv-to",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000066",
      "sourceId": "N4-SRC-005",
      "entryId": "1156410",
      "japanese": "意外",
      "kana": "いがい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "adv-to",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000066",
      "romaji": "igai",
      "baseForm": "意外",
      "canonicalHeadword": "意外",
      "meanings": {
        "en": "unexpected; surprising",
        "zh-TW": "意外；出乎意料"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "結果は意外でした。",
      "coreExampleKana": "けっかは いがいでした。",
      "coreExampleTranslations": {
        "en": "The result was unexpected.",
        "zh-TW": "結果出乎意料。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "意外",
      "kana": "いがい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000627"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000627",
        "japanese": "以外",
        "kana": "いがい",
        "pos": "N",
        "meanings": {
          "zh-TW": "以外；除了",
          "en": "except; other than"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000627"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "意外/いがい means unexpected or surprising; Master 以外/いがい means except or other than. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "意外/いがい means unexpected or surprising; Master 以外/いがい means except or other than."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "igai compared with source いがい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "結果は意外でした uses a nominal/na-adjectival predicate for an unexpected result, not an exception construction. Raw adj-na/adv-to/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "意外/いがい means unexpected or surprising; Master 以外/いがい means except or other than. The result was unexpected / 結果令人意外 preserves the past result without converting it to exclusion."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "結果は意外でした uses a nominal/na-adjectival predicate for an unexpected result, not an exception construction."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: けっかは いがいでした。 結果は意外でした uses a nominal/na-adjectival predicate for an unexpected result, not an exception construction."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The result was unexpected / 結果令人意外 preserves the past result without converting it to exclusion."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The result was unexpected / 結果令人意外 preserves the past result without converting it to exclusion."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "結果は意外でした uses a nominal/na-adjectival predicate for an unexpected result, not an exception construction. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%84%8F%E5%A4%96-430866",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "意外/いがい means unexpected or surprising; Master 以外/いがい means except or other than."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000627 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 意外/いがい means unexpected or surprising; Master 以外/いがい means except or other than. 結果は意外でした uses a nominal/na-adjectival predicate for an unexpected result, not an exception construction. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000067",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 163,
      "selectionId": "V170S005D000067",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1156560",
      "sourceEntryId": "1156560",
      "japanese": "意志",
      "kana": "いし",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "意志",
        "correctedKana": "",
        "romaji": "ishi",
        "baseForm": "意志",
        "meanings": {
          "en": "will; determination",
          "zh-TW": "意志；決心"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "彼女は強い意志を持っています。",
        "coreExampleKana": "かのじょは つよい いしを もって います。",
        "coreExampleTranslations": {
          "en": "She has strong determination.",
          "zh-TW": "她有堅強的意志。"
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
      "sourceRef": "Source005:1156560",
      "sourceEntryId": "1156560",
      "japanese": "意志",
      "kana": "いし",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000067",
      "sourceId": "N4-SRC-005",
      "entryId": "1156560",
      "japanese": "意志",
      "kana": "いし",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000067",
      "romaji": "ishi",
      "baseForm": "意志",
      "canonicalHeadword": "意志",
      "meanings": {
        "en": "will; determination",
        "zh-TW": "意志；決心"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "彼女は強い意志を持っています。",
      "coreExampleKana": "かのじょは つよい いしを もって います。",
      "coreExampleTranslations": {
        "en": "She has strong determination.",
        "zh-TW": "她有堅強的意志。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "意志",
      "kana": "いし",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000631"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000631",
        "japanese": "石",
        "kana": "いし",
        "pos": "N",
        "meanings": {
          "zh-TW": "石頭",
          "en": "stone"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000631"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "意志 concerns volition or determination; dictionary usage compares 意思 as thoughts/intention. They overlap and require selected-usage comparison rather than a rigid universal distinction. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "意志 concerns volition or determination; dictionary usage compares 意思 as thoughts/intention. They overlap and require selected-usage comparison rather than a rigid universal distinction."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ishi compared with source いし. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "強い意志を持っています selects strong determination. Master 石 is a separate stone noun, and provisional 意思 needs a peer comparison before slot adjudication. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "意志 concerns volition or determination; dictionary usage compares 意思 as thoughts/intention. They overlap and require selected-usage comparison rather than a rigid universal distinction. Has a strong will / 有堅定意志 matches the selected disposition; this does not imply the legal or expressed-wishes sense of 意思 is impossible in other contexts."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "強い意志を持っています selects strong determination. Master 石 is a separate stone noun, and provisional 意思 needs a peer comparison before slot adjudication."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かのじょは つよい いしを もって います。 強い意志を持っています selects strong determination. Master 石 is a separate stone noun, and provisional 意思 needs a peer comparison before slot adjudication."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Has a strong will / 有堅定意志 matches the selected disposition; this does not imply the legal or expressed-wishes sense of 意思 is impossible in other contexts."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Has a strong will / 有堅定意志 matches the selected disposition; this does not imply the legal or expressed-wishes sense of 意思 is impossible in other contexts."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "強い意志を持っています selects strong determination. Master 石 is a separate stone noun, and provisional 意思 needs a peer comparison before slot adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%84%8F%E5%BF%97-30440",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "意志 concerns volition or determination; dictionary usage compares 意思 as thoughts/intention. They overlap and require selected-usage comparison rather than a rigid universal distinction."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%84%8F%E6%80%9D-431909",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "意思 includes intention, wishes or thoughts, including legal usage; the dictionary also notes relations with 意志."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000631 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 意志 concerns volition or determination; dictionary usage compares 意思 as thoughts/intention. They overlap and require selected-usage comparison rather than a rigid universal distinction. 強い意志を持っています selects strong determination. Master 石 is a separate stone noun, and provisional 意思 needs a peer comparison before slot adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000068",
        "sourceSnapshot": {
          "slot": 164,
          "selectionId": "V170S005D000068",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1156610",
          "sourceEntryId": "1156610",
          "japanese": "意思",
          "kana": "いし",
          "sourcePosEvidence": [
            "n"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "意思",
            "correctedKana": "",
            "romaji": "ishi",
            "baseForm": "意思",
            "meanings": {
              "en": "intention; wishes",
              "zh-TW": "意思；意願"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "本人の意思を確認してください。",
            "coreExampleKana": "ほんにんの いしを かくにんして ください。",
            "coreExampleTranslations": {
              "en": "Please confirm the person's wishes.",
              "zh-TW": "請確認當事人的意願。"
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
        "linguisticRisks": [],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "意志 concerns volition or determination; dictionary usage compares 意思 as thoughts/intention. They overlap and require selected-usage comparison rather than a rigid universal distinction. 本人の意思を確認してください asks to confirm the person’s wishes. Master 石 is distinct; compare provisional 意志 without declaring all senses either identical or disjoint. Selected usage must be adjudicated across both provisional entries before any slot decision.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000068",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 164,
      "selectionId": "V170S005D000068",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1156610",
      "sourceEntryId": "1156610",
      "japanese": "意思",
      "kana": "いし",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "意思",
        "correctedKana": "",
        "romaji": "ishi",
        "baseForm": "意思",
        "meanings": {
          "en": "intention; wishes",
          "zh-TW": "意思；意願"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "本人の意思を確認してください。",
        "coreExampleKana": "ほんにんの いしを かくにんして ください。",
        "coreExampleTranslations": {
          "en": "Please confirm the person's wishes.",
          "zh-TW": "請確認當事人的意願。"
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
      "sourceRef": "Source005:1156610",
      "sourceEntryId": "1156610",
      "japanese": "意思",
      "kana": "いし",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000068",
      "sourceId": "N4-SRC-005",
      "entryId": "1156610",
      "japanese": "意思",
      "kana": "いし",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000068",
      "romaji": "ishi",
      "baseForm": "意思",
      "canonicalHeadword": "意思",
      "meanings": {
        "en": "intention; wishes",
        "zh-TW": "意思；意願"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "本人の意思を確認してください。",
      "coreExampleKana": "ほんにんの いしを かくにんして ください。",
      "coreExampleTranslations": {
        "en": "Please confirm the person's wishes.",
        "zh-TW": "請確認當事人的意願。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "意思",
      "kana": "いし",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000631"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000631",
        "japanese": "石",
        "kana": "いし",
        "pos": "N",
        "meanings": {
          "zh-TW": "石頭",
          "en": "stone"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000631"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "意思 includes intention, wishes or thoughts, including legal usage; the dictionary also notes relations with 意志. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "意思 includes intention, wishes or thoughts, including legal usage; the dictionary also notes relations with 意志."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ishi compared with source いし. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "本人の意思を確認してください asks to confirm the person’s wishes. Master 石 is distinct; compare provisional 意志 without declaring all senses either identical or disjoint. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "意思 includes intention, wishes or thoughts, including legal usage; the dictionary also notes relations with 意志. Please confirm the person’s wishes / 請確認本人的意願 preserves 本人 and the request; it does not assert consent has already been given."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "本人の意思を確認してください asks to confirm the person’s wishes. Master 石 is distinct; compare provisional 意志 without declaring all senses either identical or disjoint."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ほんにんの いしを かくにんして ください。 本人の意思を確認してください asks to confirm the person’s wishes. Master 石 is distinct; compare provisional 意志 without declaring all senses either identical or disjoint."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please confirm the person’s wishes / 請確認本人的意願 preserves 本人 and the request; it does not assert consent has already been given."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please confirm the person’s wishes / 請確認本人的意願 preserves 本人 and the request; it does not assert consent has already been given."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "本人の意思を確認してください asks to confirm the person’s wishes. Master 石 is distinct; compare provisional 意志 without declaring all senses either identical or disjoint. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%84%8F%E6%80%9D-431909",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "意思 includes intention, wishes or thoughts, including legal usage; the dictionary also notes relations with 意志."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%84%8F%E5%BF%97-30440",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "意志 concerns volition or determination; dictionary usage compares 意思 as thoughts/intention. They overlap and require selected-usage comparison rather than a rigid universal distinction."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000631 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 意思 includes intention, wishes or thoughts, including legal usage; the dictionary also notes relations with 意志. 本人の意思を確認してください asks to confirm the person’s wishes. Master 石 is distinct; compare provisional 意志 without declaring all senses either identical or disjoint. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000067",
        "sourceSnapshot": {
          "slot": 163,
          "selectionId": "V170S005D000067",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1156560",
          "sourceEntryId": "1156560",
          "japanese": "意志",
          "kana": "いし",
          "sourcePosEvidence": [
            "n"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "意志",
            "correctedKana": "",
            "romaji": "ishi",
            "baseForm": "意志",
            "meanings": {
              "en": "will; determination",
              "zh-TW": "意志；決心"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "彼女は強い意志を持っています。",
            "coreExampleKana": "かのじょは つよい いしを もって います。",
            "coreExampleTranslations": {
              "en": "She has strong determination.",
              "zh-TW": "她有堅強的意志。"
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
        "linguisticRisks": [],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "意思 includes intention, wishes or thoughts, including legal usage; the dictionary also notes relations with 意志. 強い意志を持っています selects strong determination. Master 石 is a separate stone noun, and provisional 意思 needs a peer comparison before slot adjudication. Selected usage must be adjudicated across both provisional entries before any slot decision.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000069",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 165,
      "selectionId": "V170S005D000069",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1156690",
      "sourceEntryId": "1156690",
      "japanese": "意図",
      "kana": "いと",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "意図",
        "correctedKana": "",
        "romaji": "ito",
        "baseForm": "意図",
        "meanings": {
          "en": "intention; aim",
          "zh-TW": "意圖；目的"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "質問の意図が分かりませんでした。",
        "coreExampleKana": "しつもんの いとが わかりませんでした。",
        "coreExampleTranslations": {
          "en": "I didn't understand the intention behind the question.",
          "zh-TW": "我不明白這個問題的用意。"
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
      "sourceRef": "Source005:1156690",
      "sourceEntryId": "1156690",
      "japanese": "意図",
      "kana": "いと",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000069",
      "sourceId": "N4-SRC-005",
      "entryId": "1156690",
      "japanese": "意図",
      "kana": "いと",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000069",
      "romaji": "ito",
      "baseForm": "意図",
      "canonicalHeadword": "意図",
      "meanings": {
        "en": "intention; aim",
        "zh-TW": "意圖；目的"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "質問の意図が分かりませんでした。",
      "coreExampleKana": "しつもんの いとが わかりませんでした。",
      "coreExampleTranslations": {
        "en": "I didn't understand the intention behind the question.",
        "zh-TW": "我不明白這個問題的用意。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "意図",
      "kana": "いと",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000640"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000640",
        "japanese": "糸",
        "kana": "いと",
        "pos": "N",
        "meanings": {
          "zh-TW": "線；絲線",
          "en": "thread"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000640"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "意図 is intention/aim and also supports suru usage; Master 糸/いと is the thread noun. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "意図 is intention/aim and also supports suru usage; Master 糸/いと is the thread noun."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ito compared with source いと. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "質問の意図が分かりませんでした selects a noun in the question’s intention, not a transitive suru example. Controlled POS and curriculum placement remain pending. Raw n/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "意図 is intention/aim and also supports suru usage; Master 糸/いと is the thread noun. Did not understand the intention of the question / 不明白問題的意圖 preserves negative past understanding; it does not imply malicious intent."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "質問の意図が分かりませんでした selects a noun in the question’s intention, not a transitive suru example. Controlled POS and curriculum placement remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: しつもんの いとが わかりませんでした。 質問の意図が分かりませんでした selects a noun in the question’s intention, not a transitive suru example. Controlled POS and curriculum placement remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Did not understand the intention of the question / 不明白問題的意圖 preserves negative past understanding; it does not imply malicious intent."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Did not understand the intention of the question / 不明白問題的意圖 preserves negative past understanding; it does not imply malicious intent."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "質問の意図が分かりませんでした selects a noun in the question’s intention, not a transitive suru example. Controlled POS and curriculum placement remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%84%8F%E5%9B%B3-31653",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "意図 is intention/aim and also supports suru usage; Master 糸/いと is the thread noun."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000640 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 意図 is intention/aim and also supports suru usage; Master 糸/いと is the thread noun. 質問の意図が分かりませんでした selects a noun in the question’s intention, not a transitive suru example. Controlled POS and curriculum placement remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000070",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 166,
      "selectionId": "V170S005D000070",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1156990",
      "sourceEntryId": "1156990",
      "japanese": "易い",
      "kana": "やすい",
      "sourcePosEvidence": [
        "adj-i",
        "suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "易い",
        "correctedKana": "",
        "romaji": "yasui",
        "baseForm": "易い",
        "meanings": {
          "en": "easy to do (suffix)",
          "zh-TW": "容易做；易於"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この本は読み易いです。",
        "coreExampleKana": "この ほんは よみやすいです。",
        "coreExampleTranslations": {
          "en": "This book is easy to read.",
          "zh-TW": "這本書很容易閱讀。"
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
      "sourceRef": "Source005:1156990",
      "sourceEntryId": "1156990",
      "japanese": "易い",
      "kana": "やすい",
      "sourcePosEvidence": [
        "adj-i",
        "suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000070",
      "sourceId": "N4-SRC-005",
      "entryId": "1156990",
      "japanese": "易い",
      "kana": "やすい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i",
        "suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000070",
      "romaji": "yasui",
      "baseForm": "易い",
      "canonicalHeadword": "易い",
      "meanings": {
        "en": "easy to do (suffix)",
        "zh-TW": "容易做；易於"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "この本は読み易いです。",
      "coreExampleKana": "この ほんは よみやすいです。",
      "coreExampleTranslations": {
        "en": "This book is easy to read.",
        "zh-TW": "這本書很容易閱讀。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "易い",
      "kana": "やすい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000056"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000056",
        "japanese": "安い",
        "kana": "やすい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "便宜的",
          "en": "cheap; inexpensive"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000056"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "易い/やすい attests ease or tendency after a verb’s continuative form; the dictionary notes shared etymology with 安い but the selected ease sense differs from price. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "易い/やすい attests ease or tendency after a verb’s continuative form; the dictionary notes shared etymology with 安い but the selected ease sense differs from price."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yasui compared with source やすい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "読み易い selects easy to read. Its suffix/grammar-Help placement needs adjudication rather than duplicate rejection against Master 安い cheap. Raw adj-i/suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "易い/やすい attests ease or tendency after a verb’s continuative form; the dictionary notes shared etymology with 安い but the selected ease sense differs from price. This book is easy to read / 這本書容易閱讀 aligns with 読み易い and does not assert that the book is inexpensive."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "読み易い selects easy to read. Its suffix/grammar-Help placement needs adjudication rather than duplicate rejection against Master 安い cheap."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この ほんは よみやすいです。 読み易い selects easy to read. Its suffix/grammar-Help placement needs adjudication rather than duplicate rejection against Master 安い cheap."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This book is easy to read / 這本書容易閱讀 aligns with 読み易い and does not assert that the book is inexpensive."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This book is easy to read / 這本書容易閱讀 aligns with 読み易い and does not assert that the book is inexpensive."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "読み易い selects easy to read. Its suffix/grammar-Help placement needs adjudication rather than duplicate rejection against Master 安い cheap. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%98%93%E3%81%84-648309",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "易い/やすい attests ease or tendency after a verb’s continuative form; the dictionary notes shared etymology with 安い but the selected ease sense differs from price."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000056 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 易い/やすい attests ease or tendency after a verb’s continuative form; the dictionary notes shared etymology with 安い but the selected ease sense differs from price. 読み易い selects easy to read. Its suffix/grammar-Help placement needs adjudication rather than duplicate rejection against Master 安い cheap. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000071",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 167,
      "selectionId": "V170S005D000071",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1157000",
      "sourceEntryId": "1157000",
      "japanese": "易しい",
      "kana": "やさしい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "易しい",
        "correctedKana": "",
        "romaji": "yasashii",
        "baseForm": "易しい",
        "meanings": {
          "en": "easy; simple (variant spelling)",
          "zh-TW": "簡單；容易（異體寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この問題は易しいです。",
        "coreExampleKana": "この もんだいは やさしいです。",
        "coreExampleTranslations": {
          "en": "This question is easy.",
          "zh-TW": "這個問題很簡單。"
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
      "sourceRef": "Source005:1157000",
      "sourceEntryId": "1157000",
      "japanese": "易しい",
      "kana": "やさしい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000071",
      "sourceId": "N4-SRC-005",
      "entryId": "1157000",
      "japanese": "易しい",
      "kana": "やさしい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000071",
      "romaji": "yasashii",
      "baseForm": "易しい",
      "canonicalHeadword": "易しい",
      "meanings": {
        "en": "easy; simple (variant spelling)",
        "zh-TW": "簡單；容易（異體寫法）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "この問題は易しいです。",
      "coreExampleKana": "この もんだいは やさしいです。",
      "coreExampleTranslations": {
        "en": "This question is easy.",
        "zh-TW": "這個問題很簡單。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "易しい",
      "kana": "やさしい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001125"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001125",
        "japanese": "優しい",
        "kana": "やさしい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "待審：kind",
          "en": "kind"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V001125"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001125",
          "locale": "zh-TW",
          "value": "待審：kind",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "易しい/やさしい is attested as easy or simple; although etymologically related, its selected sense differs from Master 優しい kind. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "easy; simple",
        "zh-TW": "簡單；容易"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "易しい/やさしい is attested as easy or simple; although etymologically related, its selected sense differs from Master 優しい kind."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yasashii compared with source やさしい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この問題は易しいです predicates an easy question/problem. Remove the draft’s unqualified variant-spelling gloss label in an unapplied bilingual proposal; it could imply easy and kind differ only in spelling. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "易しい/やさしい is attested as easy or simple; although etymologically related, its selected sense differs from Master 優しい kind. The example means the problem is easy / 這道題很簡單. Existing Master 待審：kind is an unverified Chinese placeholder, not bilingual support. Proposed glosses easy; simple / 簡單；容易 remain AI recommendations only."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この問題は易しいです predicates an easy question/problem. Remove the draft’s unqualified variant-spelling gloss label in an unapplied bilingual proposal; it could imply easy and kind differ only in spelling."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この もんだいは やさしいです。 この問題は易しいです predicates an easy question/problem. Remove the draft’s unqualified variant-spelling gloss label in an unapplied bilingual proposal; it could imply easy and kind differ only in spelling."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The example means the problem is easy / 這道題很簡單. Existing Master 待審：kind is an unverified Chinese placeholder, not bilingual support. Proposed glosses easy; simple / 簡單；容易 remain AI recommendations only."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The example means the problem is easy / 這道題很簡單. Existing Master 待審：kind is an unverified Chinese placeholder, not bilingual support. Proposed glosses easy; simple / 簡單；容易 remain AI recommendations only."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この問題は易しいです predicates an easy question/problem. Remove the draft’s unqualified variant-spelling gloss label in an unapplied bilingual proposal; it could imply easy and kind differ only in spelling. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%98%93%E3%81%97%E3%81%84-648189",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "易しい/やさしい is attested as easy or simple; although etymologically related, its selected sense differs from Master 優しい kind."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V001125 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 易しい/やさしい is attested as easy or simple; although etymologically related, its selected sense differs from Master 優しい kind. この問題は易しいです predicates an easy question/problem. Remove the draft’s unqualified variant-spelling gloss label in an unapplied bilingual proposal; it could imply easy and kind differ only in spelling. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000072",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 168,
      "selectionId": "V170S005D000072",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1157070",
      "sourceEntryId": "1157070",
      "japanese": "倚子",
      "kana": "いす",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "倚子",
        "correctedKana": "",
        "romaji": "isu",
        "baseForm": "倚子",
        "meanings": {
          "en": "chair (historical spelling)",
          "zh-TW": "椅子（舊寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "椅子に座ってください。",
        "coreExampleKana": "いすに すわって ください。",
        "coreExampleTranslations": {
          "en": "Please sit on the chair.",
          "zh-TW": "請坐在椅子上。"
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
      "sourceRef": "Source005:1157070",
      "sourceEntryId": "1157070",
      "japanese": "倚子",
      "kana": "いす",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000072",
      "sourceId": "N4-SRC-005",
      "entryId": "1157070",
      "japanese": "倚子",
      "kana": "いす",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000072",
      "romaji": "isu",
      "baseForm": "倚子",
      "canonicalHeadword": "倚子",
      "meanings": {
        "en": "chair (historical spelling)",
        "zh-TW": "椅子（舊寫法）"
      },
      "reviewNote": "Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.",
      "coreExampleJapanese": "椅子に座ってください。",
      "coreExampleKana": "いすに すわって ください。",
      "coreExampleTranslations": {
        "en": "Please sit on the chair.",
        "zh-TW": "請坐在椅子上。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "倚子",
      "kana": "いす",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000148"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000148",
        "japanese": "椅子",
        "kana": "いす",
        "pos": "N",
        "meanings": {
          "zh-TW": "椅子",
          "en": "chair"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000148"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "椅子／倚子 explicitly attests いす chair; another listed いし reading does not invalidate the source いす. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "椅子／倚子 explicitly attests いす chair; another listed いし reading does not invalidate the source いす."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "isu compared with source いす. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "椅子に座ってください uses modern 椅子 while source is 倚子. Preserve the surface flag and original spelling; the selected chair sense overlaps Master 椅子. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "椅子／倚子 explicitly attests いす chair; another listed いし reading does not invalidate the source いす. Please sit on the chair / 請坐在椅子上 aligns with the request and location. No historical chair-specific function is established by this example."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "椅子に座ってください uses modern 椅子 while source is 倚子. Preserve the surface flag and original spelling; the selected chair sense overlaps Master 椅子."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いすに すわって ください。 椅子に座ってください uses modern 椅子 while source is 倚子. Preserve the surface flag and original spelling; the selected chair sense overlaps Master 椅子."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please sit on the chair / 請坐在椅子上 aligns with the request and location. No historical chair-specific function is established by this example."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please sit on the chair / 請坐在椅子上 aligns with the request and location. No historical chair-specific function is established by this example."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "椅子に座ってください uses modern 椅子 while source is 倚子. Preserve the surface flag and original spelling; the selected chair sense overlaps Master 椅子. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%A4%85%E5%AD%90-30732",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "椅子／倚子 explicitly attests いす chair; another listed いし reading does not invalidate the source いす."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000148 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 椅子／倚子 explicitly attests いす chair; another listed いし reading does not invalidate the source いす. 椅子に座ってください uses modern 椅子 while source is 倚子. Preserve the surface flag and original spelling; the selected chair sense overlaps Master 椅子. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000073",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 169,
      "selectionId": "V170S005D000073",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1157080",
      "sourceEntryId": "1157080",
      "japanese": "為",
      "kana": "ため",
      "sourcePosEvidence": [
        "adv",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "為",
        "correctedKana": "",
        "romaji": "tame",
        "baseForm": "為",
        "meanings": {
          "en": "benefit; sake; purpose",
          "zh-TW": "為了；利益"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "家族の為に働いています。",
        "coreExampleKana": "かぞくの ために はたらいて います。",
        "coreExampleTranslations": {
          "en": "I work for my family.",
          "zh-TW": "我為了家人而工作。"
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
      "sourceRef": "Source005:1157080",
      "sourceEntryId": "1157080",
      "japanese": "為",
      "kana": "ため",
      "sourcePosEvidence": [
        "adv",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000073",
      "sourceId": "N4-SRC-005",
      "entryId": "1157080",
      "japanese": "為",
      "kana": "ため",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000073",
      "romaji": "tame",
      "baseForm": "為",
      "canonicalHeadword": "為",
      "meanings": {
        "en": "benefit; sake; purpose",
        "zh-TW": "為了；利益"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "家族の為に働いています。",
      "coreExampleKana": "かぞくの ために はたらいて います。",
      "coreExampleTranslations": {
        "en": "I work for my family.",
        "zh-TW": "我為了家人而工作。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "為",
      "kana": "ため",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000941"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000941",
        "japanese": "ため",
        "kana": "ため",
        "pos": "N",
        "meanings": {
          "zh-TW": "目的；為了",
          "en": "purpose; sake"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000941"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The 為 entry’s ため section attests benefit/sake/purpose; the page-title イ is not a replacement reading. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "The 為 entry’s ため section attests benefit/sake/purpose; the page-title イ is not a replacement reading."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tame compared with source ため. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "家族の為に働いています selects working for one’s family, overlapping Master ため; source adv/n tags remain raw evidence. Raw adv/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "The 為 entry’s ため section attests benefit/sake/purpose; the page-title イ is not a replacement reading. Working for the sake of family / 為了家人工作 preserves the beneficiary; the example does not select the causal because sense."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "家族の為に働いています selects working for one’s family, overlapping Master ため; source adv/n tags remain raw evidence."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かぞくの ために はたらいて います。 家族の為に働いています selects working for one’s family, overlapping Master ため; source adv/n tags remain raw evidence."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Working for the sake of family / 為了家人工作 preserves the beneficiary; the example does not select the causal because sense."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Working for the sake of family / 為了家人工作 preserves the beneficiary; the example does not select the causal because sense."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "家族の為に働いています selects working for one’s family, overlapping Master ため; source adv/n tags remain raw evidence. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%82%BA-429915",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The 為 entry’s ため section attests benefit/sake/purpose; the page-title イ is not a replacement reading."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000941 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: The 為 entry’s ため section attests benefit/sake/purpose; the page-title イ is not a replacement reading. 家族の為に働いています selects working for one’s family, overlapping Master ため; source adv/n tags remain raw evidence. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000074",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 170,
      "selectionId": "V170S005D000074",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1157170",
      "sourceEntryId": "1157170",
      "japanese": "為る",
      "kana": "する",
      "sourcePosEvidence": [
        "aux-v",
        "suf",
        "vi",
        "vs-i",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "為る",
        "correctedKana": "",
        "romaji": "suru",
        "baseForm": "為る",
        "meanings": {
          "en": "to do",
          "zh-TW": "做；進行"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "毎朝運動を為る習慣があります。",
        "coreExampleKana": "まいあさ うんどうを する しゅうかんが あります。",
        "coreExampleTranslations": {
          "en": "I have a habit of exercising every morning.",
          "zh-TW": "我有每天早上運動的習慣。"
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
      "sourceRef": "Source005:1157170",
      "sourceEntryId": "1157170",
      "japanese": "為る",
      "kana": "する",
      "sourcePosEvidence": [
        "aux-v",
        "suf",
        "vi",
        "vs-i",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000074",
      "sourceId": "N4-SRC-005",
      "entryId": "1157170",
      "japanese": "為る",
      "kana": "する",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "aux-v",
        "suf",
        "vi",
        "vs-i",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000074",
      "romaji": "suru",
      "baseForm": "為る",
      "canonicalHeadword": "為る",
      "meanings": {
        "en": "to do",
        "zh-TW": "做；進行"
      },
      "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
      "coreExampleJapanese": "毎朝運動を為る習慣があります。",
      "coreExampleKana": "まいあさ うんどうを する しゅうかんが あります。",
      "coreExampleTranslations": {
        "en": "I have a habit of exercising every morning.",
        "zh-TW": "我有每天早上運動的習慣。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "為る",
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
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000018"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "為る/する is attested as an irregular サ変 verb for doing, with multiple raw auxiliaries/verb uses. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "為る/する is attested as an irregular サ変 verb for doing, with multiple raw auxiliaries/verb uses."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "suru compared with source する. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "毎朝運動を為る習慣があります selects lexical doing exercise within a habit. Its written variant overlaps Master する; no new morphology is implemented. Raw aux-v/suf/vi/vs-i/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "為る/する is attested as an irregular サ変 verb for doing, with multiple raw auxiliaries/verb uses. Has a habit of exercising every morning / 有每天早上運動的習慣 preserves frequency and habit rather than a single completed exercise event."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "毎朝運動を為る習慣があります selects lexical doing exercise within a habit. Its written variant overlaps Master する; no new morphology is implemented."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: まいあさ うんどうを する しゅうかんが あります。 毎朝運動を為る習慣があります selects lexical doing exercise within a habit. Its written variant overlaps Master する; no new morphology is implemented."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Has a habit of exercising every morning / 有每天早上運動的習慣 preserves frequency and habit rather than a single completed exercise event."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Has a habit of exercising every morning / 有每天早上運動的習慣 preserves frequency and habit rather than a single completed exercise event."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "毎朝運動を為る習慣があります selects lexical doing exercise within a habit. Its written variant overlaps Master する; no new morphology is implemented. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%82%BA%E3%82%8B-544032",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "為る/する is attested as an irregular サ変 verb for doing, with multiple raw auxiliaries/verb uses."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000018 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 為る/する is attested as an irregular サ変 verb for doing, with multiple raw auxiliaries/verb uses. 毎朝運動を為る習慣があります selects lexical doing exercise within a habit. Its written variant overlaps Master する; no new morphology is implemented. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000075",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 171,
      "selectionId": "V170S005D000075",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1157760",
      "sourceEntryId": "1157760",
      "japanese": "異常",
      "kana": "いじょう",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "異常",
        "correctedKana": "",
        "romaji": "ijou",
        "baseForm": "異常",
        "meanings": {
          "en": "abnormality; unusual condition",
          "zh-TW": "異常；不正常"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "機械に異常が見つかりました。",
        "coreExampleKana": "きかいに いじょうが みつかりました。",
        "coreExampleTranslations": {
          "en": "An abnormality was found in the machine.",
          "zh-TW": "機器發現了異常。"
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
      "sourceRef": "Source005:1157760",
      "sourceEntryId": "1157760",
      "japanese": "異常",
      "kana": "いじょう",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000075",
      "sourceId": "N4-SRC-005",
      "entryId": "1157760",
      "japanese": "異常",
      "kana": "いじょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000075",
      "romaji": "ijou",
      "baseForm": "異常",
      "canonicalHeadword": "異常",
      "meanings": {
        "en": "abnormality; unusual condition",
        "zh-TW": "異常；不正常"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "機械に異常が見つかりました。",
      "coreExampleKana": "きかいに いじょうが みつかりました。",
      "coreExampleTranslations": {
        "en": "An abnormality was found in the machine.",
        "zh-TW": "機器發現了異常。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "異常",
      "kana": "いじょう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000633"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000633",
        "japanese": "以上",
        "kana": "いじょう",
        "pos": "N",
        "meanings": {
          "zh-TW": "以上；至少",
          "en": "at least; more than"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000633"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "異常 denotes departure from normal. Dictionary usage compares 異状 as an abnormal state and notes overlapping noun usage; this is not an absolute spelling rule. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "coreExampleTranslations": {
        "en": "An abnormality was found in the machine.",
        "zh-TW": "發現機器有異常。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "異常 denotes departure from normal. Dictionary usage compares 異状 as an abnormal state and notes overlapping noun usage; this is not an absolute spelling rule."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ijou compared with source いじょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "機械に異常が見つかりました reports an abnormality found in the machine. Master 以上 is a distinct threshold expression; compare provisional 異状 before slot adjudication. Raw adj-na/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "異常 denotes departure from normal. Dictionary usage compares 異状 as an abnormal state and notes overlapping noun usage; this is not an absolute spelling rule. English passive finding is aligned. Chinese 機器發現了異常。 assigns finding to the machine; propose 發現機器有異常。 to preserve the machine as the location of the abnormality. This correction is unapplied under deferral."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "機械に異常が見つかりました reports an abnormality found in the machine. Master 以上 is a distinct threshold expression; compare provisional 異状 before slot adjudication."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: きかいに いじょうが みつかりました。 機械に異常が見つかりました reports an abnormality found in the machine. Master 以上 is a distinct threshold expression; compare provisional 異状 before slot adjudication."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English passive finding is aligned. Chinese 機器發現了異常。 assigns finding to the machine; propose 發現機器有異常。 to preserve the machine as the location of the abnormality. This correction is unapplied under deferral."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English passive finding is aligned. Chinese 機器發現了異常。 assigns finding to the machine; propose 發現機器有異常。 to preserve the machine as the location of the abnormality. This correction is unapplied under deferral."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "機械に異常が見つかりました reports an abnormality found in the machine. Master 以上 is a distinct threshold expression; compare provisional 異状 before slot adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%95%B0%E5%B8%B8-432330",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "異常 denotes departure from normal. Dictionary usage compares 異状 as an abnormal state and notes overlapping noun usage; this is not an absolute spelling rule."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%95%B0%E7%8A%B6-432327",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "異状 denotes an unusual or abnormal state; its noun usage overlaps 異常 in some contexts, requiring peer adjudication."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000633 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 異常 denotes departure from normal. Dictionary usage compares 異状 as an abnormal state and notes overlapping noun usage; this is not an absolute spelling rule. 機械に異常が見つかりました reports an abnormality found in the machine. Master 以上 is a distinct threshold expression; compare provisional 異状 before slot adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000076",
        "sourceSnapshot": {
          "slot": 172,
          "selectionId": "V170S005D000076",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1157800",
          "sourceEntryId": "1157800",
          "japanese": "異状",
          "kana": "いじょう",
          "sourcePosEvidence": [
            "n"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "異状",
            "correctedKana": "",
            "romaji": "ijou",
            "baseForm": "異状",
            "meanings": {
              "en": "something wrong; unusual state",
              "zh-TW": "異狀；異常情況"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "体に異状はありませんか。",
            "coreExampleKana": "からだに いじょうは ありませんか。",
            "coreExampleTranslations": {
              "en": "Is anything wrong with your body?",
              "zh-TW": "身體有沒有任何異狀？"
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
        "linguisticRisks": [],
        "relationship": "OVERLAPPING_SELECTED_SENSES",
        "rationale": "異常 denotes departure from normal. Dictionary usage compares 異状 as an abnormal state and notes overlapping noun usage; this is not an absolute spelling rule. 体に異状はありませんか asks whether there is anything wrong with the body. Master 以上 is a distinct expression, and peer 異常 must not be automatically rejected or approved. Selected usage must be adjudicated across both provisional entries before any slot decision.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000076",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 172,
      "selectionId": "V170S005D000076",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1157800",
      "sourceEntryId": "1157800",
      "japanese": "異状",
      "kana": "いじょう",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "異状",
        "correctedKana": "",
        "romaji": "ijou",
        "baseForm": "異状",
        "meanings": {
          "en": "something wrong; unusual state",
          "zh-TW": "異狀；異常情況"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "体に異状はありませんか。",
        "coreExampleKana": "からだに いじょうは ありませんか。",
        "coreExampleTranslations": {
          "en": "Is anything wrong with your body?",
          "zh-TW": "身體有沒有任何異狀？"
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
      "sourceRef": "Source005:1157800",
      "sourceEntryId": "1157800",
      "japanese": "異状",
      "kana": "いじょう",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000076",
      "sourceId": "N4-SRC-005",
      "entryId": "1157800",
      "japanese": "異状",
      "kana": "いじょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000076",
      "romaji": "ijou",
      "baseForm": "異状",
      "canonicalHeadword": "異状",
      "meanings": {
        "en": "something wrong; unusual state",
        "zh-TW": "異狀；異常情況"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "体に異状はありませんか。",
      "coreExampleKana": "からだに いじょうは ありませんか。",
      "coreExampleTranslations": {
        "en": "Is anything wrong with your body?",
        "zh-TW": "身體有沒有任何異狀？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "異状",
      "kana": "いじょう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000633"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000633",
        "japanese": "以上",
        "kana": "いじょう",
        "pos": "N",
        "meanings": {
          "zh-TW": "以上；至少",
          "en": "at least; more than"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000633"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "異状 denotes an unusual or abnormal state; its noun usage overlaps 異常 in some contexts, requiring peer adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "異状 denotes an unusual or abnormal state; its noun usage overlaps 異常 in some contexts, requiring peer adjudication."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ijou compared with source いじょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "体に異状はありませんか asks whether there is anything wrong with the body. Master 以上 is a distinct expression, and peer 異常 must not be automatically rejected or approved. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "異状 denotes an unusual or abnormal state; its noun usage overlaps 異常 in some contexts, requiring peer adjudication. Is there anything wrong with your body / 身體有沒有異狀 preserves the question and absence/presence check; it makes no clinical diagnosis."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "体に異状はありませんか asks whether there is anything wrong with the body. Master 以上 is a distinct expression, and peer 異常 must not be automatically rejected or approved."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: からだに いじょうは ありませんか。 体に異状はありませんか asks whether there is anything wrong with the body. Master 以上 is a distinct expression, and peer 異常 must not be automatically rejected or approved."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Is there anything wrong with your body / 身體有沒有異狀 preserves the question and absence/presence check; it makes no clinical diagnosis."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Is there anything wrong with your body / 身體有沒有異狀 preserves the question and absence/presence check; it makes no clinical diagnosis."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "体に異状はありませんか asks whether there is anything wrong with the body. Master 以上 is a distinct expression, and peer 異常 must not be automatically rejected or approved. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%95%B0%E7%8A%B6-432327",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "異状 denotes an unusual or abnormal state; its noun usage overlaps 異常 in some contexts, requiring peer adjudication."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%95%B0%E5%B8%B8-432330",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "異常 denotes departure from normal. Dictionary usage compares 異状 as an abnormal state and notes overlapping noun usage; this is not an absolute spelling rule."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000633 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 異状 denotes an unusual or abnormal state; its noun usage overlaps 異常 in some contexts, requiring peer adjudication. 体に異状はありませんか asks whether there is anything wrong with the body. Master 以上 is a distinct expression, and peer 異常 must not be automatically rejected or approved. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000075",
        "sourceSnapshot": {
          "slot": 171,
          "selectionId": "V170S005D000075",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1157760",
          "sourceEntryId": "1157760",
          "japanese": "異常",
          "kana": "いじょう",
          "sourcePosEvidence": [
            "adj-na",
            "n"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "異常",
            "correctedKana": "",
            "romaji": "ijou",
            "baseForm": "異常",
            "meanings": {
              "en": "abnormality; unusual condition",
              "zh-TW": "異常；不正常"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "機械に異常が見つかりました。",
            "coreExampleKana": "きかいに いじょうが みつかりました。",
            "coreExampleTranslations": {
              "en": "An abnormality was found in the machine.",
              "zh-TW": "機器發現了異常。"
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
        "linguisticRisks": [],
        "relationship": "OVERLAPPING_SELECTED_SENSES",
        "rationale": "異状 denotes an unusual or abnormal state; its noun usage overlaps 異常 in some contexts, requiring peer adjudication. 機械に異常が見つかりました reports an abnormality found in the machine. Master 以上 is a distinct threshold expression; compare provisional 異状 before slot adjudication. Selected usage must be adjudicated across both provisional entries before any slot decision.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000077",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 173,
      "selectionId": "V170S005D000077",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1158160",
      "sourceEntryId": "1158160",
      "japanese": "移す",
      "kana": "うつす",
      "sourcePosEvidence": [
        "v5s",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "移す",
        "correctedKana": "",
        "romaji": "utsusu",
        "baseForm": "移す",
        "meanings": {
          "en": "move; transfer",
          "zh-TW": "移動；轉移"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "机を窓の近くに移しました。",
        "coreExampleKana": "つくえを まどの ちかくに うつしました。",
        "coreExampleTranslations": {
          "en": "I moved the desk near the window.",
          "zh-TW": "我把桌子移到窗邊。"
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
      "sourceRef": "Source005:1158160",
      "sourceEntryId": "1158160",
      "japanese": "移す",
      "kana": "うつす",
      "sourcePosEvidence": [
        "v5s",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000077",
      "sourceId": "N4-SRC-005",
      "entryId": "1158160",
      "japanese": "移す",
      "kana": "うつす",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5s",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000077",
      "romaji": "utsusu",
      "baseForm": "移す",
      "canonicalHeadword": "移す",
      "meanings": {
        "en": "move; transfer",
        "zh-TW": "移動；轉移"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "机を窓の近くに移しました。",
      "coreExampleKana": "つくえを まどの ちかくに うつしました。",
      "coreExampleTranslations": {
        "en": "I moved the desk near the window.",
        "zh-TW": "我把桌子移到窗邊。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "移す",
      "kana": "うつす",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000654"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000654",
        "japanese": "写す",
        "kana": "うつす",
        "pos": "V1",
        "meanings": {
          "zh-TW": "抄寫；拍攝",
          "en": "copy; photograph"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000654"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "移す/うつす is a transitive move/transfer verb; Master 写す/うつす selects copy/photograph. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "移す/うつす is a transitive move/transfer verb; Master 写す/うつす selects copy/photograph."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "utsusu compared with source うつす. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "机を窓の近くに移しました moves a desk near the window. Inflected 移しました supports the usage but does not close the existing headword-surface review flag. Raw v5s/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "移す/うつす is a transitive move/transfer verb; Master 写す/うつす selects copy/photograph. Moved the desk near the window / 把桌子移到窗邊 preserves the moved object and destination; it does not select copying an image of a desk."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "机を窓の近くに移しました moves a desk near the window. Inflected 移しました supports the usage but does not close the existing headword-surface review flag."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: つくえを まどの ちかくに うつしました。 机を窓の近くに移しました moves a desk near the window. Inflected 移しました supports the usage but does not close the existing headword-surface review flag."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Moved the desk near the window / 把桌子移到窗邊 preserves the moved object and destination; it does not select copying an image of a desk."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Moved the desk near the window / 把桌子移到窗邊 preserves the moved object and destination; it does not select copying an image of a desk."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "机を窓の近くに移しました moves a desk near the window. Inflected 移しました supports the usage but does not close the existing headword-surface review flag. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%A7%BB%E3%81%99-440805",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "移す/うつす is a transitive move/transfer verb; Master 写す/うつす selects copy/photograph."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000654 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 移す/うつす is a transitive move/transfer verb; Master 写す/うつす selects copy/photograph. 机を窓の近くに移しました moves a desk near the window. Inflected 移しました supports the usage but does not close the existing headword-surface review flag. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000078",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 174,
      "selectionId": "V170S005D000078",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1158210",
      "sourceEntryId": "1158210",
      "japanese": "遷る",
      "kana": "うつる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "遷る",
        "correctedKana": "",
        "romaji": "utsuru",
        "baseForm": "遷る",
        "meanings": {
          "en": "move; shift; transfer",
          "zh-TW": "移動；轉移"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "彼は別の部署に遷りました。",
        "coreExampleKana": "かれは べつの ぶしょに うつりました。",
        "coreExampleTranslations": {
          "en": "He transferred to another department.",
          "zh-TW": "他調到另一個部門。"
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
      "sourceRef": "Source005:1158210",
      "sourceEntryId": "1158210",
      "japanese": "遷る",
      "kana": "うつる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000078",
      "sourceId": "N4-SRC-005",
      "entryId": "1158210",
      "japanese": "遷る",
      "kana": "うつる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000078",
      "romaji": "utsuru",
      "baseForm": "遷る",
      "canonicalHeadword": "遷る",
      "meanings": {
        "en": "move; shift; transfer",
        "zh-TW": "移動；轉移"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "彼は別の部署に遷りました。",
      "coreExampleKana": "かれは べつの ぶしょに うつりました。",
      "coreExampleTranslations": {
        "en": "He transferred to another department.",
        "zh-TW": "他調到另一個部門。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "遷る",
      "kana": "うつる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000655"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000655",
        "japanese": "移る",
        "kana": "うつる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "移動；轉移",
          "en": "move; transfer"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000655"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "移る／遷る explicitly attests movement or transfer. The selected department-transfer sense overlaps Master 移る, without proving all written forms interchangeable in every sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "移る／遷る explicitly attests movement or transfer. The selected department-transfer sense overlaps Master 移る, without proving all written forms interchangeable in every sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "utsuru compared with source うつる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "彼は別の部署に遷りました selects an intransitive transfer to another department. Keep the existing inflected-surface flag pending and preserve 遷る exactly. Raw v5r/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "移る／遷る explicitly attests movement or transfer. The selected department-transfer sense overlaps Master 移る, without proving all written forms interchangeable in every sense. He moved to another department / 他調到別的部門 aligns with transfer and destination, without inventing a promotion."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼は別の部署に遷りました selects an intransitive transfer to another department. Keep the existing inflected-surface flag pending and preserve 遷る exactly."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かれは べつの ぶしょに うつりました。 彼は別の部署に遷りました selects an intransitive transfer to another department. Keep the existing inflected-surface flag pending and preserve 遷る exactly."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "He moved to another department / 他調到別的部門 aligns with transfer and destination, without inventing a promotion."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "He moved to another department / 他調到別的部門 aligns with transfer and destination, without inventing a promotion."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "彼は別の部署に遷りました selects an intransitive transfer to another department. Keep the existing inflected-surface flag pending and preserve 遷る exactly. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%A7%BB%E3%82%8B-440930",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "移る／遷る explicitly attests movement or transfer. The selected department-transfer sense overlaps Master 移る, without proving all written forms interchangeable in every sense."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000655 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 移る／遷る explicitly attests movement or transfer. The selected department-transfer sense overlaps Master 移る, without proving all written forms interchangeable in every sense. 彼は別の部署に遷りました selects an intransitive transfer to another department. Keep the existing inflected-surface flag pending and preserve 遷る exactly. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000079",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 175,
      "selectionId": "V170S005D000079",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1158900",
      "sourceEntryId": "1158900",
      "japanese": "違憲",
      "kana": "いけん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "違憲",
        "correctedKana": "",
        "romaji": "iken",
        "baseForm": "違憲",
        "meanings": {
          "en": "unconstitutional",
          "zh-TW": "違憲"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "その法律は違憲だと判断されました。",
        "coreExampleKana": "その ほうりつは いけんだと はんだんされました。",
        "coreExampleTranslations": {
          "en": "The law was ruled unconstitutional.",
          "zh-TW": "那項法律被判定違憲。"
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
      "sourceRef": "Source005:1158900",
      "sourceEntryId": "1158900",
      "japanese": "違憲",
      "kana": "いけん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000079",
      "sourceId": "N4-SRC-005",
      "entryId": "1158900",
      "japanese": "違憲",
      "kana": "いけん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000079",
      "romaji": "iken",
      "baseForm": "違憲",
      "canonicalHeadword": "違憲",
      "meanings": {
        "en": "unconstitutional",
        "zh-TW": "違憲"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "その法律は違憲だと判断されました。",
      "coreExampleKana": "その ほうりつは いけんだと はんだんされました。",
      "coreExampleTranslations": {
        "en": "The law was ruled unconstitutional.",
        "zh-TW": "那項法律被判定違憲。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "違憲",
      "kana": "いけん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000630"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000630",
        "japanese": "意見",
        "kana": "いけん",
        "pos": "N",
        "meanings": {
          "zh-TW": "意見",
          "en": "opinion"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000630"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The inspected Progressive Japanese-English dictionary supports 違憲 as unconstitutionality and predicative unconstitutional; Master 意見/いけん is opinion. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_ATTESTED_READING",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected Progressive Japanese-English dictionary supports 違憲 as unconstitutionality and predicative unconstitutional; Master 意見/いけん is opinion."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "iken compared with source いけん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "その法律は違憲だと判断されました uses a nominal copular quotation with passive judgment. Raw noun evidence is preserved; an English adjective does not authorize a Japanese adjective bucket. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "The inspected Progressive Japanese-English dictionary supports 違憲 as unconstitutionality and predicative unconstitutional; Master 意見/いけん is opinion. That law was judged unconstitutional / 那項法律被判定違憲 aligns with reported passive judgment and does not assert a particular real court ruling."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "その法律は違憲だと判断されました uses a nominal copular quotation with passive judgment. Raw noun evidence is preserved; an English adjective does not authorize a Japanese adjective bucket."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: その ほうりつは いけんだと はんだんされました。 その法律は違憲だと判断されました uses a nominal copular quotation with passive judgment. Raw noun evidence is preserved; an English adjective does not authorize a Japanese adjective bucket."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "That law was judged unconstitutional / 那項法律被判定違憲 aligns with reported passive judgment and does not assert a particular real court ruling."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "That law was judged unconstitutional / 那項法律被判定違憲 aligns with reported passive judgment and does not assert a particular real court ruling."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "その法律は違憲だと判断されました uses a nominal copular quotation with passive judgment. Raw noun evidence is preserved; an English adjective does not authorize a Japanese adjective bucket. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/jeword/%E9%81%95%E6%86%B2",
        "dictionary": "プログレッシブ和英中辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected Progressive Japanese-English dictionary supports 違憲 as unconstitutionality and predicative unconstitutional; Master 意見/いけん is opinion."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "572a37f4f22874f82b8ba2482381abc61471aa6d",
        "summary": "Current V000630 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: The inspected Progressive Japanese-English dictionary supports 違憲 as unconstitutionality and predicative unconstitutional; Master 意見/いけん is opinion. その法律は違憲だと判断されました uses a nominal copular quotation with passive judgment. Raw noun evidence is preserved; an English adjective does not authorize a Japanese adjective bucket. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  }
];
