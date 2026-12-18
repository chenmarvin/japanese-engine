'use strict';
// Batch-16 GPT-6 AI recommendations only; all sources and editorial decisions remain pending.
module.exports =[
  {
    "selectionId": "V170S005D000280",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 376,
      "selectionId": "V170S005D000280",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1259140",
      "sourceEntryId": "1259140",
      "japanese": "視える",
      "kana": "みえる",
      "sourcePosEvidence": [
        "v1",
        "vi"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "視える",
        "correctedKana": "",
        "romaji": "mieru",
        "baseForm": "視える",
        "meanings": {
          "en": "to be visible",
          "zh-TW": "看得見"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "山が遠くに視える日があります。",
        "coreExampleKana": "やまが とおくに みえる ひが あります。",
        "coreExampleTranslations": {
          "en": "Some days the mountain is visible in the distance.",
          "zh-TW": "有些日子可以從遠處看見山。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1259140",
      "sourceEntryId": "1259140",
      "japanese": "視える",
      "kana": "みえる",
      "sourcePosEvidence": [
        "v1",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000280",
      "sourceId": "N4-SRC-005",
      "entryId": "1259140",
      "japanese": "視える",
      "kana": "みえる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v1",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000280",
      "romaji": "mieru",
      "baseForm": "視える",
      "canonicalHeadword": "視える",
      "meanings": {
        "en": "to be visible",
        "zh-TW": "看得見"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "山が遠くに視える日があります。",
      "coreExampleKana": "やまが とおくに みえる ひが あります。",
      "coreExampleTranslations": {
        "en": "Some days the mountain is visible in the distance.",
        "zh-TW": "有些日子可以從遠處看見山。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "視える",
      "kana": "みえる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001095"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001095",
        "japanese": "見える",
        "kana": "みえる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "待審：be visible",
          "en": "be visible"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001095"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001095",
          "locale": "zh-TW",
          "value": "待審：be visible",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "Inspected JapanDict JMdict-derived entry 1259140 treats 視える as an sK search-only form of 見える/みえる. The selected visibility sense matches Master 見える V001095; its Chinese 待審 placeholder remains unverified. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "coreExampleTranslations": {
        "en": "Some days the mountain is visible in the distance.",
        "zh-TW": "有些日子能看見遠處的山。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected JapanDict JMdict-derived entry 1259140 treats 視える as an sK search-only form of 見える/みえる. The selected visibility sense matches Master 見える V001095; its Chinese 待審 placeholder remains unverified."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "mieru compared with source みえる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "山が遠くに視える日があります selects intransitive visibility, not honorific arrival or a newly generated potential. やま/とおくに/みえる/ひ/あります align throughout; original glyph and raw v1/vi are preserved. Raw v1/vi evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to be visible\",\"zh-TW\":\"看得見\"}. English correctly locates the mountain in the distance. Current Chinese 從遠處 instead places the viewing origin far away; propose 有些日子能看見遠處的山。 Both headword glosses select visibility; subject and plurality remain contextual."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "山が遠くに視える日があります selects intransitive visibility, not honorific arrival or a newly generated potential. やま/とおくに/みえる/ひ/あります align throughout; original glyph and raw v1/vi are preserved."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: やまが とおくに みえる ひが あります。 山が遠くに視える日があります selects intransitive visibility, not honorific arrival or a newly generated potential. やま/とおくに/みえる/ひ/あります align throughout; original glyph and raw v1/vi are preserved."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English correctly locates the mountain in the distance. Current Chinese 從遠處 instead places the viewing origin far away; propose 有些日子能看見遠處的山。 Both headword glosses select visibility; subject and plurality remain contextual."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English correctly locates the mountain in the distance. Current Chinese 從遠處 instead places the viewing origin far away; propose 有些日子能看見遠處的山。 Both headword glosses select visibility; subject and plurality remain contextual."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "山が遠くに視える日があります selects intransitive visibility, not honorific arrival or a newly generated potential. やま/とおくに/みえる/ひ/あります align throughout; original glyph and raw v1/vi are preserved. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/視える",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected JapanDict JMdict-derived entry 1259140 treats 視える as an sK search-only form of 見える/みえる. The selected visibility sense matches Master 見える V001095; its Chinese 待審 placeholder remains unverified."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V001095 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK is lookup-only display guidance, not source invalidity, editorial approval or a claim that all independently attested uses are forbidden."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 山が遠くに視える日があります selects intransitive visibility, not honorific arrival or a newly generated potential. やま/とおくに/みえる/ひ/あります align throughout; original glyph and raw v1/vi are preserved. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment.",
      "Existing Master locale placeholders do not establish complete bilingual equivalence."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1259140",
      "sourceForm": "視える",
      "sourceKana": "みえる",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/視える",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000281",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 377,
      "selectionId": "V170S005D000281",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1259290",
      "sourceEntryId": "1259290",
      "japanese": "観る",
      "kana": "みる",
      "sourcePosEvidence": [
        "aux-v",
        "v1",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "観る",
        "correctedKana": "",
        "romaji": "miru",
        "baseForm": "観る",
        "meanings": {
          "en": "to watch; view",
          "zh-TW": "觀看；觀賞"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "映画を観るのが好きです。",
        "coreExampleKana": "えいがを みるのが すきです。",
        "coreExampleTranslations": {
          "en": "I like watching films.",
          "zh-TW": "我喜歡看電影。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1259290",
      "sourceEntryId": "1259290",
      "japanese": "観る",
      "kana": "みる",
      "sourcePosEvidence": [
        "aux-v",
        "v1",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000281",
      "sourceId": "N4-SRC-005",
      "entryId": "1259290",
      "japanese": "観る",
      "kana": "みる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "aux-v",
        "v1",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000281",
      "romaji": "miru",
      "baseForm": "観る",
      "canonicalHeadword": "観る",
      "meanings": {
        "en": "to watch; view",
        "zh-TW": "觀看；觀賞"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "映画を観るのが好きです。",
      "coreExampleKana": "えいがを みるのが すきです。",
      "coreExampleTranslations": {
        "en": "I like watching films.",
        "zh-TW": "我喜歡看電影。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "観る",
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
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000002"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "見る/みる entry explicitly includes 観る and viewing films. Selected watching sense overlaps Master 見る V000002; this additional spelling slot is not separate merely because specialized written distinctions exist. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "見る/みる entry explicitly includes 観る and viewing films. Selected watching sense overlaps Master 見る V000002; this additional spelling slot is not separate merely because specialized written distinctions exist."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "miru compared with source みる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "映画を観るのが好きです and えいがをみるのがすきです select transitive film watching before のが好き. Raw aux-v evidence remains but this sentence does not illustrate てみる trying or an auxiliary. Raw aux-v/v1/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to watch; view\",\"zh-TW\":\"觀看；觀賞\"}. Watch/view and 觀看/觀賞 align; both translations correctly express liking films. English films is generic plural; Chinese 電影 is number-neutral and I is inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "映画を観るのが好きです and えいがをみるのがすきです select transitive film watching before のが好き. Raw aux-v evidence remains but this sentence does not illustrate てみる trying or an auxiliary."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: えいがを みるのが すきです。 映画を観るのが好きです and えいがをみるのがすきです select transitive film watching before のが好き. Raw aux-v evidence remains but this sentence does not illustrate てみる trying or an auxiliary."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Watch/view and 觀看/觀賞 align; both translations correctly express liking films. English films is generic plural; Chinese 電影 is number-neutral and I is inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Watch/view and 觀看/觀賞 align; both translations correctly express liking films. English films is generic plural; Chinese 電影 is number-neutral and I is inferred."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "映画を観るのが好きです and えいがをみるのがすきです select transitive film watching before のが好き. Raw aux-v evidence remains but this sentence does not illustrate てみる trying or an auxiliary. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/見る-640426",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "見る/みる entry explicitly includes 観る and viewing films. Selected watching sense overlaps Master 見る V000002; this additional spelling slot is not separate merely because specialized written distinctions exist."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000002 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 映画を観るのが好きです and えいがをみるのがすきです select transitive film watching before のが好き. Raw aux-v evidence remains but this sentence does not illustrate てみる trying or an auxiliary. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000282",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 378,
      "selectionId": "V170S005D000282",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1260490",
      "sourceEntryId": "1260490",
      "japanese": "鍵",
      "kana": "かぎ",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "鍵",
        "correctedKana": "",
        "romaji": "kagi",
        "baseForm": "鍵",
        "meanings": {
          "en": "key; lock",
          "zh-TW": "鑰匙；鎖"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "家の鍵を忘れました。",
        "coreExampleKana": "いえの かぎを わすれました。",
        "coreExampleTranslations": {
          "en": "I forgot my house key.",
          "zh-TW": "我忘了家裡的鑰匙。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1260490",
      "sourceEntryId": "1260490",
      "japanese": "鍵",
      "kana": "かぎ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000282",
      "sourceId": "N4-SRC-005",
      "entryId": "1260490",
      "japanese": "鍵",
      "kana": "かぎ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000282",
      "romaji": "kagi",
      "baseForm": "鍵",
      "canonicalHeadword": "鍵",
      "meanings": {
        "en": "key; lock",
        "zh-TW": "鑰匙；鎖"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "家の鍵を忘れました。",
      "coreExampleKana": "いえの かぎを わすれました。",
      "coreExampleTranslations": {
        "en": "I forgot my house key.",
        "zh-TW": "我忘了家裡的鑰匙。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "鍵",
      "kana": "かぎ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000537"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000537",
        "japanese": "かぎ",
        "kana": "かぎ",
        "pos": "N",
        "meanings": {
          "zh-TW": "鑰匙",
          "en": "key"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000537"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "鍵/かぎ dictionary includes both a key and a lock; current forget-house-key example selects the key sense of Master かぎ V000537. Do not claim the broader lock sense is illustrated or every 鍵 meaning duplicates that Master. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "鍵/かぎ dictionary includes both a key and a lock; current forget-house-key example selects the key sense of Master かぎ V000537. Do not claim the broader lock sense is illustrated or every 鍵 meaning duplicates that Master."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kagi compared with source かぎ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "家の鍵を忘れました and いえのかぎをわすれました use a key as object of forgetting. Source noun and kanji are retained; modern kanji display is not an additional lexical identity. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"key; lock\",\"zh-TW\":\"鑰匙；鎖\"}. Key/lock and 鑰匙/鎖 gloss breadth is dictionary-supported; both translations select house key. My is an ordinary omitted-possessor inference, not explicit Japanese evidence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "家の鍵を忘れました and いえのかぎをわすれました use a key as object of forgetting. Source noun and kanji are retained; modern kanji display is not an additional lexical identity."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いえの かぎを わすれました。 家の鍵を忘れました and いえのかぎをわすれました use a key as object of forgetting. Source noun and kanji are retained; modern kanji display is not an additional lexical identity."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Key/lock and 鑰匙/鎖 gloss breadth is dictionary-supported; both translations select house key. My is an ordinary omitted-possessor inference, not explicit Japanese evidence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Key/lock and 鑰匙/鎖 gloss breadth is dictionary-supported; both translations select house key. My is an ordinary omitted-possessor inference, not explicit Japanese evidence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "家の鍵を忘れました and いえのかぎをわすれました use a key as object of forgetting. Source noun and kanji are retained; modern kanji display is not an additional lexical identity. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/鍵-43448",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "鍵/かぎ dictionary includes both a key and a lock; current forget-house-key example selects the key sense of Master かぎ V000537. Do not claim the broader lock sense is illustrated or every 鍵 meaning duplicates that Master."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000537 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 家の鍵を忘れました and いえのかぎをわすれました use a key as object of forgetting. Source noun and kanji are retained; modern kanji display is not an additional lexical identity. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000283",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 379,
      "selectionId": "V170S005D000283",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1260720",
      "sourceEntryId": "1260720",
      "japanese": "元氣",
      "kana": "げんき",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "元氣",
        "correctedKana": "",
        "romaji": "genki",
        "baseForm": "元氣",
        "meanings": {
          "en": "healthy; energetic",
          "zh-TW": "健康；有精神"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "祖父は今日も元氣です。",
        "coreExampleKana": "そふは きょうも げんきです。",
        "coreExampleTranslations": {
          "en": "My grandfather is energetic today too.",
          "zh-TW": "祖父今天也很有精神。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1260720",
      "sourceEntryId": "1260720",
      "japanese": "元氣",
      "kana": "げんき",
      "sourcePosEvidence": [
        "adj-na",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000283",
      "sourceId": "N4-SRC-005",
      "entryId": "1260720",
      "japanese": "元氣",
      "kana": "げんき",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-na",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000283",
      "romaji": "genki",
      "baseForm": "元氣",
      "canonicalHeadword": "元氣",
      "meanings": {
        "en": "healthy; energetic",
        "zh-TW": "健康；有精神"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "祖父は今日も元氣です。",
      "coreExampleKana": "そふは きょうも げんきです。",
      "coreExampleTranslations": {
        "en": "My grandfather is energetic today too.",
        "zh-TW": "祖父今天也很有精神。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "元氣",
      "kana": "げんき",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000067"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000067",
        "japanese": "元気",
        "kana": "げんき",
        "pos": "A-na",
        "meanings": {
          "zh-TW": "有精神的；健康的",
          "en": "healthy; energetic; well"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000067"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "元気 denotes vitality/healthy state; inspected JapanDict mirror explicitly includes 元氣 search-only spelling. Selected energetic-grandfather sense matches Master 元気 V000067; no new identity follows from old 氣. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "元気 denotes vitality/healthy state; inspected JapanDict mirror explicitly includes 元氣 search-only spelling. Selected energetic-grandfather sense matches Master 元気 V000067; no new identity follows from old 氣."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "genki compared with source げんき. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "祖父は今日も元氣です and そふはきょうもげんきです select adjectival-noun predication, retaining raw adj-na/n. 今日 is contextual きょう; source glyph is preserved. Raw adj-na/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"healthy; energetic\",\"zh-TW\":\"健康；有精神\"}. Healthy/energetic and 健康/有精神 align. Both translations preserve grandfather/today/also, with English my an inferred possessive. No diagnosis or additional health fact is asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "祖父は今日も元氣です and そふはきょうもげんきです select adjectival-noun predication, retaining raw adj-na/n. 今日 is contextual きょう; source glyph is preserved."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: そふは きょうも げんきです。 祖父は今日も元氣です and そふはきょうもげんきです select adjectival-noun predication, retaining raw adj-na/n. 今日 is contextual きょう; source glyph is preserved."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Healthy/energetic and 健康/有精神 align. Both translations preserve grandfather/today/also, with English my an inferred possessive. No diagnosis or additional health fact is asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Healthy/energetic and 健康/有精神 align. Both translations preserve grandfather/today/also, with English my an inferred possessive. No diagnosis or additional health fact is asserted."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "祖父は今日も元氣です and そふはきょうもげんきです select adjectival-noun predication, retaining raw adj-na/n. 今日 is contextual きょう; source glyph is preserved. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/元気-491619",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "元気 denotes vitality/healthy state; inspected JapanDict mirror explicitly includes 元氣 search-only spelling. Selected energetic-grandfather sense matches Master 元気 V000067; no new identity follows from old 氣."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/元氣",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Exact source variant and corresponding modern headword are listed with sK search-only metadata on this JMdict-derived mirror."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000067 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK is lookup-only display guidance, not source invalidity, editorial approval or a claim that all independently attested uses are forbidden."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 祖父は今日も元氣です and そふはきょうもげんきです select adjectival-noun predication, retaining raw adj-na/n. 今日 is contextual きょう; source glyph is preserved. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1260720",
      "sourceForm": "元氣",
      "sourceKana": "げんき",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/元氣",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000284",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 380,
      "selectionId": "V170S005D000284",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1262530",
      "sourceEntryId": "1262530",
      "japanese": "酷しい",
      "kana": "きびしい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "酷しい",
        "correctedKana": "",
        "romaji": "kibishii",
        "baseForm": "酷しい",
        "meanings": {
          "en": "strict; severe",
          "zh-TW": "嚴格的；嚴峻的"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "冬の寒さは酷しいです。",
        "coreExampleKana": "ふゆの さむさは きびしいです。",
        "coreExampleTranslations": {
          "en": "The winter cold is severe.",
          "zh-TW": "冬天的寒冷十分嚴峻。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1262530",
      "sourceEntryId": "1262530",
      "japanese": "酷しい",
      "kana": "きびしい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000284",
      "sourceId": "N4-SRC-005",
      "entryId": "1262530",
      "japanese": "酷しい",
      "kana": "きびしい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000284",
      "romaji": "kibishii",
      "baseForm": "酷しい",
      "canonicalHeadword": "酷しい",
      "meanings": {
        "en": "strict; severe",
        "zh-TW": "嚴格的；嚴峻的"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "冬の寒さは酷しいです。",
      "coreExampleKana": "ふゆの さむさは きびしいです。",
      "coreExampleTranslations": {
        "en": "The winter cold is severe.",
        "zh-TW": "冬天的寒冷十分嚴峻。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "酷しい",
      "kana": "きびしい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000751"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000751",
        "japanese": "厳しい",
        "kana": "きびしい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "嚴格；嚴厲",
          "en": "strict; severe"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000751"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "厳しい/きびしい entry explicitly includes 酷しい and severe weather/cold. Selected severity overlaps Master 厳しい V000751; variant written emphasis and other senses require editorial scope, not a new generic slot. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "厳しい/きびしい entry explicitly includes 酷しい and severe weather/cold. Selected severity overlaps Master 厳しい V000751; variant written emphasis and other senses require editorial scope, not a new generic slot."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kibishii compared with source きびしい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "冬の寒さは酷しいです and ふゆのさむさはきびしいです select severe cold with adj-i predicate. The strict-person sense is not the example's selection. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"strict; severe\",\"zh-TW\":\"嚴格的；嚴峻的\"}. English severe preserves degree. Chinese 十分嚴峻 is understandable but collocationally less natural for cold than 嚴寒 wording; record this AI style limitation without certifying it as a dictionary translation."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "冬の寒さは酷しいです and ふゆのさむさはきびしいです select severe cold with adj-i predicate. The strict-person sense is not the example's selection."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ふゆの さむさは きびしいです。 冬の寒さは酷しいです and ふゆのさむさはきびしいです select severe cold with adj-i predicate. The strict-person sense is not the example's selection."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English severe preserves degree. Chinese 十分嚴峻 is understandable but collocationally less natural for cold than 嚴寒 wording; record this AI style limitation without certifying it as a dictionary translation."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English severe preserves degree. Chinese 十分嚴峻 is understandable but collocationally less natural for cold than 嚴寒 wording; record this AI style limitation without certifying it as a dictionary translation."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "冬の寒さは酷しいです and ふゆのさむさはきびしいです select severe cold with adj-i predicate. The strict-person sense is not the example's selection. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/厳しい-475410",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "厳しい/きびしい entry explicitly includes 酷しい and severe weather/cold. Selected severity overlaps Master 厳しい V000751; variant written emphasis and other senses require editorial scope, not a new generic slot."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000751 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 冬の寒さは酷しいです and ふゆのさむさはきびしいです select severe cold with adj-i predicate. The strict-person sense is not the example's selection. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000285",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 381,
      "selectionId": "V170S005D000285",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1263400",
      "sourceEntryId": "1263400",
      "japanese": "玄關",
      "kana": "げんかん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "玄關",
        "correctedKana": "",
        "romaji": "genkan",
        "baseForm": "玄關",
        "meanings": {
          "en": "entrance hall",
          "zh-TW": "玄關；門廳"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "玄關で靴を脱ぎます。",
        "coreExampleKana": "げんかんで くつを ぬぎます。",
        "coreExampleTranslations": {
          "en": "I take off my shoes at the entrance.",
          "zh-TW": "我在玄關脫鞋。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1263400",
      "sourceEntryId": "1263400",
      "japanese": "玄關",
      "kana": "げんかん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000285",
      "sourceId": "N4-SRC-005",
      "entryId": "1263400",
      "japanese": "玄關",
      "kana": "げんかん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000285",
      "romaji": "genkan",
      "baseForm": "玄關",
      "canonicalHeadword": "玄關",
      "meanings": {
        "en": "entrance hall",
        "zh-TW": "玄關；門廳"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "玄關で靴を脱ぎます。",
      "coreExampleKana": "げんかんで くつを ぬぎます。",
      "coreExampleTranslations": {
        "en": "I take off my shoes at the entrance.",
        "zh-TW": "我在玄關脫鞋。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "玄關",
      "kana": "げんかん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000238"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000238",
        "japanese": "玄関",
        "kana": "げんかん",
        "pos": "N",
        "meanings": {
          "zh-TW": "玄關；入口處",
          "en": "entryway; entrance hall"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000238"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "玄関 denotes entrance/entryway; inspected mirror includes exact 玄關 spelling with sK metadata. Selected shoe-removal entryway matches Master 玄関 V000238, without replacing historical glyph evidence. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "玄関 denotes entrance/entryway; inspected mirror includes exact 玄關 spelling with sK metadata. Selected shoe-removal entryway matches Master 玄関 V000238, without replacing historical glyph evidence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "genkan compared with source げんかん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "玄關で靴を脱ぎます and げんかんでくつをぬぎます align with taking shoes off at an entrance. Raw noun remains; no obsolete-only usage claim follows from the old glyph. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"entrance hall\",\"zh-TW\":\"玄關；門廳\"}. Entrance hall/玄關門廳 glosses and translations align. I/my in English and 我 in Chinese supply the omitted subject/possessor; the Japanese can express a routine or future act."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "玄關で靴を脱ぎます and げんかんでくつをぬぎます align with taking shoes off at an entrance. Raw noun remains; no obsolete-only usage claim follows from the old glyph."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: げんかんで くつを ぬぎます。 玄關で靴を脱ぎます and げんかんでくつをぬぎます align with taking shoes off at an entrance. Raw noun remains; no obsolete-only usage claim follows from the old glyph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Entrance hall/玄關門廳 glosses and translations align. I/my in English and 我 in Chinese supply the omitted subject/possessor; the Japanese can express a routine or future act."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Entrance hall/玄關門廳 glosses and translations align. I/my in English and 我 in Chinese supply the omitted subject/possessor; the Japanese can express a routine or future act."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "玄關で靴を脱ぎます and げんかんでくつをぬぎます align with taking shoes off at an entrance. Raw noun remains; no obsolete-only usage claim follows from the old glyph. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/玄関-60356",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "玄関 denotes entrance/entryway; inspected mirror includes exact 玄關 spelling with sK metadata. Selected shoe-removal entryway matches Master 玄関 V000238, without replacing historical glyph evidence."
      },
      {
        "type": "DICTIONARY",
        "url": "https://www.japandict.com/玄關",
        "dictionary": "JapanDict / JMdict-derived",
        "verifiedOn": "2026-10-24",
        "summary": "Exact source variant and corresponding modern headword are listed with sK search-only metadata on this JMdict-derived mirror."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000238 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "DICTIONARY_DOCUMENTATION",
        "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
        "dictionary": "EDRDG JMdict tag documentation",
        "verifiedOn": "2026-10-24",
        "summary": "sK is lookup-only display guidance, not source invalidity, editorial approval or a claim that all independently attested uses are forbidden."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 玄關で靴を脱ぎます and げんかんでくつをぬぎます align with taking shoes off at an entrance. Raw noun remains; no obsolete-only usage claim follows from the old glyph. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "headwordDisplayEvidence": {
      "dictionary": "JMdict",
      "sourceEntryId": "1263400",
      "sourceForm": "玄關",
      "sourceKana": "げんかん",
      "tag": "sK",
      "status": "SEARCH_ONLY_KANJI_FORM",
      "regularDisplayRecommended": false,
      "adjudicated": false,
      "entryUrl": "https://www.japandict.com/玄關",
      "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
    }
  },
  {
    "selectionId": "V170S005D000286",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 382,
      "selectionId": "V170S005D000286",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1264540",
      "sourceEntryId": "1264540",
      "japanese": "詞",
      "kana": "ことば",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "詞",
        "correctedKana": "",
        "romaji": "kotoba",
        "baseForm": "詞",
        "meanings": {
          "en": "word; expression (unusual spelling)",
          "zh-TW": "詞語（罕見寫法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "歌詞をノートに書きました。",
        "coreExampleKana": "かしを ノートに かきました。",
        "coreExampleTranslations": {
          "en": "I wrote the song lyrics in my notebook.",
          "zh-TW": "我把歌詞寫在筆記本裡。"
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
      "sourceRef": "Source005:1264540",
      "sourceEntryId": "1264540",
      "japanese": "詞",
      "kana": "ことば",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000286",
      "sourceId": "N4-SRC-005",
      "entryId": "1264540",
      "japanese": "詞",
      "kana": "ことば",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000286",
      "romaji": "kotoba",
      "baseForm": "詞",
      "canonicalHeadword": "詞",
      "meanings": {
        "en": "word; expression (unusual spelling)",
        "zh-TW": "詞語（罕見寫法）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
      "coreExampleJapanese": "歌詞をノートに書きました。",
      "coreExampleKana": "かしを ノートに かきました。",
      "coreExampleTranslations": {
        "en": "I wrote the song lyrics in my notebook.",
        "zh-TW": "我把歌詞寫在筆記本裡。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT",
        "HEADWORD_SURFACE_REQUIRES_INSPECTION"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "詞",
      "kana": "ことば",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000355"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000355",
        "japanese": "言葉",
        "kana": "ことば",
        "pos": "N",
        "meanings": {
          "zh-TW": "詞語；話語",
          "en": "word; language"
        }
      }
    ],
    "masterComparison": {
      "relationship": "AMBIGUOUS_SOURCE_SENSE",
      "masterIds": [
        "V000355"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected 言葉/ことば entry explicitly includes 詞 and generic expression as well as specialized literary spoken/prose portions. The generic draft overlaps Master 言葉 V000355, but selected literary/variant scope remains ambiguous and pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "ATTESTED_VARIANT_WITH_COMPOUND_ONLY_EXAMPLE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected 言葉/ことば entry explicitly includes 詞 and generic expression as well as specialized literary spoken/prose portions. The generic draft overlaps Master 言葉 V000355, but selected literary/variant scope remains ambiguous and pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kotoba compared with source ことば. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "詞 occurs only in 歌詞/かし, not standalone ことば. The full reading かしをノートにかきました coherently reads lyrics-writing, not a 詞/ことば example. Preserve both SOURCE_READING_CONFLICT and HEADWORD_SURFACE_REQUIRES_INSPECTION; do not label the attested source identity invalid. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"word; expression (unusual spelling)\",\"zh-TW\":\"詞語（罕見寫法）\"}. Both translations match the current lyrics sentence, but that meaning does not demonstrate the generic word/expression gloss or specialized ことば senses. Notebook ownership and I are translation inferences. A matching example and sense/curriculum/variant decision remain pending."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "詞 occurs only in 歌詞/かし, not standalone ことば. The full reading かしをノートにかきました coherently reads lyrics-writing, not a 詞/ことば example. Preserve both SOURCE_READING_CONFLICT and HEADWORD_SURFACE_REQUIRES_INSPECTION; do not label the attested source identity invalid."
      },
      "exampleKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: かしを ノートに かきました。 詞 occurs only in 歌詞/かし, not standalone ことば. The full reading かしをノートにかきました coherently reads lyrics-writing, not a 詞/ことば example. Preserve both SOURCE_READING_CONFLICT and HEADWORD_SURFACE_REQUIRES_INSPECTION; do not label the attested source identity invalid."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations match the current lyrics sentence, but that meaning does not demonstrate the generic word/expression gloss or specialized ことば senses. Notebook ownership and I are translation inferences. A matching example and sense/curriculum/variant decision remain pending."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations match the current lyrics sentence, but that meaning does not demonstrate the generic word/expression gloss or specialized ことば senses. Notebook ownership and I are translation inferences. A matching example and sense/curriculum/variant decision remain pending."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "詞 occurs only in 歌詞/かし, not standalone ことば. The full reading かしをノートにかきました coherently reads lyrics-writing, not a 詞/ことば example. Preserve both SOURCE_READING_CONFLICT and HEADWORD_SURFACE_REQUIRES_INSPECTION; do not label the attested source identity invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/言葉-490828",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected 言葉/ことば entry explicitly includes 詞 and generic expression as well as specialized literary spoken/prose portions. The generic draft overlaps Master 言葉 V000355, but selected literary/variant scope remains ambiguous and pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000355 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      },
      {
        "type": "PRIMARY_TEXT_TRANSCRIPTION",
        "url": "https://www.aozora.gr.jp/cards/000129/files/13201_17873.html",
        "title": "『新訳源氏物語』初版の序",
        "verifiedOn": "2026-10-25",
        "summary": "Inspected rendered Aozora text with explicit 詞/ことば in a standalone word-to-meaning context. Reported author/date/base editions are transcription metadata; printed editions were not inspected."
      },
      {
        "type": "PRIMARY_DOMAIN_ARTICLE",
        "url": "https://haiku.jp/tsukuru/2430/",
        "title": "俳句入門講座-1",
        "verifiedOn": "2026-10-25",
        "summary": "Inspected the association's 2017 haiku introduction with explicit 詞/ことば in a seasonal-word explanation. Original decomposed dakuten is preserved and NFC comparison is explicit; evidence is domain-specific, not a frequency/JLPT or current-draft approval."
      }
    ],
    "rationale": "GPT-6 AI recommendation: In the retained current draft, 詞 occurs only in 歌詞/かし, not standalone ことば. The full reading かしをノートにかきました coherently reads lyrics-writing, not a 詞/ことば example. Preserve both SOURCE_READING_CONFLICT and HEADWORD_SURFACE_REQUIRES_INSPECTION; do not label the attested source identity invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence. A 2026-10-25 scoped evidence supplement attests standalone 詞/ことば in a Mori digital transcription and a 2017 haiku-association context; these external occurrences do not repair the current draft or settle general curriculum/variant scope.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT, HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them.",
      "Two external explicit-reading occurrences are now inspected; independently review a matching current bilingual example and general curriculum/variant placement. Historical transcription and haiku-domain usage do not establish general modern frequency or original Source005 licensing."
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000303",
        "sourceSnapshot": {
          "slot": 399,
          "selectionId": "V170S005D000303",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1270910",
          "sourceEntryId": "1270910",
          "japanese": "語",
          "kana": "ご",
          "sourcePosEvidence": [
            "ctr",
            "n",
            "n-suf"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "語",
            "correctedKana": "",
            "romaji": "go",
            "baseForm": "語",
            "meanings": {
              "en": "word; language (suffix)",
              "zh-TW": "語；語言"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "日本語の語を調べます。",
            "coreExampleKana": "にほんごの ごを しらべます。",
            "coreExampleTranslations": {
              "en": "I look up a word in Japanese.",
              "zh-TW": "我查詢日語詞彙。"
            },
            "reviewerId": "",
            "reviewDate": "",
            "reviewEvidence": "",
            "exampleReviewEvidence": "",
            "draftReviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
            "reviewerApproved": false,
            "coreExampleReviewed": false
          },
          "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
          "eligibleForPromotion": false
        },
        "linguisticRisks": [],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "詞/ことば and 語/ご overlap word/expression semantics but have different current example adequacy, readings, registers and literary/noun/suffix scopes. Preserve both native snapshots and pending flags; no universal synonymy or slot decision.",
        "adjudicated": false
      }
    ],
    "expectedCompoundExampleEvidence": {
      "surfaceEvidence": {
        "valid": false,
        "kind": "COMPOUND_ONLY_REQUIRES_REVIEW"
      },
      "controlledCases": [
        {
          "headword": "詞",
          "kana": "ことば",
          "compound": "歌詞"
        }
      ],
      "exampleJapanese": "歌詞をノートに書きました。",
      "exampleKana": "かしを ノートに かきました。"
    },
    "lexicalContextEvidence": {
      "kind": "EXACT_FORM_READING_CONTEXT_ATTESTATIONS",
      "scope": "TWO_INSPECTED_CONTEXTS_NOT_CURRENT_DRAFT_EXAMPLE",
      "sourceEntryId": "1264540",
      "sourceForm": "詞",
      "sourceKana": "ことば",
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "inspectedOn": "2026-10-25",
      "evidenceAddedAgainstCommit": "c60eb200cf68e28ba5788a5d433f91b52d7c79e3",
      "contexts": [
        {
          "kind": "HISTORICAL_DIGITAL_TRANSCRIPTION",
          "sourceUrl": "https://www.aozora.gr.jp/cards/000129/files/13201_17873.html",
          "workTitle": "『新訳源氏物語』初版の序",
          "displayedAuthor": "森林太郎",
          "reportedDocumentDate": "1912-01",
          "quoteWithReading": "詞（ことば）から意に達する",
          "targetReadingOriginal": "ことば",
          "targetReadingNormalized": "ことば",
          "readingNormalization": "NFC",
          "transcriptionReportedBaseEdition": {
            "title": "源氏物語上巻　日本文学全集1",
            "publisher": "河出書房新社",
            "firstEditionDate": "1965-06-03",
            "reportedEditionDate": "1971-07-15",
            "reportedEdition": "24版"
          },
          "printedEditionInspected": false,
          "renderedTextInspected": true
        },
        {
          "kind": "CONTEMPORARY_DOMAIN_ARTICLE",
          "sourceUrl": "https://haiku.jp/tsukuru/2430/",
          "title": "俳句入門講座-1",
          "publisher": "日本伝統俳句協会",
          "reportedPublicationDate": "2017-10-02",
          "quoteWithReading": "四季の詞(ことば)",
          "targetReadingOriginal": "ことば",
          "targetReadingNormalized": "ことば",
          "readingNormalization": "NFC",
          "domain": "HAIKU_TERMINOLOGY",
          "renderedTextInspected": true
        }
      ],
      "originalSource005Licensing": "NOT_RECONSTRUCTED",
      "generalModernFrequency": "UNVERIFIED",
      "generalCurriculumApproved": false,
      "currentExampleEvidenceSupplied": false,
      "currentDraftChangeApplied": false,
      "sourcePreserved": true,
      "adjudicated": false,
      "rationale": "GPT-6 AI evidence supplement: two inspected contexts explicitly read standalone 詞 as ことば. The Aozora occurrence is a digital transcription with a reported 1912 text date, not inspected print; the 2017 association article is specifically about haiku terminology. They are not 歌詞 compounds, but neither repairs or approves the retained current example, establishes general modern frequency, licenses original Source005 senses or adjudicates Master 言葉/curriculum overlap."
    }
  },
  {
    "selectionId": "V170S005D000287",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 383,
      "selectionId": "V170S005D000287",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1264740",
      "sourceEntryId": "1264740",
      "japanese": "個",
      "kana": "こ",
      "sourcePosEvidence": [
        "ctr",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "個",
        "correctedKana": "",
        "romaji": "ko",
        "baseForm": "個",
        "meanings": {
          "en": "counter for small items",
          "zh-TW": "個（量詞）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "りんごを三個買いました。",
        "coreExampleKana": "りんごを さんこ かいました。",
        "coreExampleTranslations": {
          "en": "I bought three apples.",
          "zh-TW": "我買了三顆蘋果。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1264740",
      "sourceEntryId": "1264740",
      "japanese": "個",
      "kana": "こ",
      "sourcePosEvidence": [
        "ctr",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000287",
      "sourceId": "N4-SRC-005",
      "entryId": "1264740",
      "japanese": "個",
      "kana": "こ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "ctr",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000287",
      "romaji": "ko",
      "baseForm": "個",
      "canonicalHeadword": "個",
      "meanings": {
        "en": "counter for small items",
        "zh-TW": "個（量詞）"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "りんごを三個買いました。",
      "coreExampleKana": "りんごを さんこ かいました。",
      "coreExampleTranslations": {
        "en": "I bought three apples.",
        "zh-TW": "我買了三顆蘋果。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "個",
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
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000792"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "個/こ dictionary distinguishes an individual noun from a counter and explicitly illustrates counting apples. Selected counter differs from Master 子/こ V000792 child; counter teaching and curricular placement remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "個/こ dictionary distinguishes an individual noun from a counter and explicitly illustrates counting apples. Selected counter differs from Master 子/こ V000792 child; counter teaching and curricular placement remain pending."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ko compared with source こ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "りんごを三個買いました uses numeral-plus-counter 三個/さんこ. Complete りんごをさんこかいました aligns; this is no standalone 個 noun proof and supplies no universal numeral sound-change rule. Raw ctr/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"counter for small items\",\"zh-TW\":\"個（量詞）\"}. Counter-for-small-items glosses fit this apple context without claiming all 個 referents must be small. Both translations preserve exactly three apples and past purchase; I is inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "りんごを三個買いました uses numeral-plus-counter 三個/さんこ. Complete りんごをさんこかいました aligns; this is no standalone 個 noun proof and supplies no universal numeral sound-change rule."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: りんごを さんこ かいました。 りんごを三個買いました uses numeral-plus-counter 三個/さんこ. Complete りんごをさんこかいました aligns; this is no standalone 個 noun proof and supplies no universal numeral sound-change rule."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Counter-for-small-items glosses fit this apple context without claiming all 個 referents must be small. Both translations preserve exactly three apples and past purchase; I is inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Counter-for-small-items glosses fit this apple context without claiming all 個 referents must be small. Both translations preserve exactly three apples and past purchase; I is inferred."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "りんごを三個買いました uses numeral-plus-counter 三個/さんこ. Complete りんごをさんこかいました aligns; this is no standalone 個 noun proof and supplies no universal numeral sound-change rule. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/個-61197",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "個/こ dictionary distinguishes an individual noun from a counter and explicitly illustrates counting apples. Selected counter differs from Master 子/こ V000792 child; counter teaching and curricular placement remain pending."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000792 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: りんごを三個買いました uses numeral-plus-counter 三個/さんこ. Complete りんごをさんこかいました aligns; this is no standalone 個 noun proof and supplies no universal numeral sound-change rule. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "targetUsageEvidence": {
      "kind": "COUNTER_IN_NUMERAL_EXAMPLE",
      "sourceHeadword": "個",
      "sourceKana": "こ",
      "sourcePos": "ctr",
      "exampleJapaneseSegment": "三個",
      "exampleKanaSegment": "さんこ",
      "standaloneEvidenceClaimed": false,
      "adjudicated": false,
      "dictionaryUrl": "https://kotobank.jp/word/個-61197",
      "rationale": "Inspected 個 counter subentry explicitly illustrates apple counting. Current 三個/さんこ is bound numeral-plus-counter evidence, not standalone noun proof or a universal pronunciation/productivity rule."
    }
  },
  {
    "selectionId": "V170S005D000288",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 384,
      "selectionId": "V170S005D000288",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1265070",
      "sourceEntryId": "1265070",
      "japanese": "旧い",
      "kana": "ふるい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "旧い",
        "correctedKana": "",
        "romaji": "furui",
        "baseForm": "旧い",
        "meanings": {
          "en": "old (archaic spelling)",
          "zh-TW": "舊的；古老的"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "旧い写真を見つけました。",
        "coreExampleKana": "ふるい しゃしんを みつけました。",
        "coreExampleTranslations": {
          "en": "I found an old photograph.",
          "zh-TW": "我找到一張舊照片。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1265070",
      "sourceEntryId": "1265070",
      "japanese": "旧い",
      "kana": "ふるい",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000288",
      "sourceId": "N4-SRC-005",
      "entryId": "1265070",
      "japanese": "旧い",
      "kana": "ふるい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000288",
      "romaji": "furui",
      "baseForm": "旧い",
      "canonicalHeadword": "旧い",
      "meanings": {
        "en": "old (archaic spelling)",
        "zh-TW": "舊的；古老的"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "旧い写真を見つけました。",
      "coreExampleKana": "ふるい しゃしんを みつけました。",
      "coreExampleTranslations": {
        "en": "I found an old photograph.",
        "zh-TW": "我找到一張舊照片。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "旧い",
      "kana": "ふるい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000054"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000054",
        "japanese": "古い",
        "kana": "ふるい",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "舊的；老的",
          "en": "old"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000054"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "古い/ふるい lexical entry includes 旧い. Selected old-photograph sense matches Master 古い V000054; do not turn the draft archaic label into a universal invalidity/obsolescence conclusion. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "古い/ふるい lexical entry includes 旧い. Selected old-photograph sense matches Master 古い V000054; do not turn the draft archaic label into a universal invalidity/obsolescence conclusion."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "furui compared with source ふるい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "旧い写真を見つけました and ふるいしゃしんをみつけました use adjective modifying photograph and past discovery. Written-choice and register reconciliation remain editorial questions. Raw adj-i evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"old (archaic spelling)\",\"zh-TW\":\"舊的；古老的\"}. Old/舊古老 and old-photo translations agree. Chinese 一張 and English an choose a single photo although Japanese leaves count open; I is an omitted-subject inference."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "旧い写真を見つけました and ふるいしゃしんをみつけました use adjective modifying photograph and past discovery. Written-choice and register reconciliation remain editorial questions."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ふるい しゃしんを みつけました。 旧い写真を見つけました and ふるいしゃしんをみつけました use adjective modifying photograph and past discovery. Written-choice and register reconciliation remain editorial questions."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Old/舊古老 and old-photo translations agree. Chinese 一張 and English an choose a single photo although Japanese leaves count open; I is an omitted-subject inference."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Old/舊古老 and old-photo translations agree. Chinese 一張 and English an choose a single photo although Japanese leaves count open; I is an omitted-subject inference."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "旧い写真を見つけました and ふるいしゃしんをみつけました use adjective modifying photograph and past discovery. Written-choice and register reconciliation remain editorial questions. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/古い-621670",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "古い/ふるい lexical entry includes 旧い. Selected old-photograph sense matches Master 古い V000054; do not turn the draft archaic label into a universal invalidity/obsolescence conclusion."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000054 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 旧い写真を見つけました and ふるいしゃしんをみつけました use adjective modifying photograph and past discovery. Written-choice and register reconciliation remain editorial questions. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000289",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 385,
      "selectionId": "V170S005D000289",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1266440",
      "sourceEntryId": "1266440",
      "japanese": "喚ぶ",
      "kana": "よぶ",
      "sourcePosEvidence": [
        "v5b",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "喚ぶ",
        "correctedKana": "",
        "romaji": "yobu",
        "baseForm": "喚ぶ",
        "meanings": {
          "en": "to call; summon",
          "zh-TW": "呼喚；召喚"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "友達を喚ぶ声が聞こえました。",
        "coreExampleKana": "ともだちを よぶ こえが きこえました。",
        "coreExampleTranslations": {
          "en": "I heard someone calling a friend.",
          "zh-TW": "我聽到有人呼喚朋友。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1266440",
      "sourceEntryId": "1266440",
      "japanese": "喚ぶ",
      "kana": "よぶ",
      "sourcePosEvidence": [
        "v5b",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000289",
      "sourceId": "N4-SRC-005",
      "entryId": "1266440",
      "japanese": "喚ぶ",
      "kana": "よぶ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5b",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000289",
      "romaji": "yobu",
      "baseForm": "喚ぶ",
      "canonicalHeadword": "喚ぶ",
      "meanings": {
        "en": "to call; summon",
        "zh-TW": "呼喚；召喚"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "友達を喚ぶ声が聞こえました。",
      "coreExampleKana": "ともだちを よぶ こえが きこえました。",
      "coreExampleTranslations": {
        "en": "I heard someone calling a friend.",
        "zh-TW": "我聽到有人呼喚朋友。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "喚ぶ",
      "kana": "よぶ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000156"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000156",
        "japanese": "呼ぶ",
        "kana": "よぶ",
        "pos": "V1",
        "meanings": {
          "zh-TW": "叫；呼喚",
          "en": "call"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000156"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "呼ぶ/よぶ entry explicitly includes 喚ぶ and calling/summoning. Selected calling-a-friend voice overlaps Master 呼ぶ V000156; not every summon/invite/name sense is established by the current example. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "呼ぶ/よぶ entry explicitly includes 喚ぶ and calling/summoning. Selected calling-a-friend voice overlaps Master 呼ぶ V000156; not every summon/invite/name sense is established by the current example."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yobu compared with source よぶ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "友達を喚ぶ声が聞こえました and ともだちをよぶこえがきこえました distinguish calling voice from intransitive being-heard. The raw godan-b transitive source is preserved. Raw v5b/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to call; summon\",\"zh-TW\":\"呼喚；召喚\"}. Both translations naturally render hearing someone call a friend. I and someone are inferred participants; Japanese leaves caller and hearer implicit. Calling/summoning glosses retain broader dictionary scope."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "友達を喚ぶ声が聞こえました and ともだちをよぶこえがきこえました distinguish calling voice from intransitive being-heard. The raw godan-b transitive source is preserved."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ともだちを よぶ こえが きこえました。 友達を喚ぶ声が聞こえました and ともだちをよぶこえがきこえました distinguish calling voice from intransitive being-heard. The raw godan-b transitive source is preserved."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations naturally render hearing someone call a friend. I and someone are inferred participants; Japanese leaves caller and hearer implicit. Calling/summoning glosses retain broader dictionary scope."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations naturally render hearing someone call a friend. I and someone are inferred participants; Japanese leaves caller and hearer implicit. Calling/summoning glosses retain broader dictionary scope."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "友達を喚ぶ声が聞こえました and ともだちをよぶこえがきこえました distinguish calling voice from intransitive being-heard. The raw godan-b transitive source is preserved. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/呼ぶ-654878",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "呼ぶ/よぶ entry explicitly includes 喚ぶ and calling/summoning. Selected calling-a-friend voice overlaps Master 呼ぶ V000156; not every summon/invite/name sense is established by the current example."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000156 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 友達を喚ぶ声が聞こえました and ともだちをよぶこえがきこえました distinguish calling voice from intransitive being-heard. The raw godan-b transitive source is preserved. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000290",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 386,
      "selectionId": "V170S005D000290",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1266970",
      "sourceEntryId": "1266970",
      "japanese": "門",
      "kana": "と",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "門",
        "correctedKana": "もん",
        "romaji": "mon",
        "baseForm": "門",
        "meanings": {
          "en": "gate; door",
          "zh-TW": "門；門戶"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "大きな門を通りました。",
        "coreExampleKana": "おおきな もんを とおりました。",
        "coreExampleTranslations": {
          "en": "I passed through a large gate.",
          "zh-TW": "我穿過一座大門。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility. Provisional contextual reading amendment: Use the dictionary gate reading もん in this passage-through-a-gate example; preserve source と for separate contextual adjudication. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E9%96%80-143120 Independent editorial review remains pending.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1266970",
      "sourceEntryId": "1266970",
      "japanese": "門",
      "kana": "と",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000290",
      "sourceId": "N4-SRC-005",
      "entryId": "1266970",
      "japanese": "門",
      "kana": "と",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000290",
      "romaji": "mon",
      "baseForm": "門",
      "canonicalHeadword": "門",
      "meanings": {
        "en": "gate; door",
        "zh-TW": "門；門戶"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility. Provisional contextual reading amendment: Use the dictionary gate reading もん in this passage-through-a-gate example; preserve source と for separate contextual adjudication. Dictionary evidence (2026-10-19): https://kotobank.jp/word/%E9%96%80-143120 Independent editorial review remains pending.",
      "coreExampleJapanese": "大きな門を通りました。",
      "coreExampleKana": "おおきな もんを とおりました。",
      "coreExampleTranslations": {
        "en": "I passed through a large gate.",
        "zh-TW": "我穿過一座大門。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": "もん"
    },
    "expectedCollision": {
      "headword": "門",
      "kana": "もん",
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
      "rationale": "門/もん dictionary explicitly denotes an exterior gate. Preserve original source と and pre-existing contextual もん; current effective reading has no Master match, while original と is related to Master 戸 V000430 door/sliding door. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "門/もん dictionary explicitly denotes an exterior gate. Preserve original source と and pre-existing contextual もん; current effective reading has no Master match, while original と is related to Master 戸 V000430 door/sliding door."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_EXISTING_DRAFT_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "mon follows pre-existing contextual もん, not original と. No new reading amendment is applied and source-reading conflict remains pending."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "大きな門を通りました and おおきなもんをとおりました align to passing through a large gate. Romaji mon reflects the existing amendment, not a new source correction. SOURCE_READING_CONFLICT remains; と/name/older contextual evidence needs adjudication. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"gate; door\",\"zh-TW\":\"門；門戶\"}. Gate/door and 門/門戶 are broad glosses; current translations select large gate and preserve past passage. Chinese 一座 and English a add contextual count, not extra source evidence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "大きな門を通りました and おおきなもんをとおりました align to passing through a large gate. Romaji mon reflects the existing amendment, not a new source correction. SOURCE_READING_CONFLICT remains; と/name/older contextual evidence needs adjudication."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: おおきな もんを とおりました。 大きな門を通りました and おおきなもんをとおりました align to passing through a large gate. Romaji mon reflects the existing amendment, not a new source correction. SOURCE_READING_CONFLICT remains; と/name/older contextual evidence needs adjudication."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Gate/door and 門/門戶 are broad glosses; current translations select large gate and preserve past passage. Chinese 一座 and English a add contextual count, not extra source evidence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Gate/door and 門/門戶 are broad glosses; current translations select large gate and preserve past passage. Chinese 一座 and English a add contextual count, not extra source evidence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "大きな門を通りました and おおきなもんをとおりました align to passing through a large gate. Romaji mon reflects the existing amendment, not a new source correction. SOURCE_READING_CONFLICT remains; と/name/older contextual evidence needs adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/門-143120",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "門/もん dictionary explicitly denotes an exterior gate. Preserve original source と and pre-existing contextual もん; current effective reading has no Master match, while original と is related to Master 戸 V000430 door/sliding door."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current  identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 大きな門を通りました and おおきなもんをとおりました align to passing through a large gate. Romaji mon reflects the existing amendment, not a new source correction. SOURCE_READING_CONFLICT remains; と/name/older contextual evidence needs adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000430",
          "japanese": "戸",
          "kana": "と",
          "pos": "N",
          "meanings": {
            "zh-TW": "門；拉門",
            "en": "door; sliding door"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "ORIGINAL_SOURCE_KANA",
        "rationale": "Original と matches Master 戸 door/sliding door and is related to current gate/door meaning; current effective もん has no same-kana Master. Preserve source versus contextual reading scopes and pending separate-slot/source adjudication.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000291",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 387,
      "selectionId": "V170S005D000291",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1268060",
      "sourceEntryId": "1268060",
      "japanese": "五",
      "kana": "いつ",
      "sourcePosEvidence": [
        "num"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "五",
        "correctedKana": "",
        "romaji": "itsu",
        "baseForm": "五",
        "meanings": {
          "en": "five (archaic reading)",
          "zh-TW": "五（古語讀法）"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "五つのりんごを買いました。",
        "coreExampleKana": "いつつの りんごを かいました。",
        "coreExampleTranslations": {
          "en": "I bought five apples.",
          "zh-TW": "我買了五顆蘋果。"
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
      "sourceRef": "Source005:1268060",
      "sourceEntryId": "1268060",
      "japanese": "五",
      "kana": "いつ",
      "sourcePosEvidence": [
        "num"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000291",
      "sourceId": "N4-SRC-005",
      "entryId": "1268060",
      "japanese": "五",
      "kana": "いつ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "num"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000291",
      "romaji": "itsu",
      "baseForm": "五",
      "canonicalHeadword": "五",
      "meanings": {
        "en": "five (archaic reading)",
        "zh-TW": "五（古語讀法）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
      "coreExampleJapanese": "五つのりんごを買いました。",
      "coreExampleKana": "いつつの りんごを かいました。",
      "coreExampleTranslations": {
        "en": "I bought five apples.",
        "zh-TW": "我買了五顆蘋果。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "五",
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
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000519"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected 五/いつ subentry attests spoken counting and use before nouns, so original いつ is not unattested or inherently restricted to 五つ. It differs from Master いつ V000519 when; related numeral Master 五/ご and 五つ/いつつ require separate curriculum linkage. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "five (native numeral; counting and compound uses depend on context)",
        "zh-TW": "五（和語數詞；數數與複合用法須按語境判定）"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "Inspected 五/いつ subentry attests spoken counting and use before nouns, so original いつ is not unattested or inherently restricted to 五つ. It differs from Master いつ V000519 when; related numeral Master 五/ご and 五つ/いつつ require separate curriculum linkage."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "itsu compared with source いつ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "Current 五つのりんごを買いました uses the complete lexeme 五つ/いつつ, not independently spoken 五/いつ. The complete kana いつつのりんごをかいました matches. Preserve SOURCE_READING_CONFLICT and original num; no source replacement, productive suffix rule or standalone-example approval is implied. Raw num evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"five (archaic reading)\",\"zh-TW\":\"五（古語讀法）\"}. Five-apples translations align with the current count. Propose a context-qualified native-numeral gloss instead of blanket archaic-reading wording; dictionary attestation and current example adequacy have separate scopes. All count/register/curriculum decisions remain pending."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "Current 五つのりんごを買いました uses the complete lexeme 五つ/いつつ, not independently spoken 五/いつ. The complete kana いつつのりんごをかいました matches. Preserve SOURCE_READING_CONFLICT and original num; no source replacement, productive suffix rule or standalone-example approval is implied."
      },
      "exampleKana": {
        "finding": "NUMERAL_LEXEME_CONTEXT_DEFERRED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いつつの りんごを かいました。 Current 五つのりんごを買いました uses the complete lexeme 五つ/いつつ, not independently spoken 五/いつ. The complete kana いつつのりんごをかいました matches. Preserve SOURCE_READING_CONFLICT and original num; no source replacement, productive suffix rule or standalone-example approval is implied."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Five-apples translations align with the current count. Propose a context-qualified native-numeral gloss instead of blanket archaic-reading wording; dictionary attestation and current example adequacy have separate scopes. All count/register/curriculum decisions remain pending."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Five-apples translations align with the current count. Propose a context-qualified native-numeral gloss instead of blanket archaic-reading wording; dictionary attestation and current example adequacy have separate scopes. All count/register/curriculum decisions remain pending."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Current 五つのりんごを買いました uses the complete lexeme 五つ/いつつ, not independently spoken 五/いつ. The complete kana いつつのりんごをかいました matches. Preserve SOURCE_READING_CONFLICT and original num; no source replacement, productive suffix rule or standalone-example approval is implied. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/五-429841",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected 五/いつ subentry attests spoken counting and use before nouns, so original いつ is not unattested or inherently restricted to 五つ. It differs from Master いつ V000519 when; related numeral Master 五/ご and 五つ/いつつ require separate curriculum linkage."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/五つ-434405",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "五つ/いつつ denotes five items, age five or historical time according to context; current apples example selects five items, not standalone spoken 五/いつ."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000519 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: Current 五つのりんごを買いました uses the complete lexeme 五つ/いつつ, not independently spoken 五/いつ. The complete kana いつつのりんごをかいました matches. Preserve SOURCE_READING_CONFLICT and original num; no source replacement, productive suffix rule or standalone-example approval is implied. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000556",
          "japanese": "五",
          "kana": "ご",
          "pos": "N",
          "meanings": {
            "zh-TW": "五",
            "en": "five"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 五/ご expresses related numeral five. Distinct reading does not create a separate curriculum identity automatically; inspected いつ counting/pre-noun usage is attested, with source-reading and teaching granularity pending.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      },
      {
        "masterSnapshot": {
          "id": "V000521",
          "japanese": "五つ",
          "kana": "いつつ",
          "pos": "N",
          "meanings": {
            "zh-TW": "五個",
            "en": "five things"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 五つ/いつつ expresses five items, the exact whole-word form in the current example. This is related numeral/lexeme evidence, not a current same-kana match to source いつ or independent standalone 五 example.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000292",
        "sourceSnapshot": {
          "slot": 388,
          "selectionId": "V170S005D000292",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1268070",
          "sourceEntryId": "1268070",
          "japanese": "５つ",
          "kana": "いつつ",
          "sourcePosEvidence": [
            "n",
            "num"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "５つ",
            "correctedKana": "",
            "romaji": "itsutsu",
            "baseForm": "５つ",
            "meanings": {
              "en": "five things",
              "zh-TW": "五個"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "みかんを５つください。",
            "coreExampleKana": "みかんを いつつ ください。",
            "coreExampleTranslations": {
              "en": "Please give me five mandarins.",
              "zh-TW": "請給我五顆橘子。"
            },
            "reviewerId": "",
            "reviewDate": "",
            "reviewEvidence": "",
            "exampleReviewEvidence": "",
            "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
            "reviewerApproved": false,
            "coreExampleReviewed": false
          },
          "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
          "eligibleForPromotion": false
        },
        "linguisticRisks": [],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "Current 五つ count form matches provisional ５つ/いつつ, but source 五/いつ has separately attested spoken-count/pre-noun usage. Keep current lexical boundary and provisional slot reconciliation distinct.",
        "adjudicated": false
      }
    ],
    "numeralLexemeEvidence": {
      "kind": "SOURCE_NUMERAL_IN_CURRENT_LEXEME",
      "scope": "CURRENT_DRAFT_EXAMPLE_ONLY",
      "sourceHeadword": "五",
      "sourceKana": "いつ",
      "sourcePos": "num",
      "exampleJapaneseSegment": "五つ",
      "exampleKanaSegment": "いつつ",
      "standaloneEvidenceClaimed": false,
      "canonicalReadingChangeApplied": false,
      "sourcePreserved": true,
      "adjudicated": false,
      "dictionaryUrl": "https://kotobank.jp/word/五-429841",
      "lexemeDictionaryUrl": "https://kotobank.jp/word/五つ-434405",
      "rationale": "The 五/いつ subentry independently attests spoken counting and pre-noun use. Current 五つ/いつつ is a separately attested whole lexeme; its example cannot be claimed as independent spoken 五/いつ. Preserve original num, current full kana and pending source-reading flag without invalidating いつ or introducing a productive suffix/reading rule."
    }
  },
  {
    "selectionId": "V170S005D000292",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 388,
      "selectionId": "V170S005D000292",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1268070",
      "sourceEntryId": "1268070",
      "japanese": "５つ",
      "kana": "いつつ",
      "sourcePosEvidence": [
        "n",
        "num"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "５つ",
        "correctedKana": "",
        "romaji": "itsutsu",
        "baseForm": "５つ",
        "meanings": {
          "en": "five things",
          "zh-TW": "五個"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "みかんを５つください。",
        "coreExampleKana": "みかんを いつつ ください。",
        "coreExampleTranslations": {
          "en": "Please give me five mandarins.",
          "zh-TW": "請給我五顆橘子。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1268070",
      "sourceEntryId": "1268070",
      "japanese": "５つ",
      "kana": "いつつ",
      "sourcePosEvidence": [
        "n",
        "num"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000292",
      "sourceId": "N4-SRC-005",
      "entryId": "1268070",
      "japanese": "５つ",
      "kana": "いつつ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "num"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000292",
      "romaji": "itsutsu",
      "baseForm": "５つ",
      "canonicalHeadword": "５つ",
      "meanings": {
        "en": "five things",
        "zh-TW": "五個"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "みかんを５つください。",
      "coreExampleKana": "みかんを いつつ ください。",
      "coreExampleTranslations": {
        "en": "Please give me five mandarins.",
        "zh-TW": "請給我五顆橘子。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "5つ",
      "kana": "いつつ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000521"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000521",
        "japanese": "五つ",
        "kana": "いつつ",
        "pos": "N",
        "meanings": {
          "zh-TW": "五個",
          "en": "five things"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000521"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "五つ/いつつ denotes five items, matching Master 五つ V000521. Original full-width ５ is preserved; width normalization does not make this a distinct numeral word or supply digit-to-kanji morphology. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "五つ/いつつ denotes five items, matching Master 五つ V000521. Original full-width ５ is preserved; width normalization does not make this a distinct numeral word or supply digit-to-kanji morphology."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "itsutsu compared with source いつつ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "みかんを５つください and みかんをいつつください select requesting five items, not five-year age or historical eight-o'clock senses. The lexical つ form is assessed as a whole. Raw n/num evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"five things\",\"zh-TW\":\"五個\"}. Both translations preserve five mandarins and polite request. Me is conventional from ください; Chinese 顆 is a natural classifier choice for fruit, not a Japanese extra counter."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "みかんを５つください and みかんをいつつください select requesting five items, not five-year age or historical eight-o'clock senses. The lexical つ form is assessed as a whole."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: みかんを いつつ ください。 みかんを５つください and みかんをいつつください select requesting five items, not five-year age or historical eight-o'clock senses. The lexical つ form is assessed as a whole."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve five mandarins and polite request. Me is conventional from ください; Chinese 顆 is a natural classifier choice for fruit, not a Japanese extra counter."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve five mandarins and polite request. Me is conventional from ください; Chinese 顆 is a natural classifier choice for fruit, not a Japanese extra counter."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "みかんを５つください and みかんをいつつください select requesting five items, not five-year age or historical eight-o'clock senses. The lexical つ form is assessed as a whole. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/五つ-434405",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "五つ/いつつ denotes five items, matching Master 五つ V000521. Original full-width ５ is preserved; width normalization does not make this a distinct numeral word or supply digit-to-kanji morphology."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000521 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: みかんを５つください and みかんをいつつください select requesting five items, not five-year age or historical eight-o'clock senses. The lexical つ form is assessed as a whole. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000293",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 389,
      "selectionId": "V170S005D000293",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1268570",
      "sourceEntryId": "1268570",
      "japanese": "５日",
      "kana": "いつか",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "５日",
        "correctedKana": "",
        "romaji": "itsuka",
        "baseForm": "５日",
        "meanings": {
          "en": "fifth day; five days",
          "zh-TW": "五日；五號"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "５日に会いましょう。",
        "coreExampleKana": "いつかに あいましょう。",
        "coreExampleTranslations": {
          "en": "Let's meet on the fifth.",
          "zh-TW": "我們五號見。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1268570",
      "sourceEntryId": "1268570",
      "japanese": "５日",
      "kana": "いつか",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000293",
      "sourceId": "N4-SRC-005",
      "entryId": "1268570",
      "japanese": "５日",
      "kana": "いつか",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000293",
      "romaji": "itsuka",
      "baseForm": "５日",
      "canonicalHeadword": "５日",
      "meanings": {
        "en": "fifth day; five days",
        "zh-TW": "五日；五號"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "５日に会いましょう。",
      "coreExampleKana": "いつかに あいましょう。",
      "coreExampleTranslations": {
        "en": "Let's meet on the fifth.",
        "zh-TW": "我們五號見。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "5日",
      "kana": "いつか",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000520"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000520",
        "japanese": "五日",
        "kana": "いつか",
        "pos": "N",
        "meanings": {
          "zh-TW": "五日；五號",
          "en": "fifth day of the month; five days"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000520"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "五日/いつか entry covers calendar fifth and five days; selected calendar date matches Master 五日 V000520. Full-width ５日 is retained exactly without a new spelling or pronunciation rule. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "五日/いつか entry covers calendar fifth and five days; selected calendar date matches Master 五日 V000520. Full-width ５日 is retained exactly without a new spelling or pronunciation rule."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "itsuka compared with source いつか. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "５日に会いましょう and いつかにあいましょう select meeting on the fifth via に and volitional invitation. They do not illustrate a five-day duration or いつか someday. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"fifth day; five days\",\"zh-TW\":\"五日；五號\"}. Both glosses span date/duration and both translations choose calendar fifth correctly. Let's/我們 reflects the invitation context; no month or year is invented."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "５日に会いましょう and いつかにあいましょう select meeting on the fifth via に and volitional invitation. They do not illustrate a five-day duration or いつか someday."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いつかに あいましょう。 ５日に会いましょう and いつかにあいましょう select meeting on the fifth via に and volitional invitation. They do not illustrate a five-day duration or いつか someday."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both glosses span date/duration and both translations choose calendar fifth correctly. Let's/我們 reflects the invitation context; no month or year is invented."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both glosses span date/duration and both translations choose calendar fifth correctly. Let's/我們 reflects the invitation context; no month or year is invented."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "５日に会いましょう and いつかにあいましょう select meeting on the fifth via に and volitional invitation. They do not illustrate a five-day duration or いつか someday. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/五日-433924",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "五日/いつか entry covers calendar fifth and five days; selected calendar date matches Master 五日 V000520. Full-width ５日 is retained exactly without a new spelling or pronunciation rule."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000520 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: ５日に会いましょう and いつかにあいましょう select meeting on the fifth via に and volitional invitation. They do not illustrate a five-day duration or いつか someday. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000294",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 390,
      "selectionId": "V170S005D000294",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1268990",
      "sourceEntryId": "1268990",
      "japanese": "午后",
      "kana": "ごご",
      "sourcePosEvidence": [
        "adv",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "午后",
        "correctedKana": "",
        "romaji": "gogo",
        "baseForm": "午后",
        "meanings": {
          "en": "afternoon",
          "zh-TW": "下午"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "午后に散歩します。",
        "coreExampleKana": "ごごに さんぽします。",
        "coreExampleTranslations": {
          "en": "I take a walk in the afternoon.",
          "zh-TW": "我下午去散步。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1268990",
      "sourceEntryId": "1268990",
      "japanese": "午后",
      "kana": "ごご",
      "sourcePosEvidence": [
        "adv",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000294",
      "sourceId": "N4-SRC-005",
      "entryId": "1268990",
      "japanese": "午后",
      "kana": "ごご",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000294",
      "romaji": "gogo",
      "baseForm": "午后",
      "canonicalHeadword": "午后",
      "meanings": {
        "en": "afternoon",
        "zh-TW": "下午"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "午后に散歩します。",
      "coreExampleKana": "ごごに さんぽします。",
      "coreExampleTranslations": {
        "en": "I take a walk in the afternoon.",
        "zh-TW": "我下午去散步。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "午后",
      "kana": "ごご",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000223"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000223",
        "japanese": "午後",
        "kana": "ごご",
        "pos": "N",
        "meanings": {
          "zh-TW": "下午",
          "en": "afternoon; p.m."
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000223"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "午後/ごご denotes afternoon/p.m.; inspected lexical entry includes 午后 in historical citation/variant evidence. Selected afternoon walk matches Master 午後 V000223; source 后 remains unchanged. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "午後/ごご denotes afternoon/p.m.; inspected lexical entry includes 午后 in historical citation/variant evidence. Selected afternoon walk matches Master 午後 V000223; source 后 remains unchanged."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "gogo compared with source ごご. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "午后に散歩します and ごごにさんぽします align to afternoon walking. Raw adv/n alternatives are retained; に marks time here and no past tense is added. Raw adv/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"afternoon\",\"zh-TW\":\"下午\"}. Afternoon/下午 and both translations agree. I/我 is inferred; Chinese 去 supplies natural motion interpretation with walking, not a scheduled destination."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "午后に散歩します and ごごにさんぽします align to afternoon walking. Raw adv/n alternatives are retained; に marks time here and no past tense is added."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ごごに さんぽします。 午后に散歩します and ごごにさんぽします align to afternoon walking. Raw adv/n alternatives are retained; に marks time here and no past tense is added."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Afternoon/下午 and both translations agree. I/我 is inferred; Chinese 去 supplies natural motion interpretation with walking, not a scheduled destination."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Afternoon/下午 and both translations agree. I/我 is inferred; Chinese 去 supplies natural motion interpretation with walking, not a scheduled destination."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "午后に散歩します and ごごにさんぽします align to afternoon walking. Raw adv/n alternatives are retained; に marks time here and no past tense is added. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/午後-500283",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "午後/ごご denotes afternoon/p.m.; inspected lexical entry includes 午后 in historical citation/variant evidence. Selected afternoon walk matches Master 午後 V000223; source 后 remains unchanged."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000223 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 午后に散歩します and ごごにさんぽします align to afternoon walking. Raw adv/n alternatives are retained; に marks time here and no past tense is added. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000295",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 391,
      "selectionId": "V170S005D000295",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1269130",
      "sourceEntryId": "1269130",
      "japanese": "呉れる",
      "kana": "くれる",
      "sourcePosEvidence": [
        "aux-v",
        "v1-s",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "呉れる",
        "correctedKana": "",
        "romaji": "kureru",
        "baseForm": "呉れる",
        "meanings": {
          "en": "to give (to me/us)",
          "zh-TW": "給我；給我們"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "友達が本を呉れる予定です。",
        "coreExampleKana": "ともだちが ほんを くれる よていです。",
        "coreExampleTranslations": {
          "en": "A friend plans to give me a book.",
          "zh-TW": "朋友打算送我一本書。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1269130",
      "sourceEntryId": "1269130",
      "japanese": "呉れる",
      "kana": "くれる",
      "sourcePosEvidence": [
        "aux-v",
        "v1-s",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000295",
      "sourceId": "N4-SRC-005",
      "entryId": "1269130",
      "japanese": "呉れる",
      "kana": "くれる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "aux-v",
        "v1-s",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000295",
      "romaji": "kureru",
      "baseForm": "呉れる",
      "canonicalHeadword": "呉れる",
      "meanings": {
        "en": "to give (to me/us)",
        "zh-TW": "給我；給我們"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "友達が本を呉れる予定です。",
      "coreExampleKana": "ともだちが ほんを くれる よていです。",
      "coreExampleTranslations": {
        "en": "A friend plans to give me a book.",
        "zh-TW": "朋友打算送我一本書。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "呉れる",
      "kana": "くれる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000773",
        "V000774"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000773",
        "japanese": "くれる",
        "kana": "くれる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "給我／我方",
          "en": "give to me/us"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000773"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "呉れる/くれる giving toward speaker/in-group matches Master くれる V000773. Same-kana Master 暮れる V000774 getting dark/ending is separately distinct; raw source includes exceptional imperative/auxiliary metadata, not all illustrated here. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "呉れる/くれる giving toward speaker/in-group matches Master くれる V000773. Same-kana Master 暮れる V000774 getting dark/ending is separately distinct; raw source includes exceptional imperative/auxiliary metadata, not all illustrated here."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kureru compared with source くれる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "友達が本を呉れる予定です and ともだちがほんをくれるよていです select planned giving of a book toward speaker side. Not a demonstration of てくれる auxiliary or imperative くれ; raw aux-v/v1-s/vt preserved. Raw aux-v/v1-s/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to give (to me/us)\",\"zh-TW\":\"給我；給我們\"}. Both translations convey a friend giving me a book. Singular me/book and friend's plan are plausible but Japanese can describe an expected arrangement and a speaker-side recipient; perspective is retained without universal restrictions."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "友達が本を呉れる予定です and ともだちがほんをくれるよていです select planned giving of a book toward speaker side. Not a demonstration of てくれる auxiliary or imperative くれ; raw aux-v/v1-s/vt preserved."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ともだちが ほんを くれる よていです。 友達が本を呉れる予定です and ともだちがほんをくれるよていです select planned giving of a book toward speaker side. Not a demonstration of てくれる auxiliary or imperative くれ; raw aux-v/v1-s/vt preserved."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations convey a friend giving me a book. Singular me/book and friend's plan are plausible but Japanese can describe an expected arrangement and a speaker-side recipient; perspective is retained without universal restrictions."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations convey a friend giving me a book. Singular me/book and friend's plan are plausible but Japanese can describe an expected arrangement and a speaker-side recipient; perspective is retained without universal restrictions."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "友達が本を呉れる予定です and ともだちがほんをくれるよていです select planned giving of a book toward speaker side. Not a demonstration of てくれる auxiliary or imperative くれ; raw aux-v/v1-s/vt preserved. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/呉れる-486875",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "呉れる/くれる giving toward speaker/in-group matches Master くれる V000773. Same-kana Master 暮れる V000774 getting dark/ending is separately distinct; raw source includes exceptional imperative/auxiliary metadata, not all illustrated here."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000773 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 友達が本を呉れる予定です and ともだちがほんをくれるよていです select planned giving of a book toward speaker side. Not a demonstration of てくれる auxiliary or imperative くれ; raw aux-v/v1-s/vt preserved. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000774",
          "japanese": "暮れる",
          "kana": "くれる",
          "pos": "V2",
          "meanings": {
            "zh-TW": "天黑；結束",
            "en": "get dark; end"
          }
        },
        "relationship": "DISTINCT_SELECTED_SENSES",
        "basis": "SAME_KANA",
        "rationale": "Master 暮れる getting dark/ending is a distinct selected sense from giving toward speaker/in-group, which matches Master くれる V000773. Account for both current same-kana identities without rejecting the unrelated one.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ]
  },
  {
    "selectionId": "V170S005D000296",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 392,
      "selectionId": "V170S005D000296",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1269410",
      "sourceEntryId": "1269410",
      "japanese": "後",
      "kana": "うしろ",
      "sourcePosEvidence": [
        "adj-no",
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "後",
        "correctedKana": "",
        "romaji": "ushiro",
        "baseForm": "後",
        "meanings": {
          "en": "behind; back",
          "zh-TW": "後面；後方"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "家の後に庭があります。",
        "coreExampleKana": "いえの うしろに にわが あります。",
        "coreExampleTranslations": {
          "en": "There is a garden behind the house.",
          "zh-TW": "房子後面有個庭院。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1269410",
      "sourceEntryId": "1269410",
      "japanese": "後",
      "kana": "うしろ",
      "sourcePosEvidence": [
        "adj-no",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000296",
      "sourceId": "N4-SRC-005",
      "entryId": "1269410",
      "japanese": "後",
      "kana": "うしろ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-no",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000296",
      "romaji": "ushiro",
      "baseForm": "後",
      "canonicalHeadword": "後",
      "meanings": {
        "en": "behind; back",
        "zh-TW": "後面；後方"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "家の後に庭があります。",
      "coreExampleKana": "いえの うしろに にわが あります。",
      "coreExampleTranslations": {
        "en": "There is a garden behind the house.",
        "zh-TW": "房子後面有個庭院。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "後",
      "kana": "うしろ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000450"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000450",
        "japanese": "後ろ",
        "kana": "うしろ",
        "pos": "N",
        "meanings": {
          "zh-TW": "後面",
          "en": "behind; back"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000450"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "Inspected 後/うしろ noun subentry and 後ろ entry denote spatial back/behind, matching Master 後ろ V000450. Omitting ろ is preserved source orthography, not proof every 後 reading is interchangeable. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "Inspected 後/うしろ noun subentry and 後ろ entry denote spatial back/behind, matching Master 後ろ V000450. Omitting ろ is preserved source orthography, not proof every 後 reading is interchangeable."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ushiro compared with source うしろ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "家の後に庭があります and いえのうしろににわがあります select behind-house location with existential garden, not temporal あと/のち. Raw adj-no/n remains unchanged. Raw adj-no/n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"behind; back\",\"zh-TW\":\"後面；後方\"}. Behind/back and 後面/後方 agree; both translations preserve the garden behind house. English a and Chinese 有個 are contextual indefinite choices, not an explicit count."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "家の後に庭があります and いえのうしろににわがあります select behind-house location with existential garden, not temporal あと/のち. Raw adj-no/n remains unchanged."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: いえの うしろに にわが あります。 家の後に庭があります and いえのうしろににわがあります select behind-house location with existential garden, not temporal あと/のち. Raw adj-no/n remains unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Behind/back and 後面/後方 agree; both translations preserve the garden behind house. English a and Chinese 有個 are contextual indefinite choices, not an explicit count."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Behind/back and 後面/後方 agree; both translations preserve the garden behind house. English a and Chinese 有個 are contextual indefinite choices, not an explicit count."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "家の後に庭があります and いえのうしろににわがあります select behind-house location with existential garden, not temporal あと/のち. Raw adj-no/n remains unchanged. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/後ろ-439691",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "Inspected 後/うしろ noun subentry and 後ろ entry denote spatial back/behind, matching Master 後ろ V000450. Omitting ろ is preserved source orthography, not proof every 後 reading is interchangeable."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/後-425801",
        "dictionary": "精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "The うしろ noun subentry explicitly uses 後 without final okurigana, including spatial behind/back scope."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000450 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 家の後に庭があります and いえのうしろににわがあります select behind-house location with existential garden, not temporal あと/のち. Raw adj-no/n remains unchanged. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000297",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 393,
      "selectionId": "V170S005D000297",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1269470",
      "sourceEntryId": "1269470",
      "japanese": "後援",
      "kana": "こうえん",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "後援",
        "correctedKana": "",
        "romaji": "kouen",
        "baseForm": "後援",
        "meanings": {
          "en": "support; sponsorship",
          "zh-TW": "後援；支援"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "地域の後援を受けました。",
        "coreExampleKana": "ちいきの こうえんを うけました。",
        "coreExampleTranslations": {
          "en": "We received support from the community.",
          "zh-TW": "我們獲得社區的支持。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1269470",
      "sourceEntryId": "1269470",
      "japanese": "後援",
      "kana": "こうえん",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000297",
      "sourceId": "N4-SRC-005",
      "entryId": "1269470",
      "japanese": "後援",
      "kana": "こうえん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000297",
      "romaji": "kouen",
      "baseForm": "後援",
      "canonicalHeadword": "後援",
      "meanings": {
        "en": "support; sponsorship",
        "zh-TW": "後援；支援"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "地域の後援を受けました。",
      "coreExampleKana": "ちいきの こうえんを うけました。",
      "coreExampleTranslations": {
        "en": "We received support from the community.",
        "zh-TW": "我們獲得社區的支持。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "後援",
      "kana": "こうえん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000168"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000168",
        "japanese": "公園",
        "kana": "こうえん",
        "pos": "N",
        "meanings": {
          "zh-TW": "公園",
          "en": "park"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000168"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "後援/こうえん denotes backing/support/sponsorship, distinct from Master 公園 V000168 park. Its organizational/formal register and relation to broader support vocabulary remain curricular decisions. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "後援/こうえん denotes backing/support/sponsorship, distinct from Master 公園 V000168 park. Its organizational/formal register and relation to broader support vocabulary remain curricular decisions."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kouen compared with source こうえん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "地域の後援を受けました and ちいきのこうえんをうけました select receipt of community backing. Raw n/vi/vs/vt is retained; nominal object use does not adjudicate every する construction. Raw n/vi/vs/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"support; sponsorship\",\"zh-TW\":\"後援；支援\"}. Support/sponsorship and 後援/支援 align with both community-support translations. We/我們 and from-community reading of の are reasonable context inferences; no financial-only condition is imposed."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "地域の後援を受けました and ちいきのこうえんをうけました select receipt of community backing. Raw n/vi/vs/vt is retained; nominal object use does not adjudicate every する construction."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ちいきの こうえんを うけました。 地域の後援を受けました and ちいきのこうえんをうけました select receipt of community backing. Raw n/vi/vs/vt is retained; nominal object use does not adjudicate every する construction."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Support/sponsorship and 後援/支援 align with both community-support translations. We/我們 and from-community reading of の are reasonable context inferences; no financial-only condition is imposed."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Support/sponsorship and 後援/支援 align with both community-support translations. We/我們 and from-community reading of の are reasonable context inferences; no financial-only condition is imposed."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "地域の後援を受けました and ちいきのこうえんをうけました select receipt of community backing. Raw n/vi/vs/vt is retained; nominal object use does not adjudicate every する construction. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/後援-494121",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "後援/こうえん denotes backing/support/sponsorship, distinct from Master 公園 V000168 park. Its organizational/formal register and relation to broader support vocabulary remain curricular decisions."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000168 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 地域の後援を受けました and ちいきのこうえんをうけました select receipt of community backing. Raw n/vi/vs/vt is retained; nominal object use does not adjudicate every する construction. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000298",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 394,
      "selectionId": "V170S005D000298",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1270190",
      "sourceEntryId": "1270190",
      "japanese": "御",
      "kana": "ご",
      "sourcePosEvidence": [
        "pref",
        "suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "御",
        "correctedKana": "",
        "romaji": "go",
        "baseForm": "御",
        "meanings": {
          "en": "honorific prefix",
          "zh-TW": "敬語前綴「御」"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "御案内という言葉を学びました。",
        "coreExampleKana": "ごあんないという ことばを まなびました。",
        "coreExampleTranslations": {
          "en": "I learned the expression 'go-annai'.",
          "zh-TW": "我學了「御案内」這個說法。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1270190",
      "sourceEntryId": "1270190",
      "japanese": "御",
      "kana": "ご",
      "sourcePosEvidence": [
        "pref",
        "suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000298",
      "sourceId": "N4-SRC-005",
      "entryId": "1270190",
      "japanese": "御",
      "kana": "ご",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "pref",
        "suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000298",
      "romaji": "go",
      "baseForm": "御",
      "canonicalHeadword": "御",
      "meanings": {
        "en": "honorific prefix",
        "zh-TW": "敬語前綴「御」"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "御案内という言葉を学びました。",
      "coreExampleKana": "ごあんないという ことばを まなびました。",
      "coreExampleTranslations": {
        "en": "I learned the expression 'go-annai'.",
        "zh-TW": "我學了「御案内」這個說法。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "御",
      "kana": "ご",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000556"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000556",
        "japanese": "五",
        "kana": "ご",
        "pos": "N",
        "meanings": {
          "zh-TW": "五",
          "en": "five"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000556"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "御/ご entry attests honorific/humble/polite prefixes and separate suffix usage. Current prefix sense differs from Master 五/ご V000556 numeral; curricular linkage to keigo remains unresolved. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "御/ご entry attests honorific/humble/polite prefixes and separate suffix usage. Current prefix sense differs from Master 五/ご V000556 numeral; curricular linkage to keigo remains unresolved."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "go compared with source ご. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "御案内/ごあんない occurs inside a sentence mentioning the learned expression. This supplies a bound prefix-plus-host form, not standalone 御 or proof of ordinary pragmatic use. Complete ごあんないということばをまなびました aligns; raw pref/suf is preserved and suffix use is unillustrated. Raw pref/suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"honorific prefix\",\"zh-TW\":\"敬語前綴「御」\"}. Honorific-prefix gloss is simplified: ご can express respect for an actor, recipient-directed humility or polite wording depending on construction. Both translations preserve metalinguistic learning; English transliteration does not explain guidance semantics. Defer pedagogic example/register selection."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "御案内/ごあんない occurs inside a sentence mentioning the learned expression. This supplies a bound prefix-plus-host form, not standalone 御 or proof of ordinary pragmatic use. Complete ごあんないということばをまなびました aligns; raw pref/suf is preserved and suffix use is unillustrated."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: ごあんないという ことばを まなびました。 御案内/ごあんない occurs inside a sentence mentioning the learned expression. This supplies a bound prefix-plus-host form, not standalone 御 or proof of ordinary pragmatic use. Complete ごあんないということばをまなびました aligns; raw pref/suf is preserved and suffix use is unillustrated."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Honorific-prefix gloss is simplified: ご can express respect for an actor, recipient-directed humility or polite wording depending on construction. Both translations preserve metalinguistic learning; English transliteration does not explain guidance semantics. Defer pedagogic example/register selection."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Honorific-prefix gloss is simplified: ご can express respect for an actor, recipient-directed humility or polite wording depending on construction. Both translations preserve metalinguistic learning; English transliteration does not explain guidance semantics. Defer pedagogic example/register selection."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "御案内/ごあんない occurs inside a sentence mentioning the learned expression. This supplies a bound prefix-plus-host form, not standalone 御 or proof of ordinary pragmatic use. Complete ごあんないということばをまなびました aligns; raw pref/suf is preserved and suffix use is unillustrated. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/御-448357",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "御/ご entry attests honorific/humble/polite prefixes and separate suffix usage. Current prefix sense differs from Master 五/ご V000556 numeral; curricular linkage to keigo remains unresolved."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000556 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 御案内/ごあんない occurs inside a sentence mentioning the learned expression. This supplies a bound prefix-plus-host form, not standalone 御 or proof of ordinary pragmatic use. Complete ごあんないということばをまなびました aligns; raw pref/suf is preserved and suffix use is unillustrated. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ],
    "targetUsageEvidence": {
      "kind": "BOUND_PREFIX_IN_EXAMPLE",
      "sourceHeadword": "御",
      "sourceKana": "ご",
      "sourcePos": "pref",
      "exampleJapaneseSegment": "御案内",
      "exampleKanaSegment": "ごあんない",
      "standaloneEvidenceClaimed": false,
      "adjudicated": false,
      "dictionaryUrl": "https://kotobank.jp/word/御-448357",
      "rationale": "Inspected 御/ご prefix subentry includes ご案内いたします. Current example mentions the expression 御案内 metalinguistically: it binds prefix-plus-host spelling/reading but does not demonstrate ordinary conversational respect/humility or standalone 御. Keep pragmatic/curriculum placement pending."
    }
  },
  {
    "selectionId": "V170S005D000299",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 395,
      "selectionId": "V170S005D000299",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1270550",
      "sourceEntryId": "1270550",
      "japanese": "お釣",
      "kana": "おつり",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "お釣",
        "correctedKana": "",
        "romaji": "otsuri",
        "baseForm": "お釣",
        "meanings": {
          "en": "change (money)",
          "zh-TW": "找零；零錢"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "お釣を受け取りました。",
        "coreExampleKana": "おつりを うけとりました。",
        "coreExampleTranslations": {
          "en": "I received my change.",
          "zh-TW": "我收下了找零。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1270550",
      "sourceEntryId": "1270550",
      "japanese": "お釣",
      "kana": "おつり",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000299",
      "sourceId": "N4-SRC-005",
      "entryId": "1270550",
      "japanese": "お釣",
      "kana": "おつり",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000299",
      "romaji": "otsuri",
      "baseForm": "お釣",
      "canonicalHeadword": "お釣",
      "meanings": {
        "en": "change (money)",
        "zh-TW": "找零；零錢"
      },
      "reviewNote": "Unapproved historical source reading and spelling; review modern form, meaning, usage and curriculum eligibility.",
      "coreExampleJapanese": "お釣を受け取りました。",
      "coreExampleKana": "おつりを うけとりました。",
      "coreExampleTranslations": {
        "en": "I received my change.",
        "zh-TW": "我收下了找零。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お釣",
      "kana": "おつり",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000687"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000687",
        "japanese": "お釣り",
        "kana": "おつり",
        "pos": "N",
        "meanings": {
          "zh-TW": "找零",
          "en": "change (money)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000687"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "御釣(り)/おつり dictionary denotes politely expressed monetary change. Selected お釣 matches Master お釣り V000687 despite okurigana difference; change is not arbitrary loose coins. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "御釣(り)/おつり dictionary denotes politely expressed monetary change. Selected お釣 matches Master お釣り V000687 despite okurigana difference; change is not arbitrary loose coins."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "otsuri compared with source おつり. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "お釣を受け取りました and おつりをうけとりました select receiving transaction change, with past form. Original missing り remains preserved, not automatically normalized. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"change (money)\",\"zh-TW\":\"找零；零錢\"}. English change (money) and Chinese 找零 align; Chinese gloss 零錢 is broader but example chooses change. My/我 are contextual speaker/ownership inferences; no amount is invented."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "お釣を受け取りました and おつりをうけとりました select receiving transaction change, with past form. Original missing り remains preserved, not automatically normalized."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: おつりを うけとりました。 お釣を受け取りました and おつりをうけとりました select receiving transaction change, with past form. Original missing り remains preserved, not automatically normalized."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English change (money) and Chinese 找零 align; Chinese gloss 零錢 is broader but example chooses change. My/我 are contextual speaker/ownership inferences; no amount is invented."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "English change (money) and Chinese 找零 align; Chinese gloss 零錢 is broader but example chooses change. My/我 are contextual speaker/ownership inferences; no amount is invented."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "お釣を受け取りました and おつりをうけとりました select receiving transaction change, with past form. Original missing り remains preserved, not automatically normalized. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/御釣-453171",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "御釣(り)/おつり dictionary denotes politely expressed monetary change. Selected お釣 matches Master お釣り V000687 despite okurigana difference; change is not arbitrary loose coins."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000687 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: お釣を受け取りました and おつりをうけとりました select receiving transaction change, with past form. Original missing り remains preserved, not automatically normalized. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000300",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 396,
      "selectionId": "V170S005D000300",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1270590",
      "sourceEntryId": "1270590",
      "japanese": "御飯",
      "kana": "ごはん",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "御飯",
        "correctedKana": "",
        "romaji": "gohan",
        "baseForm": "御飯",
        "meanings": {
          "en": "meal; cooked rice",
          "zh-TW": "飯；餐點"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "朝の御飯を食べました。",
        "coreExampleKana": "あさの ごはんを たべました。",
        "coreExampleTranslations": {
          "en": "I ate breakfast.",
          "zh-TW": "我吃了早餐。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1270590",
      "sourceEntryId": "1270590",
      "japanese": "御飯",
      "kana": "ごはん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000300",
      "sourceId": "N4-SRC-005",
      "entryId": "1270590",
      "japanese": "御飯",
      "kana": "ごはん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000300",
      "romaji": "gohan",
      "baseForm": "御飯",
      "canonicalHeadword": "御飯",
      "meanings": {
        "en": "meal; cooked rice",
        "zh-TW": "飯；餐點"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "朝の御飯を食べました。",
      "coreExampleKana": "あさの ごはんを たべました。",
      "coreExampleTranslations": {
        "en": "I ate breakfast.",
        "zh-TW": "我吃了早餐。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "御飯",
      "kana": "ごはん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000044"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000044",
        "japanese": "ご飯",
        "kana": "ごはん",
        "pos": "N",
        "meanings": {
          "zh-TW": "飯；餐",
          "en": "cooked rice; meal"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000044"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "御飯/ごはん entry covers cooked rice and meals, matching Master ご飯 V000044. The same page's おまんま subentry is a distinct reading/register and is not used to certify ごはん as slang. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "御飯/ごはん entry covers cooked rice and meals, matching Master ご飯 V000044. The same page's おまんま subentry is a distinct reading/register and is not used to certify ごはん as slang."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "gohan compared with source ごはん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "朝の御飯を食べました and あさのごはんをたべました select a morning meal with を; raw noun and full glyphs remain. This is not a restriction that breakfast must be rice. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"meal; cooked rice\",\"zh-TW\":\"飯；餐點\"}. Meal/cooked rice and 飯/餐點 fit; breakfast/早餐 naturally render morning meal. I/我 is inferred; neither translation claims a specific rice dish."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "朝の御飯を食べました and あさのごはんをたべました select a morning meal with を; raw noun and full glyphs remain. This is not a restriction that breakfast must be rice."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: あさの ごはんを たべました。 朝の御飯を食べました and あさのごはんをたべました select a morning meal with を; raw noun and full glyphs remain. This is not a restriction that breakfast must be rice."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Meal/cooked rice and 飯/餐點 fit; breakfast/早餐 naturally render morning meal. I/我 is inferred; neither translation claims a specific rice dish."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Meal/cooked rice and 飯/餐點 fit; breakfast/早餐 naturally render morning meal. I/我 is inferred; neither translation claims a specific rice dish."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "朝の御飯を食べました and あさのごはんをたべました select a morning meal with を; raw noun and full glyphs remain. This is not a restriction that breakfast must be rice. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/御飯-454420",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "御飯/ごはん entry covers cooked rice and meals, matching Master ご飯 V000044. The same page's おまんま subentry is a distinct reading/register and is not used to certify ごはん as slang."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000044 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 朝の御飯を食べました and あさのごはんをたべました select a morning meal with を; raw noun and full glyphs remain. This is not a restriction that breakfast must be rice. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000301",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 397,
      "selectionId": "V170S005D000301",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1270810",
      "sourceEntryId": "1270810",
      "japanese": "御礼",
      "kana": "おれい",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "御礼",
        "correctedKana": "",
        "romaji": "orei",
        "baseForm": "御礼",
        "meanings": {
          "en": "thanks; expression of gratitude",
          "zh-TW": "道謝；謝禮"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "御礼の手紙を書きました。",
        "coreExampleKana": "おれいの てがみを かきました。",
        "coreExampleTranslations": {
          "en": "I wrote a thank-you letter.",
          "zh-TW": "我寫了一封感謝信。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1270810",
      "sourceEntryId": "1270810",
      "japanese": "御礼",
      "kana": "おれい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000301",
      "sourceId": "N4-SRC-005",
      "entryId": "1270810",
      "japanese": "御礼",
      "kana": "おれい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000301",
      "romaji": "orei",
      "baseForm": "御礼",
      "canonicalHeadword": "御礼",
      "meanings": {
        "en": "thanks; expression of gratitude",
        "zh-TW": "道謝；謝禮"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "御礼の手紙を書きました。",
      "coreExampleKana": "おれいの てがみを かきました。",
      "coreExampleTranslations": {
        "en": "I wrote a thank-you letter.",
        "zh-TW": "我寫了一封感謝信。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "御礼",
      "kana": "おれい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000701"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000701",
        "japanese": "お礼",
        "kana": "おれい",
        "pos": "N",
        "meanings": {
          "zh-TW": "謝意；道謝",
          "en": "thanks; gratitude"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000701"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "御礼/おれい denotes expressions/gifts of gratitude, matching selected Master お礼 V000701 thanks. Other おんれい/historical audience senses on the entry page are not substituted for this source reading. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
        "rationale": "御礼/おれい denotes expressions/gifts of gratitude, matching selected Master お礼 V000701 thanks. Other おんれい/historical audience senses on the entry page are not substituted for this source reading."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "orei compared with source おれい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "御礼の手紙を書きました and おれいのてがみをかきました select a letter expressing thanks, not a monetary gratuity. Orthographic choice remains separate from lexical-slot identity. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"thanks; expression of gratitude\",\"zh-TW\":\"道謝；謝禮\"}. Both thanks glosses and thank-you-letter translations align. Chinese 謝禮 additionally covers gifts, supported by broader dictionary scope but not this example. I and one letter are contextual inferences."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "御礼の手紙を書きました and おれいのてがみをかきました select a letter expressing thanks, not a monetary gratuity. Orthographic choice remains separate from lexical-slot identity."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: おれいの てがみを かきました。 御礼の手紙を書きました and おれいのてがみをかきました select a letter expressing thanks, not a monetary gratuity. Orthographic choice remains separate from lexical-slot identity."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both thanks glosses and thank-you-letter translations align. Chinese 謝禮 additionally covers gifts, supported by broader dictionary scope but not this example. I and one letter are contextual inferences."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both thanks glosses and thank-you-letter translations align. Chinese 謝禮 additionally covers gifts, supported by broader dictionary scope but not this example. I and one letter are contextual inferences."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "御礼の手紙を書きました and おれいのてがみをかきました select a letter expressing thanks, not a monetary gratuity. Orthographic choice remains separate from lexical-slot identity. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/御礼-455498",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "御礼/おれい denotes expressions/gifts of gratitude, matching selected Master お礼 V000701 thanks. Other おんれい/historical audience senses on the entry page are not substituted for this source reading."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000701 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 御礼の手紙を書きました and おれいのてがみをかきました select a letter expressing thanks, not a monetary gratuity. Orthographic choice remains separate from lexical-slot identity. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000302",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 398,
      "selectionId": "V170S005D000302",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1270870",
      "sourceEntryId": "1270870",
      "japanese": "碁",
      "kana": "ご",
      "sourcePosEvidence": [
        "n"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "碁",
        "correctedKana": "",
        "romaji": "go",
        "baseForm": "碁",
        "meanings": {
          "en": "game of Go",
          "zh-TW": "圍棋"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "祖父は碁が好きです。",
        "coreExampleKana": "そふは ごが すきです。",
        "coreExampleTranslations": {
          "en": "My grandfather likes Go.",
          "zh-TW": "祖父喜歡圍棋。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1270870",
      "sourceEntryId": "1270870",
      "japanese": "碁",
      "kana": "ご",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000302",
      "sourceId": "N4-SRC-005",
      "entryId": "1270870",
      "japanese": "碁",
      "kana": "ご",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000302",
      "romaji": "go",
      "baseForm": "碁",
      "canonicalHeadword": "碁",
      "meanings": {
        "en": "game of Go",
        "zh-TW": "圍棋"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "祖父は碁が好きです。",
      "coreExampleKana": "そふは ごが すきです。",
      "coreExampleTranslations": {
        "en": "My grandfather likes Go.",
        "zh-TW": "祖父喜歡圍棋。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "碁",
      "kana": "ご",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000556"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000556",
        "japanese": "五",
        "kana": "ご",
        "pos": "N",
        "meanings": {
          "zh-TW": "五",
          "en": "five"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000556"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "碁/ご denotes the board game Go, distinct from Master 五 V000556 numeral. Cultural/game-domain curriculum placement remains pending despite the ordinary lexical noun attestation. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "碁/ご denotes the board game Go, distinct from Master 五 V000556 numeral. Cultural/game-domain curriculum placement remains pending despite the ordinary lexical noun attestation."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "go compared with source ご. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "祖父は碁が好きです and そふはごがすきです select grandfather liking Go with が好き. No game rules or Go-playing action is asserted by this example. Raw n evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"game of Go\",\"zh-TW\":\"圍棋\"}. Game of Go/圍棋 and both liking translations align. English My introduces an inferred possessor; Chinese 祖父 leaves it implicit, as does Japanese. Do not confuse ご with number five."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "祖父は碁が好きです and そふはごがすきです select grandfather liking Go with が好き. No game rules or Go-playing action is asserted by this example."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: そふは ごが すきです。 祖父は碁が好きです and そふはごがすきです select grandfather liking Go with が好き. No game rules or Go-playing action is asserted by this example."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Game of Go/圍棋 and both liking translations align. English My introduces an inferred possessor; Chinese 祖父 leaves it implicit, as does Japanese. Do not confuse ご with number five."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Game of Go/圍棋 and both liking translations align. English My introduces an inferred possessor; Chinese 祖父 leaves it implicit, as does Japanese. Do not confuse ご with number five."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "祖父は碁が好きです and そふはごがすきです select grandfather liking Go with が好き. No game rules or Go-playing action is asserted by this example. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/碁-61204",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "碁/ご denotes the board game Go, distinct from Master 五 V000556 numeral. Cultural/game-domain curriculum placement remains pending despite the ordinary lexical noun attestation."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000556 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 祖父は碁が好きです and そふはごがすきです select grandfather liking Go with が好き. No game rules or Go-playing action is asserted by this example. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  },
  {
    "selectionId": "V170S005D000303",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 399,
      "selectionId": "V170S005D000303",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1270910",
      "sourceEntryId": "1270910",
      "japanese": "語",
      "kana": "ご",
      "sourcePosEvidence": [
        "ctr",
        "n",
        "n-suf"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "語",
        "correctedKana": "",
        "romaji": "go",
        "baseForm": "語",
        "meanings": {
          "en": "word; language (suffix)",
          "zh-TW": "語；語言"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "日本語の語を調べます。",
        "coreExampleKana": "にほんごの ごを しらべます。",
        "coreExampleTranslations": {
          "en": "I look up a word in Japanese.",
          "zh-TW": "我查詢日語詞彙。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1270910",
      "sourceEntryId": "1270910",
      "japanese": "語",
      "kana": "ご",
      "sourcePosEvidence": [
        "ctr",
        "n",
        "n-suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000303",
      "sourceId": "N4-SRC-005",
      "entryId": "1270910",
      "japanese": "語",
      "kana": "ご",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "ctr",
        "n",
        "n-suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000303",
      "romaji": "go",
      "baseForm": "語",
      "canonicalHeadword": "語",
      "meanings": {
        "en": "word; language (suffix)",
        "zh-TW": "語；語言"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "日本語の語を調べます。",
      "coreExampleKana": "にほんごの ごを しらべます。",
      "coreExampleTranslations": {
        "en": "I look up a word in Japanese.",
        "zh-TW": "我查詢日語詞彙。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "語",
      "kana": "ご",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000556"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000556",
        "japanese": "五",
        "kana": "ご",
        "pos": "N",
        "meanings": {
          "zh-TW": "五",
          "en": "five"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000556"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "語/ご lexical noun entry explicitly means a word; raw suffix/language and counter senses need separate scope. Distinct from numeral 五 V000556, but related to Master 言葉 V000355 and provisional 詞/ことば at the word/concept level. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "coreExampleJapanese": "知らない語を辞書で調べます。",
      "coreExampleKana": "しらない ごを じしょで しらべます。",
      "coreExampleTranslations": {
        "en": "I look up an unfamiliar word in a dictionary.",
        "zh-TW": "我在字典中查詢不認識的詞。"
      }
    },
    "dimensions": {
      "headwordKana": {
        "finding": "DICTIONARY_READING_CONSIDERED",
        "basis": "DICTIONARY_SCOPE_LIMITED",
        "rationale": "語/ご lexical noun entry explicitly means a word; raw suffix/language and counter senses need separate scope. Distinct from numeral 五 V000556, but related to Master 言葉 V000355 and provisional 詞/ことば at the word/concept level."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "go compared with source ご. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "日本語の語を調べます and にほんごのごをしらべます contain suffix-like 語 inside 日本語 and a separate noun 語 after の. The second occurrence is standalone noun evidence, so this must not be misclassified as compound-only; current phrasing is somewhat metalinguistic and pedagogic clarity remains pending. Raw ctr/n/n-suf evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"word; language (suffix)\",\"zh-TW\":\"語；語言\"}. Propose a clearer standalone word-lookup example with full kana and both translations, retaining current draft unchanged. Word/language(suffix) and 語/語言 glosses combine distinct functions; the noun example does not demonstrate word-counting or every language suffix."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "日本語の語を調べます and にほんごのごをしらべます contain suffix-like 語 inside 日本語 and a separate noun 語 after の. The second occurrence is standalone noun evidence, so this must not be misclassified as compound-only; current phrasing is somewhat metalinguistic and pedagogic clarity remains pending."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: にほんごの ごを しらべます。 日本語の語を調べます and にほんごのごをしらべます contain suffix-like 語 inside 日本語 and a separate noun 語 after の. The second occurrence is standalone noun evidence, so this must not be misclassified as compound-only; current phrasing is somewhat metalinguistic and pedagogic clarity remains pending."
      },
      "english": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Propose a clearer standalone word-lookup example with full kana and both translations, retaining current draft unchanged. Word/language(suffix) and 語/語言 glosses combine distinct functions; the noun example does not demonstrate word-counting or every language suffix."
      },
      "traditionalChinese": {
        "finding": "CORRECTION_PROPOSED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Propose a clearer standalone word-lookup example with full kana and both translations, retaining current draft unchanged. Word/language(suffix) and 語/語言 glosses combine distinct functions; the noun example does not demonstrate word-counting or every language suffix."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "日本語の語を調べます and にほんごのごをしらべます contain suffix-like 語 inside 日本語 and a separate noun 語 after の. The second occurrence is standalone noun evidence, so this must not be misclassified as compound-only; current phrasing is somewhat metalinguistic and pedagogic clarity remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/語-3236",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "語/ご lexical noun entry explicitly means a word; raw suffix/language and counter senses need separate scope. Distinct from numeral 五 V000556, but related to Master 言葉 V000355 and provisional 詞/ことば at the word/concept level."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000556 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 日本語の語を調べます and にほんごのごをしらべます contain suffix-like 語 inside 日本語 and a separate noun 語 after の. The second occurrence is standalone noun evidence, so this must not be misclassified as compound-only; current phrasing is somewhat metalinguistic and pedagogic clarity remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
      "Recheck the unapplied bilingual proposal against current content before any later amendment."
    ],
    "additionalMasterComparisons": [
      {
        "masterSnapshot": {
          "id": "V000355",
          "japanese": "言葉",
          "kana": "ことば",
          "pos": "N",
          "meanings": {
            "zh-TW": "詞語；話語",
            "en": "word; language"
          }
        },
        "relationship": "RELATED_SELECTED_SENSES",
        "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
        "rationale": "Master 言葉 word/language overlaps selected 語 word semantics despite different readings and register. The noun versus word-count/language-suffix teaching boundaries remain pending.",
        "adjudicated": false,
        "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
        "masterLocaleLimitations": []
      }
    ],
    "provisionalPeerComparisons": [
      {
        "selectionId": "V170S005D000286",
        "sourceSnapshot": {
          "slot": 382,
          "selectionId": "V170S005D000286",
          "sourceOrigin": "SOURCE005_DISCOVERY",
          "sourceRef": "Source005:1264540",
          "sourceEntryId": "1264540",
          "japanese": "詞",
          "kana": "ことば",
          "sourcePosEvidence": [
            "n"
          ],
          "sameKanaMasterIds": [],
          "review": {
            "controlledPos": null,
            "canonicalHeadword": "詞",
            "correctedKana": "",
            "romaji": "kotoba",
            "baseForm": "詞",
            "meanings": {
              "en": "word; expression (unusual spelling)",
              "zh-TW": "詞語（罕見寫法）"
            },
            "curriculumDecision": "PENDING",
            "orthographicDecision": "PENDING",
            "registerDecision": "PENDING",
            "sameKanaDecision": "PENDING",
            "coreExampleJapanese": "歌詞をノートに書きました。",
            "coreExampleKana": "かしを ノートに かきました。",
            "coreExampleTranslations": {
              "en": "I wrote the song lyrics in my notebook.",
              "zh-TW": "我把歌詞寫在筆記本裡。"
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
        "linguisticRisks": [
          "SOURCE_READING_CONFLICT",
          "HEADWORD_SURFACE_REQUIRES_INSPECTION"
        ],
        "relationship": "RELATED_SELECTED_SENSES",
        "rationale": "詞/ことば and 語/ご overlap word/expression semantics but have different current example adequacy, readings, registers and literary/noun/suffix scopes. Preserve both native snapshots and pending flags; no universal synonymy or slot decision.",
        "adjudicated": false
      }
    ]
  },
  {
    "selectionId": "V170S005D000304",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedWorkbookRow": {
      "slot": 400,
      "selectionId": "V170S005D000304",
      "sourceOrigin": "SOURCE005_DISCOVERY",
      "sourceRef": "Source005:1271300",
      "sourceEntryId": "1271300",
      "japanese": "誤る",
      "kana": "あやまる",
      "sourcePosEvidence": [
        "v5r",
        "vi",
        "vt"
      ],
      "sameKanaMasterIds": [],
      "review": {
        "controlledPos": null,
        "canonicalHeadword": "誤る",
        "correctedKana": "",
        "romaji": "ayamaru",
        "baseForm": "誤る",
        "meanings": {
          "en": "to make a mistake",
          "zh-TW": "弄錯；犯錯"
        },
        "curriculumDecision": "PENDING",
        "orthographicDecision": "PENDING",
        "registerDecision": "PENDING",
        "sameKanaDecision": "PENDING",
        "coreExampleJapanese": "手順を誤ると危険です。",
        "coreExampleKana": "てじゅんを あやまると きけんです。",
        "coreExampleTranslations": {
          "en": "It is dangerous to get the procedure wrong.",
          "zh-TW": "弄錯步驟會有危險。"
        },
        "reviewerId": "",
        "reviewDate": "",
        "reviewEvidence": "",
        "exampleReviewEvidence": "",
        "draftReviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
        "reviewerApproved": false,
        "coreExampleReviewed": false
      },
      "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
      "eligibleForPromotion": false
    },
    "expectedSource": {
      "sourceRef": "Source005:1271300",
      "sourceEntryId": "1271300",
      "japanese": "誤る",
      "kana": "あやまる",
      "sourcePosEvidence": [
        "v5r",
        "vi",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000304",
      "sourceId": "N4-SRC-005",
      "entryId": "1271300",
      "japanese": "誤る",
      "kana": "あやまる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "v5r",
        "vi",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000304",
      "romaji": "ayamaru",
      "baseForm": "誤る",
      "canonicalHeadword": "誤る",
      "meanings": {
        "en": "to make a mistake",
        "zh-TW": "弄錯；犯錯"
      },
      "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
      "coreExampleJapanese": "手順を誤ると危険です。",
      "coreExampleKana": "てじゅんを あやまると きけんです。",
      "coreExampleTranslations": {
        "en": "It is dangerous to get the procedure wrong.",
        "zh-TW": "弄錯步驟會有危險。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "誤る",
      "kana": "あやまる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000619"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000619",
        "japanese": "謝る",
        "kana": "あやまる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "道歉",
          "en": "apologize"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000619"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "誤る/あやまる denotes making an error, distinct in selected contemporary sense from Master 謝る V000619 apologizing. Dictionaries describe historical semantic linkage, so do not claim universal etymological disjointness. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
        "rationale": "誤る/あやまる denotes making an error, distinct in selected contemporary sense from Master 謝る V000619 apologizing. Dictionaries describe historical semantic linkage, so do not claim universal etymological disjointness."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ayamaru compared with source あやまる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
      },
      "orthographyPos": {
        "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
        "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
        "rationale": "手順を誤ると危険です and てじゅんをあやまるときけんです select getting procedure wrong with を and conditional と. Raw v5r/vi/vt alternatives remain; this example selects transitive procedure error. Raw v5r/vi/vt evidence stays unchanged, controlled POS null/PENDING."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "Current bilingual glosses considered: {\"en\":\"to make a mistake\",\"zh-TW\":\"弄錯；犯錯\"}. Make a mistake/弄錯犯錯 and both translations preserve the conditional danger. No actual accident, diagnosis or specific safety procedure is asserted; degree is not exaggerated."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "手順を誤ると危険です and てじゅんをあやまるときけんです select getting procedure wrong with を and conditional と. Raw v5r/vi/vt alternatives remain; this example selects transitive procedure error."
      },
      "exampleKana": {
        "finding": "AI_READING_CONSIDERED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Full example reading considered: てじゅんを あやまると きけんです。 手順を誤ると危険です and てじゅんをあやまるときけんです select getting procedure wrong with を and conditional と. Raw v5r/vi/vt alternatives remain; this example selects transitive procedure error."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Make a mistake/弄錯犯錯 and both translations preserve the conditional danger. No actual accident, diagnosis or specific safety procedure is asserted; degree is not exaggerated."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Make a mistake/弄錯犯錯 and both translations preserve the conditional danger. No actual accident, diagnosis or specific safety procedure is asserted; degree is not exaggerated."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "手順を誤ると危険です and てじゅんをあやまるときけんです select getting procedure wrong with を and conditional と. Raw v5r/vi/vt alternatives remain; this example selects transitive procedure error. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/誤る-427664",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "summary": "誤る/あやまる denotes making an error, distinct in selected contemporary sense from Master 謝る V000619 apologizing. Dictionaries describe historical semantic linkage, so do not claim universal etymological disjointness."
      },
      {
        "type": "REPOSITORY",
        "path": "web/data/master-vocabulary.js",
        "assessedAgainstCommit": "c32f658398cf61dda5054e5aeb0916eb47f3cbc9",
        "summary": "Current V000619 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
      }
    ],
    "rationale": "GPT-6 AI recommendation: 手順を誤ると危険です and てじゅんをあやまるときけんです select getting procedure wrong with を and conditional と. Raw v5r/vi/vt alternatives remain; this example selects transitive procedure error. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
    "remainingEvidence": [
      "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending."
    ]
  }
];
