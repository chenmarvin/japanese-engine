'use strict';
// Authored batch-10 GPT-6 AI recommendations, not editorial decisions. Sources and pending flags remain intact.
module.exports = [
  {
    "selectionId": "V170S005D000130",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 226,
      "selectionId": "V170S005D000130",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1192700",
      "sourceEntryId": "1192700",
      "japanese": "科學",
      "kana": "かがく",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "科學",
        "correctedKana": "",
        "romaji": "kagaku",
        "baseForm": "科學",
        "meanings": {
          "en": "science (historical spelling)",
          "zh-TW": "科學（舊字體）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "科學の歴史を学びます。",
        "coreExampleKana": "かがくの れきしを まなびます。",
        "coreExampleTranslations": {
          "en": "I study the history of science.",
          "zh-TW": "我學習科學史。"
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
      "sourceRef": "Source005:1192700",
      "sourceEntryId": "1192700",
      "japanese": "科學",
      "kana": "かがく",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000130",
      "sourceId": "N4-SRC-005",
      "entryId": "1192700",
      "japanese": "科學",
      "kana": "かがく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000130",
      "romaji": "kagaku",
      "baseForm": "科學",
      "canonicalHeadword": "科學",
      "meanings": {
        "en": "science (historical spelling)",
        "zh-TW": "科學（舊字體）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "科學の歴史を学びます。",
      "coreExampleKana": "かがくの れきしを まなびます。",
      "coreExampleTranslations": {
        "en": "I study the history of science.",
        "zh-TW": "我學習科學史。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "科學",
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
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000711"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "科学/かがく denotes science; inspected 漢字ペディア gives 學 as the old form of 学. Source 科學 selects the same science identity as Master 科学. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "科学/かがく denotes science; inspected 漢字ペディア gives 學 as the old form of 学. Source 科學 selects the same science identity as Master 科学."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kagaku compared with source かがく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "科學の歴史を学びます selects studying science's history. Raw vs/vt alternatives remain source evidence; this is a noun modifying history, not a new 科学する usage approval. Raw n/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"science (historical spelling)\",\"zh-TW\":\"科學（舊字體）\"}. I study the history of science / 我學習科學史 preserves the subject of study. Japanese nonpast is contextual; no historical fact or scientific result is asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "科學の歴史を学びます selects studying science's history. Raw vs/vt alternatives remain source evidence; this is a noun modifying history, not a new 科学する usage approval."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かがくの れきしを まなびます。 科學の歴史を学びます selects studying science's history. Raw vs/vt alternatives remain source evidence; this is a noun modifying history, not a new 科学する usage approval."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I study the history of science / 我學習科學史 preserves the subject of study. Japanese nonpast is contextual; no historical fact or scientific result is asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I study the history of science / 我學習科學史 preserves the subject of study. Japanese nonpast is contextual; no historical fact or scientific result is asserted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "科學の歴史を学びます selects studying science's history. Raw vs/vt alternatives remain source evidence; this is a noun modifying history, not a new 科学する usage approval. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%A7%91%E5%AD%A6-43288",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "科学/かがく denotes science; inspected 漢字ペディア gives 學 as the old form of 学. Source 科學 selects the same science identity as Master 科学."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kanji/0000923700",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-23",
        "summary": "学 explicitly lists 學 as its old glyph."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000711 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 科學の歴史を学びます selects studying science's history. Raw vs/vt alternatives remain source evidence; this is a noun modifying history, not a new 科学する usage approval. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000131",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 227,
      "selectionId": "V170S005D000131",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1193060",
      "sourceEntryId": "1193060",
      "japanese": "菓物",
      "kana": "くだもの",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "菓物",
        "correctedKana": "",
        "romaji": "kudamono",
        "baseForm": "菓物",
        "meanings": {
          "en": "fruit (historical spelling)",
          "zh-TW": "水果（舊式寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "市場で果物を買いました。",
        "coreExampleKana": "いちばで くだものを かいました。",
        "coreExampleTranslations": {
          "en": "I bought fruit at the market.",
          "zh-TW": "我在市場買了水果。"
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
      "sourceRef": "Source005:1193060",
      "sourceEntryId": "1193060",
      "japanese": "菓物",
      "kana": "くだもの",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000131",
      "sourceId": "N4-SRC-005",
      "entryId": "1193060",
      "japanese": "菓物",
      "kana": "くだもの",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000131",
      "romaji": "kudamono",
      "baseForm": "菓物",
      "canonicalHeadword": "菓物",
      "meanings": {
        "en": "fruit (historical spelling)",
        "zh-TW": "水果（舊式寫法）"
      },
      "reviewNote": "Historical orthography only; high duplicate risk. Not eligible for separate Master promotion without explicit reviewer decision.",
      "coreExampleJapanese": "市場で果物を買いました。",
      "coreExampleKana": "いちばで くだものを かいました。",
      "coreExampleTranslations": {
        "en": "I bought fruit at the market.",
        "zh-TW": "我在市場買了水果。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "菓物",
      "kana": "くだもの",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000146"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000146",
        "japanese": "果物",
        "kana": "くだもの",
        "pos": "N",
        "meanings": {
          "zh-TW": "水果",
          "en": "fruit"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000146"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The full 果物／菓物 entry explicitly attests くだもの for fruit and separately the courtly citrus sense. The narrower standalone 菓物 reference does not restrict every 菓物 use to citrus. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "The full 果物／菓物 entry explicitly attests くだもの for fruit and separately the courtly citrus sense. The narrower standalone 菓物 reference does not restrict every 菓物 use to citrus."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kudamono compared with source くだもの. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "市場で果物を買いました selects generic fruit bought at a market, overlapping Master 果物. Source 菓物 and the modern example's 果物 stay distinct; keep the surface flag pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"fruit (historical spelling)\",\"zh-TW\":\"水果（舊式寫法）\"}. I bought fruit at the market / 我在市場買了水果 preserves location and purchase. No particular citrus species or fruit count is specified."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "市場で果物を買いました selects generic fruit bought at a market, overlapping Master 果物. Source 菓物 and the modern example's 果物 stay distinct; keep the surface flag pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いちばで くだものを かいました。 市場で果物を買いました selects generic fruit bought at a market, overlapping Master 果物. Source 菓物 and the modern example's 果物 stay distinct; keep the surface flag pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I bought fruit at the market / 我在市場買了水果 preserves location and purchase. No particular citrus species or fruit count is specified."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I bought fruit at the market / 我在市場買了水果 preserves location and purchase. No particular citrus species or fruit count is specified."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "市場で果物を買いました selects generic fruit bought at a market, overlapping Master 果物. Source 菓物 and the modern example's 果物 stay distinct; keep the surface flag pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%9E%9C%E7%89%A9-55456",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The full 果物／菓物 entry explicitly attests くだもの for fruit and separately the courtly citrus sense. The narrower standalone 菓物 reference does not restrict every 菓物 use to citrus."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000146 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 市場で果物を買いました selects generic fruit bought at a market, overlapping Master 果物. Source 菓物 and the modern example's 果物 stay distinct; keep the surface flag pending. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000132",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 228,
      "selectionId": "V170S005D000132",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1193180",
      "sourceEntryId": "1193180",
      "japanese": "唄",
      "kana": "うた",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "唄",
        "correctedKana": "",
        "romaji": "uta",
        "baseForm": "唄",
        "meanings": {
          "en": "song; ballad",
          "zh-TW": "歌曲；歌"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "祖母は古い唄を歌いました。",
        "coreExampleKana": "そぼは ふるい うたを うたいました。",
        "coreExampleTranslations": {
          "en": "My grandmother sang an old song.",
          "zh-TW": "祖母唱了一首老歌。"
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
      "sourceRef": "Source005:1193180",
      "sourceEntryId": "1193180",
      "japanese": "唄",
      "kana": "うた",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000132",
      "sourceId": "N4-SRC-005",
      "entryId": "1193180",
      "japanese": "唄",
      "kana": "うた",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000132",
      "romaji": "uta",
      "baseForm": "唄",
      "canonicalHeadword": "唄",
      "meanings": {
        "en": "song; ballad",
        "zh-TW": "歌曲；歌"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "祖母は古い唄を歌いました。",
      "coreExampleKana": "そぼは ふるい うたを うたいました。",
      "coreExampleTranslations": {
        "en": "My grandmother sang an old song.",
        "zh-TW": "祖母唱了一首老歌。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "唄",
      "kana": "うた",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000452"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000452",
        "japanese": "歌",
        "kana": "うた",
        "pos": "N",
        "meanings": {
          "zh-TW": "歌",
          "en": "song"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000452"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "歌／唄 supports songs generally, with 唄 also associated with traditional accompanied singing. The selected old-song sense overlaps Master 歌; this is not proof of unrestricted spelling interchangeability. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "歌／唄 supports songs generally, with 唄 also associated with traditional accompanied singing. The selected old-song sense overlaps Master 歌; this is not proof of unrestricted spelling interchangeability."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "uta compared with source うた. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "祖母は古い唄を歌いました selects a grandmother singing an old song. It does not independently establish a shamisen accompaniment or a separate ballad genre. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"song; ballad\",\"zh-TW\":\"歌曲；歌\"}. My grandmother sang an old song / 祖母唱了一首老歌 preserves the singer, old song and past singing; one is a contextual number rendering."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "祖母は古い唄を歌いました selects a grandmother singing an old song. It does not independently establish a shamisen accompaniment or a separate ballad genre."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: そぼは ふるい うたを うたいました。 祖母は古い唄を歌いました selects a grandmother singing an old song. It does not independently establish a shamisen accompaniment or a separate ballad genre."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "My grandmother sang an old song / 祖母唱了一首老歌 preserves the singer, old song and past singing; one is a contextual number rendering."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "My grandmother sang an old song / 祖母唱了一首老歌 preserves the singer, old song and past singing; one is a contextual number rendering."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "祖母は古い唄を歌いました selects a grandmother singing an old song. It does not independently establish a shamisen accompaniment or a separate ballad genre. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%AD%8C-440066",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "歌／唄 supports songs generally, with 唄 also associated with traditional accompanied singing. The selected old-song sense overlaps Master 歌; this is not proof of unrestricted spelling interchangeability."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000452 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 祖母は古い唄を歌いました selects a grandmother singing an old song. It does not independently establish a shamisen accompaniment or a separate ballad genre. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000133",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 229,
      "selectionId": "V170S005D000133",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1193450",
      "sourceEntryId": "1193450",
      "japanese": "歌謡",
      "kana": "かよう",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "歌謡",
        "correctedKana": "",
        "romaji": "kayou",
        "baseForm": "歌謡",
        "meanings": {
          "en": "popular song; singing",
          "zh-TW": "歌謠；歌曲"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "祖父は昔の歌謡が好きです。",
        "coreExampleKana": "そふは むかしの かようが すきです。",
        "coreExampleTranslations": {
          "en": "My grandfather likes old popular songs.",
          "zh-TW": "祖父喜歡以前的流行歌曲。"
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
      "sourceRef": "Source005:1193450",
      "sourceEntryId": "1193450",
      "japanese": "歌謡",
      "kana": "かよう",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000133",
      "sourceId": "N4-SRC-005",
      "entryId": "1193450",
      "japanese": "歌謡",
      "kana": "かよう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000133",
      "romaji": "kayou",
      "baseForm": "歌謡",
      "canonicalHeadword": "歌謡",
      "meanings": {
        "en": "popular song; singing",
        "zh-TW": "歌謠；歌曲"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "祖父は昔の歌謡が好きです。",
      "coreExampleKana": "そふは むかしの かようが すきです。",
      "coreExampleTranslations": {
        "en": "My grandfather likes old popular songs.",
        "zh-TW": "祖父喜歡以前的流行歌曲。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "歌謡",
      "kana": "かよう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000732"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000732",
        "japanese": "通う",
        "kana": "かよう",
        "pos": "V1",
        "meanings": {
          "zh-TW": "通勤；定期前往",
          "en": "commute; attend regularly"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000732"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "歌謡 encompasses popular, folk and children's songs and also poetic/song literature. It differs from Master 通う commute and relates to the broader song vocabulary. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "songs; song literature",
        "zh-TW": "歌謠；歌曲"
      },
      "coreExampleTranslations": {
        "en": "My grandfather likes old songs.",
        "zh-TW": "祖父喜歡從前的歌謠。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "歌謡 encompasses popular, folk and children's songs and also poetic/song literature. It differs from Master 通う commute and relates to the broader song vocabulary."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kayou compared with source かよう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "祖父は昔の歌謡が好きです does not specify that all the old songs are popular music. Propose broader bilingual gloss/translation wording without silently replacing the current draft. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"popular song; singing\",\"zh-TW\":\"歌謠；歌曲\"}. Current old popular songs / 以前的流行歌曲 narrows the Japanese. Propose old songs / 從前的歌謠 and gloss songs; song literature / 歌謠；歌曲. The selected context remains an AI judgment."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "祖父は昔の歌謡が好きです does not specify that all the old songs are popular music. Propose broader bilingual gloss/translation wording without silently replacing the current draft."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: そふは むかしの かようが すきです。 祖父は昔の歌謡が好きです does not specify that all the old songs are popular music. Propose broader bilingual gloss/translation wording without silently replacing the current draft."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current old popular songs / 以前的流行歌曲 narrows the Japanese. Propose old songs / 從前的歌謠 and gloss songs; song literature / 歌謠；歌曲. The selected context remains an AI judgment."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Current old popular songs / 以前的流行歌曲 narrows the Japanese. Propose old songs / 從前的歌謠 and gloss songs; song literature / 歌謠；歌曲. The selected context remains an AI judgment."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "祖父は昔の歌謡が好きです does not specify that all the old songs are popular music. Propose broader bilingual gloss/translation wording without silently replacing the current draft. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%AD%8C%E8%AC%A1-47001",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "歌謡 encompasses popular, folk and children's songs and also poetic/song literature. It differs from Master 通う commute and relates to the broader song vocabulary."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000732 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 祖父は昔の歌謡が好きです does not specify that all the old songs are popular music. Propose broader bilingual gloss/translation wording without silently replacing the current draft. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ]
  },
  {
    "selectionId": "V170S005D000134",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 230,
      "selectionId": "V170S005D000134",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1194280",
      "sourceEntryId": "1194280",
      "japanese": "火曜",
      "kana": "かよう",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "火曜",
        "correctedKana": "",
        "romaji": "kayou",
        "baseForm": "火曜",
        "meanings": {
          "en": "Tuesday (abbreviation)",
          "zh-TW": "星期二（簡稱）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "火曜の午後に会いましょう。",
        "coreExampleKana": "かようの ごごに あいましょう。",
        "coreExampleTranslations": {
          "en": "Let's meet on Tuesday afternoon.",
          "zh-TW": "我們星期二下午見面吧。"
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
      "sourceRef": "Source005:1194280",
      "sourceEntryId": "1194280",
      "japanese": "火曜",
      "kana": "かよう",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000134",
      "sourceId": "N4-SRC-005",
      "entryId": "1194280",
      "japanese": "火曜",
      "kana": "かよう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000134",
      "romaji": "kayou",
      "baseForm": "火曜",
      "canonicalHeadword": "火曜",
      "meanings": {
        "en": "Tuesday (abbreviation)",
        "zh-TW": "星期二（簡稱）"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "火曜の午後に会いましょう。",
      "coreExampleKana": "かようの ごごに あいましょう。",
      "coreExampleTranslations": {
        "en": "Let's meet on Tuesday afternoon.",
        "zh-TW": "我們星期二下午見面吧。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "火曜",
      "kana": "かよう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000732"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000732",
        "japanese": "通う",
        "kana": "かよう",
        "pos": "V1",
        "meanings": {
          "zh-TW": "通勤；定期前往",
          "en": "commute; attend regularly"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000732"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "火曜/かよう denotes Tuesday and explicitly links 火曜日. Master 通う is a distinct homophone, while Master 火曜日/かようび covers the same weekday despite different kana. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "火曜/かよう denotes Tuesday and explicitly links 火曜日. Master 通う is a distinct homophone, while Master 火曜日/かようび covers the same weekday despite different kana."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kayou compared with source かよう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "火曜の午後に会いましょう proposes meeting Tuesday afternoon. Abbreviation handling and separate-slot suitability need adjudication against 火曜日 rather than automatic acceptance based on differing kana. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"Tuesday (abbreviation)\",\"zh-TW\":\"星期二（簡稱）\"}. Let's meet on Tuesday afternoon / 我們星期二下午見面吧 preserves weekday, time of day and invitation. No date, timezone or actual appointment is created."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "火曜の午後に会いましょう proposes meeting Tuesday afternoon. Abbreviation handling and separate-slot suitability need adjudication against 火曜日 rather than automatic acceptance based on differing kana."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かようの ごごに あいましょう。 火曜の午後に会いましょう proposes meeting Tuesday afternoon. Abbreviation handling and separate-slot suitability need adjudication against 火曜日 rather than automatic acceptance based on differing kana."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Let's meet on Tuesday afternoon / 我們星期二下午見面吧 preserves weekday, time of day and invitation. No date, timezone or actual appointment is created."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Let's meet on Tuesday afternoon / 我們星期二下午見面吧 preserves weekday, time of day and invitation. No date, timezone or actual appointment is created."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "火曜の午後に会いましょう proposes meeting Tuesday afternoon. Abbreviation handling and separate-slot suitability need adjudication against 火曜日 rather than automatic acceptance based on differing kana. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%81%AB%E6%9B%9C-467101",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "火曜/かよう denotes Tuesday and explicitly links 火曜日. Master 通う is a distinct homophone, while Master 火曜日/かようび covers the same weekday despite different kana."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000732 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 火曜の午後に会いましょう proposes meeting Tuesday afternoon. Abbreviation handling and separate-slot suitability need adjudication against 火曜日 rather than automatic acceptance based on differing kana. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000197",
          "japanese": "火曜日",
          "kana": "かようび",
          "pos": "N",
          "meanings": {
            "zh-TW": "星期二",
            "en": "Tuesday"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "火曜 is an abbreviated Tuesday expression and Master 火曜日/かようび covers that weekday. Decide abbreviation linkage versus another slot; different kana alone does not remove semantic overlap.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000135",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 231,
      "selectionId": "V170S005D000135",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1194500",
      "sourceEntryId": "1194500",
      "japanese": "華",
      "kana": "はな",
      "sourcePosEvidence": [
        "adj-no",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "華",
        "correctedKana": "",
        "romaji": "hana",
        "baseForm": "華",
        "meanings": {
          "en": "splendor; brilliance",
          "zh-TW": "華麗；光彩"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "舞台に華があります。",
        "coreExampleKana": "ぶたいに はなが あります。",
        "coreExampleTranslations": {
          "en": "The stage has a glamorous presence.",
          "zh-TW": "舞台上充滿華麗的魅力。"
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
      "sourceRef": "Source005:1194500",
      "sourceEntryId": "1194500",
      "japanese": "華",
      "kana": "はな",
      "sourcePosEvidence": [
        "adj-no",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000135",
      "sourceId": "N4-SRC-005",
      "entryId": "1194500",
      "japanese": "華",
      "kana": "はな",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000135",
      "romaji": "hana",
      "baseForm": "華",
      "canonicalHeadword": "華",
      "meanings": {
        "en": "splendor; brilliance",
        "zh-TW": "華麗；光彩"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "舞台に華があります。",
      "coreExampleKana": "ぶたいに はなが あります。",
      "coreExampleTranslations": {
        "en": "The stage has a glamorous presence.",
        "zh-TW": "舞台上充滿華麗的魅力。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "華",
      "kana": "はな",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000049",
        "V000244"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000049",
        "japanese": "花",
        "kana": "はな",
        "pos": "N",
        "meanings": {
          "zh-TW": "花",
          "en": "flower"
        }
      }
    ],
    "masterComparison": {
      "relationship": "RELATED_POLYSEMOUS_SENSES",
      "masterIds": [
        "V000049"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "花／華 includes both literal flowers and figurative brilliance/glamour in the same entry. Master 花's selected literal flower sense is related polysemy; Master 鼻 nose is a different same-kana identity. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "花／華 includes both literal flowers and figurative brilliance/glamour in the same entry. Master 花's selected literal flower sense is related polysemy; Master 鼻 nose is a different same-kana identity."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hana compared with source はな. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "舞台に華があります selects a stage's glamorous presence, not plants or a nose. Decide sense extension or a separate curricular role; no universal disjointness or duplicate rejection is inferred. Raw adj-no/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"splendor; brilliance\",\"zh-TW\":\"華麗；光彩\"}. The stage has a glamorous presence / 舞台上充滿華麗的魅力 conveys figurative brilliance. The example does not specify that actual flowers are on stage."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "舞台に華があります selects a stage's glamorous presence, not plants or a nose. Decide sense extension or a separate curricular role; no universal disjointness or duplicate rejection is inferred."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ぶたいに はなが あります。 舞台に華があります selects a stage's glamorous presence, not plants or a nose. Decide sense extension or a separate curricular role; no universal disjointness or duplicate rejection is inferred."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The stage has a glamorous presence / 舞台上充滿華麗的魅力 conveys figurative brilliance. The example does not specify that actual flowers are on stage."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The stage has a glamorous presence / 舞台上充滿華麗的魅力 conveys figurative brilliance. The example does not specify that actual flowers are on stage."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "舞台に華があります selects a stage's glamorous presence, not plants or a nose. Decide sense extension or a separate curricular role; no universal disjointness or duplicate rejection is inferred. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%8A%B1-115580",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "花／華 includes both literal flowers and figurative brilliance/glamour in the same entry. Master 花's selected literal flower sense is related polysemy; Master 鼻 nose is a different same-kana identity."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000049 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 舞台に華があります selects a stage's glamorous presence, not plants or a nose. Decide sense extension or a separate curricular role; no universal disjointness or duplicate rejection is inferred. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000244",
          "japanese": "鼻",
          "kana": "はな",
          "pos": "N",
          "meanings": {
            "zh-TW": "鼻子",
            "en": "nose"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "SAME_KANA",
        "rationale": "Master 鼻/はな nose differs from the figurative brilliance sense of 華. The primary comparison to Master 花 concerns related flower/brilliance polysemy, not every same-kana Master.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000136",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 232,
      "selectionId": "V170S005D000136",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1194800",
      "sourceEntryId": "1194800",
      "japanese": "花鳥",
      "kana": "かちょう",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "花鳥",
        "correctedKana": "",
        "romaji": "kachou",
        "baseForm": "花鳥",
        "meanings": {
          "en": "flowers and birds",
          "zh-TW": "花鳥"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この絵には花鳥が描かれています。",
        "coreExampleKana": "この えには かちょうが えがかれて います。",
        "coreExampleTranslations": {
          "en": "Flowers and birds are depicted in this painting.",
          "zh-TW": "這幅畫描繪了花鳥。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability. Provisional example-kana repair: 描かれています is えがかれています, derived through CF011 passive and CF009 te-form. Dictionary: https://kotobank.jp/word/%E6%8F%8F%E3%81%8F-444016 (accessed 2026-10-19). Independent example review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1194800",
      "sourceEntryId": "1194800",
      "japanese": "花鳥",
      "kana": "かちょう",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000136",
      "sourceId": "N4-SRC-005",
      "entryId": "1194800",
      "japanese": "花鳥",
      "kana": "かちょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000136",
      "romaji": "kachou",
      "baseForm": "花鳥",
      "canonicalHeadword": "花鳥",
      "meanings": {
        "en": "flowers and birds",
        "zh-TW": "花鳥"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability. Provisional example-kana repair: 描かれています is えがかれています, derived through CF011 passive and CF009 te-form. Dictionary: https://kotobank.jp/word/%E6%8F%8F%E3%81%8F-444016 (accessed 2026-10-19). Independent example review remains pending.",
      "coreExampleJapanese": "この絵には花鳥が描かれています。",
      "coreExampleKana": "この えには かちょうが えがかれて います。",
      "coreExampleTranslations": {
        "en": "Flowers and birds are depicted in this painting.",
        "zh-TW": "這幅畫描繪了花鳥。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "EXAMPLE_READING_REQUIRES_REVIEW"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "花鳥",
      "kana": "かちょう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000721"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000721",
        "japanese": "課長",
        "kana": "かちょう",
        "pos": "N",
        "meanings": {
          "zh-TW": "課長",
          "en": "section manager"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000721"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The 花鳥 page separately attests かちょう for flowers/birds as artistic themes, distinct from Master 課長 section manager. The はなとり page title does not replace source かちょう. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "The 花鳥 page separately attests かちょう for flowers/birds as artistic themes, distinct from Master 課長 section manager. The はなとり page title does not replace source かちょう."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kachou compared with source かちょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この絵には花鳥が描かれています depicts flowers and birds. Existing えがかれて reading repair uses prior controlled passive/te-form evidence; the EXAMPLE_READING_REQUIRES_REVIEW flag remains pending. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"flowers and birds\",\"zh-TW\":\"花鳥\"}. Flowers and birds are depicted in this painting / 這幅畫描繪了花鳥 aligns the depicted subject. Chinese active phrasing with painting as subject is a natural rendering of the Japanese result-state passive, not a risk closure."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この絵には花鳥が描かれています depicts flowers and birds. Existing えがかれて reading repair uses prior controlled passive/te-form evidence; the EXAMPLE_READING_REQUIRES_REVIEW flag remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この えには かちょうが えがかれて います。 この絵には花鳥が描かれています depicts flowers and birds. Existing えがかれて reading repair uses prior controlled passive/te-form evidence; the EXAMPLE_READING_REQUIRES_REVIEW flag remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Flowers and birds are depicted in this painting / 這幅畫描繪了花鳥 aligns the depicted subject. Chinese active phrasing with painting as subject is a natural rendering of the Japanese result-state passive, not a risk closure."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Flowers and birds are depicted in this painting / 這幅畫描繪了花鳥 aligns the depicted subject. Chinese active phrasing with painting as subject is a natural rendering of the Japanese result-state passive, not a risk closure."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この絵には花鳥が描かれています depicts flowers and birds. Existing えがかれて reading repair uses prior controlled passive/te-form evidence; the EXAMPLE_READING_REQUIRES_REVIEW flag remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%8A%B1%E9%B3%A5-463997",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The 花鳥 page separately attests かちょう for flowers/birds as artistic themes, distinct from Master 課長 section manager. The はなとり page title does not replace source かちょう."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%8F%8F%E3%81%8F-444016",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "描く/えがく supports the depicted-art sense; the existing passive/te-form repair remains pending independent example review."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000721 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この絵には花鳥が描かれています depicts flowers and birds. Existing えがかれて reading repair uses prior controlled passive/te-form evidence; the EXAMPLE_READING_REQUIRES_REVIEW flag remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: EXAMPLE_READING_REQUIRES_REVIEW. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000137",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 233,
      "selectionId": "V170S005D000137",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1194870",
      "sourceEntryId": "1194870",
      "japanese": "花びん",
      "kana": "かびん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "花びん",
        "correctedKana": "",
        "romaji": "kabin",
        "baseForm": "花びん",
        "meanings": {
          "en": "flower vase (variant spelling)",
          "zh-TW": "花瓶（異體寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "花びんに花を飾ります。",
        "coreExampleKana": "かびんに はなを かざります。",
        "coreExampleTranslations": {
          "en": "I arrange flowers in a vase.",
          "zh-TW": "我把花插在花瓶裡。"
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
      "sourceRef": "Source005:1194870",
      "sourceEntryId": "1194870",
      "japanese": "花びん",
      "kana": "かびん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000137",
      "sourceId": "N4-SRC-005",
      "entryId": "1194870",
      "japanese": "花びん",
      "kana": "かびん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000137",
      "romaji": "kabin",
      "baseForm": "花びん",
      "canonicalHeadword": "花びん",
      "meanings": {
        "en": "flower vase (variant spelling)",
        "zh-TW": "花瓶（異體寫法）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "花びんに花を飾ります。",
      "coreExampleKana": "かびんに はなを かざります。",
      "coreExampleTranslations": {
        "en": "I arrange flowers in a vase.",
        "zh-TW": "我把花插在花瓶裡。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "花びん",
      "kana": "かびん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000291"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000291",
        "japanese": "花瓶",
        "kana": "かびん",
        "pos": "N",
        "meanings": {
          "zh-TW": "花瓶",
          "en": "vase"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000291"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "花瓶/かびん is a flower-holding vessel. Source mixed 花びん selects the same vase sense as Master 花瓶; the inspected full-kanji headword does not certify every mixed spelling independently. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "花瓶/かびん is a flower-holding vessel. Source mixed 花びん selects the same vase sense as Master 花瓶; the inspected full-kanji headword does not certify every mixed spelling independently."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kabin compared with source かびん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "花びんに花を飾ります puts flowers in a vase. Orthographic/register decisions remain pending while the additional selected vase slot is negatively recommended. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"flower vase (variant spelling)\",\"zh-TW\":\"花瓶（異體寫法）\"}. I arrange flowers in a vase / 我把花插在花瓶裡 preserves the vessel and flower placement; Japanese does not specify a stem count or vessel material."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "花びんに花を飾ります puts flowers in a vase. Orthographic/register decisions remain pending while the additional selected vase slot is negatively recommended."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かびんに はなを かざります。 花びんに花を飾ります puts flowers in a vase. Orthographic/register decisions remain pending while the additional selected vase slot is negatively recommended."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I arrange flowers in a vase / 我把花插在花瓶裡 preserves the vessel and flower placement; Japanese does not specify a stem count or vessel material."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I arrange flowers in a vase / 我把花插在花瓶裡 preserves the vessel and flower placement; Japanese does not specify a stem count or vessel material."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "花びんに花を飾ります puts flowers in a vase. Orthographic/register decisions remain pending while the additional selected vase slot is negatively recommended. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%8A%B1%E7%93%B6-465692",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "花瓶/かびん is a flower-holding vessel. Source mixed 花びん selects the same vase sense as Master 花瓶; the inspected full-kanji headword does not certify every mixed spelling independently."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000291 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 花びんに花を飾ります puts flowers in a vase. Orthographic/register decisions remain pending while the additional selected vase slot is negatively recommended. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000138",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 234,
      "selectionId": "V170S005D000138",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1195140",
      "sourceEntryId": "1195140",
      "japanese": "苛める",
      "kana": "いじめる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "苛める",
        "correctedKana": "",
        "romaji": "ijimeru",
        "baseForm": "苛める",
        "meanings": {
          "en": "bully; torment (variant spelling)",
          "zh-TW": "欺負；霸凌（異體寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "弱い人を苛めてはいけません。",
        "coreExampleKana": "よわい ひとを いじめては いけません。",
        "coreExampleTranslations": {
          "en": "You must not bully vulnerable people.",
          "zh-TW": "不可以欺負弱勢的人。"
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
      "sourceRef": "Source005:1195140",
      "sourceEntryId": "1195140",
      "japanese": "苛める",
      "kana": "いじめる",
      "sourcePosEvidence": [
        "v1",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000138",
      "sourceId": "N4-SRC-005",
      "entryId": "1195140",
      "japanese": "苛める",
      "kana": "いじめる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000138",
      "romaji": "ijimeru",
      "baseForm": "苛める",
      "canonicalHeadword": "苛める",
      "meanings": {
        "en": "bully; torment (variant spelling)",
        "zh-TW": "欺負；霸凌（異體寫法）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "弱い人を苛めてはいけません。",
      "coreExampleKana": "よわい ひとを いじめては いけません。",
      "coreExampleTranslations": {
        "en": "You must not bully vulnerable people.",
        "zh-TW": "不可以欺負弱勢的人。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "苛める",
      "kana": "いじめる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000632"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000632",
        "japanese": "いじめる",
        "kana": "いじめる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "欺負；霸凌",
          "en": "bully; tease"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000632"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "苛める／虐める explicitly attests いじめる for bullying or tormenting weaker people, overlapping Master いじめる in the selected sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "苛める／虐める explicitly attests いじめる for bullying or tormenting weaker people, overlapping Master いじめる in the selected sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ijimeru compared with source いじめる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "弱い人を苛めてはいけません prohibits bullying vulnerable people. Preserve source spelling and the inflected-surface flag; it is not an approval of the separate harsh-training sense. Raw v1/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"bully; torment (variant spelling)\",\"zh-TW\":\"欺負；霸凌（異體寫法）\"}. You must not bully vulnerable people / 不可以欺負弱勢的人 aligns with the prohibition. Weak/vulnerable is contextual, not a diagnosis or group classification."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "弱い人を苛めてはいけません prohibits bullying vulnerable people. Preserve source spelling and the inflected-surface flag; it is not an approval of the separate harsh-training sense."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: よわい ひとを いじめては いけません。 弱い人を苛めてはいけません prohibits bullying vulnerable people. Preserve source spelling and the inflected-surface flag; it is not an approval of the separate harsh-training sense."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "You must not bully vulnerable people / 不可以欺負弱勢的人 aligns with the prohibition. Weak/vulnerable is contextual, not a diagnosis or group classification."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "You must not bully vulnerable people / 不可以欺負弱勢的人 aligns with the prohibition. Weak/vulnerable is contextual, not a diagnosis or group classification."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "弱い人を苛めてはいけません prohibits bullying vulnerable people. Preserve source spelling and the inflected-surface flag; it is not an approval of the separate harsh-training sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%8B%9B%E3%82%81%E3%82%8B-432243",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "苛める／虐める explicitly attests いじめる for bullying or tormenting weaker people, overlapping Master いじめる in the selected sense."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000632 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 弱い人を苛めてはいけません prohibits bullying vulnerable people. Preserve source spelling and the inflected-surface flag; it is not an approval of the separate harsh-training sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000139",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 235,
      "selectionId": "V170S005D000139",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1195850",
      "sourceEntryId": "1195850",
      "japanese": "課程",
      "kana": "かてい",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "課程",
        "correctedKana": "",
        "romaji": "katei",
        "baseForm": "課程",
        "meanings": {
          "en": "course of study; curriculum",
          "zh-TW": "課程"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "大学の課程を修了しました。",
        "coreExampleKana": "だいがくの かていを しゅうりょうしました。",
        "coreExampleTranslations": {
          "en": "I completed the university course of study.",
          "zh-TW": "我完成了大學課程。"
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
      "sourceRef": "Source005:1195850",
      "sourceEntryId": "1195850",
      "japanese": "課程",
      "kana": "かてい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000139",
      "sourceId": "N4-SRC-005",
      "entryId": "1195850",
      "japanese": "課程",
      "kana": "かてい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000139",
      "romaji": "katei",
      "baseForm": "課程",
      "canonicalHeadword": "課程",
      "meanings": {
        "en": "course of study; curriculum",
        "zh-TW": "課程"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "大学の課程を修了しました。",
      "coreExampleKana": "だいがくの かていを しゅうりょうしました。",
      "coreExampleTranslations": {
        "en": "I completed the university course of study.",
        "zh-TW": "我完成了大學課程。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "課程",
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
      "rationale": "課程 denotes an assigned course/curriculum of study, distinct from Master 家庭 household. It must also be compared with provisional 過程/かてい process. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "課程 denotes an assigned course/curriculum of study, distinct from Master 家庭 household. It must also be compared with provisional 過程/かてい process."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "katei compared with source かてい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "大学の課程を修了しました selects completing a university course of study. It does not automatically prove a degree was awarded or select a generic manufacturing process. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"course of study; curriculum\",\"zh-TW\":\"課程\"}. I completed the university course of study / 我完成了大學課程 preserves completion and educational context without inventing a qualification."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "大学の課程を修了しました selects completing a university course of study. It does not automatically prove a degree was awarded or select a generic manufacturing process."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: だいがくの かていを しゅうりょうしました。 大学の課程を修了しました selects completing a university course of study. It does not automatically prove a degree was awarded or select a generic manufacturing process."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I completed the university course of study / 我完成了大學課程 preserves completion and educational context without inventing a qualification."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I completed the university course of study / 我完成了大學課程 preserves completion and educational context without inventing a qualification."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "大学の課程を修了しました selects completing a university course of study. It does not automatically prove a degree was awarded or select a generic manufacturing process. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%AA%B2%E7%A8%8B-464692",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "課程 denotes an assigned course/curriculum of study, distinct from Master 家庭 household. It must also be compared with provisional 過程/かてい process."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000290 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 大学の課程を修了しました selects completing a university course of study. It does not automatically prove a degree was awarded or select a generic manufacturing process. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000141",
        "sourceSnapshot": {
          "slot": 237,
          "selectionId": "V170S005D000141",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1196270",
          "sourceEntryId": "1196270",
          "japanese": "過程",
          "kana": "かてい",
          "sourcePosEvidence": [
            "n"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "過程",
            "correctedKana": "",
            "romaji": "katei",
            "baseForm": "過程",
            "meanings": {
              "en": "process; course",
              "zh-TW": "過程；過程"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "製造の過程を記録します。",
            "coreExampleKana": "せいぞうの かていを きろくします。",
            "coreExampleTranslations": {
              "en": "We record the manufacturing process.",
              "zh-TW": "我們記錄製造過程。"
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
        "rationale": "課程 selects an educational course/curriculum, while 過程 selects a process toward a result. Compare selected course senses and curricular role without universal disjointness or automatic duplicate rejection.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000140",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 236,
      "selectionId": "V170S005D000140",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1196230",
      "sourceEntryId": "1196230",
      "japanese": "過多",
      "kana": "かた",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "過多",
        "correctedKana": "",
        "romaji": "kata",
        "baseForm": "過多",
        "meanings": {
          "en": "excess; overabundance",
          "zh-TW": "過多；過量"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "塩分の過多に注意してください。",
        "coreExampleKana": "えんぶんの かたに ちゅういして ください。",
        "coreExampleTranslations": {
          "en": "Please be careful about excessive salt intake.",
          "zh-TW": "請注意鹽分攝取過多。"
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
      "sourceRef": "Source005:1196230",
      "sourceEntryId": "1196230",
      "japanese": "過多",
      "kana": "かた",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000140",
      "sourceId": "N4-SRC-005",
      "entryId": "1196230",
      "japanese": "過多",
      "kana": "かた",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000140",
      "romaji": "kata",
      "baseForm": "過多",
      "canonicalHeadword": "過多",
      "meanings": {
        "en": "excess; overabundance",
        "zh-TW": "過多；過量"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "塩分の過多に注意してください。",
      "coreExampleKana": "えんぶんの かたに ちゅういして ください。",
      "coreExampleTranslations": {
        "en": "Please be careful about excessive salt intake.",
        "zh-TW": "請注意鹽分攝取過多。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "過多",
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
      "rationale": "過多/かた means excessive quantity, distinct from Master 方 person in polite reference. It overlaps semantically with provisional 過度 but emphasizes amount rather than degree. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "過多/かた means excessive quantity, distinct from Master 方 person in polite reference. It overlaps semantically with provisional 過度 but emphasizes amount rather than degree."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kata compared with source かた. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "塩分の過多に注意してください selects excess salt in the example. The noun construction and amount/degree curriculum distinction remain pending; no nutritional threshold is supplied. Raw adj-na/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"excess; overabundance\",\"zh-TW\":\"過多；過量\"}. Please be careful about excessive salt intake / 請注意鹽分攝取過多 interprets 塩分 contextually as intake. That addition is an AI translation choice, not a dictionary-certified medical recommendation."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "塩分の過多に注意してください selects excess salt in the example. The noun construction and amount/degree curriculum distinction remain pending; no nutritional threshold is supplied."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: えんぶんの かたに ちゅういして ください。 塩分の過多に注意してください selects excess salt in the example. The noun construction and amount/degree curriculum distinction remain pending; no nutritional threshold is supplied."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please be careful about excessive salt intake / 請注意鹽分攝取過多 interprets 塩分 contextually as intake. That addition is an AI translation choice, not a dictionary-certified medical recommendation."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please be careful about excessive salt intake / 請注意鹽分攝取過多 interprets 塩分 contextually as intake. That addition is an AI translation choice, not a dictionary-certified medical recommendation."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "塩分の過多に注意してください selects excess salt in the example. The noun construction and amount/degree curriculum distinction remain pending; no nutritional threshold is supplied. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%81%8E%E5%A4%9A-463219",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "過多/かた means excessive quantity, distinct from Master 方 person in polite reference. It overlaps semantically with provisional 過度 but emphasizes amount rather than degree."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000333 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 塩分の過多に注意してください selects excess salt in the example. The noun construction and amount/degree curriculum distinction remain pending; no nutritional threshold is supplied. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000142",
        "sourceSnapshot": {
          "slot": 238,
          "selectionId": "V170S005D000142",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1196310",
          "sourceEntryId": "1196310",
          "japanese": "過度",
          "kana": "かど",
          "sourcePosEvidence": [
            "adj-na",
            "adj-no",
            "n"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "過度",
            "correctedKana": "",
            "romaji": "kado",
            "baseForm": "過度",
            "meanings": {
              "en": "excess; immoderation",
              "zh-TW": "過度"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "過度な運動は避けてください。",
            "coreExampleKana": "かどな うんどうは さけて ください。",
            "coreExampleTranslations": {
              "en": "Please avoid excessive exercise.",
              "zh-TW": "請避免過度運動。"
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
        "linguisticRisks": [],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "過多 emphasizes excessive quantity; 過度 emphasizes excessive degree. Usage overlaps and separate lexical/curricular treatment remains unadjudicated.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000141",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 237,
      "selectionId": "V170S005D000141",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1196270",
      "sourceEntryId": "1196270",
      "japanese": "過程",
      "kana": "かてい",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "過程",
        "correctedKana": "",
        "romaji": "katei",
        "baseForm": "過程",
        "meanings": {
          "en": "process; course",
          "zh-TW": "過程；過程"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "製造の過程を記録します。",
        "coreExampleKana": "せいぞうの かていを きろくします。",
        "coreExampleTranslations": {
          "en": "We record the manufacturing process.",
          "zh-TW": "我們記錄製造過程。"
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
      "sourceRef": "Source005:1196270",
      "sourceEntryId": "1196270",
      "japanese": "過程",
      "kana": "かてい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000141",
      "sourceId": "N4-SRC-005",
      "entryId": "1196270",
      "japanese": "過程",
      "kana": "かてい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000141",
      "romaji": "katei",
      "baseForm": "過程",
      "canonicalHeadword": "過程",
      "meanings": {
        "en": "process; course",
        "zh-TW": "過程；過程"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "製造の過程を記録します。",
      "coreExampleKana": "せいぞうの かていを きろくします。",
      "coreExampleTranslations": {
        "en": "We record the manufacturing process.",
        "zh-TW": "我們記錄製造過程。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "過程",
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
      "rationale": "過程 is the course/process of change toward a result, distinct from Master 家庭 and to be compared with provisional 課程. The current Chinese gloss repeats 過程 twice. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "process; course",
        "zh-TW": "過程"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "過程 is the course/process of change toward a result, distinct from Master 家庭 and to be compared with provisional 課程. The current Chinese gloss repeats 過程 twice."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "katei compared with source かてい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "製造の過程を記録します selects recording a manufacturing process. Propose removing only the redundant Chinese gloss repetition, preserving source and example. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"process; course\",\"zh-TW\":\"過程；過程\"}. We record the manufacturing process / 我們記錄製造過程 aligns. Proposed gloss Chinese 過程 retains the selected meaning; English process; course is unchanged."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "製造の過程を記録します selects recording a manufacturing process. Propose removing only the redundant Chinese gloss repetition, preserving source and example."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: せいぞうの かていを きろくします。 製造の過程を記録します selects recording a manufacturing process. Propose removing only the redundant Chinese gloss repetition, preserving source and example."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "We record the manufacturing process / 我們記錄製造過程 aligns. Proposed gloss Chinese 過程 retains the selected meaning; English process; course is unchanged."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "We record the manufacturing process / 我們記錄製造過程 aligns. Proposed gloss Chinese 過程 retains the selected meaning; English process; course is unchanged."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "製造の過程を記録します selects recording a manufacturing process. Propose removing only the redundant Chinese gloss repetition, preserving source and example. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%81%8E%E7%A8%8B-464689",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "過程 is the course/process of change toward a result, distinct from Master 家庭 and to be compared with provisional 課程. The current Chinese gloss repeats 過程 twice."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000290 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 製造の過程を記録します selects recording a manufacturing process. Propose removing only the redundant Chinese gloss repetition, preserving source and example. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000139",
        "sourceSnapshot": {
          "slot": 235,
          "selectionId": "V170S005D000139",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1195850",
          "sourceEntryId": "1195850",
          "japanese": "課程",
          "kana": "かてい",
          "sourcePosEvidence": [
            "n"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "課程",
            "correctedKana": "",
            "romaji": "katei",
            "baseForm": "課程",
            "meanings": {
              "en": "course of study; curriculum",
              "zh-TW": "課程"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "大学の課程を修了しました。",
            "coreExampleKana": "だいがくの かていを しゅうりょうしました。",
            "coreExampleTranslations": {
              "en": "I completed the university course of study.",
              "zh-TW": "我完成了大學課程。"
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
        "rationale": "課程 selects an educational course/curriculum, while 過程 selects a process toward a result. Compare selected course senses and curricular role without universal disjointness or automatic duplicate rejection.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000142",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 238,
      "selectionId": "V170S005D000142",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1196310",
      "sourceEntryId": "1196310",
      "japanese": "過度",
      "kana": "かど",
      "sourcePosEvidence": [
        "adj-na",
        "adj-no",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "過度",
        "correctedKana": "",
        "romaji": "kado",
        "baseForm": "過度",
        "meanings": {
          "en": "excess; immoderation",
          "zh-TW": "過度"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "過度な運動は避けてください。",
        "coreExampleKana": "かどな うんどうは さけて ください。",
        "coreExampleTranslations": {
          "en": "Please avoid excessive exercise.",
          "zh-TW": "請避免過度運動。"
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
      "sourceRef": "Source005:1196310",
      "sourceEntryId": "1196310",
      "japanese": "過度",
      "kana": "かど",
      "sourcePosEvidence": [
        "adj-na",
        "adj-no",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000142",
      "sourceId": "N4-SRC-005",
      "entryId": "1196310",
      "japanese": "過度",
      "kana": "かど",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "adj-no",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000142",
      "romaji": "kado",
      "baseForm": "過度",
      "canonicalHeadword": "過度",
      "meanings": {
        "en": "excess; immoderation",
        "zh-TW": "過度"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "過度な運動は避けてください。",
      "coreExampleKana": "かどな うんどうは さけて ください。",
      "coreExampleTranslations": {
        "en": "Please avoid excessive exercise.",
        "zh-TW": "請避免過度運動。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "過度",
      "kana": "かど",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000540"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000540",
        "japanese": "角",
        "kana": "かど",
        "pos": "N",
        "meanings": {
          "zh-TW": "角落；轉角",
          "en": "corner"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000540"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "過度/かど denotes an excessive degree or immoderation, different from Master 角 corner. Compare provisional 過多 without claiming their everyday excess senses are wholly disjoint. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "過度/かど denotes an excessive degree or immoderation, different from Master 角 corner. Compare provisional 過多 without claiming their everyday excess senses are wholly disjoint."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kado compared with source かど. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "過度な運動は避けてください selects excessive exercise as a na-adjectival modifier. No amount, personal threshold or clinical assessment is given; curricular separation remains pending. Raw adj-na/adj-no/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"excess; immoderation\",\"zh-TW\":\"過度\"}. Please avoid excessive exercise / 請避免過度運動 preserves the request and degree judgment. It is a language example rather than an individualized exercise prescription."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "過度な運動は避けてください selects excessive exercise as a na-adjectival modifier. No amount, personal threshold or clinical assessment is given; curricular separation remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かどな うんどうは さけて ください。 過度な運動は避けてください selects excessive exercise as a na-adjectival modifier. No amount, personal threshold or clinical assessment is given; curricular separation remains pending."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please avoid excessive exercise / 請避免過度運動 preserves the request and degree judgment. It is a language example rather than an individualized exercise prescription."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please avoid excessive exercise / 請避免過度運動 preserves the request and degree judgment. It is a language example rather than an individualized exercise prescription."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "過度な運動は避けてください selects excessive exercise as a na-adjectival modifier. No amount, personal threshold or clinical assessment is given; curricular separation remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%81%8E%E5%BA%A6-464799",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "過度/かど denotes an excessive degree or immoderation, different from Master 角 corner. Compare provisional 過多 without claiming their everyday excess senses are wholly disjoint."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000540 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 過度な運動は避けてください selects excessive exercise as a na-adjectival modifier. No amount, personal threshold or clinical assessment is given; curricular separation remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000140",
        "sourceSnapshot": {
          "slot": 236,
          "selectionId": "V170S005D000140",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1196230",
          "sourceEntryId": "1196230",
          "japanese": "過多",
          "kana": "かた",
          "sourcePosEvidence": [
            "adj-na",
            "n"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "過多",
            "correctedKana": "",
            "romaji": "kata",
            "baseForm": "過多",
            "meanings": {
              "en": "excess; overabundance",
              "zh-TW": "過多；過量"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "塩分の過多に注意してください。",
            "coreExampleKana": "えんぶんの かたに ちゅういして ください。",
            "coreExampleTranslations": {
              "en": "Please be careful about excessive salt intake.",
              "zh-TW": "請注意鹽分攝取過多。"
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
        "linguisticRisks": [],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "過多 emphasizes excessive quantity; 過度 emphasizes excessive degree. Usage overlaps and separate lexical/curricular treatment remains unadjudicated.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000143",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 239,
      "selectionId": "V170S005D000143",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1196400",
      "sourceEntryId": "1196400",
      "japanese": "過敏",
      "kana": "かびん",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "過敏",
        "correctedKana": "",
        "romaji": "kabin",
        "baseForm": "過敏",
        "meanings": {
          "en": "hypersensitivity; oversensitivity",
          "zh-TW": "過敏；過度敏感"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "彼は音に過敏です。",
        "coreExampleKana": "かれは おとに かびんです。",
        "coreExampleTranslations": {
          "en": "He is overly sensitive to sound.",
          "zh-TW": "他對聲音過度敏感。"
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
      "sourceRef": "Source005:1196400",
      "sourceEntryId": "1196400",
      "japanese": "過敏",
      "kana": "かびん",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000143",
      "sourceId": "N4-SRC-005",
      "entryId": "1196400",
      "japanese": "過敏",
      "kana": "かびん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000143",
      "romaji": "kabin",
      "baseForm": "過敏",
      "canonicalHeadword": "過敏",
      "meanings": {
        "en": "hypersensitivity; oversensitivity",
        "zh-TW": "過敏；過度敏感"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "彼は音に過敏です。",
      "coreExampleKana": "かれは おとに かびんです。",
      "coreExampleTranslations": {
        "en": "He is overly sensitive to sound.",
        "zh-TW": "他對聲音過度敏感。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "過敏",
      "kana": "かびん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000291"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000291",
        "japanese": "花瓶",
        "kana": "かびん",
        "pos": "N",
        "meanings": {
          "zh-TW": "花瓶",
          "en": "vase"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000291"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "過敏/かびん denotes excessive sensitivity, while Master 花瓶 is a vase. The adjective-like example and source noun/na-adjectival alternatives are retained. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "過敏/かびん denotes excessive sensitivity, while Master 花瓶 is a vase. The adjective-like example and source noun/na-adjectival alternatives are retained."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kabin compared with source かびん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "彼は音に過敏です selects sensitivity to sound. It does not use the vase noun or establish a specific medical condition. Raw adj-na/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"hypersensitivity; oversensitivity\",\"zh-TW\":\"過敏；過度敏感\"}. He is overly sensitive to sound / 他對聲音過度敏感 preserves the stimulus and degree. Chinese 過敏 in the gloss should be understood through this sensitivity context, not automatically narrowed to an allergy diagnosis."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼は音に過敏です selects sensitivity to sound. It does not use the vase noun or establish a specific medical condition."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かれは おとに かびんです。 彼は音に過敏です selects sensitivity to sound. It does not use the vase noun or establish a specific medical condition."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "He is overly sensitive to sound / 他對聲音過度敏感 preserves the stimulus and degree. Chinese 過敏 in the gloss should be understood through this sensitivity context, not automatically narrowed to an allergy diagnosis."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "He is overly sensitive to sound / 他對聲音過度敏感 preserves the stimulus and degree. Chinese 過敏 in the gloss should be understood through this sensitivity context, not automatically narrowed to an allergy diagnosis."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "彼は音に過敏です selects sensitivity to sound. It does not use the vase noun or establish a specific medical condition. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%81%8E%E6%95%8F-465693",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "過敏/かびん denotes excessive sensitivity, while Master 花瓶 is a vase. The adjective-like example and source noun/na-adjectival alternatives are retained."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000291 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 彼は音に過敏です selects sensitivity to sound. It does not use the vase noun or establish a specific medical condition. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000144",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 240,
      "selectionId": "V170S005D000144",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1196670",
      "sourceEntryId": "1196670",
      "japanese": "我",
      "kana": "あれ",
      "sourcePosEvidence": [
        "pn",
        "pref"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "我",
        "correctedKana": "われ",
        "romaji": "ware",
        "baseForm": "我",
        "meanings": {
          "en": "I; self (literary pronoun)",
          "zh-TW": "我；自己（書面語代詞）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "「我」という字の読み方を調べます。",
        "coreExampleKana": "「われ」という じの よみかたを しらべます。",
        "coreExampleTranslations": {
          "en": "I will look up how the character 我 is read.",
          "zh-TW": "我將查詢「我」字的讀音。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align the pronoun reading with われ explicitly quoted in the example; the bilingual gloss is I/self, not the demonstrative that. The dictionary also documents the historical first-person あれ reading. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E6%88%91-456341 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1196670",
      "sourceEntryId": "1196670",
      "japanese": "我",
      "kana": "あれ",
      "sourcePosEvidence": [
        "pn",
        "pref"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000144",
      "sourceId": "N4-SRC-005",
      "entryId": "1196670",
      "japanese": "我",
      "kana": "あれ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "pn",
        "pref"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000144",
      "romaji": "ware",
      "baseForm": "我",
      "canonicalHeadword": "我",
      "meanings": {
        "en": "I; self (literary pronoun)",
        "zh-TW": "我；自己（書面語代詞）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Align the pronoun reading with われ explicitly quoted in the example; the bilingual gloss is I/self, not the demonstrative that. The dictionary also documents the historical first-person あれ reading. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E6%88%91-456341 Independent editorial review remains pending.",
      "coreExampleJapanese": "「我」という字の読み方を調べます。",
      "coreExampleKana": "「われ」という じの よみかたを しらべます。",
      "coreExampleTranslations": {
        "en": "I will look up how the character 我 is read.",
        "zh-TW": "我將查詢「我」字的讀音。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "われ"
    },
    "expectedCollision": {
      "headword": "我",
      "kana": "われ",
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
      "rationale": "The inspected 我 entry supports われ as first-person/self reference and also lists あれ among first-person forms. Original source あれ is preserved; current provisional draft reading われ is pre-existing, not a new amendment or full-entry approval. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "PREEXISTING_CONTEXTUAL_READING_FULL_ENTRY_DEFERRAL",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 我 entry supports われ as first-person/self reference and also lists あれ among first-person forms. Original source あれ is preserved; current provisional draft reading われ is pre-existing, not a new amendment or full-entry approval."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ware matches pre-existing effective われ, rather than retained source あれ. This assessment applies no new transliteration or source-reading replacement."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "The example only looks up how the character 我 is read. It does not demonstrate lexical first-person use. Current われ has no same-kana Master match, but source-kana Master あれ is demonstrative and Master 私 has related first-person semantics. Raw pn/pref evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"I; self (literary pronoun)\",\"zh-TW\":\"我；自己（書面語代詞）\"}. I will look up how the character 我 is read / 我將查詢「我」字的讀音 translates the metalinguistic act. I/self glosses do not turn the quoted character into a demonstrated ordinary pronoun example; retain the SOURCE_READING_CONFLICT flag."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "The example only looks up how the character 我 is read. It does not demonstrate lexical first-person use. Current われ has no same-kana Master match, but source-kana Master あれ is demonstrative and Master 私 has related first-person semantics."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: 「われ」という じの よみかたを しらべます。 The example only looks up how the character 我 is read. It does not demonstrate lexical first-person use. Current われ has no same-kana Master match, but source-kana Master あれ is demonstrative and Master 私 has related first-person semantics."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I will look up how the character 我 is read / 我將查詢「我」字的讀音 translates the metalinguistic act. I/self glosses do not turn the quoted character into a demonstrated ordinary pronoun example; retain the SOURCE_READING_CONFLICT flag."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I will look up how the character 我 is read / 我將查詢「我」字的讀音 translates the metalinguistic act. I/self glosses do not turn the quoted character into a demonstrated ordinary pronoun example; retain the SOURCE_READING_CONFLICT flag."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "The example only looks up how the character 我 is read. It does not demonstrate lexical first-person use. Current われ has no same-kana Master match, but source-kana Master あれ is demonstrative and Master 私 has related first-person semantics. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%88%91-456341",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected 我 entry supports われ as first-person/self reference and also lists あれ among first-person forms. Original source あれ is preserved; current provisional draft reading われ is pre-existing, not a new amendment or full-entry approval."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "No effective-kana same-reading Master identity currently matches. Separately authored source-kana and semantic comparisons remain snapshot-bound."
      }
    ],
    "rationale": "GPT-6 AI recommendation: The example only looks up how the character 我 is read. It does not demonstrate lexical first-person use. Current われ has no same-kana Master match, but source-kana Master あれ is demonstrative and Master 私 has related first-person semantics. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000513",
          "japanese": "あれ",
          "kana": "あれ",
          "pos": "PRON",
          "meanings": {
            "zh-TW": "那個",
            "en": "that (over there)"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original Source005 あれ matches demonstrative Master あれ V000513, whose that-over-there sense differs from first-person 我. This is source-kana evidence, not a collision under the existing amended われ draft.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      },
      {
        "masterSnapshot": {
          "id": "V000456",
          "japanese": "私",
          "kana": "わたし",
          "pos": "PRON",
          "meanings": {
            "zh-TW": "我",
            "en": "I; me"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 私/わたし covers first-person reference. Literary 我/われ needs register and curriculum-family adjudication even though current canonical われ has no same-kana Master match.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000145",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 241,
      "selectionId": "V170S005D000145",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1197050",
      "sourceEntryId": "1197050",
      "japanese": "画",
      "kana": "かく",
      "sourcePosEvidence": [
        "ctr",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "画",
        "correctedKana": "",
        "romaji": "kaku",
        "baseForm": "画",
        "meanings": {
          "en": "stroke; drawing",
          "zh-TW": "筆畫；畫"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "この漢字は十画です。",
        "coreExampleKana": "この かんじは じっかくです。",
        "coreExampleTranslations": {
          "en": "This kanji has ten strokes.",
          "zh-TW": "這個漢字有十畫。"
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
      "sourceRef": "Source005:1197050",
      "sourceEntryId": "1197050",
      "japanese": "画",
      "kana": "かく",
      "sourcePosEvidence": [
        "ctr",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000145",
      "sourceId": "N4-SRC-005",
      "entryId": "1197050",
      "japanese": "画",
      "kana": "かく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "ctr",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000145",
      "romaji": "kaku",
      "baseForm": "画",
      "canonicalHeadword": "画",
      "meanings": {
        "en": "stroke; drawing",
        "zh-TW": "筆畫；畫"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "この漢字は十画です。",
      "coreExampleKana": "この かんじは じっかくです。",
      "coreExampleTranslations": {
        "en": "This kanji has ten strokes.",
        "zh-TW": "這個漢字有十畫。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "画",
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
      "rationale": "The 画 page separately attests かく as a character stroke and a counter for strokes. Master 書く is the different writing verb; drawing/picture is not the selected かく counter meaning. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "stroke (of a character); stroke count",
        "zh-TW": "筆畫；畫數"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "The 画 page separately attests かく as a character stroke and a counter for strokes. Master 書く is the different writing verb; drawing/picture is not the selected かく counter meaning."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaku compared with source かく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "この漢字は十画です selects ten strokes. Record 十画/じっかく as numeral-plus-counter evidence rather than a standalone picture noun; exact sound joining is an AI reading judgment, not a new morphology rule. Raw ctr/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"stroke; drawing\",\"zh-TW\":\"筆畫；畫\"}. This kanji has ten strokes / 這個漢字有十畫 preserves the quantity. Propose gloss stroke (of a character); stroke count / 筆畫；畫數 to remove an unqualified drawing sense from this selected reading; leave the proposal unapplied."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この漢字は十画です selects ten strokes. Record 十画/じっかく as numeral-plus-counter evidence rather than a standalone picture noun; exact sound joining is an AI reading judgment, not a new morphology rule."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: この かんじは じっかくです。 この漢字は十画です selects ten strokes. Record 十画/じっかく as numeral-plus-counter evidence rather than a standalone picture noun; exact sound joining is an AI reading judgment, not a new morphology rule."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This kanji has ten strokes / 這個漢字有十畫 preserves the quantity. Propose gloss stroke (of a character); stroke count / 筆畫；畫數 to remove an unqualified drawing sense from this selected reading; leave the proposal unapplied."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This kanji has ten strokes / 這個漢字有十畫 preserves the quantity. Propose gloss stroke (of a character); stroke count / 筆畫；畫數 to remove an unqualified drawing sense from this selected reading; leave the proposal unapplied."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "この漢字は十画です selects ten strokes. Record 十画/じっかく as numeral-plus-counter evidence rather than a standalone picture noun; exact sound joining is an AI reading judgment, not a new morphology rule. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%94%BB-456348",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The 画 page separately attests かく as a character stroke and a counter for strokes. Master 書く is the different writing verb; drawing/picture is not the selected かく counter meaning."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000007 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: この漢字は十画です selects ten strokes. Record 十画/じっかく as numeral-plus-counter evidence rather than a standalone picture noun; exact sound joining is an AI reading judgment, not a new morphology rule. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ],
    "targetUsageEvidence": {
      "kind": "COUNTER_IN_NUMERAL_EXAMPLE",
      "sourceHeadword": "画",
      "sourceKana": "かく",
      "sourcePos": "ctr",
      "exampleJapaneseSegment": "十画",
      "exampleKanaSegment": "じっかく",
      "standaloneEvidenceClaimed": false,
      "adjudicated": false,
      "dictionaryUrl": "https://kotobank.jp/word/%E7%94%BB-456348",
      "rationale": "The inspected かく entry explicitly marks a stroke counter; 十画/じっかく is the authored numeral-plus-counter reading. This is AI contextual reading/quantity alignment, not standalone かく picture-noun evidence or a new morphology rule."
    }
  },
  {
    "selectionId": "V170S005D000146",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 242,
      "selectionId": "V170S005D000146",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1198180",
      "sourceEntryId": "1198180",
      "japanese": "逢う",
      "kana": "あう",
      "sourcePosEvidence": [
        "v5u",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "逢う",
        "correctedKana": "",
        "romaji": "au",
        "baseForm": "逢う",
        "meanings": {
          "en": "meet; encounter (variant spelling)",
          "zh-TW": "遇見；相逢（異體寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "駅で友人に逢いました。",
        "coreExampleKana": "えきで ゆうじんに あいました。",
        "coreExampleTranslations": {
          "en": "I met a friend at the station.",
          "zh-TW": "我在車站遇見朋友。"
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
      "sourceRef": "Source005:1198180",
      "sourceEntryId": "1198180",
      "japanese": "逢う",
      "kana": "あう",
      "sourcePosEvidence": [
        "v5u",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000146",
      "sourceId": "N4-SRC-005",
      "entryId": "1198180",
      "japanese": "逢う",
      "kana": "あう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5u",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000146",
      "romaji": "au",
      "baseForm": "逢う",
      "canonicalHeadword": "逢う",
      "meanings": {
        "en": "meet; encounter (variant spelling)",
        "zh-TW": "遇見；相逢（異體寫法）"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "駅で友人に逢いました。",
      "coreExampleKana": "えきで ゆうじんに あいました。",
      "coreExampleTranslations": {
        "en": "I met a friend at the station.",
        "zh-TW": "我在車站遇見朋友。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "逢う",
      "kana": "あう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000121"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000121",
        "japanese": "会う",
        "kana": "あう",
        "pos": "V1",
        "meanings": {
          "zh-TW": "見面；遇見",
          "en": "meet"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000121"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "会う／逢う explicitly supports meeting a person, including an arranged encounter or chance meeting. The selected friend-at-station sense overlaps Master 会う. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "会う／逢う explicitly supports meeting a person, including an arranged encounter or chance meeting. The selected friend-at-station sense overlaps Master 会う."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "au compared with source あう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "駅で友人に逢いました selects meeting a friend, not the misfortune use usually associated with 遭う. Preserve the source glyph and inflected-surface flag pending orthographic review. Raw v5u/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"meet; encounter (variant spelling)\",\"zh-TW\":\"遇見；相逢（異體寫法）\"}. I met a friend at the station / 我在車站遇見朋友 preserves the person, location and event; arranged versus chance meeting is not established by the sentence alone."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "駅で友人に逢いました selects meeting a friend, not the misfortune use usually associated with 遭う. Preserve the source glyph and inflected-surface flag pending orthographic review."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: えきで ゆうじんに あいました。 駅で友人に逢いました selects meeting a friend, not the misfortune use usually associated with 遭う. Preserve the source glyph and inflected-surface flag pending orthographic review."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I met a friend at the station / 我在車站遇見朋友 preserves the person, location and event; arranged versus chance meeting is not established by the sentence alone."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I met a friend at the station / 我在車站遇見朋友 preserves the person, location and event; arranged versus chance meeting is not established by the sentence alone."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "駅で友人に逢いました selects meeting a friend, not the misfortune use usually associated with 遭う. Preserve the source glyph and inflected-surface flag pending orthographic review. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%BC%9A%E3%81%86-422012",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "会う／逢う explicitly supports meeting a person, including an arranged encounter or chance meeting. The selected friend-at-station sense overlaps Master 会う."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000121 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 駅で友人に逢いました selects meeting a friend, not the misfortune use usually associated with 遭う. Preserve the source glyph and inflected-surface flag pending orthographic review. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000147",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 243,
      "selectionId": "V170S005D000147",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1198550",
      "sourceEntryId": "1198550",
      "japanese": "會社",
      "kana": "かいしゃ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "會社",
        "correctedKana": "",
        "romaji": "kaisha",
        "baseForm": "會社",
        "meanings": {
          "en": "company; corporation",
          "zh-TW": "公司"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "兄は小さな会社で働いています。",
        "coreExampleKana": "あには ちいさな かいしゃで はたらいて います。",
        "coreExampleTranslations": {
          "en": "My older brother works at a small company.",
          "zh-TW": "哥哥在一家小公司工作。"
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
      "sourceRef": "Source005:1198550",
      "sourceEntryId": "1198550",
      "japanese": "會社",
      "kana": "かいしゃ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000147",
      "sourceId": "N4-SRC-005",
      "entryId": "1198550",
      "japanese": "會社",
      "kana": "かいしゃ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000147",
      "romaji": "kaisha",
      "baseForm": "會社",
      "canonicalHeadword": "會社",
      "meanings": {
        "en": "company; corporation",
        "zh-TW": "公司"
      },
      "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
      "coreExampleJapanese": "兄は小さな会社で働いています。",
      "coreExampleKana": "あには ちいさな かいしゃで はたらいて います。",
      "coreExampleTranslations": {
        "en": "My older brother works at a small company.",
        "zh-TW": "哥哥在一家小公司工作。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "會社",
      "kana": "かいしゃ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000033"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000033",
        "japanese": "会社",
        "kana": "かいしゃ",
        "pos": "N",
        "meanings": {
          "zh-TW": "公司",
          "en": "company"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000033"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "会社 denotes a company; 漢字ペディア gives 會 as the old form of 会. Source 會社 overlaps Master 会社 in the selected company sense. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "会社 denotes a company; 漢字ペディア gives 會 as the old form of 会. Source 會社 overlaps Master 会社 in the selected company sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaisha compared with source かいしゃ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "兄は小さな会社で働いています uses modern 会社 rather than source 會社. Preserve the surface flag and raw noun evidence; the example asserts work at a small company, not a particular legal corporate form. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"company; corporation\",\"zh-TW\":\"公司\"}. My older brother works at a small company / 哥哥在一家小公司工作 aligns with work location and company size; my is contextual from 兄."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "兄は小さな会社で働いています uses modern 会社 rather than source 會社. Preserve the surface flag and raw noun evidence; the example asserts work at a small company, not a particular legal corporate form."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あには ちいさな かいしゃで はたらいて います。 兄は小さな会社で働いています uses modern 会社 rather than source 會社. Preserve the surface flag and raw noun evidence; the example asserts work at a small company, not a particular legal corporate form."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "My older brother works at a small company / 哥哥在一家小公司工作 aligns with work location and company size; my is contextual from 兄."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "My older brother works at a small company / 哥哥在一家小公司工作 aligns with work location and company size; my is contextual from 兄."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "兄は小さな会社で働いています uses modern 会社 rather than source 會社. Preserve the surface flag and raw noun evidence; the example asserts work at a small company, not a particular legal corporate form. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%BC%9A%E7%A4%BE-42462",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "会社 denotes a company; 漢字ペディア gives 會 as the old form of 会. Source 會社 overlaps Master 会社 in the selected company sense."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kanji/0000756800",
        "dictionary": "漢字ペディア",
        "verifiedOn": "2026-10-23",
        "summary": "会 explicitly lists 會 as its old glyph."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000033 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 兄は小さな会社で働いています uses modern 会社 rather than source 會社. Preserve the surface flag and raw noun evidence; the example asserts work at a small company, not a particular legal corporate form. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them."
    ]
  },
  {
    "selectionId": "V170S005D000148",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 244,
      "selectionId": "V170S005D000148",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1198760",
      "sourceEntryId": "1198760",
      "japanese": "会談",
      "kana": "かいだん",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "会談",
        "correctedKana": "",
        "romaji": "kaidan",
        "baseForm": "会談",
        "meanings": {
          "en": "formal talks; conference",
          "zh-TW": "會談"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "両国の代表が会談しました。",
        "coreExampleKana": "りょうこくの だいひょうが かいだんしました。",
        "coreExampleTranslations": {
          "en": "Representatives of the two countries held talks.",
          "zh-TW": "兩國代表舉行了會談。"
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
      "sourceRef": "Source005:1198760",
      "sourceEntryId": "1198760",
      "japanese": "会談",
      "kana": "かいだん",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000148",
      "sourceId": "N4-SRC-005",
      "entryId": "1198760",
      "japanese": "会談",
      "kana": "かいだん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000148",
      "romaji": "kaidan",
      "baseForm": "会談",
      "canonicalHeadword": "会談",
      "meanings": {
        "en": "formal talks; conference",
        "zh-TW": "會談"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "両国の代表が会談しました。",
      "coreExampleKana": "りょうこくの だいひょうが かいだんしました。",
      "coreExampleTranslations": {
        "en": "Representatives of the two countries held talks.",
        "zh-TW": "兩國代表舉行了會談。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "会談",
      "kana": "かいだん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000327"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000327",
        "japanese": "階段",
        "kana": "かいだん",
        "pos": "N",
        "meanings": {
          "zh-TW": "樓梯",
          "en": "stairs"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000327"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "会談 denotes meeting and talking, with noun/suru usage. Master 階段 stairs is distinct, while Master 会議 meeting is semantically related despite different kana. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "会談 denotes meeting and talking, with noun/suru usage. Master 階段 stairs is distinct, while Master 会議 meeting is semantically related despite different kana."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaidan compared with source かいだん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "両国の代表が会談しました selects representatives of two countries holding talks. Register and curriculum overlap with 会議 require adjudication, without inventing a real diplomatic event. Raw n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"formal talks; conference\",\"zh-TW\":\"會談\"}. Representatives of the two countries held talks / 兩國代表舉行了會談 preserves participants and talks. It does not assert agreement, a treaty or a formal conference venue."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "両国の代表が会談しました selects representatives of two countries holding talks. Register and curriculum overlap with 会議 require adjudication, without inventing a real diplomatic event."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: りょうこくの だいひょうが かいだんしました。 両国の代表が会談しました selects representatives of two countries holding talks. Register and curriculum overlap with 会議 require adjudication, without inventing a real diplomatic event."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Representatives of the two countries held talks / 兩國代表舉行了會談 preserves participants and talks. It does not assert agreement, a treaty or a formal conference venue."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Representatives of the two countries held talks / 兩國代表舉行了會談 preserves participants and talks. It does not assert agreement, a treaty or a formal conference venue."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "両国の代表が会談しました selects representatives of two countries holding talks. Register and curriculum overlap with 会議 require adjudication, without inventing a real diplomatic event. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%BC%9A%E8%AB%87-457935",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "会談 denotes meeting and talking, with noun/suru usage. Master 階段 stairs is distinct, while Master 会議 meeting is semantically related despite different kana."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000327 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 両国の代表が会談しました selects representatives of two countries holding talks. Register and curriculum overlap with 会議 require adjudication, without inventing a real diplomatic event. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000706",
          "japanese": "会議",
          "kana": "かいぎ",
          "pos": "N",
          "meanings": {
            "zh-TW": "會議",
            "en": "meeting"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "会談 talks and Master 会議 meeting have related discussion/meeting semantics; formal context and curricular granularity need adjudication, beyond unrelated same-kana 階段.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000149",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 245,
      "selectionId": "V170S005D000149",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1200310",
      "sourceEntryId": "1200310",
      "japanese": "怪談",
      "kana": "かいだん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "怪談",
        "correctedKana": "",
        "romaji": "kaidan",
        "baseForm": "怪談",
        "meanings": {
          "en": "ghost story",
          "zh-TW": "怪談"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "夏の夜に怪談を聞きました。",
        "coreExampleKana": "なつの よるに かいだんを ききました。",
        "coreExampleTranslations": {
          "en": "I listened to a ghost story on a summer night.",
          "zh-TW": "我在夏夜聽了一則怪談。"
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
      "sourceRef": "Source005:1200310",
      "sourceEntryId": "1200310",
      "japanese": "怪談",
      "kana": "かいだん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000149",
      "sourceId": "N4-SRC-005",
      "entryId": "1200310",
      "japanese": "怪談",
      "kana": "かいだん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000149",
      "romaji": "kaidan",
      "baseForm": "怪談",
      "canonicalHeadword": "怪談",
      "meanings": {
        "en": "ghost story",
        "zh-TW": "怪談"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "夏の夜に怪談を聞きました。",
      "coreExampleKana": "なつの よるに かいだんを ききました。",
      "coreExampleTranslations": {
        "en": "I listened to a ghost story on a summer night.",
        "zh-TW": "我在夏夜聽了一則怪談。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "怪談",
      "kana": "かいだん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000327"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000327",
        "japanese": "階段",
        "kana": "かいだん",
        "pos": "N",
        "meanings": {
          "zh-TW": "樓梯",
          "en": "stairs"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000327"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "怪談 separately denotes a supernatural/ghost story, not only the book/movie title on the dictionary page. It differs from Master 階段 stairs and provisional 会談 talks. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "怪談 separately denotes a supernatural/ghost story, not only the book/movie title on the dictionary page. It differs from Master 階段 stairs and provisional 会談 talks."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaidan compared with source かいだん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "夏の夜に怪談を聞きました selects hearing a ghost story on a summer night. It does not identify a specific published work or assert that supernatural events occurred. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"ghost story\",\"zh-TW\":\"怪談\"}. I listened to a ghost story on a summer night / 我在夏夜聽了一則怪談 preserves narrative genre, listening and time; one is a contextual count rendering."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "夏の夜に怪談を聞きました selects hearing a ghost story on a summer night. It does not identify a specific published work or assert that supernatural events occurred."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: なつの よるに かいだんを ききました。 夏の夜に怪談を聞きました selects hearing a ghost story on a summer night. It does not identify a specific published work or assert that supernatural events occurred."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I listened to a ghost story on a summer night / 我在夏夜聽了一則怪談 preserves narrative genre, listening and time; one is a contextual count rendering."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I listened to a ghost story on a summer night / 我在夏夜聽了一則怪談 preserves narrative genre, listening and time; one is a contextual count rendering."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "夏の夜に怪談を聞きました selects hearing a ghost story on a summer night. It does not identify a specific published work or assert that supernatural events occurred. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%80%AA%E8%AB%87-457938",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "怪談 separately denotes a supernatural/ghost story, not only the book/movie title on the dictionary page. It differs from Master 階段 stairs and provisional 会談 talks."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000327 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 夏の夜に怪談を聞きました selects hearing a ghost story on a summer night. It does not identify a specific published work or assert that supernatural events occurred. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000150",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 246,
      "selectionId": "V170S005D000150",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1200530",
      "sourceEntryId": "1200530",
      "japanese": "懐疑",
      "kana": "かいぎ",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "懐疑",
        "correctedKana": "",
        "romaji": "kaigi",
        "baseForm": "懐疑",
        "meanings": {
          "en": "skepticism; doubt",
          "zh-TW": "懷疑；疑慮"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "その説明には懐疑的な意見もあります。",
        "coreExampleKana": "その せつめいには かいぎてきな いけんも あります。",
        "coreExampleTranslations": {
          "en": "There are also skeptical views about that explanation.",
          "zh-TW": "對那項說明也存在懷疑的意見。"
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
      "sourceRef": "Source005:1200530",
      "sourceEntryId": "1200530",
      "japanese": "懐疑",
      "kana": "かいぎ",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000150",
      "sourceId": "N4-SRC-005",
      "entryId": "1200530",
      "japanese": "懐疑",
      "kana": "かいぎ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000150",
      "romaji": "kaigi",
      "baseForm": "懐疑",
      "canonicalHeadword": "懐疑",
      "meanings": {
        "en": "skepticism; doubt",
        "zh-TW": "懷疑；疑慮"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "その説明には懐疑的な意見もあります。",
      "coreExampleKana": "その せつめいには かいぎてきな いけんも あります。",
      "coreExampleTranslations": {
        "en": "There are also skeptical views about that explanation.",
        "zh-TW": "對那項說明也存在懷疑的意見。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "懐疑",
      "kana": "かいぎ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000706"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000706",
        "japanese": "会議",
        "kana": "かいぎ",
        "pos": "N",
        "meanings": {
          "zh-TW": "會議",
          "en": "meeting"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000706"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "懐疑 denotes doubt/skepticism with noun/suru usage; the inspected entry itself includes 懐疑的 usage. Master 会議 meeting is a different homophone. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "懐疑 denotes doubt/skepticism with noun/suru usage; the inspected entry itself includes 懐疑的 usage. Master 会議 meeting is a different homophone."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaigi compared with source かいぎ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "その説明には懐疑的な意見もあります uses the derived 懐疑的 modifier rather than the bare noun or 懐疑する. Derived-form context is considered explicitly; it is not standalone-noun evidence or a new morphology approval. Raw n/vi/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"skepticism; doubt\",\"zh-TW\":\"懷疑；疑慮\"}. There are also skeptical views about that explanation / 對那項說明也存在懷疑的意見 preserves skeptical opinions and additive も. It does not endorse or refute the explanation."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "その説明には懐疑的な意見もあります uses the derived 懐疑的 modifier rather than the bare noun or 懐疑する. Derived-form context is considered explicitly; it is not standalone-noun evidence or a new morphology approval."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: その せつめいには かいぎてきな いけんも あります。 その説明には懐疑的な意見もあります uses the derived 懐疑的 modifier rather than the bare noun or 懐疑する. Derived-form context is considered explicitly; it is not standalone-noun evidence or a new morphology approval."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "There are also skeptical views about that explanation / 對那項說明也存在懷疑的意見 preserves skeptical opinions and additive も. It does not endorse or refute the explanation."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "There are also skeptical views about that explanation / 對那項說明也存在懷疑的意見 preserves skeptical opinions and additive も. It does not endorse or refute the explanation."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "その説明には懐疑的な意見もあります uses the derived 懐疑的 modifier rather than the bare noun or 懐疑する. Derived-form context is considered explicitly; it is not standalone-noun evidence or a new morphology approval. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%87%90%E7%96%91-42217",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "懐疑 denotes doubt/skepticism with noun/suru usage; the inspected entry itself includes 懐疑的 usage. Master 会議 meeting is a different homophone."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000706 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: その説明には懐疑的な意見もあります uses the derived 懐疑的 modifier rather than the bare noun or 懐疑する. Derived-form context is considered explicitly; it is not standalone-noun evidence or a new morphology approval. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000151",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 247,
      "selectionId": "V170S005D000151",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1201040",
      "sourceEntryId": "1201040",
      "japanese": "改定",
      "kana": "かいじょう",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "改定",
        "correctedKana": "かいてい",
        "romaji": "kaitei",
        "baseForm": "改定",
        "meanings": {
          "en": "revision; amendment (source reading disputed)",
          "zh-TW": "修訂；修改（來源讀音待核）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "規則の改定について話し合いました。",
        "coreExampleKana": "きそくの かいていについて はなしあいました。",
        "coreExampleTranslations": {
          "en": "We discussed revising the rules.",
          "zh-TW": "我們討論了規則的修訂。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Use the contemporary revision reading in this rules example; the dictionary also documents historical かいじょう. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E6%94%B9%E5%AE%9A-458041 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1201040",
      "sourceEntryId": "1201040",
      "japanese": "改定",
      "kana": "かいじょう",
      "sourcePosEvidence": [
        "n",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000151",
      "sourceId": "N4-SRC-005",
      "entryId": "1201040",
      "japanese": "改定",
      "kana": "かいじょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000151",
      "romaji": "kaitei",
      "baseForm": "改定",
      "canonicalHeadword": "改定",
      "meanings": {
        "en": "revision; amendment (source reading disputed)",
        "zh-TW": "修訂；修改（來源讀音待核）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review. Provisional contextual reading amendment: Use the contemporary revision reading in this rules example; the dictionary also documents historical かいじょう. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E6%94%B9%E5%AE%9A-458041 Independent editorial review remains pending.",
      "coreExampleJapanese": "規則の改定について話し合いました。",
      "coreExampleKana": "きそくの かいていについて はなしあいました。",
      "coreExampleTranslations": {
        "en": "We discussed revising the rules.",
        "zh-TW": "我們討論了規則的修訂。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "かいてい"
    },
    "expectedCollision": {
      "headword": "改定",
      "kana": "かいてい",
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
      "rationale": "改定/かいてい denotes revising and establishing rules anew; 精選 separately attests historical かいじょう. Preserve source かいじょう and the pre-existing contextual draft かいてい rather than calling the source invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "PREEXISTING_CONTEXTUAL_READING_FULL_ENTRY_DEFERRAL",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "改定/かいてい denotes revising and establishing rules anew; 精選 separately attests historical かいじょう. Preserve source かいじょう and the pre-existing contextual draft かいてい rather than calling the source invalid."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaitei matches pre-existing effective かいてい, rather than retained source かいじょう. This assessment applies no new transliteration or source-reading replacement."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "規則の改定について話し合いました selects rule revision. Current かいてい has no same-kana Master match; source-kana 会場 is a different venue noun. SOURCE_READING_CONFLICT stays pending even though the contextual reading was previously recommended in limited scope. Raw n/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"revision; amendment (source reading disputed)\",\"zh-TW\":\"修訂；修改（來源讀音待核）\"}. We discussed revising the rules / 我們討論了規則的修訂 aligns with discussion, not completed enactment. The entry does not supply legal advice or approval of a new regulation."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "規則の改定について話し合いました selects rule revision. Current かいてい has no same-kana Master match; source-kana 会場 is a different venue noun. SOURCE_READING_CONFLICT stays pending even though the contextual reading was previously recommended in limited scope."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: きそくの かいていについて はなしあいました。 規則の改定について話し合いました selects rule revision. Current かいてい has no same-kana Master match; source-kana 会場 is a different venue noun. SOURCE_READING_CONFLICT stays pending even though the contextual reading was previously recommended in limited scope."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "We discussed revising the rules / 我們討論了規則的修訂 aligns with discussion, not completed enactment. The entry does not supply legal advice or approval of a new regulation."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "We discussed revising the rules / 我們討論了規則的修訂 aligns with discussion, not completed enactment. The entry does not supply legal advice or approval of a new regulation."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "規則の改定について話し合いました selects rule revision. Current かいてい has no same-kana Master match; source-kana 会場 is a different venue noun. SOURCE_READING_CONFLICT stays pending even though the contextual reading was previously recommended in limited scope. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%94%B9%E5%AE%9A-458041",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "改定/かいてい denotes revising and establishing rules anew; 精選 separately attests historical かいじょう. Preserve source かいじょう and the pre-existing contextual draft かいてい rather than calling the source invalid."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "No effective-kana same-reading Master identity currently matches. Separately authored source-kana and semantic comparisons remain snapshot-bound."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 規則の改定について話し合いました selects rule revision. Current かいてい has no same-kana Master match; source-kana 会場 is a different venue noun. SOURCE_READING_CONFLICT stays pending even though the contextual reading was previously recommended in limited scope. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000708",
          "japanese": "会場",
          "kana": "かいじょう",
          "pos": "N",
          "meanings": {
            "zh-TW": "會場",
            "en": "venue; meeting place"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Source かいじょう matches Master 会場 venue, a different sense. The existing draft かいてい revision has no same-kana Master match; preserving original source evidence is not a venue-collision judgment on the amended draft.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000152",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 248,
      "selectionId": "V170S005D000152",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1201460",
      "sourceEntryId": "1201460",
      "japanese": "海上",
      "kana": "かいじょう",
      "sourcePosEvidence": [
        "adj-no",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "海上",
        "correctedKana": "",
        "romaji": "kaijou",
        "baseForm": "海上",
        "meanings": {
          "en": "at sea; on the sea",
          "zh-TW": "海上；海面上"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "海上では風が強くなっています。",
        "coreExampleKana": "かいじょうでは かぜが つよく なって います。",
        "coreExampleTranslations": {
          "en": "The wind is getting stronger at sea.",
          "zh-TW": "海上的風正在增強。"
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
      "sourceRef": "Source005:1201460",
      "sourceEntryId": "1201460",
      "japanese": "海上",
      "kana": "かいじょう",
      "sourcePosEvidence": [
        "adj-no",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000152",
      "sourceId": "N4-SRC-005",
      "entryId": "1201460",
      "japanese": "海上",
      "kana": "かいじょう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000152",
      "romaji": "kaijou",
      "baseForm": "海上",
      "canonicalHeadword": "海上",
      "meanings": {
        "en": "at sea; on the sea",
        "zh-TW": "海上；海面上"
      },
      "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
      "coreExampleJapanese": "海上では風が強くなっています。",
      "coreExampleKana": "かいじょうでは かぜが つよく なって います。",
      "coreExampleTranslations": {
        "en": "The wind is getting stronger at sea.",
        "zh-TW": "海上的風正在增強。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "海上",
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
      "rationale": "The 海上 page separately attests かいじょう for on/over the sea, distinct from Master 会場 venue. A prominent surname/toponym うながみ reading does not replace source かいじょう. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "The 海上 page separately attests かいじょう for on/over the sea, distinct from Master 会場 venue. A prominent surname/toponym うながみ reading does not replace source かいじょう."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kaijou compared with source かいじょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "海上では風が強くなっています selects wind increasing at sea, not inside a meeting venue. Raw adj-no/n evidence remains pending controlled POS/curriculum decisions. Raw adj-no/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"at sea; on the sea\",\"zh-TW\":\"海上；海面上\"}. The wind is getting stronger at sea / 海上的風正在增強 preserves location and ongoing change. No current weather report or navigational advice is asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "海上では風が強くなっています selects wind increasing at sea, not inside a meeting venue. Raw adj-no/n evidence remains pending controlled POS/curriculum decisions."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かいじょうでは かぜが つよく なって います。 海上では風が強くなっています selects wind increasing at sea, not inside a meeting venue. Raw adj-no/n evidence remains pending controlled POS/curriculum decisions."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The wind is getting stronger at sea / 海上的風正在增強 preserves location and ongoing change. No current weather report or navigational advice is asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The wind is getting stronger at sea / 海上的風正在增強 preserves location and ongoing change. No current weather report or navigational advice is asserted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "海上では風が強くなっています selects wind increasing at sea, not inside a meeting venue. Raw adj-no/n evidence remains pending controlled POS/curriculum decisions. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%B5%B7%E4%B8%8A-34998",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The 海上 page separately attests かいじょう for on/over the sea, distinct from Master 会場 venue. A prominent surname/toponym うながみ reading does not replace source かいじょう."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000708 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 海上では風が強くなっています selects wind increasing at sea, not inside a meeting venue. Raw adj-no/n evidence remains pending controlled POS/curriculum decisions. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000153",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 249,
      "selectionId": "V170S005D000153",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1202150",
      "sourceEntryId": "1202150",
      "japanese": "皆んな",
      "kana": "みな",
      "sourcePosEvidence": [
        "adv",
        "n",
        "pn"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "皆んな",
        "correctedKana": "",
        "romaji": "mina",
        "baseForm": "皆んな",
        "meanings": {
          "en": "everyone; all (variant spelling)",
          "zh-TW": "大家；所有人（異體寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "皆んなで歌いましょう。",
        "coreExampleKana": "みんなで うたいましょう。",
        "coreExampleTranslations": {
          "en": "Let's all sing together.",
          "zh-TW": "大家一起唱歌吧。"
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
      "sourceRef": "Source005:1202150",
      "sourceEntryId": "1202150",
      "japanese": "皆んな",
      "kana": "みな",
      "sourcePosEvidence": [
        "adv",
        "n",
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000153",
      "sourceId": "N4-SRC-005",
      "entryId": "1202150",
      "japanese": "皆んな",
      "kana": "みな",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv",
        "n",
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000153",
      "romaji": "mina",
      "baseForm": "皆んな",
      "canonicalHeadword": "皆んな",
      "meanings": {
        "en": "everyone; all (variant spelling)",
        "zh-TW": "大家；所有人（異體寫法）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "皆んなで歌いましょう。",
      "coreExampleKana": "みんなで うたいましょう。",
      "coreExampleTranslations": {
        "en": "Let's all sing together.",
        "zh-TW": "大家一起唱歌吧。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "皆んな",
      "kana": "みな",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001100"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001100",
        "japanese": "皆",
        "kana": "みな",
        "pos": "N",
        "meanings": {
          "zh-TW": "待審：everyone",
          "en": "everyone"
        }
      }
    ],
    "masterComparison": {
      "relationship": "AMBIGUOUS_SOURCE_READING",
      "masterIds": [
        "V001100"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001100",
          "locale": "zh-TW",
          "value": "待審：everyone",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "The inspected 皆 entry distinguishes みな and its nasal-added form みんな. Exact source 皆んな/みな versus example みんな still requires written-reading adjudication rather than silently collapsing the two. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "The inspected 皆 entry distinguishes みな and its nasal-added form みんな. Exact source 皆んな/みな versus example みんな still requires written-reading adjudication rather than silently collapsing the two."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "mina compared with source みな. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "皆んなで歌いましょう uses みんな in the example while source kana and romaji are みな/mina. Preserve all original/draft values and defer; Master 皆/みな also retains an unverified Chinese placeholder. Raw adv/n/pn evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"everyone; all (variant spelling)\",\"zh-TW\":\"大家；所有人（異體寫法）\"}. Let's all sing together / 大家一起唱歌吧 aligns with the invitation. Semantic agreement about everyone does not resolve source reading, gemination or exact spelling, and does not approve Master 待審：everyone."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "皆んなで歌いましょう uses みんな in the example while source kana and romaji are みな/mina. Preserve all original/draft values and defer; Master 皆/みな also retains an unverified Chinese placeholder."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: みんなで うたいましょう。 皆んなで歌いましょう uses みんな in the example while source kana and romaji are みな/mina. Preserve all original/draft values and defer; Master 皆/みな also retains an unverified Chinese placeholder."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Let's all sing together / 大家一起唱歌吧 aligns with the invitation. Semantic agreement about everyone does not resolve source reading, gemination or exact spelling, and does not approve Master 待審：everyone."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Let's all sing together / 大家一起唱歌吧 aligns with the invitation. Semantic agreement about everyone does not resolve source reading, gemination or exact spelling, and does not approve Master 待審：everyone."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "皆んなで歌いましょう uses みんな in the example while source kana and romaji are みな/mina. Preserve all original/draft values and defer; Master 皆/みな also retains an unverified Chinese placeholder. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%9A%86-456655",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected 皆 entry distinguishes みな and its nasal-added form みんな. Exact source 皆んな/みな versus example みんな still requires written-reading adjudication rather than silently collapsing the two."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V001100 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 皆んなで歌いましょう uses みんな in the example while source kana and romaji are みな/mina. Preserve all original/draft values and defer; Master 皆/みな also retains an unverified Chinese placeholder. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ]
  },
  {
    "selectionId": "V170S005D000154",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 250,
      "selectionId": "V170S005D000154",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1202270",
      "sourceEntryId": "1202270",
      "japanese": "画",
      "kana": "え",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "画",
        "correctedKana": "",
        "romaji": "e",
        "baseForm": "画",
        "meanings": {
          "en": "picture; drawing",
          "zh-TW": "圖畫；繪畫"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "子供が画を描きました。",
        "coreExampleKana": "こどもが えを かきました。",
        "coreExampleTranslations": {
          "en": "A child drew a picture.",
          "zh-TW": "小孩畫了一幅畫。"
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
      "sourceRef": "Source005:1202270",
      "sourceEntryId": "1202270",
      "japanese": "画",
      "kana": "え",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000154",
      "sourceId": "N4-SRC-005",
      "entryId": "1202270",
      "japanese": "画",
      "kana": "え",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000154",
      "romaji": "e",
      "baseForm": "画",
      "canonicalHeadword": "画",
      "meanings": {
        "en": "picture; drawing",
        "zh-TW": "圖畫；繪畫"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "子供が画を描きました。",
      "coreExampleKana": "こどもが えを かきました。",
      "coreExampleTranslations": {
        "en": "A child drew a picture.",
        "zh-TW": "小孩畫了一幅畫。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "画",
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
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000321"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "絵／画 explicitly attests え for a picture/drawing. This selected sense overlaps Master 絵; it is separate from the かく character-stroke reading of the same source character in this batch. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "絵／画 explicitly attests え for a picture/drawing. This selected sense overlaps Master 絵; it is separate from the かく character-stroke reading of the same source character in this batch."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "e compared with source え. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "子供が画を描きました selects a child drawing a picture under source え. Preserve the exact source character and reading rather than automatically mapping every 画 to が or かく. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"picture; drawing\",\"zh-TW\":\"圖畫；繪畫\"}. A child drew a picture / 小孩畫了一幅畫 aligns with the drawing event. Japanese leaves number contextual; a/一幅 does not establish a unique picture inventory."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "子供が画を描きました selects a child drawing a picture under source え. Preserve the exact source character and reading rather than automatically mapping every 画 to が or かく."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: こどもが えを かきました。 子供が画を描きました selects a child drawing a picture under source え. Preserve the exact source character and reading rather than automatically mapping every 画 to が or かく."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "A child drew a picture / 小孩畫了一幅畫 aligns with the drawing event. Japanese leaves number contextual; a/一幅 does not establish a unique picture inventory."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "A child drew a picture / 小孩畫了一幅畫 aligns with the drawing event. Japanese leaves number contextual; a/一幅 does not establish a unique picture inventory."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "子供が画を描きました selects a child drawing a picture under source え. Preserve the exact source character and reading rather than automatically mapping every 画 to が or かく. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%B5%B5-442803",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "絵／画 explicitly attests え for a picture/drawing. This selected sense overlaps Master 絵; it is separate from the かく character-stroke reading of the same source character in this batch."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "7667d7030a2c987deca6c1081efceae4a38af736",
        "summary": "Current V000321 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 子供が画を描きました selects a child drawing a picture under source え. Preserve the exact source character and reading rather than automatically mapping every 画 to が or かく. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  }
];
