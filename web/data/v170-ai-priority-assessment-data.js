'use strict';
// Authored evidence findings; fixed current draft snapshots, no approvals.
module.exports = [
  {
    "selectionId": "V170S005D000286",
    "expectedSource": {
      "japanese": "詞",
      "kana": "ことば"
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
    "issue": "ATTESTED_VARIANT_WITH_COMPOUND_ONLY_EXAMPLE",
    "confidence": "HIGH",
    "rationale": "大辞泉 lists 詞 as a spelling of ことば, including specialized literary senses. This supports the source spelling/reading, but 歌詞/かし in the current example is a different compound and cannot demonstrate standalone 詞/ことば. Do not reject the source identity as unattested.",
    "action": "HOLD_FOR_MATCHING_EXAMPLE_AND_VARIANT_REVIEW",
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%A8%80%E8%91%89-490828",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "summary": "The ことば headword includes 詞 as an alternative spelling and distinguishes specialized senses.",
        "verifiedOn": "2026-10-23"
      }
    ],
    "remaining": [
      "Author and review an ordinary example using standalone 詞 with ことば reading, including kana and both translations.",
      "Reconcile specialized literary senses with the generic draft gloss and curriculum rationale; compare 言葉/ことば with Master before any substitution."
    ]
  },
  {
    "selectionId": "V170S005D000291",
    "expectedSource": {
      "japanese": "五",
      "kana": "いつ"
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
    "issue": "ATTESTED_COUNTING_FORM_WITH_LEXICAL_BOUNDARY_GAP",
    "confidence": "HIGH",
    "rationale": "大辞泉 has a separate いつ/五 entry used in counting aloud and before nouns. 五つ/いつつ is also a separate attested lexical unit. The apple example demonstrates 五つ rather than a standalone occurrence of 五/いつ. Do not describe いつ as unattested or necessarily bound-only.",
    "action": "HOLD_FOR_COUNTING_CONTEXT_OR_DISTINCT_LEXEME_REVIEW",
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%BA%94-429841",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "summary": "The separate いつ entry describes counting aloud and use before nouns.",
        "verifiedOn": "2026-10-23"
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%BA%94%E3%81%A4-434405",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "summary": "五つ/いつつ is an independent counting headword.",
        "verifiedOn": "2026-10-23"
      }
    ],
    "remaining": [
      "Assess a counting-aloud example for 五/いつ, register and curriculum suitability; keep the original source pair.",
      "If considering 五つ/いつつ instead, check Master identity, lexical classification, meaning and translations before selecting any replacement."
    ]
  },
  {
    "selectionId": "V170S005D000347",
    "expectedSource": {
      "japanese": "具",
      "kana": "つま"
    },
    "expectedDraft": {
      "selectionId": "V170S005D000347",
      "romaji": "tsuma",
      "baseForm": "具",
      "canonicalHeadword": "具",
      "meanings": {
        "en": "source gloss: spouse (character and reading require verification)",
        "zh-TW": "來源釋義：配偶（字形與讀音均待核）"
      },
      "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
      "coreExampleJapanese": "「具」という字の意味を調べます。",
      "coreExampleKana": "「ぐ」という じの いみを しらべます。",
      "coreExampleTranslations": {
        "en": "I will check the meaning of the character 具.",
        "zh-TW": "我將查詢「具」字的意思。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [
        "SOURCE_READING_CONFLICT"
      ],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "具",
      "kana": "つま",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000963"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "issue": "READING_AND_SENSE_EVIDENCE_REQUIRE_RECONCILIATION",
    "confidence": "MEDIUM",
    "rationale": "漢字ペディア lists out-of-table つま for 具. 大辞泉 separately attests a historical spouse sense under 具/ぐ. These facts do not jointly verify the exact 具/つま spouse pair, and they do not establish that the source character is a typo for 妻. The metalinguistic example reads ぐ and does not teach 具/つま.",
    "action": "HOLD_SOURCE_IDENTITY_WITHOUT_AUTOMATIC_WIFE_SUBSTITUTION",
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kanji/0001673700/",
        "dictionary": "漢字ペディア（日本漢字能力検定協会）",
        "summary": "The kanji entry lists つま among out-of-table readings.",
        "verifiedOn": "2026-10-23"
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%85%B7-482058",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "summary": "Historical spouse/companion senses occur under the ぐ headword.",
        "verifiedOn": "2026-10-23"
      }
    ],
    "remaining": [
      "UNVERIFIED: trace the exact original JMdict/Source005 spelling-reading-sense restrictions and sourceEntryId before deciding whether the pair is licensed.",
      "Obtain a lexical dictionary entry linking the exact 具/つま pair to the spouse sense, or document why a separate candidate is required; do not silently replace it with 妻.",
      "Resolve register and full bilingual example evidence for the selected lexical identity."
    ]
  },
  {
    "selectionId": "V170S005D000376",
    "expectedSource": {
      "japanese": "児",
      "kana": "こ"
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
    "issue": "ATTESTED_LEXICAL_VARIANT_WITH_META_ONLY_EXAMPLE",
    "confidence": "HIGH",
    "rationale": "漢字ペディア has a lexical 児/こ entry for a child/infant or one's child. 大辞泉 also includes 児 as a spelling under the noun こ. Bound-form-only is therefore too strong. The current sentence mentions the kanji with じ reading; it does not exemplify the source こ lexeme, and the compound-element-only gloss needs reassessment.",
    "action": "HOLD_FOR_ORDINARY_KO_EXAMPLE_AND_GLOSS_REVIEW",
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kotoba/0002864800",
        "dictionary": "漢字ペディア（日本漢字能力検定協会）",
        "summary": "The lexical entry is 児/こ with child and offspring senses.",
        "verifiedOn": "2026-10-23"
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%AD%90-3235",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "summary": "The noun こ lists 子 and 児 spellings.",
        "verifiedOn": "2026-10-23"
      }
    ],
    "remaining": [
      "Author and independently review an ordinary 児/こ example with aligned Japanese/kana and EN/zh-TW translations.",
      "Reassess the compound-element-only gloss, orthographic register and curriculum fit, including existing 子/こ identity and sense coverage."
    ]
  },
  {
    "selectionId": "V170S005D000396",
    "expectedSource": {
      "japanese": "事由",
      "kana": "じゆう"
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
    "issue": "ATTESTED_REASON_SENSE_WITH_CURRICULUM_REVIEW_PENDING",
    "confidence": "HIGH",
    "rationale": "漢字ペディア explicitly supports 事由/じゆう, a reason sense and the 欠席の事由 collocation, while distinguishing a legal sense. The current reason-for-absence Japanese/kana and EN/zh-TW translations are semantically aligned by AI usage assessment. Dictionary attestation alone does not establish the intended curriculum level or every register claim.",
    "action": "RETAIN_ATTESTED_IDENTITY_PENDING_CURRICULUM_AND_REGISTER_REVIEW",
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kotoba/0002868600",
        "dictionary": "漢字ペディア（日本漢字能力検定協会）",
        "summary": "The entry supplies じゆう, ordinary reason and legal senses, and an absence-reason collocation.",
        "verifiedOn": "2026-10-23"
      }
    ],
    "remaining": [
      "UNVERIFIED: obtain curriculum-level evidence or an explicit suitability rationale; no JLPT membership is inferred from the dictionary.",
      "Review general reason versus legal sense coverage in both locales; formal-register suitability and translation alignment are AI usage judgments, not dictionary-certified curriculum approval."
    ]
  }
];
