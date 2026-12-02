'use strict';
// Authored batch-13 GPT-6 AI recommendations, not editorial decisions. Sources and pending flags remain intact.
module.exports = [
  {
    "selectionId": "V170S005D000205",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 301,
      "selectionId": "V170S005D000205",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1221270",
      "sourceEntryId": "1221270",
      "japanese": "還る",
      "kana": "かえる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "還る",
        "correctedKana": "",
        "romaji": "kaeru",
        "baseForm": "還る",
        "meanings": {
          "en": "to return; go back",
          "zh-TW": "返回；回去"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "故郷に還る日を楽しみにしています。",
        "coreExampleKana": "ふるさとに かえる ひを たのしみに しています。",
        "coreExampleTranslations": {
          "en": "I look forward to the day I return to my hometown.",
          "zh-TW": "我期待回故鄉的那一天。"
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
      "sourceRef": "Source005:1221270",
      "sourceEntryId": "1221270",
      "japanese": "還る",
      "kana": "かえる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000205",
      "sourceId": "N4-SRC-005",
      "entryId": "1221270",
      "japanese": "還る",
      "kana": "かえる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000205",
      "romaji": "kaeru",
      "baseForm": "還る",
      "canonicalHeadword": "還る",
      "meanings": {
        "en": "to return; go back",
        "zh-TW": "返回；回去"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "故郷に還る日を楽しみにしています。",
      "coreExampleKana": "ふるさとに かえる ひを たのしみに しています。",
      "coreExampleTranslations": {
        "en": "I look forward to the day I return to my hometown.",
        "zh-TW": "我期待回故鄉的那一天。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "還る",
      "kana": "かえる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000017"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000017",
        "japanese": "帰る",
        "kana": "かえる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "回去；回家",
          "en": "return; go home"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000017"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "帰る／還る/かえる explicitly covers returning home or to an earlier place. The selected hometown-return sense overlaps Master 帰る V000017. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "帰る／還る/かえる explicitly covers returning home or to an earlier place. The selected hometown-return sense overlaps Master 帰る V000017."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaeru compared with source かえる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "故郷に還る日を楽しみにしています uses an intransitive return clause modifying day and an anticipation expression; ふるさとにかえるひをたのしみにしています aligns in full. Retain the original glyph. Raw v5r/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to return; go back\",\"zh-TW\":\"返回；回去\"}. Both translations preserve anticipation of returning to one's hometown. First-person reference is contextual rather than expressly supplied; no separate return sense is selected."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "故郷に還る日を楽しみにしています uses an intransitive return clause modifying day and an anticipation expression; ふるさとにかえるひをたのしみにしています aligns in full. Retain the original glyph."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ふるさとに かえる ひを たのしみに しています。 故郷に還る日を楽しみにしています uses an intransitive return clause modifying day and an anticipation expression; ふるさとにかえるひをたのしみにしています aligns in full. Retain the original glyph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve anticipation of returning to one's hometown. First-person reference is contextual rather than expressly supplied; no separate return sense is selected."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve anticipation of returning to one's hometown. First-person reference is contextual rather than expressly supplied; no separate return sense is selected."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "故郷に還る日を楽しみにしています uses an intransitive return clause modifying day and an anticipation expression; ふるさとにかえるひをたのしみにしています aligns in full. Retain the original glyph. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%B8%B0%E3%82%8B-459005",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "帰る／還る/かえる explicitly covers returning home or to an earlier place. The selected hometown-return sense overlaps Master 帰る V000017."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000017 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 故郷に還る日を楽しみにしています uses an intransitive return clause modifying day and an anticipation expression; ふるさとにかえるひをたのしみにしています aligns in full. Retain the original glyph. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000206",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 302,
      "selectionId": "V170S005D000206",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1221520",
      "sourceEntryId": "1221520",
      "japanese": "氣",
      "kana": "き",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "氣",
        "correctedKana": "",
        "romaji": "ki",
        "baseForm": "氣",
        "meanings": {
          "en": "spirit; energy",
          "zh-TW": "精神；氣"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "氣をつけて帰ってください。",
        "coreExampleKana": "きを つけて かえって ください。",
        "coreExampleTranslations": {
          "en": "Please take care on your way home.",
          "zh-TW": "回家路上請小心。"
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
      "sourceRef": "Source005:1221520",
      "sourceEntryId": "1221520",
      "japanese": "氣",
      "kana": "き",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000206",
      "sourceId": "N4-SRC-005",
      "entryId": "1221520",
      "japanese": "氣",
      "kana": "き",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000206",
      "romaji": "ki",
      "baseForm": "氣",
      "canonicalHeadword": "氣",
      "meanings": {
        "en": "spirit; energy",
        "zh-TW": "精神；氣"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "氣をつけて帰ってください。",
      "coreExampleKana": "きを つけて かえって ください。",
      "coreExampleTranslations": {
        "en": "Please take care on your way home.",
        "zh-TW": "回家路上請小心。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "氣",
      "kana": "き",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000340"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000340",
        "japanese": "木",
        "kana": "き",
        "pos": "N",
        "meanings": {
          "zh-TW": "樹；木頭",
          "en": "tree; wood"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000340"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "気/き has mind, spirit and attention-related senses; 漢字ペディア explicitly identifies 氣 as the old glyph. Master 木 tree/wood is a distinct homophone, while Master 気持ち feeling is semantically related. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "気/き has mind, spirit and attention-related senses; 漢字ペディア explicitly identifies 氣 as the old glyph. Master 木 tree/wood is a distinct homophone, while Master 気持ち feeling is semantically related."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ki compared with source き. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "氣をつけて帰ってください demonstrates the fixed attention/care expression rather than every bare spirit/energy gloss. Full きをつけてかえってください aligns. Old-form display, idiom linkage and curriculum remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"spirit; energy\",\"zh-TW\":\"精神；氣\"}. Take care on your way home and 回家路上請小心 plausibly render the request. Do not infer that every 氣/気 sense is an independently taught bare noun from this idiom."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "氣をつけて帰ってください demonstrates the fixed attention/care expression rather than every bare spirit/energy gloss. Full きをつけてかえってください aligns. Old-form display, idiom linkage and curriculum remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: きを つけて かえって ください。 氣をつけて帰ってください demonstrates the fixed attention/care expression rather than every bare spirit/energy gloss. Full きをつけてかえってください aligns. Old-form display, idiom linkage and curriculum remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Take care on your way home and 回家路上請小心 plausibly render the request. Do not infer that every 氣/気 sense is an independently taught bare noun from this idiom."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Take care on your way home and 回家路上請小心 plausibly render the request. Do not infer that every 氣/気 sense is an independently taught bare noun from this idiom."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "氣をつけて帰ってください demonstrates the fixed attention/care expression rather than every bare spirit/energy gloss. Full きをつけてかえってください aligns. Old-form display, idiom linkage and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%B0%97-49796",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "気/き has mind, spirit and attention-related senses; 漢字ペディア explicitly identifies 氣 as the old glyph. Master 木 tree/wood is a distinct homophone, while Master 気持ち feeling is semantically related."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kanji/0001184900",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-24",
        "summary": "気 explicitly lists 氣 as its old glyph; no source glyph is modernized."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000340 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 氣をつけて帰ってください demonstrates the fixed attention/care expression rather than every bare spirit/energy gloss. Full きをつけてかえってください aligns. Old-form display, idiom linkage and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000756",
          "japanese": "気持ち",
          "kana": "きもち",
          "pos": "N",
          "meanings": {
            "zh-TW": "心情；感受",
            "en": "feeling"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 気持ち feeling is related to some 氣/気 mind/feeling senses, but does not adjudicate idiomatic 氣をつける or every spirit/energy sense.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000207",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 303,
      "selectionId": "V170S005D000207",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1222640",
      "sourceEntryId": "1222640",
      "japanese": "気味",
      "kana": "きみ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "気味",
        "correctedKana": "",
        "romaji": "kimi",
        "baseForm": "気味",
        "meanings": {
          "en": "feeling; tendency",
          "zh-TW": "感覺；傾向"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "少し風邪気味です。",
        "coreExampleKana": "すこし かぜぎみです。",
        "coreExampleTranslations": {
          "en": "I feel slightly under the weather.",
          "zh-TW": "我有點感冒的感覺。"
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
      "sourceRef": "Source005:1222640",
      "sourceEntryId": "1222640",
      "japanese": "気味",
      "kana": "きみ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000207",
      "sourceId": "N4-SRC-005",
      "entryId": "1222640",
      "japanese": "気味",
      "kana": "きみ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000207",
      "romaji": "kimi",
      "baseForm": "気味",
      "canonicalHeadword": "気味",
      "meanings": {
        "en": "feeling; tendency",
        "zh-TW": "感覺；傾向"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "少し風邪気味です。",
      "coreExampleKana": "すこし かぜぎみです。",
      "coreExampleTranslations": {
        "en": "I feel slightly under the weather.",
        "zh-TW": "我有點感冒的感覺。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "気味",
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
      "rationale": "The dictionary separately attests noun 気味/きみ feeling/tendency and suffix 気味/ぎみ after nouns or verb stems, explicitly including 風邪気味. Master 君/きみ you differs; Master 気持ち is related in feeling semantics. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "coreExampleJapanese": "気味が悪い話を聞きました。",
      "coreExampleKana": "きみが わるい はなしを ききました。",
      "coreExampleTranslations": {
        "en": "I heard an eerie story.",
        "zh-TW": "我聽到一個令人毛骨悚然的故事。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "The dictionary separately attests noun 気味/きみ feeling/tendency and suffix 気味/ぎみ after nouns or verb stems, explicitly including 風邪気味. Master 君/きみ you differs; Master 気持ち is related in feeling semantics."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kimi compared with source きみ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "Current 少し風邪気味です is a bound-suffix example pronounced すこしかぜぎみです, not standalone source きみ. Preserve source きみ/kimi and current example. Propose a separate noun-reading example 気味が悪い話を聞きました with complete kana; both usage selection and curriculum remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"feeling; tendency\",\"zh-TW\":\"感覺；傾向\"}. Current under-the-weather wording and Chinese slight-cold feeling are compatible. Proposed I heard an eerie story / 我聽到一個令人毛骨悚然的故事。 is AI-authored for the noun-reading proposal and remains unapplied, not a dictionary-attested example certification."
      },
      "japaneseExample": {
        "finding": "AI_CURRENT_SUFFIX_AND_PROPOSED_NOUN_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "Current 少し風邪気味です is a bound-suffix example pronounced すこしかぜぎみです, not standalone source きみ. Preserve source きみ/kimi and current example. Propose a separate noun-reading example 気味が悪い話を聞きました with complete kana; both usage selection and curriculum remain pending."
      },
      "exampleKana": {
        "finding": "CONTEXTUAL_SUFFIX_READING_DEFERRED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: すこし かぜぎみです。 Current 少し風邪気味です is a bound-suffix example pronounced すこしかぜぎみです, not standalone source きみ. Preserve source きみ/kimi and current example. Propose a separate noun-reading example 気味が悪い話を聞きました with complete kana; both usage selection and curriculum remain pending."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current under-the-weather wording and Chinese slight-cold feeling are compatible. Proposed I heard an eerie story / 我聽到一個令人毛骨悚然的故事。 is AI-authored for the noun-reading proposal and remains unapplied, not a dictionary-attested example certification."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current under-the-weather wording and Chinese slight-cold feeling are compatible. Proposed I heard an eerie story / 我聽到一個令人毛骨悚然的故事。 is AI-authored for the noun-reading proposal and remains unapplied, not a dictionary-attested example certification."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Current 少し風邪気味です is a bound-suffix example pronounced すこしかぜぎみです, not standalone source きみ. Preserve source きみ/kimi and current example. Propose a separate noun-reading example 気味が悪い話を聞きました with complete kana; both usage selection and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%B0%97%E5%91%B3-475395",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "The dictionary separately attests noun 気味/きみ feeling/tendency and suffix 気味/ぎみ after nouns or verb stems, explicitly including 風邪気味. Master 君/きみ you differs; Master 気持ち is related in feeling semantics."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000754 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: Current 少し風邪気味です is a bound-suffix example pronounced すこしかぜぎみです, not standalone source きみ. Preserve source きみ/kimi and current example. Propose a separate noun-reading example 気味が悪い話を聞きました with complete kana; both usage selection and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000756",
          "japanese": "気持ち",
          "kana": "きもち",
          "pos": "N",
          "meanings": {
            "zh-TW": "心情；感受",
            "en": "feeling"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 気持ち covers feeling; source 気味/きみ noun sense and example suffix ぎみ need lexical/function and curriculum linkage rather than blanket disjointness.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ],
    "contextualSuffixEvidence": {
      "kind": "VOICED_SUFFIX_IN_CURRENT_EXAMPLE",
      "scope": "CURRENT_DRAFT_EXAMPLE_ONLY",
      "sourceHeadword": "気味",
      "sourceKana": "きみ",
      "sourcePos": "n",
      "contextualKana": "ぎみ",
      "exampleJapaneseSegment": "風邪気味",
      "exampleKanaSegment": "かぜぎみ",
      "standaloneEvidenceClaimed": false,
      "canonicalReadingChangeApplied": false,
      "adjudicated": false,
      "dictionaryUrl": "https://kotobank.jp/word/%E6%B0%97%E5%91%B3-475395",
      "rationale": "The inspected dictionary explicitly separates noun きみ and suffix ぎみ and supplies 風邪気味. This evidence binds the retained current example only; it does not change source/canonical きみ, approve standalone source-reading use, or certify the separately proposed noun example."
    }
  },
  {
    "selectionId": "V170S005D000208",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 304,
      "selectionId": "V170S005D000208",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1222700",
      "sourceEntryId": "1222700",
      "japanese": "滊車",
      "kana": "きしゃ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "滊車",
        "correctedKana": "",
        "romaji": "kisha",
        "baseForm": "滊車",
        "meanings": {
          "en": "steam train",
          "zh-TW": "蒸汽火車"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "古い滊車の写真を見ました。",
        "coreExampleKana": "ふるい きしゃの しゃしんを みました。",
        "coreExampleTranslations": {
          "en": "I saw a photograph of an old steam train.",
          "zh-TW": "我看了一張舊蒸汽火車的照片。"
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
      "sourceRef": "Source005:1222700",
      "sourceEntryId": "1222700",
      "japanese": "滊車",
      "kana": "きしゃ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000208",
      "sourceId": "N4-SRC-005",
      "entryId": "1222700",
      "japanese": "滊車",
      "kana": "きしゃ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000208",
      "romaji": "kisha",
      "baseForm": "滊車",
      "canonicalHeadword": "滊車",
      "meanings": {
        "en": "steam train",
        "zh-TW": "蒸汽火車"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "古い滊車の写真を見ました。",
      "coreExampleKana": "ふるい きしゃの しゃしんを みました。",
      "coreExampleTranslations": {
        "en": "I saw a photograph of an old steam train.",
        "zh-TW": "我看了一張舊蒸汽火車的照片。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "滊車",
      "kana": "きしゃ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000746"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000746",
        "japanese": "汽車",
        "kana": "きしゃ",
        "pos": "N",
        "meanings": {
          "zh-TW": "火車；蒸汽列車",
          "en": "train; steam train"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000746"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "JapanDict's JMdict-derived exact 滊車 entry ID 1222700 attests steam locomotive/train and sK search-only kanji display metadata. The selected steam-train sense overlaps Master 汽車; the tag does not establish invalidity. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "JapanDict's JMdict-derived exact 滊車 entry ID 1222700 attests steam locomotive/train and sK search-only kanji display metadata. The selected steam-train sense overlaps Master 汽車; the tag does not establish invalidity."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kisha compared with source きしゃ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "古い滊車の写真を見ました is interpretable but displays the search-only form in a normal example. ふるいきしゃのしゃしんをみました aligns; display/reconciliation remains editorial and source glyphs remain unchanged. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"steam train\",\"zh-TW\":\"蒸汽火車\"}. Both translations preserve an old steam train's photograph. No blanket equivalence with every modern train type or new external JLPT classification is adopted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "古い滊車の写真を見ました is interpretable but displays the search-only form in a normal example. ふるいきしゃのしゃしんをみました aligns; display/reconciliation remains editorial and source glyphs remain unchanged."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ふるい きしゃの しゃしんを みました。 古い滊車の写真を見ました is interpretable but displays the search-only form in a normal example. ふるいきしゃのしゃしんをみました aligns; display/reconciliation remains editorial and source glyphs remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve an old steam train's photograph. No blanket equivalence with every modern train type or new external JLPT classification is adopted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve an old steam train's photograph. No blanket equivalence with every modern train type or new external JLPT classification is adopted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "古い滊車の写真を見ました is interpretable but displays the search-only form in a normal example. ふるいきしゃのしゃしんをみました aligns; display/reconciliation remains editorial and source glyphs remain unchanged. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/%E6%BB%8A%E8%BB%8A",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "JapanDict's JMdict-derived exact 滊車 entry ID 1222700 attests steam locomotive/train and sK search-only kanji display metadata. The selected steam-train sense overlaps Master 汽車; the tag does not establish invalidity."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK recommends a lookup key rather than normal entry display, without declaring every such form invalid."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000746 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 古い滊車の写真を見ました is interpretable but displays the search-only form in a normal example. ふるいきしゃのしゃしんをみました aligns; display/reconciliation remains editorial and source glyphs remain unchanged. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1222700",
      "sourceForm": "滊車",
      "sourceKana": "きしゃ",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/%E6%BB%8A%E8%BB%8A",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000209",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 305,
      "selectionId": "V170S005D000209",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1222770",
      "sourceEntryId": "1222770",
      "japanese": "祷る",
      "kana": "いのる",
      "sourcePosEvidence": [
        "v5r",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "祷る",
        "correctedKana": "",
        "romaji": "inoru",
        "baseForm": "祷る",
        "meanings": {
          "en": "to pray",
          "zh-TW": "祈禱；祈求"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "家族の健康を祷る時間があります。",
        "coreExampleKana": "かぞくの けんこうを いのる じかんが あります。",
        "coreExampleTranslations": {
          "en": "I have time to pray for my family's health.",
          "zh-TW": "我有時間為家人的健康祈禱。"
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
      "sourceRef": "Source005:1222770",
      "sourceEntryId": "1222770",
      "japanese": "祷る",
      "kana": "いのる",
      "sourcePosEvidence": [
        "v5r",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000209",
      "sourceId": "N4-SRC-005",
      "entryId": "1222770",
      "japanese": "祷る",
      "kana": "いのる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000209",
      "romaji": "inoru",
      "baseForm": "祷る",
      "canonicalHeadword": "祷る",
      "meanings": {
        "en": "to pray",
        "zh-TW": "祈禱；祈求"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "家族の健康を祷る時間があります。",
      "coreExampleKana": "かぞくの けんこうを いのる じかんが あります。",
      "coreExampleTranslations": {
        "en": "I have time to pray for my family's health.",
        "zh-TW": "我有時間為家人的健康祈禱。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "祷る",
      "kana": "いのる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000643"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000643",
        "japanese": "祈る",
        "kana": "いのる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "祈禱",
          "en": "pray"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000643"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "広辞典 explicitly lists 祷る under 祈る/いのる for praying or wishing. The selected family-health prayer sense overlaps Master 祈る V000643. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "広辞典 explicitly lists 祷る under 祈る/いのる for praying or wishing. The selected family-health prayer sense overlaps Master 祈る V000643."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "inoru compared with source いのる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "家族の健康を祷る時間があります uses a prayer clause modifying time; かぞくのけんこうをいのるじかんがあります aligns in full. Preserve source spelling; the religious/domain teaching decision remains pending. Raw v5r/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to pray\",\"zh-TW\":\"祈禱；祈求\"}. English have time and Chinese 有時間 are plausible for the existential time expression. The sentence can also describe a designated prayer time; context and register are not certified."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "家族の健康を祷る時間があります uses a prayer clause modifying time; かぞくのけんこうをいのるじかんがあります aligns in full. Preserve source spelling; the religious/domain teaching decision remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かぞくの けんこうを いのる じかんが あります。 家族の健康を祷る時間があります uses a prayer clause modifying time; かぞくのけんこうをいのるじかんがあります aligns in full. Preserve source spelling; the religious/domain teaching decision remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English have time and Chinese 有時間 are plausible for the existential time expression. The sentence can also describe a designated prayer time; context and register are not certified."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English have time and Chinese 有時間 are plausible for the existential time expression. The sentence can also describe a designated prayer time; context and register are not certified."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "家族の健康を祷る時間があります uses a prayer clause modifying time; かぞくのけんこうをいのるじかんがあります aligns in full. Preserve source spelling; the religious/domain teaching decision remains pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://imidas.jp/kojiten/detail/W-02-0-819-06.html",
        "dictionary": "広辞典（集英社 imidas）",
        "verifiedOn": "2026-10-24",
        "summary": "広辞典 explicitly lists 祷る under 祈る/いのる for praying or wishing. The selected family-health prayer sense overlaps Master 祈る V000643."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000643 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 家族の健康を祷る時間があります uses a prayer clause modifying time; かぞくのけんこうをいのるじかんがあります aligns in full. Preserve source spelling; the religious/domain teaching decision remains pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000210",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 306,
      "selectionId": "V170S005D000210",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1223250",
      "sourceEntryId": "1223250",
      "japanese": "記者",
      "kana": "きしゃ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "記者",
        "correctedKana": "",
        "romaji": "kisha",
        "baseForm": "記者",
        "meanings": {
          "en": "reporter; journalist",
          "zh-TW": "記者"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "記者が質問をしました。",
        "coreExampleKana": "きしゃが しつもんを しました。",
        "coreExampleTranslations": {
          "en": "The reporter asked a question.",
          "zh-TW": "記者提出了問題。"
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
      "sourceRef": "Source005:1223250",
      "sourceEntryId": "1223250",
      "japanese": "記者",
      "kana": "きしゃ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000210",
      "sourceId": "N4-SRC-005",
      "entryId": "1223250",
      "japanese": "記者",
      "kana": "きしゃ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000210",
      "romaji": "kisha",
      "baseForm": "記者",
      "canonicalHeadword": "記者",
      "meanings": {
        "en": "reporter; journalist",
        "zh-TW": "記者"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "記者が質問をしました。",
      "coreExampleKana": "きしゃが しつもんを しました。",
      "coreExampleTranslations": {
        "en": "The reporter asked a question.",
        "zh-TW": "記者提出了問題。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "記者",
      "kana": "きしゃ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000746"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000746",
        "japanese": "汽車",
        "kana": "きしゃ",
        "pos": "N",
        "meanings": {
          "zh-TW": "火車；蒸汽列車",
          "en": "train; steam train"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000746"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "記者/きしゃ denotes a reporter or writer, distinct from Master 汽車 train. Do not replace source reading based on homophone identity. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "記者/きしゃ denotes a reporter or writer, distinct from Master 汽車 train. Do not replace source reading based on homophone identity."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kisha compared with source きしゃ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "記者が質問をしました uses a person-role noun subject; きしゃがしつもんをしました aligns in full. Media-domain curriculum and controlled POS remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"reporter; journalist\",\"zh-TW\":\"記者\"}. Both translations preserve asking a question. English the reporter and a question select unmarked definiteness/number contextually, without claiming a real event."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "記者が質問をしました uses a person-role noun subject; きしゃがしつもんをしました aligns in full. Media-domain curriculum and controlled POS remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: きしゃが しつもんを しました。 記者が質問をしました uses a person-role noun subject; きしゃがしつもんをしました aligns in full. Media-domain curriculum and controlled POS remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve asking a question. English the reporter and a question select unmarked definiteness/number contextually, without claiming a real event."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve asking a question. English the reporter and a question select unmarked definiteness/number contextually, without claiming a real event."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "記者が質問をしました uses a person-role noun subject; きしゃがしつもんをしました aligns in full. Media-domain curriculum and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%A8%98%E8%80%85-473587",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "記者/きしゃ denotes a reporter or writer, distinct from Master 汽車 train. Do not replace source reading based on homophone identity."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000746 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 記者が質問をしました uses a person-role noun subject; きしゃがしつもんをしました aligns in full. Media-domain curriculum and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000211",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 307,
      "selectionId": "V170S005D000211",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1223510",
      "sourceEntryId": "1223510",
      "japanese": "貴社",
      "kana": "きしゃ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "貴社",
        "correctedKana": "",
        "romaji": "kisha",
        "baseForm": "貴社",
        "meanings": {
          "en": "your company (honorific)",
          "zh-TW": "貴公司（敬語）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "貴社の製品に興味があります。",
        "coreExampleKana": "きしゃの せいひんに きょうみが あります。",
        "coreExampleTranslations": {
          "en": "I am interested in your company's products.",
          "zh-TW": "我對貴公司的產品很有興趣。"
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
      "sourceRef": "Source005:1223510",
      "sourceEntryId": "1223510",
      "japanese": "貴社",
      "kana": "きしゃ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000211",
      "sourceId": "N4-SRC-005",
      "entryId": "1223510",
      "japanese": "貴社",
      "kana": "きしゃ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000211",
      "romaji": "kisha",
      "baseForm": "貴社",
      "canonicalHeadword": "貴社",
      "meanings": {
        "en": "your company (honorific)",
        "zh-TW": "貴公司（敬語）"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "貴社の製品に興味があります。",
      "coreExampleKana": "きしゃの せいひんに きょうみが あります。",
      "coreExampleTranslations": {
        "en": "I am interested in your company's products.",
        "zh-TW": "我對貴公司的產品很有興趣。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "貴社",
      "kana": "きしゃ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000746"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000746",
        "japanese": "汽車",
        "kana": "きしゃ",
        "pos": "N",
        "meanings": {
          "zh-TW": "火車；蒸汽列車",
          "en": "train; steam train"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000746"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "貴社/きしゃ respectfully refers to the addressee's company; Master 汽車 is unrelated, while Master 会社 names the same organizational domain without the honorific addressee restriction. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "貴社/きしゃ respectfully refers to the addressee's company; Master 汽車 is unrelated, while Master 会社 names the same organizational domain without the honorific addressee restriction."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kisha compared with source きしゃ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "貴社の製品に興味があります is coherent business address; きしゃのせいひんにきょうみがあります aligns. Written/oral usage/register and separate-slot suitability require adjudication. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"your company (honorific)\",\"zh-TW\":\"貴公司（敬語）\"}. Both translations preserve interest in the addressee company's products. The dictionary's honorific explanation does not automatically settle all business-register teaching details."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "貴社の製品に興味があります is coherent business address; きしゃのせいひんにきょうみがあります aligns. Written/oral usage/register and separate-slot suitability require adjudication."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: きしゃの せいひんに きょうみが あります。 貴社の製品に興味があります is coherent business address; きしゃのせいひんにきょうみがあります aligns. Written/oral usage/register and separate-slot suitability require adjudication."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve interest in the addressee company's products. The dictionary's honorific explanation does not automatically settle all business-register teaching details."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve interest in the addressee company's products. The dictionary's honorific explanation does not automatically settle all business-register teaching details."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "貴社の製品に興味があります is coherent business address; きしゃのせいひんにきょうみがあります aligns. Written/oral usage/register and separate-slot suitability require adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%B2%B4%E7%A4%BE-473589",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "貴社/きしゃ respectfully refers to the addressee's company; Master 汽車 is unrelated, while Master 会社 names the same organizational domain without the honorific addressee restriction."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000746 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 貴社の製品に興味があります is coherent business address; きしゃのせいひんにきょうみがあります aligns. Written/oral usage/register and separate-slot suitability require adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000033",
          "japanese": "会社",
          "kana": "かいしゃ",
          "pos": "N",
          "meanings": {
            "zh-TW": "公司",
            "en": "company"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 会社 company is the related unmarked company noun. 貴社 adds addressee/honorific register; separate teaching-slot suitability remains pending.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000212",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 308,
      "selectionId": "V170S005D000212",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1223615",
      "sourceEntryId": "1223615",
      "japanese": "貴方",
      "kana": "あなた",
      "sourcePosEvidence": [
        "pn"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "貴方",
        "correctedKana": "",
        "romaji": "anata",
        "baseForm": "貴方",
        "meanings": {
          "en": "you",
          "zh-TW": "你；您"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "貴方の名前を教えてください。",
        "coreExampleKana": "あなたの なまえを おしえて ください。",
        "coreExampleTranslations": {
          "en": "Please tell me your name.",
          "zh-TW": "請告訴我你的名字。"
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
      "sourceRef": "Source005:1223615",
      "sourceEntryId": "1223615",
      "japanese": "貴方",
      "kana": "あなた",
      "sourcePosEvidence": [
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000212",
      "sourceId": "N4-SRC-005",
      "entryId": "1223615",
      "japanese": "貴方",
      "kana": "あなた",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000212",
      "romaji": "anata",
      "baseForm": "貴方",
      "canonicalHeadword": "貴方",
      "meanings": {
        "en": "you",
        "zh-TW": "你；您"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "貴方の名前を教えてください。",
      "coreExampleKana": "あなたの なまえを おしえて ください。",
      "coreExampleTranslations": {
        "en": "Please tell me your name.",
        "zh-TW": "請告訴我你的名字。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "貴方",
      "kana": "あなた",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000207"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000207",
        "japanese": "あなた",
        "kana": "あなた",
        "pos": "N",
        "meanings": {
          "zh-TW": "你",
          "en": "you"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000207"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The あなた subentry under 貴方 attests second-person reference and warns that current respect is limited and use toward teachers/elders may be inappropriate. Selected you overlaps Master あなた; other 貴方 readings are separate. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "you (context-sensitive address)",
        "zh-TW": "你（依對象使用，非通用敬稱）"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "The あなた subentry under 貴方 attests second-person reference and warns that current respect is limited and use toward teachers/elders may be inappropriate. Selected you overlaps Master あなた; other 貴方 readings are separate."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "anata compared with source あなた. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "貴方の名前を教えてください is structurally coherent with full あなたのなまえをおしえてください alignment. Address choice depends on relationship; kanji 貴 does not guarantee respectful address in every setting. Raw pn evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"you\",\"zh-TW\":\"你；您\"}. Current example translations preserve asking a name. Propose context-sensitive address glosses to avoid treating Chinese 您 as a universal honorific equivalent; this is an unapplied register recommendation under a negative-slot outcome."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "貴方の名前を教えてください is structurally coherent with full あなたのなまえをおしえてください alignment. Address choice depends on relationship; kanji 貴 does not guarantee respectful address in every setting."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あなたの なまえを おしえて ください。 貴方の名前を教えてください is structurally coherent with full あなたのなまえをおしえてください alignment. Address choice depends on relationship; kanji 貴 does not guarantee respectful address in every setting."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current example translations preserve asking a name. Propose context-sensitive address glosses to avoid treating Chinese 您 as a universal honorific equivalent; this is an unapplied register recommendation under a negative-slot outcome."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current example translations preserve asking a name. Propose context-sensitive address glosses to avoid treating Chinese 您 as a universal honorific equivalent; this is an unapplied register recommendation under a negative-slot outcome."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "貴方の名前を教えてください is structurally coherent with full あなたのなまえをおしえてください alignment. Address choice depends on relationship; kanji 貴 does not guarantee respectful address in every setting. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%B2%B4%E6%96%B9-426116",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "The あなた subentry under 貴方 attests second-person reference and warns that current respect is limited and use toward teachers/elders may be inappropriate. Selected you overlaps Master あなた; other 貴方 readings are separate."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000207 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 貴方の名前を教えてください is structurally coherent with full あなたのなまえをおしえてください alignment. Address choice depends on relationship; kanji 貴 does not guarantee respectful address in every setting. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000213",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 309,
      "selectionId": "V170S005D000213",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1223660",
      "sourceEntryId": "1223660",
      "japanese": "起す",
      "kana": "おこす",
      "sourcePosEvidence": [
        "v5s",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "起す",
        "correctedKana": "",
        "romaji": "okosu",
        "baseForm": "起す",
        "meanings": {
          "en": "to wake; cause",
          "zh-TW": "叫醒；引起"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "毎朝七時に子どもを起すことにしています。",
        "coreExampleKana": "まいあさ しちじに こどもを おこすことに しています。",
        "coreExampleTranslations": {
          "en": "I make it a habit to wake my child at seven.",
          "zh-TW": "我習慣每天早上七點叫醒孩子。"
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
      "sourceRef": "Source005:1223660",
      "sourceEntryId": "1223660",
      "japanese": "起す",
      "kana": "おこす",
      "sourcePosEvidence": [
        "v5s",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000213",
      "sourceId": "N4-SRC-005",
      "entryId": "1223660",
      "japanese": "起す",
      "kana": "おこす",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5s",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000213",
      "romaji": "okosu",
      "baseForm": "起す",
      "canonicalHeadword": "起す",
      "meanings": {
        "en": "to wake; cause",
        "zh-TW": "叫醒；引起"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "毎朝七時に子どもを起すことにしています。",
      "coreExampleKana": "まいあさ しちじに こどもを おこすことに しています。",
      "coreExampleTranslations": {
        "en": "I make it a habit to wake my child at seven.",
        "zh-TW": "我習慣每天早上七點叫醒孩子。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "起す",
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
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000678"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "起（こ）す explicitly permits 起す/おこす and covers waking someone. The selected child-waking sense overlaps Master 起こす V000678. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "起（こ）す explicitly permits 起す/おこす and covers waking someone. The selected child-waking sense overlaps Master 起こす V000678."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "okosu compared with source おこす. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "毎朝七時に子どもを起すことにしています expresses an established habit; まいあさしちじにこどもをおこすことにしています aligns, including seven o'clock. Source okurigana remains intact. Raw v5s/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to wake; cause\",\"zh-TW\":\"叫醒；引起\"}. Chinese retains every morning and seven o'clock. English make it a habit at seven omits explicit morning but is contextually coherent; no separate waking lexeme is established."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "毎朝七時に子どもを起すことにしています expresses an established habit; まいあさしちじにこどもをおこすことにしています aligns, including seven o'clock. Source okurigana remains intact."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: まいあさ しちじに こどもを おこすことに しています。 毎朝七時に子どもを起すことにしています expresses an established habit; まいあさしちじにこどもをおこすことにしています aligns, including seven o'clock. Source okurigana remains intact."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Chinese retains every morning and seven o'clock. English make it a habit at seven omits explicit morning but is contextually coherent; no separate waking lexeme is established."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Chinese retains every morning and seven o'clock. English make it a habit at seven omits explicit morning but is contextually coherent; no separate waking lexeme is established."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "毎朝七時に子どもを起すことにしています expresses an established habit; まいあさしちじにこどもをおこすことにしています aligns, including seven o'clock. Source okurigana remains intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%B5%B7%E3%81%99-452012",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "起（こ）す explicitly permits 起す/おこす and covers waking someone. The selected child-waking sense overlaps Master 起こす V000678."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000678 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 毎朝七時に子どもを起すことにしています expresses an established habit; まいあさしちじにこどもをおこすことにしています aligns, including seven o'clock. Source okurigana remains intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000214",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 310,
      "selectionId": "V170S005D000214",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1223680",
      "sourceEntryId": "1223680",
      "japanese": "起こる",
      "kana": "おこる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "起こる",
        "correctedKana": "",
        "romaji": "okoru",
        "baseForm": "起こる",
        "meanings": {
          "en": "to happen; arise",
          "zh-TW": "發生；產生"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "事故が起こる前に対策を考えます。",
        "coreExampleKana": "じこが おこる まえに たいさくを かんがえます。",
        "coreExampleTranslations": {
          "en": "We consider measures before an accident occurs.",
          "zh-TW": "我們在事故發生前思考對策。"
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
      "sourceRef": "Source005:1223680",
      "sourceEntryId": "1223680",
      "japanese": "起こる",
      "kana": "おこる",
      "sourcePosEvidence": [
        "v5r",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000214",
      "sourceId": "N4-SRC-005",
      "entryId": "1223680",
      "japanese": "起こる",
      "kana": "おこる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000214",
      "romaji": "okoru",
      "baseForm": "起こる",
      "canonicalHeadword": "起こる",
      "meanings": {
        "en": "to happen; arise",
        "zh-TW": "發生；產生"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "事故が起こる前に対策を考えます。",
      "coreExampleKana": "じこが おこる まえに たいさくを かんがえます。",
      "coreExampleTranslations": {
        "en": "We consider measures before an accident occurs.",
        "zh-TW": "我們在事故發生前思考對策。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "起こる",
      "kana": "おこる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000680"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000680",
        "japanese": "怒る",
        "kana": "おこる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "生氣",
          "en": "get angry"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000680"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "起（こ）る/おこる denotes events arising or happening, distinct from Master 怒る anger. Master 起こす has a related causative/cause sense despite different kana. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "起（こ）る/おこる denotes events arising or happening, distinct from Master 怒る anger. Master 起こす has a related causative/cause sense despite different kana."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "okoru compared with source おこる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "事故が起こる前に対策を考えます uses an event-occurrence clause before a preventative action; じこがおこるまえにたいさくをかんがえます aligns. Curriculum and event/transitivity-family treatment remain pending. Raw v5r/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to happen; arise\",\"zh-TW\":\"發生；產生\"}. Both translations preserve measures before an accident. We is inferred from the Japanese omitted subject, not linguistic evidence of a group actor."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "事故が起こる前に対策を考えます uses an event-occurrence clause before a preventative action; じこがおこるまえにたいさくをかんがえます aligns. Curriculum and event/transitivity-family treatment remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: じこが おこる まえに たいさくを かんがえます。 事故が起こる前に対策を考えます uses an event-occurrence clause before a preventative action; じこがおこるまえにたいさくをかんがえます aligns. Curriculum and event/transitivity-family treatment remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve measures before an accident. We is inferred from the Japanese omitted subject, not linguistic evidence of a group actor."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve measures before an accident. We is inferred from the Japanese omitted subject, not linguistic evidence of a group actor."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "事故が起こる前に対策を考えます uses an event-occurrence clause before a preventative action; じこがおこるまえにたいさくをかんがえます aligns. Curriculum and event/transitivity-family treatment remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%B5%B7%E3%82%8B-452068",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "起（こ）る/おこる denotes events arising or happening, distinct from Master 怒る anger. Master 起こす has a related causative/cause sense despite different kana."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000680 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 事故が起こる前に対策を考えます uses an event-occurrence clause before a preventative action; じこがおこるまえにたいさくをかんがえます aligns. Curriculum and event/transitivity-family treatment remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000678",
          "japanese": "起こす",
          "kana": "おこす",
          "pos": "V1",
          "meanings": {
            "zh-TW": "叫醒；引起",
            "en": "wake someone; cause"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 起こす includes causing something; 起こる selects intransitive occurrence. Related event/transitivity teaching is not automatic same-sense duplication.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000215",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 311,
      "selectionId": "V170S005D000215",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1224070",
      "sourceEntryId": "1224070",
      "japanese": "飢え",
      "kana": "うえ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "飢え",
        "correctedKana": "",
        "romaji": "ue",
        "baseForm": "飢え",
        "meanings": {
          "en": "hunger; starvation",
          "zh-TW": "飢餓"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "飢えをなくす活動に参加します。",
        "coreExampleKana": "うえを なくす かつどうに さんかします。",
        "coreExampleTranslations": {
          "en": "I participate in efforts to end hunger.",
          "zh-TW": "我參與消除飢餓的活動。"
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
      "sourceRef": "Source005:1224070",
      "sourceEntryId": "1224070",
      "japanese": "飢え",
      "kana": "うえ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000215",
      "sourceId": "N4-SRC-005",
      "entryId": "1224070",
      "japanese": "飢え",
      "kana": "うえ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000215",
      "romaji": "ue",
      "baseForm": "飢え",
      "canonicalHeadword": "飢え",
      "meanings": {
        "en": "hunger; starvation",
        "zh-TW": "飢餓"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "飢えをなくす活動に参加します。",
      "coreExampleKana": "うえを なくす かつどうに さんかします。",
      "coreExampleTranslations": {
        "en": "I participate in efforts to end hunger.",
        "zh-TW": "我參與消除飢餓的活動。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "飢え",
      "kana": "うえ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000446"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000446",
        "japanese": "上",
        "kana": "うえ",
        "pos": "N",
        "meanings": {
          "zh-TW": "上面；上方",
          "en": "above; on top"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000446"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "飢え/うえ is a noun for hunger or unmet craving, explicitly related to nominalization of 飢える. Master 上 above is unrelated; provisional 飢える is the corresponding verb-family candidate. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "飢え/うえ is a noun for hunger or unmet craving, explicitly related to nominalization of 飢える. Master 上 above is unrelated; provisional 飢える is the corresponding verb-family candidate."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ue compared with source うえ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "飢えをなくす活動に参加します selects hunger as the object of eliminating; うえをなくすかつどうにさんかします aligns. Separate noun/verb teaching linkage remains pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"hunger; starvation\",\"zh-TW\":\"飢餓\"}. Both translations preserve participation in efforts to end hunger, with a first-person actor inferred from context. No claim of an actual program or event is made."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "飢えをなくす活動に参加します selects hunger as the object of eliminating; うえをなくすかつどうにさんかします aligns. Separate noun/verb teaching linkage remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: うえを なくす かつどうに さんかします。 飢えをなくす活動に参加します selects hunger as the object of eliminating; うえをなくすかつどうにさんかします aligns. Separate noun/verb teaching linkage remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve participation in efforts to end hunger, with a first-person actor inferred from context. No claim of an actual program or event is made."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve participation in efforts to end hunger, with a first-person actor inferred from context. No claim of an actual program or event is made."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "飢えをなくす活動に参加します selects hunger as the object of eliminating; うえをなくすかつどうにさんかします aligns. Separate noun/verb teaching linkage remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%A3%A2%E3%81%88-438485",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "飢え/うえ is a noun for hunger or unmet craving, explicitly related to nominalization of 飢える. Master 上 above is unrelated; provisional 飢える is the corresponding verb-family candidate."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000446 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 飢えをなくす活動に参加します selects hunger as the object of eliminating; うえをなくすかつどうにさんかします aligns. Separate noun/verb teaching linkage remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000216",
        "sourceSnapshot": {
          "slot": 312,
          "selectionId": "V170S005D000216",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1224080",
          "sourceEntryId": "1224080",
          "japanese": "飢える",
          "kana": "うえる",
          "sourcePosEvidence": [
            "v1",
            "vi"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "飢える",
            "correctedKana": "",
            "romaji": "ueru",
            "baseForm": "飢える",
            "meanings": {
              "en": "to starve; hunger",
              "zh-TW": "挨餓；飢餓"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "誰も飢えることのない社会を願います。",
            "coreExampleKana": "だれも うえることの ない しゃかいを ねがいます。",
            "coreExampleTranslations": {
              "en": "I hope for a society where nobody goes hungry.",
              "zh-TW": "我希望社會上沒有人挨餓。"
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
        "linguisticRisks": [],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "飢え is a hunger noun derived from the 飢える verb family. Separate lexical teaching/linkage needs adjudication; nominalization does not automatically duplicate every noun/verb slot.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000216",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 312,
      "selectionId": "V170S005D000216",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1224080",
      "sourceEntryId": "1224080",
      "japanese": "飢える",
      "kana": "うえる",
      "sourcePosEvidence": [
        "v1",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "飢える",
        "correctedKana": "",
        "romaji": "ueru",
        "baseForm": "飢える",
        "meanings": {
          "en": "to starve; hunger",
          "zh-TW": "挨餓；飢餓"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "誰も飢えることのない社会を願います。",
        "coreExampleKana": "だれも うえることの ない しゃかいを ねがいます。",
        "coreExampleTranslations": {
          "en": "I hope for a society where nobody goes hungry.",
          "zh-TW": "我希望社會上沒有人挨餓。"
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
      "sourceRef": "Source005:1224080",
      "sourceEntryId": "1224080",
      "japanese": "飢える",
      "kana": "うえる",
      "sourcePosEvidence": [
        "v1",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000216",
      "sourceId": "N4-SRC-005",
      "entryId": "1224080",
      "japanese": "飢える",
      "kana": "うえる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000216",
      "romaji": "ueru",
      "baseForm": "飢える",
      "canonicalHeadword": "飢える",
      "meanings": {
        "en": "to starve; hunger",
        "zh-TW": "挨餓；飢餓"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "誰も飢えることのない社会を願います。",
      "coreExampleKana": "だれも うえることの ない しゃかいを ねがいます。",
      "coreExampleTranslations": {
        "en": "I hope for a society where nobody goes hungry.",
        "zh-TW": "我希望社會上沒有人挨餓。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "飢える",
      "kana": "うえる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000645"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000645",
        "japanese": "植える",
        "kana": "うえる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "種植",
          "en": "plant"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000645"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "飢える/うえる denotes suffering hunger or intensely wanting something, while Master 植える is planting. Provisional noun 飢え is a related lexical family, not an automatic duplicate slot. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "飢える/うえる denotes suffering hunger or intensely wanting something, while Master 植える is planting. Provisional noun 飢え is a related lexical family, not an automatic duplicate slot."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ueru compared with source うえる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "誰も飢えることのない社会を願います selects a society without hunger; だれもうえることのないしゃかいをねがいます aligns. Exact curriculum and noun/verb-family treatment remain pending. Raw v1/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to starve; hunger\",\"zh-TW\":\"挨餓；飢餓\"}. Both translations preserve hoping that nobody goes hungry. Dictionary alternative readings under other subentries do not replace source うえる."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "誰も飢えることのない社会を願います selects a society without hunger; だれもうえることのないしゃかいをねがいます aligns. Exact curriculum and noun/verb-family treatment remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: だれも うえることの ない しゃかいを ねがいます。 誰も飢えることのない社会を願います selects a society without hunger; だれもうえることのないしゃかいをねがいます aligns. Exact curriculum and noun/verb-family treatment remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve hoping that nobody goes hungry. Dictionary alternative readings under other subentries do not replace source うえる."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve hoping that nobody goes hungry. Dictionary alternative readings under other subentries do not replace source うえる."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "誰も飢えることのない社会を願います selects a society without hunger; だれもうえることのないしゃかいをねがいます aligns. Exact curriculum and noun/verb-family treatment remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%A3%A2%E3%81%88%E3%82%8B-438803",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "飢える/うえる denotes suffering hunger or intensely wanting something, while Master 植える is planting. Provisional noun 飢え is a related lexical family, not an automatic duplicate slot."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000645 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 誰も飢えることのない社会を願います selects a society without hunger; だれもうえることのないしゃかいをねがいます aligns. Exact curriculum and noun/verb-family treatment remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000215",
        "sourceSnapshot": {
          "slot": 311,
          "selectionId": "V170S005D000215",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1224070",
          "sourceEntryId": "1224070",
          "japanese": "飢え",
          "kana": "うえ",
          "sourcePosEvidence": [
            "n"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "飢え",
            "correctedKana": "",
            "romaji": "ue",
            "baseForm": "飢え",
            "meanings": {
              "en": "hunger; starvation",
              "zh-TW": "飢餓"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "飢えをなくす活動に参加します。",
            "coreExampleKana": "うえを なくす かつどうに さんかします。",
            "coreExampleTranslations": {
              "en": "I participate in efforts to end hunger.",
              "zh-TW": "我參與消除飢餓的活動。"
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
        "linguisticRisks": [],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "飢え is a hunger noun derived from the 飢える verb family. Separate lexical teaching/linkage needs adjudication; nominalization does not automatically duplicate every noun/verb slot.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000217",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 313,
      "selectionId": "V170S005D000217",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1224190",
      "sourceEntryId": "1224190",
      "japanese": "鬼",
      "kana": "き",
      "sourcePosEvidence": [
        "n",
        "pref"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "鬼",
        "correctedKana": "おに",
        "romaji": "oni",
        "baseForm": "鬼",
        "meanings": {
          "en": "demon; ogre",
          "zh-TW": "鬼；妖怪"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "昔話には鬼が出てきます。",
        "coreExampleKana": "むかしばなしには おにが でてきます。",
        "coreExampleTranslations": {
          "en": "An ogre appears in the old tale.",
          "zh-TW": "古老故事中出現了鬼怪。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required. Provisional contextual reading amendment: Use the standalone ogre reading in the folktale example; キ remains a valid compound reading. Dictionary evidence (2026-10-19): https://www.kanjipedia.jp/kotoba/0001230200 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1224190",
      "sourceEntryId": "1224190",
      "japanese": "鬼",
      "kana": "き",
      "sourcePosEvidence": [
        "n",
        "pref"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000217",
      "sourceId": "N4-SRC-005",
      "entryId": "1224190",
      "japanese": "鬼",
      "kana": "き",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "pref"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000217",
      "romaji": "oni",
      "baseForm": "鬼",
      "canonicalHeadword": "鬼",
      "meanings": {
        "en": "demon; ogre",
        "zh-TW": "鬼；妖怪"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required. Provisional contextual reading amendment: Use the standalone ogre reading in the folktale example; キ remains a valid compound reading. Dictionary evidence (2026-10-19): https://www.kanjipedia.jp/kotoba/0001230200 Independent editorial review remains pending.",
      "coreExampleJapanese": "昔話には鬼が出てきます。",
      "coreExampleKana": "むかしばなしには おにが でてきます。",
      "coreExampleTranslations": {
        "en": "An ogre appears in the old tale.",
        "zh-TW": "古老故事中出現了鬼怪。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "おに"
    },
    "expectedCollision": {
      "headword": "鬼",
      "kana": "おに",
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
      "rationale": "鬼 has separate lexical おに and き subentries, including monstrous beings and spirits. Preserve original き and pre-existing contextual おに; source き is not invalidated. Source-kana Master 木 is unrelated. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "鬼 has separate lexical おに and き subentries, including monstrous beings and spirits. Preserve original き and pre-existing contextual おに; source き is not invalidated. Source-kana Master 木 is unrelated."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "oni matches pre-existing effective おに, not retained source き. This full assessment applies no new transliteration or source-reading replacement."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "昔話には鬼が出てきます selects ordinary tale ogres with full むかしばなしにはおにがでてきます alignment. Existing SOURCE_READING_CONFLICT and register/source-reading adjudication remain pending; no new amendment is applied. Raw n/pref evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"demon; ogre\",\"zh-TW\":\"鬼；妖怪\"}. English singular old tale narrows the Japanese's potentially generic old tales; both translations are plausible but scope-sensitive. Prefix readings in other examples are not evidence for this noun occurrence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "昔話には鬼が出てきます selects ordinary tale ogres with full むかしばなしにはおにがでてきます alignment. Existing SOURCE_READING_CONFLICT and register/source-reading adjudication remain pending; no new amendment is applied."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: むかしばなしには おにが でてきます。 昔話には鬼が出てきます selects ordinary tale ogres with full むかしばなしにはおにがでてきます alignment. Existing SOURCE_READING_CONFLICT and register/source-reading adjudication remain pending; no new amendment is applied."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English singular old tale narrows the Japanese's potentially generic old tales; both translations are plausible but scope-sensitive. Prefix readings in other examples are not evidence for this noun occurrence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English singular old tale narrows the Japanese's potentially generic old tales; both translations are plausible but scope-sensitive. Prefix readings in other examples are not evidence for this noun occurrence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "昔話には鬼が出てきます selects ordinary tale ogres with full むかしばなしにはおにがでてきます alignment. Existing SOURCE_READING_CONFLICT and register/source-reading adjudication remain pending; no new amendment is applied. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%AC%BC-40829",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "鬼 has separate lexical おに and き subentries, including monstrous beings and spirits. Preserve original き and pre-existing contextual おに; source き is not invalidated. Source-kana Master 木 is unrelated."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current  identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 昔話には鬼が出てきます selects ordinary tale ogres with full むかしばなしにはおにがでてきます alignment. Existing SOURCE_READING_CONFLICT and register/source-reading adjudication remain pending; no new amendment is applied. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000340",
          "japanese": "木",
          "kana": "き",
          "pos": "N",
          "meanings": {
            "zh-TW": "樹；木頭",
            "en": "tree; wood"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original source き matches Master 木 tree/wood, a different sense from 鬼. Current contextual おに has no same-kana match; original-source evidence is not an effective-kana collision.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000218",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 314,
      "selectionId": "V170S005D000218",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1224880",
      "sourceEntryId": "1224880",
      "japanese": "宜しい",
      "kana": "よろしい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "宜しい",
        "correctedKana": "",
        "romaji": "yoroshii",
        "baseForm": "宜しい",
        "meanings": {
          "en": "good; acceptable (polite)",
          "zh-TW": "可以；妥當（禮貌）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "こちらで宜しいでしょうか。",
        "coreExampleKana": "こちらで よろしいでしょうか。",
        "coreExampleTranslations": {
          "en": "Would this be acceptable?",
          "zh-TW": "這樣可以嗎？"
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
      "sourceRef": "Source005:1224880",
      "sourceEntryId": "1224880",
      "japanese": "宜しい",
      "kana": "よろしい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000218",
      "sourceId": "N4-SRC-005",
      "entryId": "1224880",
      "japanese": "宜しい",
      "kana": "よろしい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000218",
      "romaji": "yoroshii",
      "baseForm": "宜しい",
      "canonicalHeadword": "宜しい",
      "meanings": {
        "en": "good; acceptable (polite)",
        "zh-TW": "可以；妥當（禮貌）"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "こちらで宜しいでしょうか。",
      "coreExampleKana": "こちらで よろしいでしょうか。",
      "coreExampleTranslations": {
        "en": "Would this be acceptable?",
        "zh-TW": "這樣可以嗎？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "宜しい",
      "kana": "よろしい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001147"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001147",
        "japanese": "よろしい",
        "kana": "よろしい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "待審：good; all right (polite)",
          "en": "good; all right (polite)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001147"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001147",
          "locale": "zh-TW",
          "value": "待審：good; all right (polite)",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "宜しい/よろしい attests good/acceptable polite usage and can also be condescending by context. The selected acceptability sense overlaps Master よろしい V001147. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "宜しい/よろしい attests good/acceptable polite usage and can also be condescending by context. The selected acceptability sense overlaps Master よろしい V001147."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yoroshii compared with source よろしい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "こちらで宜しいでしょうか is a tentative acceptability/location choice question; こちらでよろしいでしょうか aligns. Politeness depends on context and does not justify a new lexical slot by kanji alone. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"good; acceptable (polite)\",\"zh-TW\":\"可以；妥當（禮貌）\"}. Would this be acceptable and 這樣可以嗎 are plausible. Master Chinese 待審：good; all right (polite) remains unverified, so no complete bilingual-equivalence claim follows."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "こちらで宜しいでしょうか is a tentative acceptability/location choice question; こちらでよろしいでしょうか aligns. Politeness depends on context and does not justify a new lexical slot by kanji alone."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こちらで よろしいでしょうか。 こちらで宜しいでしょうか is a tentative acceptability/location choice question; こちらでよろしいでしょうか aligns. Politeness depends on context and does not justify a new lexical slot by kanji alone."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Would this be acceptable and 這樣可以嗎 are plausible. Master Chinese 待審：good; all right (polite) remains unverified, so no complete bilingual-equivalence claim follows."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Would this be acceptable and 這樣可以嗎 are plausible. Master Chinese 待審：good; all right (polite) remains unverified, so no complete bilingual-equivalence claim follows."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "こちらで宜しいでしょうか is a tentative acceptability/location choice question; こちらでよろしいでしょうか aligns. Politeness depends on context and does not justify a new lexical slot by kanji alone. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%AE%9C%E3%81%97%E3%81%84-655269",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "宜しい/よろしい attests good/acceptable polite usage and can also be condescending by context. The selected acceptability sense overlaps Master よろしい V001147."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V001147 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: こちらで宜しいでしょうか is a tentative acceptability/location choice question; こちらでよろしいでしょうか aligns. Politeness depends on context and does not justify a new lexical slot by kanji alone. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000219",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 315,
      "selectionId": "V170S005D000219",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1225790",
      "sourceEntryId": "1225790",
      "japanese": "義兄",
      "kana": "あに",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "義兄",
        "correctedKana": "ぎけい",
        "romaji": "gikei",
        "baseForm": "義兄",
        "meanings": {
          "en": "older brother-in-law; stepbrother (source reading disputed)",
          "zh-TW": "姻親兄長；繼兄（來源讀音待核）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "義兄は東京に住んでいます。",
        "coreExampleKana": "ぎけいは とうきょうに すんでいます。",
        "coreExampleTranslations": {
          "en": "My older brother-in-law lives in Tokyo.",
          "zh-TW": "我的姻親哥哥住在東京。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align romanization to the dictionary headword reading already used in this brother-in-law example; source alternatives remain pending adjudication. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E7%BE%A9%E5%85%84-473096 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1225790",
      "sourceEntryId": "1225790",
      "japanese": "義兄",
      "kana": "あに",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000219",
      "sourceId": "N4-SRC-005",
      "entryId": "1225790",
      "japanese": "義兄",
      "kana": "あに",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000219",
      "romaji": "gikei",
      "baseForm": "義兄",
      "canonicalHeadword": "義兄",
      "meanings": {
        "en": "older brother-in-law; stepbrother (source reading disputed)",
        "zh-TW": "姻親兄長；繼兄（來源讀音待核）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align romanization to the dictionary headword reading already used in this brother-in-law example; source alternatives remain pending adjudication. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E7%BE%A9%E5%85%84-473096 Independent editorial review remains pending.",
      "coreExampleJapanese": "義兄は東京に住んでいます。",
      "coreExampleKana": "ぎけいは とうきょうに すんでいます。",
      "coreExampleTranslations": {
        "en": "My older brother-in-law lives in Tokyo.",
        "zh-TW": "我的姻親哥哥住在東京。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "ぎけい"
    },
    "expectedCollision": {
      "headword": "義兄",
      "kana": "ぎけい",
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
      "rationale": "義兄/ぎけい attests an affinal older brother or an agreed brother-role; preserve source あに and pre-existing draft ぎけい. Master 兄/あに is a related basic kinship term under original source kana, not a current effective-kana collision. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "義兄/ぎけい attests an affinal older brother or an agreed brother-role; preserve source あに and pre-existing draft ぎけい. Master 兄/あに is a related basic kinship term under original source kana, not a current effective-kana collision."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "gikei matches pre-existing effective ぎけい, not retained source あに. This full assessment applies no new transliteration or source-reading replacement."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "義兄は東京に住んでいます aligns with ぎけいはとうきょうにすんでいます. Original-source reading, scope of step/affinal relationships and curriculum require review; no historical/alternative あに reading is declared invalid. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"older brother-in-law; stepbrother (source reading disputed)\",\"zh-TW\":\"姻親兄長；繼兄（來源讀音待核）\"}. English older brother-in-law and Chinese 姻親哥哥 select an affinity relationship not specified by the bare sentence. The broader original gloss and disputed-reading annotation remain preserved and pending."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "義兄は東京に住んでいます aligns with ぎけいはとうきょうにすんでいます. Original-source reading, scope of step/affinal relationships and curriculum require review; no historical/alternative あに reading is declared invalid."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ぎけいは とうきょうに すんでいます。 義兄は東京に住んでいます aligns with ぎけいはとうきょうにすんでいます. Original-source reading, scope of step/affinal relationships and curriculum require review; no historical/alternative あに reading is declared invalid."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English older brother-in-law and Chinese 姻親哥哥 select an affinity relationship not specified by the bare sentence. The broader original gloss and disputed-reading annotation remain preserved and pending."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English older brother-in-law and Chinese 姻親哥哥 select an affinity relationship not specified by the bare sentence. The broader original gloss and disputed-reading annotation remain preserved and pending."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "義兄は東京に住んでいます aligns with ぎけいはとうきょうにすんでいます. Original-source reading, scope of step/affinal relationships and curriculum require review; no historical/alternative あに reading is declared invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%BE%A9%E5%85%84-473096",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "義兄/ぎけい attests an affinal older brother or an agreed brother-role; preserve source あに and pre-existing draft ぎけい. Master 兄/あに is a related basic kinship term under original source kana, not a current effective-kana collision."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current  identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 義兄は東京に住んでいます aligns with ぎけいはとうきょうにすんでいます. Original-source reading, scope of step/affinal relationships and curriculum require review; no historical/alternative あに reading is declared invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000025",
          "japanese": "兄",
          "kana": "あに",
          "pos": "N",
          "meanings": {
            "zh-TW": "哥哥（自己的）",
            "en": "older brother; my older brother"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original Source005 あに matches the related basic-family Master term. Affinal/step/adoptive or agreed kinship scope and source reading remain pending. This is separately labelled original-source comparison, not a collision under existing contextual ぎけい.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000220",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 316,
      "selectionId": "V170S005D000220",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1225800",
      "sourceEntryId": "1225800",
      "japanese": "義姉",
      "kana": "あね",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "義姉",
        "correctedKana": "ぎし",
        "romaji": "gishi",
        "baseForm": "義姉",
        "meanings": {
          "en": "older sister-in-law; stepsister (source reading disputed)",
          "zh-TW": "姻親姊姊；繼姊（來源讀音待核）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "義姉は料理が上手です。",
        "coreExampleKana": "ぎしは りょうりが じょうずです。",
        "coreExampleTranslations": {
          "en": "My older sister-in-law is good at cooking.",
          "zh-TW": "我的姻親姊姊很會做菜。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align romanization to the dictionary headword reading already used in this sister-in-law example; source alternatives remain pending adjudication. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E7%BE%A9%E5%A7%89-473470 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1225800",
      "sourceEntryId": "1225800",
      "japanese": "義姉",
      "kana": "あね",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000220",
      "sourceId": "N4-SRC-005",
      "entryId": "1225800",
      "japanese": "義姉",
      "kana": "あね",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000220",
      "romaji": "gishi",
      "baseForm": "義姉",
      "canonicalHeadword": "義姉",
      "meanings": {
        "en": "older sister-in-law; stepsister (source reading disputed)",
        "zh-TW": "姻親姊姊；繼姊（來源讀音待核）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align romanization to the dictionary headword reading already used in this sister-in-law example; source alternatives remain pending adjudication. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E7%BE%A9%E5%A7%89-473470 Independent editorial review remains pending.",
      "coreExampleJapanese": "義姉は料理が上手です。",
      "coreExampleKana": "ぎしは りょうりが じょうずです。",
      "coreExampleTranslations": {
        "en": "My older sister-in-law is good at cooking.",
        "zh-TW": "我的姻親姊姊很會做菜。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "ぎし"
    },
    "expectedCollision": {
      "headword": "義姉",
      "kana": "ぎし",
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
      "rationale": "義姉/ぎし attests an affinal older sister or agreed sister-role; retain original あね and existing contextual ぎし. Source-kana Master 姉 is related basic kinship, not an effective ぎし collision. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "義姉/ぎし attests an affinal older sister or agreed sister-role; retain original あね and existing contextual ぎし. Source-kana Master 姉 is related basic kinship, not an effective ぎし collision."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "gishi matches pre-existing effective ぎし, not retained source あね. This full assessment applies no new transliteration or source-reading replacement."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "義姉は料理が上手です aligns with ぎしはりょうりがじょうずです. Source/relationship/register and separate-slot suitability remain pending; no source reading is silently replaced here. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"older sister-in-law; stepsister (source reading disputed)\",\"zh-TW\":\"姻親姊姊；繼姊（來源讀音待核）\"}. Both translations choose an older sister-in-law and good cooking. The Japanese does not specify which affinal or non-blood relationship, so this remains a contextual translation choice."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "義姉は料理が上手です aligns with ぎしはりょうりがじょうずです. Source/relationship/register and separate-slot suitability remain pending; no source reading is silently replaced here."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ぎしは りょうりが じょうずです。 義姉は料理が上手です aligns with ぎしはりょうりがじょうずです. Source/relationship/register and separate-slot suitability remain pending; no source reading is silently replaced here."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations choose an older sister-in-law and good cooking. The Japanese does not specify which affinal or non-blood relationship, so this remains a contextual translation choice."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations choose an older sister-in-law and good cooking. The Japanese does not specify which affinal or non-blood relationship, so this remains a contextual translation choice."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "義姉は料理が上手です aligns with ぎしはりょうりがじょうずです. Source/relationship/register and separate-slot suitability remain pending; no source reading is silently replaced here. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%BE%A9%E5%A7%89-473470",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "義姉/ぎし attests an affinal older sister or agreed sister-role; retain original あね and existing contextual ぎし. Source-kana Master 姉 is related basic kinship, not an effective ぎし collision."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current  identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 義姉は料理が上手です aligns with ぎしはりょうりがじょうずです. Source/relationship/register and separate-slot suitability remain pending; no source reading is silently replaced here. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000026",
          "japanese": "姉",
          "kana": "あね",
          "pos": "N",
          "meanings": {
            "zh-TW": "姊姊（自己的）",
            "en": "older sister; my older sister"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original Source005 あね matches the related basic-family Master term. Affinal/step/adoptive or agreed kinship scope and source reading remain pending. This is separately labelled original-source comparison, not a collision under existing contextual ぎし.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000221",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 317,
      "selectionId": "V170S005D000221",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1225850",
      "sourceEntryId": "1225850",
      "japanese": "義弟",
      "kana": "おとうと",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "義弟",
        "correctedKana": "ぎてい",
        "romaji": "gitei",
        "baseForm": "義弟",
        "meanings": {
          "en": "younger brother-in-law; stepbrother (source reading disputed)",
          "zh-TW": "姻親弟弟；繼弟（來源讀音待核）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "義弟は大学生です。",
        "coreExampleKana": "ぎていは だいがくせいです。",
        "coreExampleTranslations": {
          "en": "My younger brother-in-law is a university student.",
          "zh-TW": "我的姻親弟弟是大學生。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align romanization to the dictionary headword reading already used in this brother-in-law example; source alternatives remain pending adjudication. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E7%BE%A9%E5%BC%9F-474878 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1225850",
      "sourceEntryId": "1225850",
      "japanese": "義弟",
      "kana": "おとうと",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000221",
      "sourceId": "N4-SRC-005",
      "entryId": "1225850",
      "japanese": "義弟",
      "kana": "おとうと",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000221",
      "romaji": "gitei",
      "baseForm": "義弟",
      "canonicalHeadword": "義弟",
      "meanings": {
        "en": "younger brother-in-law; stepbrother (source reading disputed)",
        "zh-TW": "姻親弟弟；繼弟（來源讀音待核）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align romanization to the dictionary headword reading already used in this brother-in-law example; source alternatives remain pending adjudication. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E7%BE%A9%E5%BC%9F-474878 Independent editorial review remains pending.",
      "coreExampleJapanese": "義弟は大学生です。",
      "coreExampleKana": "ぎていは だいがくせいです。",
      "coreExampleTranslations": {
        "en": "My younger brother-in-law is a university student.",
        "zh-TW": "我的姻親弟弟是大學生。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "ぎてい"
    },
    "expectedCollision": {
      "headword": "義弟",
      "kana": "ぎてい",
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
      "rationale": "義弟/ぎてい attests an affinal or agreed younger brother, and 精選 also includes non-directly-blood-related younger brother usage. Preserve source おとうと and existing draft ぎてい; source-kana Master 弟 is related. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "義弟/ぎてい attests an affinal or agreed younger brother, and 精選 also includes non-directly-blood-related younger brother usage. Preserve source おとうと and existing draft ぎてい; source-kana Master 弟 is related."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "gitei matches pre-existing effective ぎてい, not retained source おとうと. This full assessment applies no new transliteration or source-reading replacement."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "義弟は大学生です aligns with ぎていはだいがくせいです. The dictionary's broader relationship range does not adjudicate every current stepbrother gloss or source reading; the pending flag stays. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"younger brother-in-law; stepbrother (source reading disputed)\",\"zh-TW\":\"姻親弟弟；繼弟（來源讀音待核）\"}. Both translations select a younger brother-in-law who is a university student. Relationship choice is context-dependent; original stepbrother possibility and all bilingual snapshots are retained."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "義弟は大学生です aligns with ぎていはだいがくせいです. The dictionary's broader relationship range does not adjudicate every current stepbrother gloss or source reading; the pending flag stays."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ぎていは だいがくせいです。 義弟は大学生です aligns with ぎていはだいがくせいです. The dictionary's broader relationship range does not adjudicate every current stepbrother gloss or source reading; the pending flag stays."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations select a younger brother-in-law who is a university student. Relationship choice is context-dependent; original stepbrother possibility and all bilingual snapshots are retained."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations select a younger brother-in-law who is a university student. Relationship choice is context-dependent; original stepbrother possibility and all bilingual snapshots are retained."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "義弟は大学生です aligns with ぎていはだいがくせいです. The dictionary's broader relationship range does not adjudicate every current stepbrother gloss or source reading; the pending flag stays. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%BE%A9%E5%BC%9F-474878",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "義弟/ぎてい attests an affinal or agreed younger brother, and 精選 also includes non-directly-blood-related younger brother usage. Preserve source おとうと and existing draft ぎてい; source-kana Master 弟 is related."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current  identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 義弟は大学生です aligns with ぎていはだいがくせいです. The dictionary's broader relationship range does not adjudicate every current stepbrother gloss or source reading; the pending flag stays. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000027",
          "japanese": "弟",
          "kana": "おとうと",
          "pos": "N",
          "meanings": {
            "zh-TW": "弟弟",
            "en": "younger brother"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original Source005 おとうと matches the related basic-family Master term. Affinal/step/adoptive or agreed kinship scope and source reading remain pending. This is separately labelled original-source comparison, not a collision under existing contextual ぎてい.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000222",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 318,
      "selectionId": "V170S005D000222",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1225880",
      "sourceEntryId": "1225880",
      "japanese": "義母",
      "kana": "はは",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "義母",
        "correctedKana": "ぎぼ",
        "romaji": "gibo",
        "baseForm": "義母",
        "meanings": {
          "en": "mother-in-law; stepmother (source reading disputed)",
          "zh-TW": "婆婆／岳母；繼母（來源讀音待核）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "義母に手紙を書きました。",
        "coreExampleKana": "ぎぼに てがみを かきました。",
        "coreExampleTranslations": {
          "en": "I wrote a letter to my mother-in-law.",
          "zh-TW": "我寫了一封信給婆婆／岳母。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align romanization to the dictionary headword reading already used in this mother-in-law example; source alternatives remain pending adjudication. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E7%BE%A9%E6%AF%8D-475582 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1225880",
      "sourceEntryId": "1225880",
      "japanese": "義母",
      "kana": "はは",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000222",
      "sourceId": "N4-SRC-005",
      "entryId": "1225880",
      "japanese": "義母",
      "kana": "はは",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000222",
      "romaji": "gibo",
      "baseForm": "義母",
      "canonicalHeadword": "義母",
      "meanings": {
        "en": "mother-in-law; stepmother (source reading disputed)",
        "zh-TW": "婆婆／岳母；繼母（來源讀音待核）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align romanization to the dictionary headword reading already used in this mother-in-law example; source alternatives remain pending adjudication. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E7%BE%A9%E6%AF%8D-475582 Independent editorial review remains pending.",
      "coreExampleJapanese": "義母に手紙を書きました。",
      "coreExampleKana": "ぎぼに てがみを かきました。",
      "coreExampleTranslations": {
        "en": "I wrote a letter to my mother-in-law.",
        "zh-TW": "我寫了一封信給婆婆／岳母。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "ぎぼ"
    },
    "expectedCollision": {
      "headword": "義母",
      "kana": "ぎぼ",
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
      "rationale": "義母/ぎぼ explicitly includes stepmother, spouse's mother and adoptive mother. Preserve original はは and existing contextual ぎぼ; source-kana Master 母 is a related basic kinship term. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "mother-in-law; stepmother; adoptive mother (source reading disputed)",
        "zh-TW": "婆婆／岳母；繼母；養母（來源讀音待核）"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "義母/ぎぼ explicitly includes stepmother, spouse's mother and adoptive mother. Preserve original はは and existing contextual ぎぼ; source-kana Master 母 is a related basic kinship term."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "gibo matches pre-existing effective ぎぼ, not retained source はは. This full assessment applies no new transliteration or source-reading replacement."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "義母に手紙を書きました aligns with ぎぼにてがみをかきました. The supplied sentence does not identify the particular non-birth-mother relationship; SOURCE_READING_CONFLICT and curriculum decisions remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"mother-in-law; stepmother (source reading disputed)\",\"zh-TW\":\"婆婆／岳母；繼母（來源讀音待核）\"}. Current translations choose mother-in-law while current gloss omits dictionary-attested adoptive mother. Propose adding adoptive mother / 養母 to the gloss, leaving the example and source/disputed-reading annotations intact and unapplied."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "義母に手紙を書きました aligns with ぎぼにてがみをかきました. The supplied sentence does not identify the particular non-birth-mother relationship; SOURCE_READING_CONFLICT and curriculum decisions remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ぎぼに てがみを かきました。 義母に手紙を書きました aligns with ぎぼにてがみをかきました. The supplied sentence does not identify the particular non-birth-mother relationship; SOURCE_READING_CONFLICT and curriculum decisions remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current translations choose mother-in-law while current gloss omits dictionary-attested adoptive mother. Propose adding adoptive mother / 養母 to the gloss, leaving the example and source/disputed-reading annotations intact and unapplied."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current translations choose mother-in-law while current gloss omits dictionary-attested adoptive mother. Propose adding adoptive mother / 養母 to the gloss, leaving the example and source/disputed-reading annotations intact and unapplied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "義母に手紙を書きました aligns with ぎぼにてがみをかきました. The supplied sentence does not identify the particular non-birth-mother relationship; SOURCE_READING_CONFLICT and curriculum decisions remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%BE%A9%E6%AF%8D-475582",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "義母/ぎぼ explicitly includes stepmother, spouse's mother and adoptive mother. Preserve original はは and existing contextual ぎぼ; source-kana Master 母 is a related basic kinship term."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current  identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 義母に手紙を書きました aligns with ぎぼにてがみをかきました. The supplied sentence does not identify the particular non-birth-mother relationship; SOURCE_READING_CONFLICT and curriculum decisions remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000024",
          "japanese": "母",
          "kana": "はは",
          "pos": "N",
          "meanings": {
            "zh-TW": "母親；媽媽（自己的）",
            "en": "mother; my mother"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original Source005 はは matches the related basic-family Master term. Affinal/step/adoptive or agreed kinship scope and source reading remain pending. This is separately labelled original-source comparison, not a collision under existing contextual ぎぼ.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000223",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 319,
      "selectionId": "V170S005D000223",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1225890",
      "sourceEntryId": "1225890",
      "japanese": "義妹",
      "kana": "いもうと",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "義妹",
        "correctedKana": "ぎまい",
        "romaji": "gimai",
        "baseForm": "義妹",
        "meanings": {
          "en": "younger sister-in-law; stepsister (source reading disputed)",
          "zh-TW": "姻親妹妹；繼妹（來源讀音待核）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "義妹は音楽が好きです。",
        "coreExampleKana": "ぎまいは おんがくが すきです。",
        "coreExampleTranslations": {
          "en": "My younger sister-in-law likes music.",
          "zh-TW": "我的姻親妹妹喜歡音樂。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align romanization to the dictionary headword reading already used in this sister-in-law example; source alternatives remain pending adjudication. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E7%BE%A9%E5%A6%B9-475672 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1225890",
      "sourceEntryId": "1225890",
      "japanese": "義妹",
      "kana": "いもうと",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000223",
      "sourceId": "N4-SRC-005",
      "entryId": "1225890",
      "japanese": "義妹",
      "kana": "いもうと",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000223",
      "romaji": "gimai",
      "baseForm": "義妹",
      "canonicalHeadword": "義妹",
      "meanings": {
        "en": "younger sister-in-law; stepsister (source reading disputed)",
        "zh-TW": "姻親妹妹；繼妹（來源讀音待核）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align romanization to the dictionary headword reading already used in this sister-in-law example; source alternatives remain pending adjudication. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E7%BE%A9%E5%A6%B9-475672 Independent editorial review remains pending.",
      "coreExampleJapanese": "義妹は音楽が好きです。",
      "coreExampleKana": "ぎまいは おんがくが すきです。",
      "coreExampleTranslations": {
        "en": "My younger sister-in-law likes music.",
        "zh-TW": "我的姻親妹妹喜歡音樂。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "ぎまい"
    },
    "expectedCollision": {
      "headword": "義妹",
      "kana": "ぎまい",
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
      "rationale": "義妹/ぎまい attests a non-blood or affinal younger sister and agreed sister-role. Retain source いもうと and existing contextual ぎまい; source-kana Master 妹 is related basic kinship. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "義妹/ぎまい attests a non-blood or affinal younger sister and agreed sister-role. Retain source いもうと and existing contextual ぎまい; source-kana Master 妹 is related basic kinship."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "gimai matches pre-existing effective ぎまい, not retained source いもうと. This full assessment applies no new transliteration or source-reading replacement."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "義妹は音楽が好きです aligns with ぎまいはおんがくがすきです. Current reading/sense-family and register/curriculum adjudication remains pending without declaring the original reading invalid. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"younger sister-in-law; stepsister (source reading disputed)\",\"zh-TW\":\"姻親妹妹；繼妹（來源讀音待核）\"}. Both translations select a younger sister-in-law who likes music; the Japanese bare kinship term leaves the precise non-blood relationship to context."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "義妹は音楽が好きです aligns with ぎまいはおんがくがすきです. Current reading/sense-family and register/curriculum adjudication remains pending without declaring the original reading invalid."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ぎまいは おんがくが すきです。 義妹は音楽が好きです aligns with ぎまいはおんがくがすきです. Current reading/sense-family and register/curriculum adjudication remains pending without declaring the original reading invalid."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations select a younger sister-in-law who likes music; the Japanese bare kinship term leaves the precise non-blood relationship to context."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations select a younger sister-in-law who likes music; the Japanese bare kinship term leaves the precise non-blood relationship to context."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "義妹は音楽が好きです aligns with ぎまいはおんがくがすきです. Current reading/sense-family and register/curriculum adjudication remains pending without declaring the original reading invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%BE%A9%E5%A6%B9-475672",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "義妹/ぎまい attests a non-blood or affinal younger sister and agreed sister-role. Retain source いもうと and existing contextual ぎまい; source-kana Master 妹 is related basic kinship."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current  identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 義妹は音楽が好きです aligns with ぎまいはおんがくがすきです. Current reading/sense-family and register/curriculum adjudication remains pending without declaring the original reading invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000028",
          "japanese": "妹",
          "kana": "いもうと",
          "pos": "N",
          "meanings": {
            "zh-TW": "妹妹",
            "en": "younger sister"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original Source005 いもうと matches the related basic-family Master term. Affinal/step/adoptive or agreed kinship scope and source reading remain pending. This is separately labelled original-source comparison, not a collision under existing contextual ぎまい.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000224",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 320,
      "selectionId": "V170S005D000224",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1226210",
      "sourceEntryId": "1226210",
      "japanese": "菊",
      "kana": "きく",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "菊",
        "correctedKana": "",
        "romaji": "kiku",
        "baseForm": "菊",
        "meanings": {
          "en": "chrysanthemum",
          "zh-TW": "菊花"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "庭に白い菊が咲いています。",
        "coreExampleKana": "にわに しろい きくが さいて います。",
        "coreExampleTranslations": {
          "en": "White chrysanthemums are blooming in the garden.",
          "zh-TW": "庭院裡開著白色菊花。"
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
      "sourceRef": "Source005:1226210",
      "sourceEntryId": "1226210",
      "japanese": "菊",
      "kana": "きく",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000224",
      "sourceId": "N4-SRC-005",
      "entryId": "1226210",
      "japanese": "菊",
      "kana": "きく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000224",
      "romaji": "kiku",
      "baseForm": "菊",
      "canonicalHeadword": "菊",
      "meanings": {
        "en": "chrysanthemum",
        "zh-TW": "菊花"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "庭に白い菊が咲いています。",
      "coreExampleKana": "にわに しろい きくが さいて います。",
      "coreExampleTranslations": {
        "en": "White chrysanthemums are blooming in the garden.",
        "zh-TW": "庭院裡開著白色菊花。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "菊",
      "kana": "きく",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000008"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000008",
        "japanese": "聞く",
        "kana": "きく",
        "pos": "V1",
        "meanings": {
          "zh-TW": "聽；詢問",
          "en": "listen; hear; ask"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000008"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "菊/きく separately denotes chrysanthemums, apart from named musical works. Master 聞く listening/asking is a distinct homophone. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "菊/きく separately denotes chrysanthemums, apart from named musical works. Master 聞く listening/asking is a distinct homophone."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kiku compared with source きく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "庭に白い菊が咲いています is coherent floral blooming usage; にわにしろいきくがさいています aligns. Botanical/cultural curriculum placement and controlled POS remain pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"chrysanthemum\",\"zh-TW\":\"菊花\"}. Both translations preserve white chrysanthemums blooming in a garden. English plural number is a plausible interpretation of unmarked Japanese number, not explicit source evidence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "庭に白い菊が咲いています is coherent floral blooming usage; にわにしろいきくがさいています aligns. Botanical/cultural curriculum placement and controlled POS remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: にわに しろい きくが さいて います。 庭に白い菊が咲いています is coherent floral blooming usage; にわにしろいきくがさいています aligns. Botanical/cultural curriculum placement and controlled POS remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve white chrysanthemums blooming in a garden. English plural number is a plausible interpretation of unmarked Japanese number, not explicit source evidence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve white chrysanthemums blooming in a garden. English plural number is a plausible interpretation of unmarked Japanese number, not explicit source evidence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "庭に白い菊が咲いています is coherent floral blooming usage; にわにしろいきくがさいています aligns. Botanical/cultural curriculum placement and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%8F%8A-472900",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "菊/きく separately denotes chrysanthemums, apart from named musical works. Master 聞く listening/asking is a distinct homophone."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000008 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 庭に白い菊が咲いています is coherent floral blooming usage; にわにしろいきくがさいています aligns. Botanical/cultural curriculum placement and controlled POS remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000225",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 321,
      "selectionId": "V170S005D000225",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1226630",
      "sourceEntryId": "1226630",
      "japanese": "客",
      "kana": "かく",
      "sourcePosEvidence": [
        "ctr",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "客",
        "correctedKana": "きゃく",
        "romaji": "kyaku",
        "baseForm": "客",
        "meanings": {
          "en": "guest; visitor",
          "zh-TW": "客人；訪客"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "お客さんが来ました。",
        "coreExampleKana": "おきゃくさんが きました。",
        "coreExampleTranslations": {
          "en": "A guest has arrived.",
          "zh-TW": "有客人來了。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align the guest reading with おきゃくさん in the example; かく is also a dictionary-attested literary reading, not declared invalid. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E5%AE%A2-459984 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1226630",
      "sourceEntryId": "1226630",
      "japanese": "客",
      "kana": "かく",
      "sourcePosEvidence": [
        "ctr",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000225",
      "sourceId": "N4-SRC-005",
      "entryId": "1226630",
      "japanese": "客",
      "kana": "かく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "ctr",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000225",
      "romaji": "kyaku",
      "baseForm": "客",
      "canonicalHeadword": "客",
      "meanings": {
        "en": "guest; visitor",
        "zh-TW": "客人；訪客"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align the guest reading with おきゃくさん in the example; かく is also a dictionary-attested literary reading, not declared invalid. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E5%AE%A2-459984 Independent editorial review remains pending.",
      "coreExampleJapanese": "お客さんが来ました。",
      "coreExampleKana": "おきゃくさんが きました。",
      "coreExampleTranslations": {
        "en": "A guest has arrived.",
        "zh-TW": "有客人來了。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "きゃく"
    },
    "expectedCollision": {
      "headword": "客",
      "kana": "きゃく",
      "exactMasterIds": [
        "V000758"
      ],
      "sameKanaMasterIds": [
        "V000758"
      ],
      "blockers": [
        "CANONICAL_MASTER_COLLISION",
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000758",
        "japanese": "客",
        "kana": "きゃく",
        "pos": "N",
        "meanings": {
          "zh-TW": "客人；顧客",
          "en": "guest; customer"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000758"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "客 has separate きゃく and かく lexical evidence. Current pre-existing guest/visitor reading きゃく exactly matches Master 客 V000758, while original かく is preserved and separately compared to Master 書く. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "客 has separate きゃく and かく lexical evidence. Current pre-existing guest/visitor reading きゃく exactly matches Master 客 V000758, while original かく is preserved and separately compared to Master 書く."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kyaku matches pre-existing effective きゃく, not retained source かく. This full assessment applies no new transliteration or source-reading replacement."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "お客さんが来ました demonstrates honorific お+客/きゃく+さん, with full おきゃくさんがきました alignment. It does not prove standalone source かく in this example. Pending source-reading flag and register review remain intact. Raw ctr/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"guest; visitor\",\"zh-TW\":\"客人；訪客\"}. Both translations convey guest arrival. No new amendment, human approval, risk closure or duplicate-slot replacement is applied."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "お客さんが来ました demonstrates honorific お+客/きゃく+さん, with full おきゃくさんがきました alignment. It does not prove standalone source かく in this example. Pending source-reading flag and register review remain intact."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: おきゃくさんが きました。 お客さんが来ました demonstrates honorific お+客/きゃく+さん, with full おきゃくさんがきました alignment. It does not prove standalone source かく in this example. Pending source-reading flag and register review remain intact."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations convey guest arrival. No new amendment, human approval, risk closure or duplicate-slot replacement is applied."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations convey guest arrival. No new amendment, human approval, risk closure or duplicate-slot replacement is applied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "お客さんが来ました demonstrates honorific お+客/きゃく+さん, with full おきゃくさんがきました alignment. It does not prove standalone source かく in this example. Pending source-reading flag and register review remain intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%AE%A2-459984",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "客 has separate きゃく and かく lexical evidence. Current pre-existing guest/visitor reading きゃく exactly matches Master 客 V000758, while original かく is preserved and separately compared to Master 書く."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000758 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: お客さんが来ました demonstrates honorific お+客/きゃく+さん, with full おきゃくさんがきました alignment. It does not prove standalone source かく in this example. Pending source-reading flag and register review remain intact. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000007",
          "japanese": "書く",
          "kana": "かく",
          "pos": "V1",
          "meanings": {
            "zh-TW": "寫",
            "en": "write"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original source かく matches Master 書く write, a distinct sense. Current effective きゃく exactly matches Master 客; this assessment preserves both evidence scopes without applying a new reading amendment.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000226",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 322,
      "selectionId": "V170S005D000226",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1227370",
      "sourceEntryId": "1227370",
      "japanese": "久し振り",
      "kana": "ひさしぶり",
      "sourcePosEvidence": [
        "adj-na",
        "adj-no",
        "exp",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "久し振り",
        "correctedKana": "",
        "romaji": "hisashiburi",
        "baseForm": "久し振り",
        "meanings": {
          "en": "after a long time",
          "zh-TW": "好久不見；久違"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "久し振りに友達と会いました。",
        "coreExampleKana": "ひさしぶりに ともだちと あいました。",
        "coreExampleTranslations": {
          "en": "I met a friend after a long time.",
          "zh-TW": "我和久未見面的朋友見面了。"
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
      "sourceRef": "Source005:1227370",
      "sourceEntryId": "1227370",
      "japanese": "久し振り",
      "kana": "ひさしぶり",
      "sourcePosEvidence": [
        "adj-na",
        "adj-no",
        "exp",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000226",
      "sourceId": "N4-SRC-005",
      "entryId": "1227370",
      "japanese": "久し振り",
      "kana": "ひさしぶり",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "adj-no",
        "exp",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000226",
      "romaji": "hisashiburi",
      "baseForm": "久し振り",
      "canonicalHeadword": "久し振り",
      "meanings": {
        "en": "after a long time",
        "zh-TW": "好久不見；久違"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "久し振りに友達と会いました。",
      "coreExampleKana": "ひさしぶりに ともだちと あいました。",
      "coreExampleTranslations": {
        "en": "I met a friend after a long time.",
        "zh-TW": "我和久未見面的朋友見面了。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "久し振り",
      "kana": "ひさしぶり",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001042"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001042",
        "japanese": "久しぶり",
        "kana": "ひさしぶり",
        "pos": "N",
        "meanings": {
          "zh-TW": "待審：after a long time",
          "en": "after a long time"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001042"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001042",
          "locale": "zh-TW",
          "value": "待審：after a long time",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "久し振り/ひさしぶり denotes recurrence after a long interval, overlapping selected Master 久しぶり V001042 despite kanji 振. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "久し振り/ひさしぶり denotes recurrence after a long interval, overlapping selected Master 久しぶり V001042 despite kanji 振."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hisashiburi compared with source ひさしぶり. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "久し振りに友達と会いました uses に adverbially; ひさしぶりにともだちとあいました aligns. Source spelling is preserved and separate display/curriculum decisions remain pending. Raw adj-na/adj-no/exp/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"after a long time\",\"zh-TW\":\"好久不見；久違\"}. Both translations preserve meeting a friend after a long interval. Master Chinese 待審：after a long time remains unverified, with no bilingual-equivalence certification."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "久し振りに友達と会いました uses に adverbially; ひさしぶりにともだちとあいました aligns. Source spelling is preserved and separate display/curriculum decisions remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ひさしぶりに ともだちと あいました。 久し振りに友達と会いました uses に adverbially; ひさしぶりにともだちとあいました aligns. Source spelling is preserved and separate display/curriculum decisions remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve meeting a friend after a long interval. Master Chinese 待審：after a long time remains unverified, with no bilingual-equivalence certification."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve meeting a friend after a long interval. Master Chinese 待審：after a long time remains unverified, with no bilingual-equivalence certification."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "久し振りに友達と会いました uses に adverbially; ひさしぶりにともだちとあいました aligns. Source spelling is preserved and separate display/curriculum decisions remain pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%B9%85%E3%81%97%E6%8C%AF%E3%82%8A-609725",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "久し振り/ひさしぶり denotes recurrence after a long interval, overlapping selected Master 久しぶり V001042 despite kanji 振."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V001042 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 久し振りに友達と会いました uses に adverbially; ひさしぶりにともだちとあいました aligns. Source spelling is preserved and separate display/curriculum decisions remain pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000227",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 323,
      "selectionId": "V170S005D000227",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1227760",
      "sourceEntryId": "1227760",
      "japanese": "休校",
      "kana": "きゅうこう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "休校",
        "correctedKana": "",
        "romaji": "kyuukou",
        "baseForm": "休校",
        "meanings": {
          "en": "school closure",
          "zh-TW": "停課（學校）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "台風のため明日は休校です。",
        "coreExampleKana": "たいふうの ため あしたは きゅうこうです。",
        "coreExampleTranslations": {
          "en": "School is closed tomorrow because of the typhoon.",
          "zh-TW": "因颱風明天學校停課。"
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
      "sourceRef": "Source005:1227760",
      "sourceEntryId": "1227760",
      "japanese": "休校",
      "kana": "きゅうこう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000227",
      "sourceId": "N4-SRC-005",
      "entryId": "1227760",
      "japanese": "休校",
      "kana": "きゅうこう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000227",
      "romaji": "kyuukou",
      "baseForm": "休校",
      "canonicalHeadword": "休校",
      "meanings": {
        "en": "school closure",
        "zh-TW": "停課（學校）"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "台風のため明日は休校です。",
      "coreExampleKana": "たいふうの ため あしたは きゅうこうです。",
      "coreExampleTranslations": {
        "en": "School is closed tomorrow because of the typhoon.",
        "zh-TW": "因颱風明天學校停課。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "休校",
      "kana": "きゅうこう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000759"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000759",
        "japanese": "急行",
        "kana": "きゅうこう",
        "pos": "N",
        "meanings": {
          "zh-TW": "快車；急行列車",
          "en": "express train"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000759"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "休校/きゅうこう denotes suspension of school classes, unlike Master 急行 express train. Provisional 休講 concerns canceled lectures/classes and requires related-domain comparison. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "休校/きゅうこう denotes suspension of school classes, unlike Master 急行 express train. Provisional 休講 concerns canceled lectures/classes and requires related-domain comparison."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kyuukou compared with source きゅうこう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "台風のため明日は休校です coherently selects school closure due to a typhoon; たいふうのためあしたはきゅうこうです aligns. School-versus-specific-lecture scope and curriculum remain pending. Raw n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"school closure\",\"zh-TW\":\"停課（學校）\"}. English school is closed and Chinese 學校停課 express cancellation of school instruction, not necessarily physical closure of every facility. No real forecast is asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "台風のため明日は休校です coherently selects school closure due to a typhoon; たいふうのためあしたはきゅうこうです aligns. School-versus-specific-lecture scope and curriculum remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: たいふうの ため あしたは きゅうこうです。 台風のため明日は休校です coherently selects school closure due to a typhoon; たいふうのためあしたはきゅうこうです aligns. School-versus-specific-lecture scope and curriculum remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English school is closed and Chinese 學校停課 express cancellation of school instruction, not necessarily physical closure of every facility. No real forecast is asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English school is closed and Chinese 學校停課 express cancellation of school instruction, not necessarily physical closure of every facility. No real forecast is asserted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "台風のため明日は休校です coherently selects school closure due to a typhoon; たいふうのためあしたはきゅうこうです aligns. School-versus-specific-lecture scope and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%BC%91%E6%A0%A1-476798",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "休校/きゅうこう denotes suspension of school classes, unlike Master 急行 express train. Provisional 休講 concerns canceled lectures/classes and requires related-domain comparison."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000759 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 台風のため明日は休校です coherently selects school closure due to a typhoon; たいふうのためあしたはきゅうこうです aligns. School-versus-specific-lecture scope and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000228",
        "sourceSnapshot": {
          "slot": 324,
          "selectionId": "V170S005D000228",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1227780",
          "sourceEntryId": "1227780",
          "japanese": "休講",
          "kana": "きゅうこう",
          "sourcePosEvidence": [
            "n",
            "vi",
            "vs"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "休講",
            "correctedKana": "",
            "romaji": "kyuukou",
            "baseForm": "休講",
            "meanings": {
              "en": "class cancellation",
              "zh-TW": "停講；停課（課程）"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "先生が病気なので今日は休講です。",
            "coreExampleKana": "せんせいが びょうきなので きょうは きゅうこうです。",
            "coreExampleTranslations": {
              "en": "Today's class is canceled because the teacher is ill.",
              "zh-TW": "老師生病，所以今天停課。"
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
        "linguisticRisks": [],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "休校 concerns suspension of school instruction and 休講 cancellation of a lecture/class. Scopes can overlap in practice; separate-slot and institutional teaching treatment remains unadjudicated.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000228",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 324,
      "selectionId": "V170S005D000228",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1227780",
      "sourceEntryId": "1227780",
      "japanese": "休講",
      "kana": "きゅうこう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "休講",
        "correctedKana": "",
        "romaji": "kyuukou",
        "baseForm": "休講",
        "meanings": {
          "en": "class cancellation",
          "zh-TW": "停講；停課（課程）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "先生が病気なので今日は休講です。",
        "coreExampleKana": "せんせいが びょうきなので きょうは きゅうこうです。",
        "coreExampleTranslations": {
          "en": "Today's class is canceled because the teacher is ill.",
          "zh-TW": "老師生病，所以今天停課。"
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
      "sourceRef": "Source005:1227780",
      "sourceEntryId": "1227780",
      "japanese": "休講",
      "kana": "きゅうこう",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000228",
      "sourceId": "N4-SRC-005",
      "entryId": "1227780",
      "japanese": "休講",
      "kana": "きゅうこう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000228",
      "romaji": "kyuukou",
      "baseForm": "休講",
      "canonicalHeadword": "休講",
      "meanings": {
        "en": "class cancellation",
        "zh-TW": "停講；停課（課程）"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "先生が病気なので今日は休講です。",
      "coreExampleKana": "せんせいが びょうきなので きょうは きゅうこうです。",
      "coreExampleTranslations": {
        "en": "Today's class is canceled because the teacher is ill.",
        "zh-TW": "老師生病，所以今天停課。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "休講",
      "kana": "きゅうこう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000759"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000759",
        "japanese": "急行",
        "kana": "きゅうこう",
        "pos": "N",
        "meanings": {
          "zh-TW": "快車；急行列車",
          "en": "express train"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000759"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "休講/きゅうこう denotes a lecture/class not being held, distinct from Master 急行 train and related to but not universally interchangeable with 休校 school-wide suspension. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "休講/きゅうこう denotes a lecture/class not being held, distinct from Master 急行 train and related to but not universally interchangeable with 休校 school-wide suspension."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kyuukou compared with source きゅうこう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "先生が病気なので今日は休講です selects class cancellation due to teacher illness; せんせいがびょうきなのできょうはきゅうこうです aligns. Separate-slot and institutional scope remain pending. Raw n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"class cancellation\",\"zh-TW\":\"停講；停課（課程）\"}. Both translations preserve today's cancellation and teacher illness. The exact class/lecture and speaker number remain contextual, not dictionary-certified."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "先生が病気なので今日は休講です selects class cancellation due to teacher illness; せんせいがびょうきなのできょうはきゅうこうです aligns. Separate-slot and institutional scope remain pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: せんせいが びょうきなので きょうは きゅうこうです。 先生が病気なので今日は休講です selects class cancellation due to teacher illness; せんせいがびょうきなのできょうはきゅうこうです aligns. Separate-slot and institutional scope remain pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve today's cancellation and teacher illness. The exact class/lecture and speaker number remain contextual, not dictionary-certified."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve today's cancellation and teacher illness. The exact class/lecture and speaker number remain contextual, not dictionary-certified."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "先生が病気なので今日は休講です selects class cancellation due to teacher illness; せんせいがびょうきなのできょうはきゅうこうです aligns. Separate-slot and institutional scope remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%BC%91%E8%AC%9B-476801",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "休講/きゅうこう denotes a lecture/class not being held, distinct from Master 急行 train and related to but not universally interchangeable with 休校 school-wide suspension."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000759 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 先生が病気なので今日は休講です selects class cancellation due to teacher illness; せんせいがびょうきなのできょうはきゅうこうです aligns. Separate-slot and institutional scope remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000227",
        "sourceSnapshot": {
          "slot": 323,
          "selectionId": "V170S005D000227",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1227760",
          "sourceEntryId": "1227760",
          "japanese": "休校",
          "kana": "きゅうこう",
          "sourcePosEvidence": [
            "n",
            "vi",
            "vs"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "休校",
            "correctedKana": "",
            "romaji": "kyuukou",
            "baseForm": "休校",
            "meanings": {
              "en": "school closure",
              "zh-TW": "停課（學校）"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "台風のため明日は休校です。",
            "coreExampleKana": "たいふうの ため あしたは きゅうこうです。",
            "coreExampleTranslations": {
              "en": "School is closed tomorrow because of the typhoon.",
              "zh-TW": "因颱風明天學校停課。"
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
        "linguisticRisks": [],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "休校 concerns suspension of school instruction and 休講 cancellation of a lecture/class. Scopes can overlap in practice; separate-slot and institutional teaching treatment remains unadjudicated.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000229",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 325,
      "selectionId": "V170S005D000229",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1228260",
      "sourceEntryId": "1228260",
      "japanese": "喫う",
      "kana": "すう",
      "sourcePosEvidence": [
        "v5u",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "喫う",
        "correctedKana": "",
        "romaji": "suu",
        "baseForm": "喫う",
        "meanings": {
          "en": "to smoke; inhale",
          "zh-TW": "吸；抽（菸）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "煙草を喫う人が減っています。",
        "coreExampleKana": "たばこを すう ひとが へって います。",
        "coreExampleTranslations": {
          "en": "Fewer people are smoking tobacco.",
          "zh-TW": "抽菸的人正在減少。"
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
      "sourceRef": "Source005:1228260",
      "sourceEntryId": "1228260",
      "japanese": "喫う",
      "kana": "すう",
      "sourcePosEvidence": [
        "v5u",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000229",
      "sourceId": "N4-SRC-005",
      "entryId": "1228260",
      "japanese": "喫う",
      "kana": "すう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5u",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000229",
      "romaji": "suu",
      "baseForm": "喫う",
      "canonicalHeadword": "喫う",
      "meanings": {
        "en": "to smoke; inhale",
        "zh-TW": "吸；抽（菸）"
      },
      "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
      "coreExampleJapanese": "煙草を喫う人が減っています。",
      "coreExampleKana": "たばこを すう ひとが へって います。",
      "coreExampleTranslations": {
        "en": "Fewer people are smoking tobacco.",
        "zh-TW": "抽菸的人正在減少。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "喫う",
      "kana": "すう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000419"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000419",
        "japanese": "吸う",
        "kana": "すう",
        "pos": "V1",
        "meanings": {
          "zh-TW": "吸；抽（菸）",
          "en": "inhale; smoke"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000419"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "JapanDict's JMdict-derived exact 喫う/すう entry ID 1228260 includes inhaling or smoking a cigarette. The selected tobacco-smoking sense overlaps Master 吸う; no unrestricted spelling equivalence across all sucking/absorbing senses is asserted. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "JapanDict's JMdict-derived exact 喫う/すう entry ID 1228260 includes inhaling or smoking a cigarette. The selected tobacco-smoking sense overlaps Master 吸う; no unrestricted spelling equivalence across all sucking/absorbing senses is asserted."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "suu compared with source すう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "煙草を喫う人が減っています uses tobacco smoking in a clause modifying people; たばこをすうひとがへっています aligns. Preserve source spelling and pending display/register decisions. Raw v5u/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to smoke; inhale\",\"zh-TW\":\"吸；抽（菸）\"}. Both translations coherently render the number of tobacco smokers decreasing. This is an example translation, not an assertion about measured real-world smoking prevalence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "煙草を喫う人が減っています uses tobacco smoking in a clause modifying people; たばこをすうひとがへっています aligns. Preserve source spelling and pending display/register decisions."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: たばこを すう ひとが へって います。 煙草を喫う人が減っています uses tobacco smoking in a clause modifying people; たばこをすうひとがへっています aligns. Preserve source spelling and pending display/register decisions."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations coherently render the number of tobacco smokers decreasing. This is an example translation, not an assertion about measured real-world smoking prevalence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations coherently render the number of tobacco smokers decreasing. This is an example translation, not an assertion about measured real-world smoking prevalence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "煙草を喫う人が減っています uses tobacco smoking in a clause modifying people; たばこをすうひとがへっています aligns. Preserve source spelling and pending display/register decisions. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/%E5%96%AB%E3%81%86",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "JapanDict's JMdict-derived exact 喫う/すう entry ID 1228260 includes inhaling or smoking a cigarette. The selected tobacco-smoking sense overlaps Master 吸う; no unrestricted spelling equivalence across all sucking/absorbing senses is asserted."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "d62873838ce336ac355ce3b93b4202ebb71e0667",
        "summary": "Current V000419 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 煙草を喫う人が減っています uses tobacco smoking in a clause modifying people; たばこをすうひとがへっています aligns. Preserve source spelling and pending display/register decisions. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  }
];
