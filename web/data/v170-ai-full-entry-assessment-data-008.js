'use strict';
// Authored batch-8 GPT-6 AI recommendations, not editorial decisions. Sources and pending flags remain intact.
module.exports = [
  {
    "selectionId": "V170S005D000080",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 176,
      "selectionId": "V170S005D000080",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1159290",
      "sourceEntryId": "1159290",
      "japanese": "遺志",
      "kana": "いし",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "遺志",
        "correctedKana": "",
        "romaji": "ishi",
        "baseForm": "遺志",
        "meanings": {
          "en": "last wishes; will of the deceased",
          "zh-TW": "遺志；遺願"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "私たちは祖父の遺志を継ぎました。",
        "coreExampleKana": "わたしたちは そふの いしを つぎました。",
        "coreExampleTranslations": {
          "en": "We carried on our grandfather's wishes.",
          "zh-TW": "我們繼承了祖父的遺志。"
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
      "sourceRef": "Source005:1159290",
      "sourceEntryId": "1159290",
      "japanese": "遺志",
      "kana": "いし",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000080",
      "sourceId": "N4-SRC-005",
      "entryId": "1159290",
      "japanese": "遺志",
      "kana": "いし",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000080",
      "romaji": "ishi",
      "baseForm": "遺志",
      "canonicalHeadword": "遺志",
      "meanings": {
        "en": "last wishes; will of the deceased",
        "zh-TW": "遺志；遺願"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "私たちは祖父の遺志を継ぎました。",
      "coreExampleKana": "わたしたちは そふの いしを つぎました。",
      "coreExampleTranslations": {
        "en": "We carried on our grandfather's wishes.",
        "zh-TW": "我們繼承了祖父的遺志。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "遺志",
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
      "rationale": "遺志/いし denotes a deceased person's unfulfilled aims or wishes. The inspected dictionary explicitly connects it to 生前の意志; it differs from Master 石 but needs comparison with provisional 意志/意思. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "遺志/いし denotes a deceased person's unfulfilled aims or wishes. The inspected dictionary explicitly connects it to 生前の意志; it differs from Master 石 but needs comparison with provisional 意志/意思."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ishi compared with source いし. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "私たちは祖父の遺志を継ぎました selects carrying on a grandfather's wishes, not merely inheriting property or a legal will document. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"last wishes; will of the deceased\",\"zh-TW\":\"遺志；遺願\"}. We carried on our grandfather's wishes / 我們繼承了祖父的遺志 preserves the plural subject, grandfather and continuation. It does not prove a written testament exists."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "私たちは祖父の遺志を継ぎました selects carrying on a grandfather's wishes, not merely inheriting property or a legal will document."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: わたしたちは そふの いしを つぎました。 私たちは祖父の遺志を継ぎました selects carrying on a grandfather's wishes, not merely inheriting property or a legal will document."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "We carried on our grandfather's wishes / 我們繼承了祖父的遺志 preserves the plural subject, grandfather and continuation. It does not prove a written testament exists."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "We carried on our grandfather's wishes / 我們繼承了祖父的遺志 preserves the plural subject, grandfather and continuation. It does not prove a written testament exists."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "私たちは祖父の遺志を継ぎました selects carrying on a grandfather's wishes, not merely inheriting property or a legal will document. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%81%BA%E5%BF%97-431914",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "遺志/いし denotes a deceased person's unfulfilled aims or wishes. The inspected dictionary explicitly connects it to 生前の意志; it differs from Master 石 but needs comparison with provisional 意志/意思."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000631 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 私たちは祖父の遺志を継ぎました selects carrying on a grandfather's wishes, not merely inheriting property or a legal will document. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "遺志 selects a deceased person’s wishes; 意志/意思 select related volition or intention. Distinguish selected usage and curriculum need without claiming universal disjointness or a completed slot decision.",
        "adjudicated": false
      },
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
        "rationale": "遺志 selects a deceased person’s wishes; 意志/意思 select related volition or intention. Distinguish selected usage and curriculum need without claiming universal disjointness or a completed slot decision.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000081",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 177,
      "selectionId": "V170S005D000081",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1159430",
      "sourceEntryId": "1159430",
      "japanese": "遺体",
      "kana": "いたい",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "遺体",
        "correctedKana": "",
        "romaji": "itai",
        "baseForm": "遺体",
        "meanings": {
          "en": "dead body; remains",
          "zh-TW": "遺體"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "遺体は家族のもとに戻されました。",
        "coreExampleKana": "いたいは かぞくの もとに もどされました。",
        "coreExampleTranslations": {
          "en": "The remains were returned to the family.",
          "zh-TW": "遺體被送回家屬身邊。"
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
      "sourceRef": "Source005:1159430",
      "sourceEntryId": "1159430",
      "japanese": "遺体",
      "kana": "いたい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000081",
      "sourceId": "N4-SRC-005",
      "entryId": "1159430",
      "japanese": "遺体",
      "kana": "いたい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000081",
      "romaji": "itai",
      "baseForm": "遺体",
      "canonicalHeadword": "遺体",
      "meanings": {
        "en": "dead body; remains",
        "zh-TW": "遺體"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "遺体は家族のもとに戻されました。",
      "coreExampleKana": "いたいは かぞくの もとに もどされました。",
      "coreExampleTranslations": {
        "en": "The remains were returned to the family.",
        "zh-TW": "遺體被送回家屬身邊。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "遺体",
      "kana": "いたい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000517"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000517",
        "japanese": "痛い",
        "kana": "いたい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "痛的；疼痛",
          "en": "painful; sore"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000517"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "遺体/いたい denotes a deceased person's body and is described as more respectful than 死体. Master 痛い is the different painful adjective. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "遺体/いたい denotes a deceased person's body and is described as more respectful than 死体. Master 痛い is the different painful adjective."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "itai compared with source いたい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "遺体は家族のもとに戻されました selects remains returned to family, using a passive. Sensitive bereavement register and curriculum suitability remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"dead body; remains\",\"zh-TW\":\"遺體\"}. The remains were returned to the family / 遺體被送回家屬身邊 preserves the passive event. English remains does not require several bodies, and Japanese number is unspecified."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "遺体は家族のもとに戻されました selects remains returned to family, using a passive. Sensitive bereavement register and curriculum suitability remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いたいは かぞくの もとに もどされました。 遺体は家族のもとに戻されました selects remains returned to family, using a passive. Sensitive bereavement register and curriculum suitability remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The remains were returned to the family / 遺體被送回家屬身邊 preserves the passive event. English remains does not require several bodies, and Japanese number is unspecified."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The remains were returned to the family / 遺體被送回家屬身邊 preserves the passive event. English remains does not require several bodies, and Japanese number is unspecified."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "遺体は家族のもとに戻されました selects remains returned to family, using a passive. Sensitive bereavement register and curriculum suitability remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%81%BA%E4%BD%93-432854",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "遺体/いたい denotes a deceased person's body and is described as more respectful than 死体. Master 痛い is the different painful adjective."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000517 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 遺体は家族のもとに戻されました selects remains returned to family, using a passive. Sensitive bereavement register and curriculum suitability remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000082",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 178,
      "selectionId": "V170S005D000082",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1159770",
      "sourceEntryId": "1159770",
      "japanese": "医科",
      "kana": "いか",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "医科",
        "correctedKana": "",
        "romaji": "ika",
        "baseForm": "医科",
        "meanings": {
          "en": "medical department; medical science",
          "zh-TW": "醫科；醫學科別"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この大学には医科があります。",
        "coreExampleKana": "この だいがくには いかが あります。",
        "coreExampleTranslations": {
          "en": "This university has a medical department.",
          "zh-TW": "這所大學設有醫科。"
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
      "sourceRef": "Source005:1159770",
      "sourceEntryId": "1159770",
      "japanese": "医科",
      "kana": "いか",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000082",
      "sourceId": "N4-SRC-005",
      "entryId": "1159770",
      "japanese": "医科",
      "kana": "いか",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000082",
      "romaji": "ika",
      "baseForm": "医科",
      "canonicalHeadword": "医科",
      "meanings": {
        "en": "medical department; medical science",
        "zh-TW": "醫科；醫學科別"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "この大学には医科があります。",
      "coreExampleKana": "この だいがくには いかが あります。",
      "coreExampleTranslations": {
        "en": "This university has a medical department.",
        "zh-TW": "這所大學設有醫科。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "医科",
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
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000626"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "医科/いか denotes branches of medicine and can colloquially mean a medical university or university medical faculty. It differs from numerical 以下. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "医科/いか denotes branches of medicine and can colloquially mean a medical university or university medical faculty. It differs from numerical 以下."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ika compared with source いか. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この大学には医科があります selects the university's medical faculty/department. It does not name a particular clinical specialty or assert an institution's actual accreditation. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"medical department; medical science\",\"zh-TW\":\"醫科；醫學科別\"}. This university has a medical department / 這所大學設有醫科 fits the institutional sense. Medical science is a broader gloss; the example is not clinical guidance."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この大学には医科があります selects the university's medical faculty/department. It does not name a particular clinical specialty or assert an institution's actual accreditation."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この だいがくには いかが あります。 この大学には医科があります selects the university's medical faculty/department. It does not name a particular clinical specialty or assert an institution's actual accreditation."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This university has a medical department / 這所大學設有醫科 fits the institutional sense. Medical science is a broader gloss; the example is not clinical guidance."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This university has a medical department / 這所大學設有醫科 fits the institutional sense. Medical science is a broader gloss; the example is not clinical guidance."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この大学には医科があります selects the university's medical faculty/department. It does not name a particular clinical specialty or assert an institution's actual accreditation. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%8C%BB%E7%A7%91-430849",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "医科/いか denotes branches of medicine and can colloquially mean a medical university or university medical faculty. It differs from numerical 以下."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000626 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この大学には医科があります selects the university's medical faculty/department. It does not name a particular clinical specialty or assert an institution's actual accreditation. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000083",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 179,
      "selectionId": "V170S005D000083",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1159930",
      "sourceEntryId": "1159930",
      "japanese": "医師",
      "kana": "いし",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "医師",
        "correctedKana": "",
        "romaji": "ishi",
        "baseForm": "医師",
        "meanings": {
          "en": "physician; doctor",
          "zh-TW": "醫師"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "医師に相談してください。",
        "coreExampleKana": "いしに そうだんして ください。",
        "coreExampleTranslations": {
          "en": "Please consult a physician.",
          "zh-TW": "請諮詢醫師。"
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
      "sourceRef": "Source005:1159930",
      "sourceEntryId": "1159930",
      "japanese": "医師",
      "kana": "いし",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000083",
      "sourceId": "N4-SRC-005",
      "entryId": "1159930",
      "japanese": "医師",
      "kana": "いし",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000083",
      "romaji": "ishi",
      "baseForm": "医師",
      "canonicalHeadword": "医師",
      "meanings": {
        "en": "physician; doctor",
        "zh-TW": "醫師"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "医師に相談してください。",
      "coreExampleKana": "いしに そうだんして ください。",
      "coreExampleTranslations": {
        "en": "Please consult a physician.",
        "zh-TW": "請諮詢醫師。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "医師",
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
      "rationale": "医師/いし denotes a medical practitioner; its dictionary definition explicitly links 医者. It differs from Master 石 but semantically overlaps Master 医者 V000274 despite a different reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "医師/いし denotes a medical practitioner; its dictionary definition explicitly links 医者. It differs from Master 石 but semantically overlaps Master 医者 V000274 despite a different reading."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ishi compared with source いし. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "医師に相談してください requests consulting a physician. Lexical/register/curriculum differentiation from 医者 requires a separate decision rather than approval merely because exact identities differ. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"physician; doctor\",\"zh-TW\":\"醫師\"}. Please consult a physician / 請諮詢醫師 preserves the request. This is a language example, not a diagnosis, credential determination or legal equivalence claim."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "医師に相談してください requests consulting a physician. Lexical/register/curriculum differentiation from 医者 requires a separate decision rather than approval merely because exact identities differ."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いしに そうだんして ください。 医師に相談してください requests consulting a physician. Lexical/register/curriculum differentiation from 医者 requires a separate decision rather than approval merely because exact identities differ."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please consult a physician / 請諮詢醫師 preserves the request. This is a language example, not a diagnosis, credential determination or legal equivalence claim."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please consult a physician / 請諮詢醫師 preserves the request. This is a language example, not a diagnosis, credential determination or legal equivalence claim."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "医師に相談してください requests consulting a physician. Lexical/register/curriculum differentiation from 医者 requires a separate decision rather than approval merely because exact identities differ. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%8C%BB%E5%B8%AB-431904",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "医師/いし denotes a medical practitioner; its dictionary definition explicitly links 医者. It differs from Master 石 but semantically overlaps Master 医者 V000274 despite a different reading."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%8C%BB%E8%80%85-432250",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "医者/いしゃ denotes a doctor; 漢字ペディア explicitly identifies 醫 as the old form of 医. Source 醫者 and modern 医者 select the same practitioner sense."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000631 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 医師に相談してください requests consulting a physician. Lexical/register/curriculum differentiation from 医者 requires a separate decision rather than approval merely because exact identities differ. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000274",
          "japanese": "医者",
          "kana": "いしゃ",
          "pos": "N",
          "meanings": {
            "zh-TW": "醫生",
            "en": "doctor"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "医師/いし and Master 医者/いしゃ both select a physician; the inspected dictionary explicitly links these. Formal/register or curriculum distinction must be adjudicated separately; different kana does not prove absence of semantic overlap.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000084",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 180,
      "selectionId": "V170S005D000084",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1159980",
      "sourceEntryId": "1159980",
      "japanese": "醫者",
      "kana": "いしゃ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "醫者",
        "correctedKana": "",
        "romaji": "isha",
        "baseForm": "醫者",
        "meanings": {
          "en": "doctor (historical glyph)",
          "zh-TW": "醫師（舊字體）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "父は医者です。",
        "coreExampleKana": "ちちは いしゃです。",
        "coreExampleTranslations": {
          "en": "My father is a doctor.",
          "zh-TW": "父親是醫師。"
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
      "sourceRef": "Source005:1159980",
      "sourceEntryId": "1159980",
      "japanese": "醫者",
      "kana": "いしゃ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000084",
      "sourceId": "N4-SRC-005",
      "entryId": "1159980",
      "japanese": "醫者",
      "kana": "いしゃ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000084",
      "romaji": "isha",
      "baseForm": "醫者",
      "canonicalHeadword": "醫者",
      "meanings": {
        "en": "doctor (historical glyph)",
        "zh-TW": "醫師（舊字體）"
      },
      "reviewNote": "Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.",
      "coreExampleJapanese": "父は医者です。",
      "coreExampleKana": "ちちは いしゃです。",
      "coreExampleTranslations": {
        "en": "My father is a doctor.",
        "zh-TW": "父親是醫師。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "醫者",
      "kana": "いしゃ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000274"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000274",
        "japanese": "医者",
        "kana": "いしゃ",
        "pos": "N",
        "meanings": {
          "zh-TW": "醫生",
          "en": "doctor"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000274"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "医者/いしゃ denotes a doctor; 漢字ペディア explicitly identifies 醫 as the old form of 医. Source 醫者 and modern 医者 select the same practitioner sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "医者/いしゃ denotes a doctor; 漢字ペディア explicitly identifies 醫 as the old form of 医. Source 醫者 and modern 医者 select the same practitioner sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "isha compared with source いしゃ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "父は医者です uses modern 医者 while source is 醫者. Keep the existing headword-surface flag and pending orthographic decision; do not allocate another doctor slot. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"doctor (historical glyph)\",\"zh-TW\":\"醫師（舊字體）\"}. My father is a doctor / 父親是醫師 preserves profession and family relation. My is contextual from unmarked 父, not an explicit Japanese possessive."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "父は医者です uses modern 医者 while source is 醫者. Keep the existing headword-surface flag and pending orthographic decision; do not allocate another doctor slot."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ちちは いしゃです。 父は医者です uses modern 医者 while source is 醫者. Keep the existing headword-surface flag and pending orthographic decision; do not allocate another doctor slot."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "My father is a doctor / 父親是醫師 preserves profession and family relation. My is contextual from unmarked 父, not an explicit Japanese possessive."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "My father is a doctor / 父親是醫師 preserves profession and family relation. My is contextual from unmarked 父, not an explicit Japanese possessive."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "父は医者です uses modern 医者 while source is 醫者. Keep the existing headword-surface flag and pending orthographic decision; do not allocate another doctor slot. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%8C%BB%E8%80%85-432250",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "医者/いしゃ denotes a doctor; 漢字ペディア explicitly identifies 醫 as the old form of 医. Source 醫者 and modern 医者 select the same practitioner sense."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kanji/0000127200/",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-23",
        "summary": "医 explicitly lists 醫 as its old glyph."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000274 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 父は医者です uses modern 医者 while source is 醫者. Keep the existing headword-surface flag and pending orthographic decision; do not allocate another doctor slot. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000085",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 181,
      "selectionId": "V170S005D000085",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1160790",
      "sourceEntryId": "1160790",
      "japanese": "１",
      "kana": "いち",
      "sourcePosEvidence": [
        "adj-no",
        "n",
        "n-pref",
        "num",
        "pref",
        "suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "１",
        "correctedKana": "",
        "romaji": "ichi",
        "baseForm": "１",
        "meanings": {
          "en": "one; numeral 1",
          "zh-TW": "一；數字一"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "答えは１です。",
        "coreExampleKana": "こたえは いちです。",
        "coreExampleTranslations": {
          "en": "The answer is one.",
          "zh-TW": "答案是一。"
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
      "sourceRef": "Source005:1160790",
      "sourceEntryId": "1160790",
      "japanese": "１",
      "kana": "いち",
      "sourcePosEvidence": [
        "adj-no",
        "n",
        "n-pref",
        "num",
        "pref",
        "suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000085",
      "sourceId": "N4-SRC-005",
      "entryId": "1160790",
      "japanese": "１",
      "kana": "いち",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "n",
        "n-pref",
        "num",
        "pref",
        "suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000085",
      "romaji": "ichi",
      "baseForm": "１",
      "canonicalHeadword": "１",
      "meanings": {
        "en": "one; numeral 1",
        "zh-TW": "一；數字一"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "答えは１です。",
      "coreExampleKana": "こたえは いちです。",
      "coreExampleTranslations": {
        "en": "The answer is one.",
        "zh-TW": "答案是一。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "1",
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
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000518"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "一/いち is independently attested as the numeral one. Arabic fullwidth １ in the source selects that same numerical value; glyph normalization is separate from lexical reading. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "一/いち is independently attested as the numeral one. Arabic fullwidth １ in the source selects that same numerical value; glyph normalization is separate from lexical reading."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ichi compared with source いち. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "答えは１です reads the answer as いち in this context. Do not generalize that every written 1 must be read いち in dates, counters or native counting. Raw adj-no/n/n-pref/num/pref/suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"one; numeral 1\",\"zh-TW\":\"一；數字一\"}. The answer is one / 答案是一 preserves the numeral and predication, matching Master 一's selected sense."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "答えは１です reads the answer as いち in this context. Do not generalize that every written 1 must be read いち in dates, counters or native counting."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こたえは いちです。 答えは１です reads the answer as いち in this context. Do not generalize that every written 1 must be read いち in dates, counters or native counting."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The answer is one / 答案是一 preserves the numeral and predication, matching Master 一's selected sense."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The answer is one / 答案是一 preserves the numeral and predication, matching Master 一's selected sense."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "答えは１です reads the answer as いち in this context. Do not generalize that every written 1 must be read いち in dates, counters or native counting. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%B8%80-429974",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "一/いち is independently attested as the numeral one. Arabic fullwidth １ in the source selects that same numerical value; glyph normalization is separate from lexical reading."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000518 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 答えは１です reads the answer as いち in this context. Do not generalize that every written 1 must be read いち in dates, counters or native counting. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000086",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 182,
      "selectionId": "V170S005D000086",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1160820",
      "sourceEntryId": "1160820",
      "japanese": "１つ",
      "kana": "ひとつ",
      "sourcePosEvidence": [
        "adj-no",
        "adv",
        "n",
        "num"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "１つ",
        "correctedKana": "",
        "romaji": "hitotsu",
        "baseForm": "１つ",
        "meanings": {
          "en": "one item; one thing",
          "zh-TW": "一個；一件"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "りんごを１つください。",
        "coreExampleKana": "りんごを ひとつ ください。",
        "coreExampleTranslations": {
          "en": "Please give me one apple.",
          "zh-TW": "請給我一個蘋果。"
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
      "sourceRef": "Source005:1160820",
      "sourceEntryId": "1160820",
      "japanese": "１つ",
      "kana": "ひとつ",
      "sourcePosEvidence": [
        "adj-no",
        "adv",
        "n",
        "num"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000086",
      "sourceId": "N4-SRC-005",
      "entryId": "1160820",
      "japanese": "１つ",
      "kana": "ひとつ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "adv",
        "n",
        "num"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000086",
      "romaji": "hitotsu",
      "baseForm": "１つ",
      "canonicalHeadword": "１つ",
      "meanings": {
        "en": "one item; one thing",
        "zh-TW": "一個；一件"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "りんごを１つください。",
      "coreExampleKana": "りんごを ひとつ ください。",
      "coreExampleTranslations": {
        "en": "Please give me one apple.",
        "zh-TW": "請給我一個蘋果。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "1つ",
      "kana": "ひとつ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000259"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000259",
        "japanese": "一つ",
        "kana": "ひとつ",
        "pos": "N",
        "meanings": {
          "zh-TW": "一個（一つ計數）",
          "en": "one thing"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000259"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "一つ/ひとつ explicitly counts one object. Source １つ uses Arabic notation for the same selected native counting expression. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "一つ/ひとつ explicitly counts one object. Source １つ uses Arabic notation for the same selected native counting expression."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hitotsu compared with source ひとつ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "りんごを１つください requests one apple; the full reading is ひとつ, not いちつ. Raw numeral/noun/adverb tags remain source evidence, not controlled POS approval. Raw adj-no/adv/n/num evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"one item; one thing\",\"zh-TW\":\"一個；一件\"}. Please give me one apple / 請給我一個蘋果 preserves the quantity and request. The example does not select age or the separate just-a-little senses of 一つ."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "りんごを１つください requests one apple; the full reading is ひとつ, not いちつ. Raw numeral/noun/adverb tags remain source evidence, not controlled POS approval."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: りんごを ひとつ ください。 りんごを１つください requests one apple; the full reading is ひとつ, not いちつ. Raw numeral/noun/adverb tags remain source evidence, not controlled POS approval."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please give me one apple / 請給我一個蘋果 preserves the quantity and request. The example does not select age or the separate just-a-little senses of 一つ."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please give me one apple / 請給我一個蘋果 preserves the quantity and request. The example does not select age or the separate just-a-little senses of 一つ."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "りんごを１つください requests one apple; the full reading is ひとつ, not いちつ. Raw numeral/noun/adverb tags remain source evidence, not controlled POS approval. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%B8%80%E3%81%A4-611479",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "一つ/ひとつ explicitly counts one object. Source １つ uses Arabic notation for the same selected native counting expression."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000259 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: りんごを１つください requests one apple; the full reading is ひとつ, not いちつ. Raw numeral/noun/adverb tags remain source evidence, not controlled POS approval. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000087",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 183,
      "selectionId": "V170S005D000087",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1163400",
      "sourceEntryId": "1163400",
      "japanese": "一しょ",
      "kana": "いっしょ",
      "sourcePosEvidence": [
        "adj-no",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "一しょ",
        "correctedKana": "",
        "romaji": "issho",
        "baseForm": "一しょ",
        "meanings": {
          "en": "together (variant spelling)",
          "zh-TW": "一起（異體寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "友達と一緒に帰ります。",
        "coreExampleKana": "ともだちと いっしょに かえります。",
        "coreExampleTranslations": {
          "en": "I go home with a friend.",
          "zh-TW": "我和朋友一起回家。"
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
      "sourceRef": "Source005:1163400",
      "sourceEntryId": "1163400",
      "japanese": "一しょ",
      "kana": "いっしょ",
      "sourcePosEvidence": [
        "adj-no",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000087",
      "sourceId": "N4-SRC-005",
      "entryId": "1163400",
      "japanese": "一しょ",
      "kana": "いっしょ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000087",
      "romaji": "issho",
      "baseForm": "一しょ",
      "canonicalHeadword": "一しょ",
      "meanings": {
        "en": "together (variant spelling)",
        "zh-TW": "一起（異體寫法）"
      },
      "reviewNote": "Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.",
      "coreExampleJapanese": "友達と一緒に帰ります。",
      "coreExampleKana": "ともだちと いっしょに かえります。",
      "coreExampleTranslations": {
        "en": "I go home with a friend.",
        "zh-TW": "我和朋友一起回家。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "一しょ",
      "kana": "いっしょ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000276"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000276",
        "japanese": "一緒",
        "kana": "いっしょ",
        "pos": "N",
        "meanings": {
          "zh-TW": "一起；同一處",
          "en": "together; same place"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000276"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "一緒/いっしょ supports doing something together. The inspected entry establishes that sense; exact mixed source 一しょ remains source evidence rather than independently certified spelling. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "一緒/いっしょ supports doing something together. The inspected entry establishes that sense; exact mixed source 一しょ remains source evidence rather than independently certified spelling."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "issho compared with source いっしょ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "友達と一緒に帰ります uses modern 一緒, unlike source 一しょ. Keep the surface flag and orthographic/register decision pending while recommending against another together slot. Raw adj-no/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"together (variant spelling)\",\"zh-TW\":\"一起（異體寫法）\"}. I go home with a friend / 我和朋友一起回家 preserves companionship and return; the subject and whether this is habitual or upcoming depend on context."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "友達と一緒に帰ります uses modern 一緒, unlike source 一しょ. Keep the surface flag and orthographic/register decision pending while recommending against another together slot."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ともだちと いっしょに かえります。 友達と一緒に帰ります uses modern 一緒, unlike source 一しょ. Keep the surface flag and orthographic/register decision pending while recommending against another together slot."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I go home with a friend / 我和朋友一起回家 preserves companionship and return; the subject and whether this is habitual or upcoming depend on context."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I go home with a friend / 我和朋友一起回家 preserves companionship and return; the subject and whether this is habitual or upcoming depend on context."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "友達と一緒に帰ります uses modern 一緒, unlike source 一しょ. Keep the surface flag and orthographic/register decision pending while recommending against another together slot. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%B8%80%E7%B7%92-434221",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "一緒/いっしょ supports doing something together. The inspected entry establishes that sense; exact mixed source 一しょ remains source evidence rather than independently certified spelling."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000276 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 友達と一緒に帰ります uses modern 一緒, unlike source 一しょ. Keep the surface flag and orthographic/register decision pending while recommending against another together slot. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000088",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 184,
      "selectionId": "V170S005D000088",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1163940",
      "sourceEntryId": "1163940",
      "japanese": "一寸",
      "kana": "ちょっと",
      "sourcePosEvidence": [
        "adv",
        "exp",
        "int",
        "suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "一寸",
        "correctedKana": "",
        "romaji": "chotto",
        "baseForm": "一寸",
        "meanings": {
          "en": "a little; briefly (kanji spelling)",
          "zh-TW": "稍微；一下（漢字寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "一寸待ってください。",
        "coreExampleKana": "ちょっと まって ください。",
        "coreExampleTranslations": {
          "en": "Please wait a moment.",
          "zh-TW": "請稍等一下。"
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
      "sourceRef": "Source005:1163940",
      "sourceEntryId": "1163940",
      "japanese": "一寸",
      "kana": "ちょっと",
      "sourcePosEvidence": [
        "adv",
        "exp",
        "int",
        "suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000088",
      "sourceId": "N4-SRC-005",
      "entryId": "1163940",
      "japanese": "一寸",
      "kana": "ちょっと",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv",
        "exp",
        "int",
        "suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000088",
      "romaji": "chotto",
      "baseForm": "一寸",
      "canonicalHeadword": "一寸",
      "meanings": {
        "en": "a little; briefly (kanji spelling)",
        "zh-TW": "稍微；一下（漢字寫法）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "一寸待ってください。",
      "coreExampleKana": "ちょっと まって ください。",
      "coreExampleTranslations": {
        "en": "Please wait a moment.",
        "zh-TW": "請稍等一下。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "一寸",
      "kana": "ちょっと",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000591"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000591",
        "japanese": "ちょっと",
        "kana": "ちょっと",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "一點；稍微",
          "en": "a little; briefly"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000591"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "一寸 explicitly has the ateji reading ちょっと for a small amount/time, separately from length-unit いっすん. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "一寸 explicitly has the ateji reading ちょっと for a small amount/time, separately from length-unit いっすん."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "chotto compared with source ちょっと. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "一寸待ってください requests a brief wait. Preserve source ちょっと instead of substituting the familiar unit reading or treating the request as a literal length. Raw adv/exp/int/suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"a little; briefly (kanji spelling)\",\"zh-TW\":\"稍微；一下（漢字寫法）\"}. Please wait a moment / 請稍等一下 aligns with the brief-wait use. It does not quantify a measured duration or select the interjection function."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "一寸待ってください requests a brief wait. Preserve source ちょっと instead of substituting the familiar unit reading or treating the request as a literal length."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ちょっと まって ください。 一寸待ってください requests a brief wait. Preserve source ちょっと instead of substituting the familiar unit reading or treating the request as a literal length."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please wait a moment / 請稍等一下 aligns with the brief-wait use. It does not quantify a measured duration or select the interjection function."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please wait a moment / 請稍等一下 aligns with the brief-wait use. It does not quantify a measured duration or select the interjection function."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "一寸待ってください requests a brief wait. Preserve source ちょっと instead of substituting the familiar unit reading or treating the request as a literal length. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%B8%80%E5%AF%B8-434275",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "一寸 explicitly has the ateji reading ちょっと for a small amount/time, separately from length-unit いっすん."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000591 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 一寸待ってください requests a brief wait. Preserve source ちょっと instead of substituting the familiar unit reading or treating the request as a literal length. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000089",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 185,
      "selectionId": "V170S005D000089",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1164010",
      "sourceEntryId": "1164010",
      "japanese": "一生けんめい",
      "kana": "いっしょうけんめい",
      "sourcePosEvidence": [
        "adj-na",
        "adv",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "一生けんめい",
        "correctedKana": "",
        "romaji": "isshoukenmei",
        "baseForm": "一生けんめい",
        "meanings": {
          "en": "with all one's might (variant spelling)",
          "zh-TW": "拚命；盡全力（異體寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "一生けんめい勉強します。",
        "coreExampleKana": "いっしょうけんめい べんきょうします。",
        "coreExampleTranslations": {
          "en": "I study as hard as I can.",
          "zh-TW": "我努力用功讀書。"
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
      "sourceRef": "Source005:1164010",
      "sourceEntryId": "1164010",
      "japanese": "一生けんめい",
      "kana": "いっしょうけんめい",
      "sourcePosEvidence": [
        "adj-na",
        "adv",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000089",
      "sourceId": "N4-SRC-005",
      "entryId": "1164010",
      "japanese": "一生けんめい",
      "kana": "いっしょうけんめい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "adv",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000089",
      "romaji": "isshoukenmei",
      "baseForm": "一生けんめい",
      "canonicalHeadword": "一生けんめい",
      "meanings": {
        "en": "with all one's might (variant spelling)",
        "zh-TW": "拚命；盡全力（異體寫法）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "一生けんめい勉強します。",
      "coreExampleKana": "いっしょうけんめい べんきょうします。",
      "coreExampleTranslations": {
        "en": "I study as hard as I can.",
        "zh-TW": "我努力用功讀書。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "一生けんめい",
      "kana": "いっしょうけんめい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000638"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000638",
        "japanese": "一生懸命",
        "kana": "いっしょうけんめい",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "努力地；拼命地",
          "en": "with utmost effort"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000638"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "一生懸命/いっしょうけんめい supports earnest all-out effort. The mixed source 一生けんめい preserves that selected sense; exact mixed spelling is not independently certified by the kanji entry. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "一生懸命/いっしょうけんめい supports earnest all-out effort. The mixed source 一生けんめい preserves that selected sense; exact mixed spelling is not independently certified by the kanji entry."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "isshoukenmei compared with source いっしょうけんめい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "一生けんめい勉強します selects studying earnestly, overlapping Master 一生懸命. Preserve the full long-vowel/geminate reading, not shorter 一所懸命/いっしょけんめい. Raw adj-na/adv/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"with all one's might (variant spelling)\",\"zh-TW\":\"拚命；盡全力（異體寫法）\"}. I study as hard as I can / 我努力用功讀書 conveys effort. The Japanese does not literally promise a life-threatening action or specify a study duration."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "一生けんめい勉強します selects studying earnestly, overlapping Master 一生懸命. Preserve the full long-vowel/geminate reading, not shorter 一所懸命/いっしょけんめい."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いっしょうけんめい べんきょうします。 一生けんめい勉強します selects studying earnestly, overlapping Master 一生懸命. Preserve the full long-vowel/geminate reading, not shorter 一所懸命/いっしょけんめい."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I study as hard as I can / 我努力用功讀書 conveys effort. The Japanese does not literally promise a life-threatening action or specify a study duration."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I study as hard as I can / 我努力用功讀書 conveys effort. The Japanese does not literally promise a life-threatening action or specify a study duration."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "一生けんめい勉強します selects studying earnestly, overlapping Master 一生懸命. Preserve the full long-vowel/geminate reading, not shorter 一所懸命/いっしょけんめい. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%B8%80%E7%94%9F%E6%87%B8%E5%91%BD-434234",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "一生懸命/いっしょうけんめい supports earnest all-out effort. The mixed source 一生けんめい preserves that selected sense; exact mixed spelling is not independently certified by the kanji entry."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000638 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 一生けんめい勉強します selects studying earnestly, overlapping Master 一生懸命. Preserve the full long-vowel/geminate reading, not shorter 一所懸命/いっしょけんめい. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000090",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 186,
      "selectionId": "V170S005D000090",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1165660",
      "sourceEntryId": "1165660",
      "japanese": "一敗",
      "kana": "いっぱい",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "一敗",
        "correctedKana": "",
        "romaji": "ippai",
        "baseForm": "一敗",
        "meanings": {
          "en": "one defeat; one loss",
          "zh-TW": "一敗；輸一次"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "決勝までに一敗しました。",
        "coreExampleKana": "けっしょうまでに いっぱいしました。",
        "coreExampleTranslations": {
          "en": "I suffered one defeat before the final.",
          "zh-TW": "我在決賽前輸過一場。"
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
      "sourceRef": "Source005:1165660",
      "sourceEntryId": "1165660",
      "japanese": "一敗",
      "kana": "いっぱい",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000090",
      "sourceId": "N4-SRC-005",
      "entryId": "1165660",
      "japanese": "一敗",
      "kana": "いっぱい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000090",
      "romaji": "ippai",
      "baseForm": "一敗",
      "canonicalHeadword": "一敗",
      "meanings": {
        "en": "one defeat; one loss",
        "zh-TW": "一敗；輸一次"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "決勝までに一敗しました。",
      "coreExampleKana": "けっしょうまでに いっぱいしました。",
      "coreExampleTranslations": {
        "en": "I suffered one defeat before the final.",
        "zh-TW": "我在決賽前輸過一場。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "一敗",
      "kana": "いっぱい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000639"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000639",
        "japanese": "いっぱい",
        "kana": "いっぱい",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "滿；很多",
          "en": "full; a lot"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000639"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "一敗/いっぱい is independently attested as a noun/suru expression for losing once, distinct from Master いっぱい full/a lot. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "一敗/いっぱい is independently attested as a noun/suru expression for losing once, distinct from Master いっぱい full/a lot."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ippai compared with source いっぱい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "決勝までに一敗しました selects one defeat before/by reaching the final. Tournament format is unspecified; do not invent a knockout progression rule or call attested suru usage invalid. Raw n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"one defeat; one loss\",\"zh-TW\":\"一敗；輸一次\"}. I suffered one defeat before the final / 我在決賽前輸過一場 preserves one loss. Before is the selected contextual rendering of までに, not proof of a specific tournament chronology."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "決勝までに一敗しました selects one defeat before/by reaching the final. Tournament format is unspecified; do not invent a knockout progression rule or call attested suru usage invalid."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: けっしょうまでに いっぱいしました。 決勝までに一敗しました selects one defeat before/by reaching the final. Tournament format is unspecified; do not invent a knockout progression rule or call attested suru usage invalid."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I suffered one defeat before the final / 我在決賽前輸過一場 preserves one loss. Before is the selected contextual rendering of までに, not proof of a specific tournament chronology."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I suffered one defeat before the final / 我在決賽前輸過一場 preserves one loss. Before is the selected contextual rendering of までに, not proof of a specific tournament chronology."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "決勝までに一敗しました selects one defeat before/by reaching the final. Tournament format is unspecified; do not invent a knockout progression rule or call attested suru usage invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%B8%80%E6%95%97-434518",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "一敗/いっぱい is independently attested as a noun/suru expression for losing once, distinct from Master いっぱい full/a lot."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000639 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 決勝までに一敗しました selects one defeat before/by reaching the final. Tournament format is unspecified; do not invent a knockout progression rule or call attested suru usage invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000091",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 187,
      "selectionId": "V170S005D000091",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1165670",
      "sourceEntryId": "1165670",
      "japanese": "一杯",
      "kana": "いっぱい",
      "sourcePosEvidence": [
        "adj-na",
        "adj-no",
        "adv",
        "n",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "一杯",
        "correctedKana": "",
        "romaji": "ippai",
        "baseForm": "一杯",
        "meanings": {
          "en": "one cup; a cupful",
          "zh-TW": "一杯；一杯的量"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "水を一杯飲みました。",
        "coreExampleKana": "みずを いっぱい のみました。",
        "coreExampleTranslations": {
          "en": "I drank a glass of water.",
          "zh-TW": "我喝了一杯水。"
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
      "sourceRef": "Source005:1165670",
      "sourceEntryId": "1165670",
      "japanese": "一杯",
      "kana": "いっぱい",
      "sourcePosEvidence": [
        "adj-na",
        "adj-no",
        "adv",
        "n",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000091",
      "sourceId": "N4-SRC-005",
      "entryId": "1165670",
      "japanese": "一杯",
      "kana": "いっぱい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "adj-no",
        "adv",
        "n",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000091",
      "romaji": "ippai",
      "baseForm": "一杯",
      "canonicalHeadword": "一杯",
      "meanings": {
        "en": "one cup; a cupful",
        "zh-TW": "一杯；一杯的量"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "水を一杯飲みました。",
      "coreExampleKana": "みずを いっぱい のみました。",
      "coreExampleTranslations": {
        "en": "I drank a glass of water.",
        "zh-TW": "我喝了一杯水。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "一杯",
      "kana": "いっぱい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000639"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000639",
        "japanese": "いっぱい",
        "kana": "いっぱい",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "滿；很多",
          "en": "full; a lot"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_POLYSEMOUS_SENSES",
      "masterIds": [
        "V000639"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "一杯/いっぱい includes a cupful noun and a fullness adverb on the same dictionary page. Its selected cupful sense is related polysemy, not an unrelated homophone or an automatically duplicate new entry. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "一杯/いっぱい includes a cupful noun and a fullness adverb on the same dictionary page. Its selected cupful sense is related polysemy, not an unrelated homophone or an automatically duplicate new entry."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ippai compared with source いっぱい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "水を一杯飲みました measures one cup/glass of water; it differs from drinking a lot. Decide sense extension, counter/Help placement or a separate slot relative to Master いっぱい full/a lot. Raw adj-na/adj-no/adv/n/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"one cup; a cupful\",\"zh-TW\":\"一杯；一杯的量\"}. I drank a glass of water / 我喝了一杯水 preserves one vesselful. English glass is a contextual vessel choice, not evidence that 一杯 only counts glass vessels."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "水を一杯飲みました measures one cup/glass of water; it differs from drinking a lot. Decide sense extension, counter/Help placement or a separate slot relative to Master いっぱい full/a lot."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: みずを いっぱい のみました。 水を一杯飲みました measures one cup/glass of water; it differs from drinking a lot. Decide sense extension, counter/Help placement or a separate slot relative to Master いっぱい full/a lot."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I drank a glass of water / 我喝了一杯水 preserves one vesselful. English glass is a contextual vessel choice, not evidence that 一杯 only counts glass vessels."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I drank a glass of water / 我喝了一杯水 preserves one vesselful. English glass is a contextual vessel choice, not evidence that 一杯 only counts glass vessels."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "水を一杯飲みました measures one cup/glass of water; it differs from drinking a lot. Decide sense extension, counter/Help placement or a separate slot relative to Master いっぱい full/a lot. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%B8%80%E6%9D%AF-434512",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "一杯/いっぱい includes a cupful noun and a fullness adverb on the same dictionary page. Its selected cupful sense is related polysemy, not an unrelated homophone or an automatically duplicate new entry."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000639 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 水を一杯飲みました measures one cup/glass of water; it differs from drinking a lot. Decide sense extension, counter/Help placement or a separate slot relative to Master いっぱい full/a lot. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000092",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 188,
      "selectionId": "V170S005D000092",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1165970",
      "sourceEntryId": "1165970",
      "japanese": "１番",
      "kana": "いちばん",
      "sourcePosEvidence": [
        "adj-no",
        "adv",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "１番",
        "correctedKana": "",
        "romaji": "ichiban",
        "baseForm": "１番",
        "meanings": {
          "en": "first; number one",
          "zh-TW": "第一；最"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この店が１番好きです。",
        "coreExampleKana": "この みせが いちばん すきです。",
        "coreExampleTranslations": {
          "en": "I like this shop the most.",
          "zh-TW": "我最喜歡這家店。"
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
      "sourceRef": "Source005:1165970",
      "sourceEntryId": "1165970",
      "japanese": "１番",
      "kana": "いちばん",
      "sourcePosEvidence": [
        "adj-no",
        "adv",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000092",
      "sourceId": "N4-SRC-005",
      "entryId": "1165970",
      "japanese": "１番",
      "kana": "いちばん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "adv",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000092",
      "romaji": "ichiban",
      "baseForm": "１番",
      "canonicalHeadword": "１番",
      "meanings": {
        "en": "first; number one",
        "zh-TW": "第一；最"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "この店が１番好きです。",
      "coreExampleKana": "この みせが いちばん すきです。",
      "coreExampleTranslations": {
        "en": "I like this shop the most.",
        "zh-TW": "我最喜歡這家店。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "1番",
      "kana": "いちばん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000264"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000264",
        "japanese": "一番",
        "kana": "いちばん",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "最；第一",
          "en": "most; number one"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000264"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "一番/いちばん supports first/number one as a noun and most as an adverb. Source １番 is a numeric written variant of that selected expression. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "first; number one; most",
        "zh-TW": "第一；最"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "一番/いちばん supports first/number one as a noun and most as an adverb. Source １番 is a numeric written variant of that selected expression."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ichiban compared with source いちばん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この店が１番好きです selects most preferred, matching Master 一番's adverbial sense. The current English gloss first; number one omits that example-selected most sense; propose adding most without applying it. Raw adj-no/adv/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"first; number one\",\"zh-TW\":\"第一；最\"}. I like this shop the most / 我最喜歡這家店 is aligned. Propose English gloss first; number one; most while retaining Chinese 第一；最; the negative additional-slot recommendation still stands."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この店が１番好きです selects most preferred, matching Master 一番's adverbial sense. The current English gloss first; number one omits that example-selected most sense; propose adding most without applying it."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この みせが いちばん すきです。 この店が１番好きです selects most preferred, matching Master 一番's adverbial sense. The current English gloss first; number one omits that example-selected most sense; propose adding most without applying it."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I like this shop the most / 我最喜歡這家店 is aligned. Propose English gloss first; number one; most while retaining Chinese 第一；最; the negative additional-slot recommendation still stands."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I like this shop the most / 我最喜歡這家店 is aligned. Propose English gloss first; number one; most while retaining Chinese 第一；最; the negative additional-slot recommendation still stands."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この店が１番好きです selects most preferred, matching Master 一番's adverbial sense. The current English gloss first; number one omits that example-selected most sense; propose adding most without applying it. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%B8%80%E7%95%AA-433597",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "一番/いちばん supports first/number one as a noun and most as an adverb. Source １番 is a numeric written variant of that selected expression."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000264 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この店が１番好きです selects most preferred, matching Master 一番's adverbial sense. The current English gloss first; number one omits that example-selected most sense; propose adding most without applying it. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000093",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 189,
      "selectionId": "V170S005D000093",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1168660",
      "sourceEntryId": "1168660",
      "japanese": "依る",
      "kana": "よる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "依る",
        "correctedKana": "",
        "romaji": "yoru",
        "baseForm": "依る",
        "meanings": {
          "en": "depend on; be based on",
          "zh-TW": "依據；取決於"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "結果は努力に依ります。",
        "coreExampleKana": "けっかは どりょくに よります。",
        "coreExampleTranslations": {
          "en": "The result depends on effort.",
          "zh-TW": "結果取決於努力。"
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
      "sourceRef": "Source005:1168660",
      "sourceEntryId": "1168660",
      "japanese": "依る",
      "kana": "よる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000093",
      "sourceId": "N4-SRC-005",
      "entryId": "1168660",
      "japanese": "依る",
      "kana": "よる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000093",
      "romaji": "yoru",
      "baseForm": "依る",
      "canonicalHeadword": "依る",
      "meanings": {
        "en": "depend on; be based on",
        "zh-TW": "依據；取決於"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "結果は努力に依ります。",
      "coreExampleKana": "けっかは どりょくに よります。",
      "coreExampleTranslations": {
        "en": "The result depends on effort.",
        "zh-TW": "結果取決於努力。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "依る",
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
      },
      {
        "id": "V001170",
        "japanese": "寄る",
        "kana": "よる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "待審：visit; stop by",
          "en": "visit; stop by"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_SELECTED_SENSES",
      "masterIds": [
        "V000106",
        "V001170"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001170",
          "locale": "zh-TW",
          "value": "待審：visit; stop by",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "The 因る／拠る／由る／依る entry explicitly attests 依る for dependence or correspondence. It notes shared etymology with 寄る, but dependency differs from the current Master 寄る visit/stop-by sense and 夜 night. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "The 因る／拠る／由る／依る entry explicitly attests 依る for dependence or correspondence. It notes shared etymology with 寄る, but dependency differs from the current Master 寄る visit/stop-by sense and 夜 night."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yoru compared with source よる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "結果は努力に依ります selects dependence on effort, not a night noun or a visit. Preserve the existing inflected-surface flag and same-kana review for both Master identities. Raw v5r/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"depend on; be based on\",\"zh-TW\":\"依據；取決於\"}. The result depends on effort / 結果取決於努力 preserves dependency. No guarantee of a specific result is added; existing Master 寄る Chinese 待審 placeholder is not verified translation evidence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "結果は努力に依ります selects dependence on effort, not a night noun or a visit. Preserve the existing inflected-surface flag and same-kana review for both Master identities."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: けっかは どりょくに よります。 結果は努力に依ります selects dependence on effort, not a night noun or a visit. Preserve the existing inflected-surface flag and same-kana review for both Master identities."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The result depends on effort / 結果取決於努力 preserves dependency. No guarantee of a specific result is added; existing Master 寄る Chinese 待審 placeholder is not verified translation evidence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The result depends on effort / 結果取決於努力 preserves dependency. No guarantee of a specific result is added; existing Master 寄る Chinese 待審 placeholder is not verified translation evidence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "結果は努力に依ります selects dependence on effort, not a night noun or a visit. Preserve the existing inflected-surface flag and same-kana review for both Master identities. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%9B%A0%E3%82%8B-655188",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The 因る／拠る／由る／依る entry explicitly attests 依る for dependence or correspondence. It notes shared etymology with 寄る, but dependency differs from the current Master 寄る visit/stop-by sense and 夜 night."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000106/V001170 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 結果は努力に依ります selects dependence on effort, not a night noun or a visit. Preserve the existing inflected-surface flag and same-kana review for both Master identities. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000094",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 190,
      "selectionId": "V170S005D000094",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1169250",
      "sourceEntryId": "1169250",
      "japanese": "曳く",
      "kana": "ひく",
      "sourcePosEvidence": [
        "v5k",
        "vi",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "曳く",
        "correctedKana": "",
        "romaji": "hiku",
        "baseForm": "曳く",
        "meanings": {
          "en": "pull; tow (variant spelling)",
          "zh-TW": "拉；拖曳（異體寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "船を岸まで曳きました。",
        "coreExampleKana": "ふねを きしまで ひきました。",
        "coreExampleTranslations": {
          "en": "We pulled the boat to shore.",
          "zh-TW": "我們把船拖到岸邊。"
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
      "sourceRef": "Source005:1169250",
      "sourceEntryId": "1169250",
      "japanese": "曳く",
      "kana": "ひく",
      "sourcePosEvidence": [
        "v5k",
        "vi",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000094",
      "sourceId": "N4-SRC-005",
      "entryId": "1169250",
      "japanese": "曳く",
      "kana": "ひく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5k",
        "vi",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000094",
      "romaji": "hiku",
      "baseForm": "曳く",
      "canonicalHeadword": "曳く",
      "meanings": {
        "en": "pull; tow (variant spelling)",
        "zh-TW": "拉；拖曳（異體寫法）"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "船を岸まで曳きました。",
      "coreExampleKana": "ふねを きしまで ひきました。",
      "coreExampleTranslations": {
        "en": "We pulled the boat to shore.",
        "zh-TW": "我們把船拖到岸邊。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "曳く",
      "kana": "ひく",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000253",
        "V000254"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000254",
        "japanese": "引く",
        "kana": "ひく",
        "pos": "V1",
        "meanings": {
          "zh-TW": "拉；牽；引",
          "en": "pull; draw"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000254"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "引く／曳く attests pulling; 漢字ペディア's ひく comparison explicitly includes 曳く for towing a boat and 引く as a broad plain spelling. Separate 弾く/ひく concerns playing an instrument. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "引く／曳く attests pulling; 漢字ペディア's ひく comparison explicitly includes 曳く for towing a boat and 引く as a broad plain spelling. Separate 弾く/ひく concerns playing an instrument."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hiku compared with source ひく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "船を岸まで曳きました selects towing/pulling a boat to shore, overlapping Master 引く V000254 rather than Master 弾く V000253. Preserve the inflected-surface flag and exact 曳 character. Raw v5k/vi/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"pull; tow (variant spelling)\",\"zh-TW\":\"拉；拖曳（異體寫法）\"}. We pulled the boat to shore / 我們把船拖到岸邊 preserves boat and endpoint. We is an inference from an omitted subject; instrument playing is not selected."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "船を岸まで曳きました selects towing/pulling a boat to shore, overlapping Master 引く V000254 rather than Master 弾く V000253. Preserve the inflected-surface flag and exact 曳 character."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ふねを きしまで ひきました。 船を岸まで曳きました selects towing/pulling a boat to shore, overlapping Master 引く V000254 rather than Master 弾く V000253. Preserve the inflected-surface flag and exact 曳 character."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "We pulled the boat to shore / 我們把船拖到岸邊 preserves boat and endpoint. We is an inference from an omitted subject; instrument playing is not selected."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "We pulled the boat to shore / 我們把船拖到岸邊 preserves boat and endpoint. We is an inference from an omitted subject; instrument playing is not selected."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "船を岸まで曳きました selects towing/pulling a boat to shore, overlapping Master 引く V000254 rather than Master 弾く V000253. Preserve the inflected-surface flag and exact 曳 character. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BC%95%E3%81%8F-609321",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "引く／曳く attests pulling; 漢字ペディア's ひく comparison explicitly includes 曳く for towing a boat and 引く as a broad plain spelling. Separate 弾く/ひく concerns playing an instrument."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/sakuin/doukunigi/items/0005891200",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-23",
        "summary": "The ひく comparison supports broad 引く and boat-towing 曳く, separately from instrument-playing 弾く."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000254 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 船を岸まで曳きました selects towing/pulling a boat to shore, overlapping Master 引く V000254 rather than Master 弾く V000253. Preserve the inflected-surface flag and exact 曳 character. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000253",
          "japanese": "弾く",
          "kana": "ひく",
          "pos": "V1",
          "meanings": {
            "zh-TW": "彈奏（樂器）",
            "en": "play (a stringed/keyed instrument)"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "SAME_KANA",
        "rationale": "Master 弾く/ひく selects instrument playing, distinct from the boat-towing 曳く example. The negative additional-slot recommendation is based solely on Master 引く V000254, not every same-kana identity.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000095",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 191,
      "selectionId": "V170S005D000095",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1169340",
      "sourceEntryId": "1169340",
      "japanese": "引越す",
      "kana": "ひっこす",
      "sourcePosEvidence": [
        "v5s",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "引越す",
        "correctedKana": "",
        "romaji": "hikkosu",
        "baseForm": "引越す",
        "meanings": {
          "en": "move house; relocate",
          "zh-TW": "搬家；遷居"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "来月、東京に引越します。",
        "coreExampleKana": "らいげつ、とうきょうに ひっこします。",
        "coreExampleTranslations": {
          "en": "I will move to Tokyo next month.",
          "zh-TW": "我下個月要搬到東京。"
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
      "sourceRef": "Source005:1169340",
      "sourceEntryId": "1169340",
      "japanese": "引越す",
      "kana": "ひっこす",
      "sourcePosEvidence": [
        "v5s",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000095",
      "sourceId": "N4-SRC-005",
      "entryId": "1169340",
      "japanese": "引越す",
      "kana": "ひっこす",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5s",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000095",
      "romaji": "hikkosu",
      "baseForm": "引越す",
      "canonicalHeadword": "引越す",
      "meanings": {
        "en": "move house; relocate",
        "zh-TW": "搬家；遷居"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "来月、東京に引越します。",
      "coreExampleKana": "らいげつ、とうきょうに ひっこします。",
      "coreExampleTranslations": {
        "en": "I will move to Tokyo next month.",
        "zh-TW": "我下個月要搬到東京。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "引越す",
      "kana": "ひっこす",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001046"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001046",
        "japanese": "引っ越す",
        "kana": "ひっこす",
        "pos": "V1",
        "meanings": {
          "zh-TW": "待審：move house",
          "en": "move house"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001046"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001046",
          "locale": "zh-TW",
          "value": "待審：move house",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "引っ越す/ひっこす attests moving residence/workplace; 精選 also gives 引越 with the ひっこす reading. Source 引越す is not replaced with the separate ひきこす page-title reading. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "引っ越す/ひっこす attests moving residence/workplace; 精選 also gives 引越 with the ひっこす reading. Source 引越す is not replaced with the separate ひきこす page-title reading."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hikkosu compared with source ひっこす. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "来月、東京に引越します selects moving to Tokyo next month. Preserve source omission of small っ in the written form, the geminate reading and the surface flag; compare Master 引っ越す. Raw v5s/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"move house; relocate\",\"zh-TW\":\"搬家；遷居\"}. I will move to Tokyo next month / 我下個月要搬到東京 preserves destination and future time. Existing Master 待審：move house remains unverified Chinese evidence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "来月、東京に引越します selects moving to Tokyo next month. Preserve source omission of small っ in the written form, the geminate reading and the surface flag; compare Master 引っ越す."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: らいげつ、とうきょうに ひっこします。 来月、東京に引越します selects moving to Tokyo next month. Preserve source omission of small っ in the written form, the geminate reading and the surface flag; compare Master 引っ越す."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I will move to Tokyo next month / 我下個月要搬到東京 preserves destination and future time. Existing Master 待審：move house remains unverified Chinese evidence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I will move to Tokyo next month / 我下個月要搬到東京 preserves destination and future time. Existing Master 待審：move house remains unverified Chinese evidence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "来月、東京に引越します selects moving to Tokyo next month. Preserve source omission of small っ in the written form, the geminate reading and the surface flag; compare Master 引っ越す. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BC%95%E3%81%A4%E8%B6%8A%E3%81%99-3216942",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "引っ越す/ひっこす attests moving residence/workplace; 精選 also gives 引越 with the ひっこす reading. Source 引越す is not replaced with the separate ひきこす page-title reading."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V001046 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 来月、東京に引越します selects moving to Tokyo next month. Preserve source omission of small っ in the written form, the geminate reading and the surface flag; compare Master 引っ越す. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000096",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 192,
      "selectionId": "V170S005D000096",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1169870",
      "sourceEntryId": "1169870",
      "japanese": "呑む",
      "kana": "のむ",
      "sourcePosEvidence": [
        "v5m",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "呑む",
        "correctedKana": "",
        "romaji": "nomu",
        "baseForm": "呑む",
        "meanings": {
          "en": "drink (variant spelling)",
          "zh-TW": "喝；飲用（異體寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "お茶を呑みます。",
        "coreExampleKana": "おちゃを のみます。",
        "coreExampleTranslations": {
          "en": "I drink tea.",
          "zh-TW": "我喝茶。"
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
      "sourceRef": "Source005:1169870",
      "sourceEntryId": "1169870",
      "japanese": "呑む",
      "kana": "のむ",
      "sourcePosEvidence": [
        "v5m",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000096",
      "sourceId": "N4-SRC-005",
      "entryId": "1169870",
      "japanese": "呑む",
      "kana": "のむ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5m",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000096",
      "romaji": "nomu",
      "baseForm": "呑む",
      "canonicalHeadword": "呑む",
      "meanings": {
        "en": "drink (variant spelling)",
        "zh-TW": "喝；飲用（異體寫法）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "お茶を呑みます。",
      "coreExampleKana": "おちゃを のみます。",
      "coreExampleTranslations": {
        "en": "I drink tea.",
        "zh-TW": "我喝茶。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "呑む",
      "kana": "のむ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000005"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000005",
        "japanese": "飲む",
        "kana": "のむ",
        "pos": "V1",
        "meanings": {
          "zh-TW": "喝",
          "en": "drink"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000005"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "飲む／呑む explicitly supports liquid ingestion, alongside broader swallowing and figurative senses. The selected tea-drinking use overlaps Master 飲む. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "飲む／呑む explicitly supports liquid ingestion, alongside broader swallowing and figurative senses. The selected tea-drinking use overlaps Master 飲む."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "nomu compared with source のむ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "お茶を呑みます selects drinking tea, not swallowing a condition or suppressing surprise. Orthographic preference and the existing inflected-surface flag remain pending. Raw v5m/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"drink (variant spelling)\",\"zh-TW\":\"喝；飲用（異體寫法）\"}. I drink tea / 我喝茶 preserves the liquid object and nonpast, allowing habitual or contextual future use. No alcohol sense is inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "お茶を呑みます selects drinking tea, not swallowing a condition or suppressing surprise. Orthographic preference and the existing inflected-surface flag remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: おちゃを のみます。 お茶を呑みます selects drinking tea, not swallowing a condition or suppressing surprise. Orthographic preference and the existing inflected-surface flag remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I drink tea / 我喝茶 preserves the liquid object and nonpast, allowing habitual or contextual future use. No alcohol sense is inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I drink tea / 我喝茶 preserves the liquid object and nonpast, allowing habitual or contextual future use. No alcohol sense is inferred."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "お茶を呑みます selects drinking tea, not swallowing a condition or suppressing surprise. Orthographic preference and the existing inflected-surface flag remain pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%A3%B2%E3%82%80-597428",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "飲む／呑む explicitly supports liquid ingestion, alongside broader swallowing and figurative senses. The selected tea-drinking use overlaps Master 飲む."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000005 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: お茶を呑みます selects drinking tea, not swallowing a condition or suppressing surprise. Orthographic preference and the existing inflected-surface flag remain pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000097",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 193,
      "selectionId": "V170S005D000097",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1171680",
      "sourceEntryId": "1171680",
      "japanese": "羽",
      "kana": "は",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "羽",
        "correctedKana": "",
        "romaji": "ha",
        "baseForm": "羽",
        "meanings": {
          "en": "feather; wing",
          "zh-TW": "羽毛；羽翼"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "鳥の羽が地面に落ちています。",
        "coreExampleKana": "とりの はが じめんに おちて います。",
        "coreExampleTranslations": {
          "en": "A bird's feather is lying on the ground.",
          "zh-TW": "地上掉了一根鳥羽毛。"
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
      "sourceRef": "Source005:1171680",
      "sourceEntryId": "1171680",
      "japanese": "羽",
      "kana": "は",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000097",
      "sourceId": "N4-SRC-005",
      "entryId": "1171680",
      "japanese": "羽",
      "kana": "は",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000097",
      "romaji": "ha",
      "baseForm": "羽",
      "canonicalHeadword": "羽",
      "meanings": {
        "en": "feather; wing",
        "zh-TW": "羽毛；羽翼"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "鳥の羽が地面に落ちています。",
      "coreExampleKana": "とりの はが じめんに おちて います。",
      "coreExampleTranslations": {
        "en": "A bird's feather is lying on the ground.",
        "zh-TW": "地上掉了一根鳥羽毛。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "羽",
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
      },
      {
        "id": "V001168",
        "japanese": "葉",
        "kana": "は",
        "pos": "N",
        "meanings": {
          "zh-TW": "待審：leaf",
          "en": "leaf"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000225",
        "V001168"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001168",
          "locale": "zh-TW",
          "value": "待審：leaf",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "The 羽 page separately attests lexical は for feathers/wings as well as はね and counter uses. Do not replace original は with はね merely from the page title; Master 歯 and 葉 select different senses. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "The 羽 page separately attests lexical は for feathers/wings as well as はね and counter uses. Do not replace original は with はね merely from the page title; Master 歯 and 葉 select different senses."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ha compared with source は. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "鳥の羽が地面に落ちています selects a fallen feather under source は, not the bird counter. Contemporary standalone/register fit for this example remains pending despite dictionary attestation. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"feather; wing\",\"zh-TW\":\"羽毛；羽翼\"}. A bird's feather is lying on the ground / 地上掉了一根鳥羽毛 conveys the resulting fallen state. Japanese omits explicit numerical one; Chinese 根 and English a are contextual renderings, not measured feather counts."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "鳥の羽が地面に落ちています selects a fallen feather under source は, not the bird counter. Contemporary standalone/register fit for this example remains pending despite dictionary attestation."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: とりの はが じめんに おちて います。 鳥の羽が地面に落ちています selects a fallen feather under source は, not the bird counter. Contemporary standalone/register fit for this example remains pending despite dictionary attestation."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "A bird's feather is lying on the ground / 地上掉了一根鳥羽毛 conveys the resulting fallen state. Japanese omits explicit numerical one; Chinese 根 and English a are contextual renderings, not measured feather counts."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "A bird's feather is lying on the ground / 地上掉了一根鳥羽毛 conveys the resulting fallen state. Japanese omits explicit numerical one; Chinese 根 and English a are contextual renderings, not measured feather counts."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "鳥の羽が地面に落ちています selects a fallen feather under source は, not the bird counter. Contemporary standalone/register fit for this example remains pending despite dictionary attestation. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%BE%BD-438133",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The 羽 page separately attests lexical は for feathers/wings as well as はね and counter uses. Do not replace original は with はね merely from the page title; Master 歯 and 葉 select different senses."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000225/V001168 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 鳥の羽が地面に落ちています selects a fallen feather under source は, not the bird counter. Contemporary standalone/register fit for this example remains pending despite dictionary attestation. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000098",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 194,
      "selectionId": "V170S005D000098",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1172400",
      "sourceEntryId": "1172400",
      "japanese": "噓",
      "kana": "うそ",
      "sourcePosEvidence": [
        "adj-no",
        "int",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "噓",
        "correctedKana": "",
        "romaji": "uso",
        "baseForm": "噓",
        "meanings": {
          "en": "lie; falsehood (variant glyph)",
          "zh-TW": "謊言；假話（異體字）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "噓をつかないでください。",
        "coreExampleKana": "うそを つかないで ください。",
        "coreExampleTranslations": {
          "en": "Please don't tell lies.",
          "zh-TW": "請不要說謊。"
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
      "sourceRef": "Source005:1172400",
      "sourceEntryId": "1172400",
      "japanese": "噓",
      "kana": "うそ",
      "sourcePosEvidence": [
        "adj-no",
        "int",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000098",
      "sourceId": "N4-SRC-005",
      "entryId": "1172400",
      "japanese": "噓",
      "kana": "うそ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "int",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000098",
      "romaji": "uso",
      "baseForm": "噓",
      "canonicalHeadword": "噓",
      "meanings": {
        "en": "lie; falsehood (variant glyph)",
        "zh-TW": "謊言；假話（異體字）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "噓をつかないでください。",
      "coreExampleKana": "うそを つかないで ください。",
      "coreExampleTranslations": {
        "en": "Please don't tell lies.",
        "zh-TW": "請不要說謊。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "噓",
      "kana": "うそ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000650"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000650",
        "japanese": "うそ",
        "kana": "うそ",
        "pos": "N",
        "meanings": {
          "zh-TW": "謊話；假的",
          "en": "lie; falsehood"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000650"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The inspected 世界大百科 entry explicitly uses exact source 噓 with reading うそ for falsehood. This is not a silent replacement by the visually similar 嘘 glyph. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "The inspected 世界大百科 entry explicitly uses exact source 噓 with reading うそ for falsehood. This is not a silent replacement by the visually similar 嘘 glyph."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "uso compared with source うそ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "噓をつかないでください selects the lie noun in a negative request, overlapping Master うそ. Raw interjection/adj-no evidence is not selected by this example. Raw adj-no/int/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"lie; falsehood (variant glyph)\",\"zh-TW\":\"謊言；假話（異體字）\"}. Please don't tell lies / 請不要說謊 preserves the request and negation. Singular/plural lies is not specified by Japanese."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "噓をつかないでください selects the lie noun in a negative request, overlapping Master うそ. Raw interjection/adj-no evidence is not selected by this example."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: うそを つかないで ください。 噓をつかないでください selects the lie noun in a negative request, overlapping Master うそ. Raw interjection/adj-no evidence is not selected by this example."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please don't tell lies / 請不要說謊 preserves the request and negation. Singular/plural lies is not specified by Japanese."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please don't tell lies / 請不要說謊 preserves the request and negation. Singular/plural lies is not specified by Japanese."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "噓をつかないでください selects the lie noun in a negative request, overlapping Master うそ. Raw interjection/adj-no evidence is not selected by this example. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%99%93-1148191",
        "dictionary": "改訂新版 世界大百科事典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected 世界大百科 entry explicitly uses exact source 噓 with reading うそ for falsehood. This is not a silent replacement by the visually similar 嘘 glyph."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000650 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 噓をつかないでください selects the lie noun in a negative request, overlapping Master うそ. Raw interjection/adj-no evidence is not selected by this example. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000099",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 195,
      "selectionId": "V170S005D000099",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1172540",
      "sourceEntryId": "1172540",
      "japanese": "浦",
      "kana": "うら",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "浦",
        "correctedKana": "",
        "romaji": "ura",
        "baseForm": "浦",
        "meanings": {
          "en": "bay; inlet; seashore",
          "zh-TW": "海灣；海岸"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "小さな浦に船が集まりました。",
        "coreExampleKana": "ちいさな うらに ふねが あつまりました。",
        "coreExampleTranslations": {
          "en": "Boats gathered in the small inlet.",
          "zh-TW": "船隻聚集在小海灣。"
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
      "sourceRef": "Source005:1172540",
      "sourceEntryId": "1172540",
      "japanese": "浦",
      "kana": "うら",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000099",
      "sourceId": "N4-SRC-005",
      "entryId": "1172540",
      "japanese": "浦",
      "kana": "うら",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000099",
      "romaji": "ura",
      "baseForm": "浦",
      "canonicalHeadword": "浦",
      "meanings": {
        "en": "bay; inlet; seashore",
        "zh-TW": "海灣；海岸"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "小さな浦に船が集まりました。",
      "coreExampleKana": "ちいさな うらに ふねが あつまりました。",
      "coreExampleTranslations": {
        "en": "Boats gathered in the small inlet.",
        "zh-TW": "船隻聚集在小海灣。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "浦",
      "kana": "うら",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000658"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000658",
        "japanese": "裏",
        "kana": "うら",
        "pos": "N",
        "meanings": {
          "zh-TW": "背面；裡面",
          "en": "back; reverse side"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_SELECTED_SENSES",
      "masterIds": [
        "V000658"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "浦/うら denotes an inlet or seashore. The dictionary notes shared etymology with 裏; selected geographic inlet differs from Master 裏 back/reverse side, rather than proving wholly unrelated homonymy. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "浦/うら denotes an inlet or seashore. The dictionary notes shared etymology with 裏; selected geographic inlet differs from Master 裏 back/reverse side, rather than proving wholly unrelated homonymy."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ura compared with source うら. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "小さな浦に船が集まりました selects boats gathering in a small inlet, not the reverse of an object. Geographic/register and curriculum placement remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"bay; inlet; seashore\",\"zh-TW\":\"海灣；海岸\"}. Boats gathered in the small inlet / 船隻聚集在小海灣 preserves gathering and location. Japanese does not explicitly mark plural boats, and the example does not select every coastline sense."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "小さな浦に船が集まりました selects boats gathering in a small inlet, not the reverse of an object. Geographic/register and curriculum placement remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ちいさな うらに ふねが あつまりました。 小さな浦に船が集まりました selects boats gathering in a small inlet, not the reverse of an object. Geographic/register and curriculum placement remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Boats gathered in the small inlet / 船隻聚集在小海灣 preserves gathering and location. Japanese does not explicitly mark plural boats, and the example does not select every coastline sense."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Boats gathered in the small inlet / 船隻聚集在小海灣 preserves gathering and location. Japanese does not explicitly mark plural boats, and the example does not select every coastline sense."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "小さな浦に船が集まりました selects boats gathering in a small inlet, not the reverse of an object. Geographic/register and curriculum placement remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%B5%A6-441710",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "浦/うら denotes an inlet or seashore. The dictionary notes shared etymology with 裏; selected geographic inlet differs from Master 裏 back/reverse side, rather than proving wholly unrelated homonymy."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000658 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 小さな浦に船が集まりました selects boats gathering in a small inlet, not the reverse of an object. Geographic/register and curriculum placement remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000100",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 196,
      "selectionId": "V170S005D000100",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1172610",
      "sourceEntryId": "1172610",
      "japanese": "運",
      "kana": "うん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "運",
        "correctedKana": "",
        "romaji": "un",
        "baseForm": "運",
        "meanings": {
          "en": "luck; fortune",
          "zh-TW": "運氣；運勢"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "今日は運がよかったです。",
        "coreExampleKana": "きょうは うんが よかったです。",
        "coreExampleTranslations": {
          "en": "I was lucky today.",
          "zh-TW": "我今天運氣很好。"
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
      "sourceRef": "Source005:1172610",
      "sourceEntryId": "1172610",
      "japanese": "運",
      "kana": "うん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000100",
      "sourceId": "N4-SRC-005",
      "entryId": "1172610",
      "japanese": "運",
      "kana": "うん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000100",
      "romaji": "un",
      "baseForm": "運",
      "canonicalHeadword": "運",
      "meanings": {
        "en": "luck; fortune",
        "zh-TW": "運氣；運勢"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "今日は運がよかったです。",
      "coreExampleKana": "きょうは うんが よかったです。",
      "coreExampleTranslations": {
        "en": "I was lucky today.",
        "zh-TW": "我今天運氣很好。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "運",
      "kana": "うん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000661"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000661",
        "japanese": "うん",
        "kana": "うん",
        "pos": "EXP",
        "meanings": {
          "zh-TW": "嗯；是（口語）",
          "en": "yes (informal)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000661"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "運/うん independently denotes luck/fortune. It differs in selected sense and POS from Master うん, an informal affirmative expression. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "運/うん independently denotes luck/fortune. It differs in selected sense and POS from Master うん, an informal affirmative expression."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "un compared with source うん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "今日は運がよかったです selects having good luck today. Do not normalize the source noun into a conversational yes or infer a causal theory of fortune. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"luck; fortune\",\"zh-TW\":\"運氣；運勢\"}. I was lucky today / 我今天運氣很好 preserves the luck assessment and today; I/我 is contextual from an omitted Japanese subject."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "今日は運がよかったです selects having good luck today. Do not normalize the source noun into a conversational yes or infer a causal theory of fortune."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: きょうは うんが よかったです。 今日は運がよかったです selects having good luck today. Do not normalize the source noun into a conversational yes or infer a causal theory of fortune."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I was lucky today / 我今天運氣很好 preserves the luck assessment and today; I/我 is contextual from an omitted Japanese subject."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I was lucky today / 我今天運氣很好 preserves the luck assessment and today; I/我 is contextual from an omitted Japanese subject."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "今日は運がよかったです selects having good luck today. Do not normalize the source noun into a conversational yes or infer a causal theory of fortune. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%81%8B-442490",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "運/うん independently denotes luck/fortune. It differs in selected sense and POS from Master うん, an informal affirmative expression."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000661 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 今日は運がよかったです selects having good luck today. Do not normalize the source noun into a conversational yes or infer a causal theory of fortune. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000101",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 197,
      "selectionId": "V170S005D000101",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1173340",
      "sourceEntryId": "1173340",
      "japanese": "餌",
      "kana": "え",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "餌",
        "correctedKana": "",
        "romaji": "e",
        "baseForm": "餌",
        "meanings": {
          "en": "feed; bait",
          "zh-TW": "飼料；餌"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "魚に餌をあげました。",
        "coreExampleKana": "さかなに えを あげました。",
        "coreExampleTranslations": {
          "en": "I gave food to the fish.",
          "zh-TW": "我餵了魚。"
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
      "sourceRef": "Source005:1173340",
      "sourceEntryId": "1173340",
      "japanese": "餌",
      "kana": "え",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000101",
      "sourceId": "N4-SRC-005",
      "entryId": "1173340",
      "japanese": "餌",
      "kana": "え",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000101",
      "romaji": "e",
      "baseForm": "餌",
      "canonicalHeadword": "餌",
      "meanings": {
        "en": "feed; bait",
        "zh-TW": "飼料；餌"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "魚に餌をあげました。",
      "coreExampleKana": "さかなに えを あげました。",
      "coreExampleTranslations": {
        "en": "I gave food to the fish.",
        "zh-TW": "我餵了魚。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "餌",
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
      "rationale": "The 餌 page separately attests lexical え for animal food/bait, not only the prominent えさ reading. Source え is preserved and differs from Master 絵 picture. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "The 餌 page separately attests lexical え for animal food/bait, not only the prominent えさ reading. Source え is preserved and differs from Master 絵 picture."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "e compared with source え. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "魚に餌をあげました selects feeding fish under source え. The shorter reading's contemporary/register fit needs adjudication; dictionary attestation does not approve every pedagogical example. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"feed; bait\",\"zh-TW\":\"飼料；餌\"}. I gave food to the fish / 我餵了魚 preserves feeding and recipient. The example selects feed rather than using bait to catch fish or enticing a person."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "魚に餌をあげました selects feeding fish under source え. The shorter reading's contemporary/register fit needs adjudication; dictionary attestation does not approve every pedagogical example."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: さかなに えを あげました。 魚に餌をあげました selects feeding fish under source え. The shorter reading's contemporary/register fit needs adjudication; dictionary attestation does not approve every pedagogical example."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I gave food to the fish / 我餵了魚 preserves feeding and recipient. The example selects feed rather than using bait to catch fish or enticing a person."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I gave food to the fish / 我餵了魚 preserves feeding and recipient. The example selects feed rather than using bait to catch fish or enticing a person."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "魚に餌をあげました selects feeding fish under source え. The shorter reading's contemporary/register fit needs adjudication; dictionary attestation does not approve every pedagogical example. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%A4%8C-442808",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The 餌 page separately attests lexical え for animal food/bait, not only the prominent えさ reading. Source え is preserved and differs from Master 絵 picture."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000321 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 魚に餌をあげました selects feeding fish under source え. The shorter reading's contemporary/register fit needs adjudication; dictionary attestation does not approve every pedagogical example. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000102",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 198,
      "selectionId": "V170S005D000102",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1173710",
      "sourceEntryId": "1173710",
      "japanese": "映る",
      "kana": "うつる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "映る",
        "correctedKana": "",
        "romaji": "utsuru",
        "baseForm": "映る",
        "meanings": {
          "en": "be reflected; appear on screen",
          "zh-TW": "映出；映照"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "湖に山が映っています。",
        "coreExampleKana": "みずうみに やまが うつって います。",
        "coreExampleTranslations": {
          "en": "The mountain is reflected in the lake.",
          "zh-TW": "山映照在湖面上。"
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
      "sourceRef": "Source005:1173710",
      "sourceEntryId": "1173710",
      "japanese": "映る",
      "kana": "うつる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000102",
      "sourceId": "N4-SRC-005",
      "entryId": "1173710",
      "japanese": "映る",
      "kana": "うつる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000102",
      "romaji": "utsuru",
      "baseForm": "映る",
      "canonicalHeadword": "映る",
      "meanings": {
        "en": "be reflected; appear on screen",
        "zh-TW": "映出；映照"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "湖に山が映っています。",
      "coreExampleKana": "みずうみに やまが うつって います。",
      "coreExampleTranslations": {
        "en": "The mountain is reflected in the lake.",
        "zh-TW": "山映照在湖面上。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "映る",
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
      "relationship": "DISTINCT_SELECTED_SENSES",
      "masterIds": [
        "V000655"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "映る/うつる attests reflection/projection and shares etymology with 移る, but the selected reflected image differs from Master 移る physical move/transfer. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "映る/うつる attests reflection/projection and shares etymology with 移る, but the selected reflected image differs from Master 移る physical move/transfer."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "utsuru compared with source うつる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "湖に山が映っています selects the mountain's reflected appearance in a lake. Preserve the existing inflected-surface flag and current source, without rewriting it as movement or photography. Raw v5r/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"be reflected; appear on screen\",\"zh-TW\":\"映出；映照\"}. The mountain is reflected in the lake / 山映照在湖面上 preserves reflection and its location. It does not assert that the mountain physically moved into water."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "湖に山が映っています selects the mountain's reflected appearance in a lake. Preserve the existing inflected-surface flag and current source, without rewriting it as movement or photography."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: みずうみに やまが うつって います。 湖に山が映っています selects the mountain's reflected appearance in a lake. Preserve the existing inflected-surface flag and current source, without rewriting it as movement or photography."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The mountain is reflected in the lake / 山映照在湖面上 preserves reflection and its location. It does not assert that the mountain physically moved into water."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The mountain is reflected in the lake / 山映照在湖面上 preserves reflection and its location. It does not assert that the mountain physically moved into water."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "湖に山が映っています selects the mountain's reflected appearance in a lake. Preserve the existing inflected-surface flag and current source, without rewriting it as movement or photography. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%98%A0%E3%82%8B-440929",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "映る/うつる attests reflection/projection and shares etymology with 移る, but the selected reflected image differs from Master 移る physical move/transfer."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000655 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 湖に山が映っています selects the mountain's reflected appearance in a lake. Preserve the existing inflected-surface flag and current source, without rewriting it as movement or photography. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000103",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 199,
      "selectionId": "V170S005D000103",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1173720",
      "sourceEntryId": "1173720",
      "japanese": "映畫",
      "kana": "えいが",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "映畫",
        "correctedKana": "",
        "romaji": "eiga",
        "baseForm": "映畫",
        "meanings": {
          "en": "movie; film (historical glyph)",
          "zh-TW": "電影（舊字體）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "週末に映画を見ます。",
        "coreExampleKana": "しゅうまつに えいがを みます。",
        "coreExampleTranslations": {
          "en": "I watch a movie on the weekend.",
          "zh-TW": "我週末看電影。"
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
      "sourceRef": "Source005:1173720",
      "sourceEntryId": "1173720",
      "japanese": "映畫",
      "kana": "えいが",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000103",
      "sourceId": "N4-SRC-005",
      "entryId": "1173720",
      "japanese": "映畫",
      "kana": "えいが",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000103",
      "romaji": "eiga",
      "baseForm": "映畫",
      "canonicalHeadword": "映畫",
      "meanings": {
        "en": "movie; film (historical glyph)",
        "zh-TW": "電影（舊字體）"
      },
      "reviewNote": "Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.",
      "coreExampleJapanese": "週末に映画を見ます。",
      "coreExampleKana": "しゅうまつに えいがを みます。",
      "coreExampleTranslations": {
        "en": "I watch a movie on the weekend.",
        "zh-TW": "我週末看電影。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "映畫",
      "kana": "えいが",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000175"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000175",
        "japanese": "映画",
        "kana": "えいが",
        "pos": "N",
        "meanings": {
          "zh-TW": "電影",
          "en": "movie"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000175"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "映画/えいが denotes a movie; 漢字ペディア explicitly gives 畫 as the old form of 画. Source 映畫 selects the same movie sense as Master 映画. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "映画/えいが denotes a movie; 漢字ペディア explicitly gives 畫 as the old form of 画. Source 映畫 selects the same movie sense as Master 映画."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "eiga compared with source えいが. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "週末に映画を見ます uses modern 映画 while source is 映畫. Keep the surface flag and old-glyph decision pending instead of adding another film slot. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"movie; film (historical glyph)\",\"zh-TW\":\"電影（舊字體）\"}. I watch a movie on the weekend / 我週末看電影 preserves weekend viewing. Japanese nonpast permits habitual or upcoming use; no completed viewing is asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "週末に映画を見ます uses modern 映画 while source is 映畫. Keep the surface flag and old-glyph decision pending instead of adding another film slot."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: しゅうまつに えいがを みます。 週末に映画を見ます uses modern 映画 while source is 映畫. Keep the surface flag and old-glyph decision pending instead of adding another film slot."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I watch a movie on the weekend / 我週末看電影 preserves weekend viewing. Japanese nonpast permits habitual or upcoming use; no completed viewing is asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I watch a movie on the weekend / 我週末看電影 preserves weekend viewing. Japanese nonpast permits habitual or upcoming use; no completed viewing is asserted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "週末に映画を見ます uses modern 映画 while source is 映畫. Keep the surface flag and old-glyph decision pending instead of adding another film slot. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%98%A0%E7%94%BB-35807",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "映画/えいが denotes a movie; 漢字ペディア explicitly gives 畫 as the old form of 画. Source 映畫 selects the same movie sense as Master 映画."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kanji/0000736300",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-23",
        "summary": "画 explicitly lists 畫 as its old glyph."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000175 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 週末に映画を見ます uses modern 映画 while source is 映畫. Keep the surface flag and old-glyph decision pending instead of adding another film slot. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000104",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 200,
      "selectionId": "V170S005D000104",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1174340",
      "sourceEntryId": "1174340",
      "japanese": "游ぐ",
      "kana": "およぐ",
      "sourcePosEvidence": [
        "v5g",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "游ぐ",
        "correctedKana": "",
        "romaji": "oyogu",
        "baseForm": "游ぐ",
        "meanings": {
          "en": "swim (variant spelling)",
          "zh-TW": "游泳（異體寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "魚が川を游いでいます。",
        "coreExampleKana": "さかなが かわを およいで います。",
        "coreExampleTranslations": {
          "en": "Fish are swimming in the river.",
          "zh-TW": "魚正在河裡游泳。"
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
      "sourceRef": "Source005:1174340",
      "sourceEntryId": "1174340",
      "japanese": "游ぐ",
      "kana": "およぐ",
      "sourcePosEvidence": [
        "v5g",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000104",
      "sourceId": "N4-SRC-005",
      "entryId": "1174340",
      "japanese": "游ぐ",
      "kana": "およぐ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5g",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000104",
      "romaji": "oyogu",
      "baseForm": "游ぐ",
      "canonicalHeadword": "游ぐ",
      "meanings": {
        "en": "swim (variant spelling)",
        "zh-TW": "游泳（異體寫法）"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "魚が川を游いでいます。",
      "coreExampleKana": "さかなが かわを およいで います。",
      "coreExampleTranslations": {
        "en": "Fish are swimming in the river.",
        "zh-TW": "魚正在河裡游泳。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "游ぐ",
      "kana": "およぐ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000015"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000015",
        "japanese": "泳ぐ",
        "kana": "およぐ",
        "pos": "V1",
        "meanings": {
          "zh-TW": "游泳",
          "en": "swim"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000015"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "泳ぐ／游ぐ explicitly attests swimming for people or animals. Source 游ぐ retains the marked spelling and selected sense already in Master 泳ぐ. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "泳ぐ／游ぐ explicitly attests swimming for people or animals. Source 游ぐ retains the marked spelling and selected sense already in Master 泳ぐ."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "oyogu compared with source およぐ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "魚が川を游いでいます uses 川を for the traversed water area and 游いでいる for ongoing swimming. Preserve the source glyph, voiced te-form reading and existing surface flag. Raw v5g/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"swim (variant spelling)\",\"zh-TW\":\"游泳（異體寫法）\"}. Fish are swimming in the river / 魚正在河裡游泳 aligns with ongoing swimming. Japanese number is unspecified, and river を does not make the fish a transitive object."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "魚が川を游いでいます uses 川を for the traversed water area and 游いでいる for ongoing swimming. Preserve the source glyph, voiced te-form reading and existing surface flag."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: さかなが かわを およいで います。 魚が川を游いでいます uses 川を for the traversed water area and 游いでいる for ongoing swimming. Preserve the source glyph, voiced te-form reading and existing surface flag."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Fish are swimming in the river / 魚正在河裡游泳 aligns with ongoing swimming. Japanese number is unspecified, and river を does not make the fish a transitive object."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Fish are swimming in the river / 魚正在河裡游泳 aligns with ongoing swimming. Japanese number is unspecified, and river を does not make the fish a transitive object."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "魚が川を游いでいます uses 川を for the traversed water area and 游いでいる for ongoing swimming. Preserve the source glyph, voiced te-form reading and existing surface flag. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%B3%B3%E3%81%90-455120",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "泳ぐ／游ぐ explicitly attests swimming for people or animals. Source 游ぐ retains the marked spelling and selected sense already in Master 泳ぐ."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "47c6818464c7fbd013cb3e9e1b06b9c2f9d1156a",
        "summary": "Current V000015 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 魚が川を游いでいます uses 川を for the traversed water area and 游いでいる for ongoing swimming. Preserve the source glyph, voiced te-form reading and existing surface flag. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  }
];
