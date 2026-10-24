'use strict';
// Individually authored scoped GPT-6 AI rechecks; prior full-entry reports and current drafts are not changed.
module.exports = [
  {
    "selectionId": "N4S005B003-212",
    "practiceBatchNumber": 1,
    "expectedBaseRecord": {
      "selectionId": "N4S005B003-212",
      "sourceRef": "Source005:1214290",
      "sourceSnapshot": {
        "slot": 5,
        "selectionId": "N4S005B003-212",
        "sourceOrigin": "SOURCE005_RESERVE",
        "sourceRef": "Source005:1214290",
        "sourceEntryId": "1214290",
        "japanese": "簡潔",
        "kana": "かんけつ",
        "sourcePosEvidence": [
          "A-na"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "簡潔",
          "correctedKana": "",
          "romaji": "kanketsu",
          "baseForm": "簡潔",
          "meanings": {
            "en": "concise; succinct",
            "zh-TW": "簡潔的；精簡的"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "説明は簡潔にしてください。",
          "coreExampleKana": "せつめいは かんけつに して ください。",
          "coreExampleTranslations": {
            "en": "Please keep the explanation concise.",
            "zh-TW": "請把說明寫得簡潔些。"
          },
          "reviewerId": "",
          "reviewDate": "",
          "reviewEvidence": "",
          "exampleReviewEvidence": "",
          "draftReviewNote": "Provisional: linguistic, orthographic, curriculum and example review pending.",
          "reviewerApproved": false,
          "coreExampleReviewed": false
        },
        "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
        "eligibleForPromotion": false
      },
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-23",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-23 full-entry practice batch 1"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "BILINGUAL_PRECISION",
      "original": {
        "sourceHeadword": "簡潔",
        "sourceKana": "かんけつ",
        "draft": {
          "selectionId": "N4S005B003-212",
          "romaji": "kanketsu",
          "baseForm": "簡潔",
          "canonicalHeadword": "簡潔",
          "meanings": {
            "en": "concise; succinct",
            "zh-TW": "簡潔的；精簡的"
          },
          "reviewNote": "Provisional: linguistic, orthographic, curriculum and example review pending.",
          "coreExampleJapanese": "説明は簡潔にしてください。",
          "coreExampleKana": "せつめいは かんけつに して ください。",
          "coreExampleTranslations": {
            "en": "Please keep the explanation concise.",
            "zh-TW": "請把說明寫得簡潔些。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "簡潔",
        "kana": "かんけつ",
        "draft": {
          "selectionId": "N4S005B003-212",
          "romaji": "kanketsu",
          "baseForm": "簡潔",
          "canonicalHeadword": "簡潔",
          "meanings": {
            "en": "concise; succinct",
            "zh-TW": "簡潔的；精簡的"
          },
          "reviewNote": "Provisional: linguistic, orthographic, curriculum and example review pending.",
          "coreExampleJapanese": "説明は簡潔にしてください。",
          "coreExampleKana": "せつめいは かんけつに して ください。",
          "coreExampleTranslations": {
            "en": "Please keep the explanation concise.",
            "zh-TW": "請讓說明簡潔些。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleTranslations": {
            "en": "Please keep the explanation concise.",
            "zh-TW": "請讓說明簡潔些。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "AI_RECOMMEND_CORRECT",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "SUPPORTED",
          "basis": "DICTIONARY_AND_SOURCE",
          "rationale": "Concise, clear and to the point is the selected sense."
        },
        "romaji": {
          "finding": "SUPPORTED",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "The draft kanketsu matches かんけつ using the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
        },
        "orthographyPos": {
          "finding": "SUPPORTED",
          "basis": "SOURCE_AND_DICTIONARY",
          "rationale": "Preserve 簡潔 / かんけつ and source A-na. The selected modern spelling and lexical category fit this use; no source rewrite is proposed."
        },
        "meanings": {
          "finding": "SUPPORTED",
          "basis": "AI_SENSE_COMPARISON",
          "rationale": "Concise, clear and to the point is the selected sense. English is medium-neutral. Chinese 寫得 adds writing absent from Japanese; propose 請讓說明簡潔些。"
        },
        "japaneseExample": {
          "finding": "SUPPORTED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "説明は簡潔にしてください is a natural request without specifying spoken or written medium."
        },
        "exampleKana": {
          "finding": "SUPPORTED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Read the complete example against the Japanese: せつめいは かんけつに して ください。 Spacing is pedagogical; particles and inflected readings are consistent."
        },
        "english": {
          "finding": "SUPPORTED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "English is medium-neutral. Chinese 寫得 adds writing absent from Japanese; propose 請讓說明簡潔些。"
        },
        "traditionalChinese": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "English is medium-neutral. Chinese 寫得 adds writing absent from Japanese; propose 請讓說明簡潔些。"
        },
        "curriculumRegister": {
          "finding": "AI_RATIONALE_PROVIDED",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "Useful for requests about explanations in writing or speech; preserve medium neutrality.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "NO_CURRENT_CANONICAL_COLLISION",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "簡潔",
            "kana": "かんけつ",
            "exactMasterIds": [],
            "sameKanaMasterIds": [],
            "blockers": [],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1214290",
          "sourceSelection": {
            "selectionId": "N4S005B003-212",
            "reviewSlotId": "N4S005B003-R393",
            "entryId": "1214290",
            "japanese": "簡潔",
            "kana": "かんけつ",
            "controlledPos": "A-na",
            "canonicalHeadword": "簡潔",
            "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
            "lexicalVsConstructionReview": "LEXICAL",
            "registerDomainReview": "GENERAL",
            "sameKanaReview": "REVIEWED",
            "orthographicReview": "CANONICAL_FOR_SELECTION",
            "sourceEvidenceRef": {
              "sourceId": "Source005",
              "entryId": "1214290",
              "japanese": "簡潔",
              "kana": "かんけつ",
              "reconciliationCategory": "additional-exact-new",
              "rawPos": [
                "adj-na"
              ],
              "commonEvidence": [
                "spelling-common",
                "reading-common"
              ],
              "misc": [],
              "field": [],
              "dialect": []
            },
            "decision": "RETAIN"
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "Concise, clear and to the point is the selected sense. 説明は簡潔にしてください is a natural request without specifying spoken or written medium. English is medium-neutral. Chinese 寫得 adds writing absent from Japanese; propose 請讓說明簡潔些。 Useful for requests about explanations in writing or speech; preserve medium neutrality.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/%25E7%25B0%25A1%25E6%25BD%2594-469627",
          "dictionary": "デジタル大辞泉（コトバンク）",
          "verifiedOn": "2026-10-23",
          "summary": "Concise, clear and to the point is the selected sense."
        },
        {
          "type": "PROJECT_SOURCE",
          "path": "web/data/n4-source005-selection-batch003.js",
          "entryId": "1214290",
          "method": "Exact retained-selection and sourceEvidenceRef comparison; selection is not JLPT or editorial approval."
        }
      ],
      "remainingEvidence": [
        "Review the exact proposed bilingual correction against the complete current draft before applying it."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "The Chinese revision removes an unsupported writing medium: 説明 can be spoken or written. English already preserves concise explanation. Full せつめいはかんけつにしてください remains aligned. Preserve the original double-percent-encoded citation and add a separately inspected direct publisher URL; do not rewrite historical citation provenance.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/簡潔-469627",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "inspectionScope": "LEXICAL_SCOPE_ONLY_NOT_TRANSLATION_CERTIFICATION",
        "summary": "The direct publisher entry defines concise/succinct; no medium of explanation is required. The historical double-percent-encoded citation is retained separately."
      }
    ],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ],
    "citationRepairEvidence": {
      "status": "DOUBLE_PERCENT_ENCODING_PRESERVED",
      "originalUrl": "https://kotobank.jp/word/%25E7%25B0%25A1%25E6%25BD%2594-469627",
      "inspectedReplacementUrl": "https://kotobank.jp/word/簡潔-469627",
      "originalVerificationDateUnchanged": true
    }
  },
  {
    "selectionId": "N4S005B003-225",
    "practiceBatchNumber": 1,
    "expectedBaseRecord": {
      "selectionId": "N4S005B003-225",
      "sourceRef": "Source005:1189280",
      "sourceSnapshot": {
        "slot": 18,
        "selectionId": "N4S005B003-225",
        "sourceOrigin": "SOURCE005_RESERVE",
        "sourceRef": "Source005:1189280",
        "sourceEntryId": "1189280",
        "japanese": "何かと",
        "kana": "なにかと",
        "sourcePosEvidence": [
          "ADV"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "何かと",
          "correctedKana": "",
          "romaji": "nanikato",
          "baseForm": "何かと",
          "meanings": {
            "en": "in various ways; often",
            "zh-TW": "各方面；動不動就"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "引っ越しには何かとお金がかかります。",
          "coreExampleKana": "ひっこしには なにかと おかねが かかります。",
          "coreExampleTranslations": {
            "en": "Moving involves all sorts of expenses.",
            "zh-TW": "搬家在各方面都需要花錢。"
          },
          "reviewerId": "",
          "reviewDate": "",
          "reviewEvidence": "",
          "exampleReviewEvidence": "",
          "draftReviewNote": "Provisional: linguistic, orthographic, curriculum and example review pending.",
          "reviewerApproved": false,
          "coreExampleReviewed": false
        },
        "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
        "eligibleForPromotion": false
      },
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-23",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-23 full-entry practice batch 1"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "BILINGUAL_PRECISION",
      "original": {
        "sourceHeadword": "何かと",
        "sourceKana": "なにかと",
        "draft": {
          "selectionId": "N4S005B003-225",
          "romaji": "nanikato",
          "baseForm": "何かと",
          "canonicalHeadword": "何かと",
          "meanings": {
            "en": "in various ways; often",
            "zh-TW": "各方面；動不動就"
          },
          "reviewNote": "Provisional: linguistic, orthographic, curriculum and example review pending.",
          "coreExampleJapanese": "引っ越しには何かとお金がかかります。",
          "coreExampleKana": "ひっこしには なにかと おかねが かかります。",
          "coreExampleTranslations": {
            "en": "Moving involves all sorts of expenses.",
            "zh-TW": "搬家在各方面都需要花錢。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "何かと",
        "kana": "なにかと",
        "draft": {
          "selectionId": "N4S005B003-225",
          "romaji": "nanikato",
          "baseForm": "何かと",
          "canonicalHeadword": "何かと",
          "meanings": {
            "en": "in various ways; one thing and another",
            "zh-TW": "各方面；種種事情"
          },
          "reviewNote": "Provisional: linguistic, orthographic, curriculum and example review pending.",
          "coreExampleJapanese": "引っ越しには何かとお金がかかります。",
          "coreExampleKana": "ひっこしには なにかと おかねが かかります。",
          "coreExampleTranslations": {
            "en": "Moving involves all sorts of expenses.",
            "zh-TW": "搬家在各方面都需要花錢。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "meanings": {
            "en": "in various ways; one thing and another",
            "zh-TW": "各方面；種種事情"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "AI_RECOMMEND_CORRECT",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "SUPPORTED",
          "basis": "DICTIONARY_AND_SOURCE",
          "rationale": "Various matters/one thing and another is selected, rather than generic repeated frequency."
        },
        "romaji": {
          "finding": "SUPPORTED",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "The draft nanikato matches なにかと using the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
        },
        "orthographyPos": {
          "finding": "SUPPORTED",
          "basis": "SOURCE_AND_DICTIONARY",
          "rationale": "Preserve 何かと / なにかと and source ADV. The selected modern spelling and lexical category fit this use; no source rewrite is proposed."
        },
        "meanings": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_SENSE_COMPARISON",
          "rationale": "Various matters/one thing and another is selected, rather than generic repeated frequency. The example translations align. Gloss often / 動不動就 can teach frequency as the core meaning; propose in various ways; one thing and another / 各方面；種種事情."
        },
        "japaneseExample": {
          "finding": "SUPPORTED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "引っ越しには何かとお金がかかる naturally describes varied moving expenses."
        },
        "exampleKana": {
          "finding": "SUPPORTED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Read the complete example against the Japanese: ひっこしには なにかと おかねが かかります。 Spacing is pedagogical; particles and inflected readings are consistent."
        },
        "english": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "The example translations align. Gloss often / 動不動就 can teach frequency as the core meaning; propose in various ways; one thing and another / 各方面；種種事情."
        },
        "traditionalChinese": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "The example translations align. Gloss often / 動不動就 can teach frequency as the core meaning; propose in various ways; one thing and another / 各方面；種種事情."
        },
        "curriculumRegister": {
          "finding": "AI_RATIONALE_PROVIDED",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "Useful diverse causes/expenses descriptions; distinguish 何かと from 何かと言えば.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "NO_CURRENT_CANONICAL_COLLISION",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "何かと",
            "kana": "なにかと",
            "exactMasterIds": [],
            "sameKanaMasterIds": [],
            "blockers": [],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1189280",
          "sourceSelection": {
            "selectionId": "N4S005B003-225",
            "reviewSlotId": "N4S005B003-R430",
            "entryId": "1189280",
            "japanese": "何かと",
            "kana": "なにかと",
            "controlledPos": "ADV",
            "canonicalHeadword": "何かと",
            "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
            "lexicalVsConstructionReview": "LEXICAL",
            "registerDomainReview": "GENERAL",
            "sameKanaReview": "REVIEWED",
            "orthographicReview": "CANONICAL_FOR_SELECTION",
            "sourceEvidenceRef": {
              "sourceId": "Source005",
              "entryId": "1189280",
              "japanese": "何かと",
              "kana": "なにかと",
              "reconciliationCategory": "additional-exact-new",
              "rawPos": [
                "adv"
              ],
              "commonEvidence": [
                "spelling-common",
                "reading-common"
              ],
              "misc": [],
              "field": [],
              "dialect": []
            },
            "decision": "RETAIN"
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "Various matters/one thing and another is selected, rather than generic repeated frequency. 引っ越しには何かとお金がかかる naturally describes varied moving expenses. The example translations align. Gloss often / 動不動就 can teach frequency as the core meaning; propose in various ways; one thing and another / 各方面；種種事情. Useful diverse causes/expenses descriptions; distinguish 何かと from 何かと言えば.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/%E4%BD%95%E5%BD%BC%E3%81%A8-589257",
          "dictionary": "デジタル大辞泉（コトバンク）",
          "verifiedOn": "2026-10-23",
          "summary": "Various matters/one thing and another is selected, rather than generic repeated frequency."
        },
        {
          "type": "PROJECT_SOURCE",
          "path": "web/data/n4-source005-selection-batch003.js",
          "entryId": "1189280",
          "method": "Exact retained-selection and sourceEvidenceRef comparison; selection is not JLPT or editorial approval."
        }
      ],
      "remainingEvidence": [
        "Review the exact proposed bilingual correction against the complete current draft before applying it."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Various ways/one thing and another fits moving expenses better than frequency-only often/動不動就. The unchanged sentence and ひっこしにはなにかとおかねがかかります align. 種種事情 is a gloss of varied circumstances rather than a noun POS reassignment; raw source and curricular scope remain pending.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "N4S005B004R054",
    "practiceBatchNumber": 2,
    "expectedBaseRecord": {
      "selectionId": "N4S005B004R054",
      "sourceRef": "Source005:1002370",
      "sourceSnapshot": {
        "slot": 39,
        "selectionId": "N4S005B004R054",
        "sourceOrigin": "SOURCE005_RESERVE",
        "sourceRef": "Source005:1002370",
        "sourceEntryId": "1002370",
        "japanese": "お袋",
        "kana": "おふくろ",
        "sourcePosEvidence": [
          "N"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "お袋",
          "correctedKana": "",
          "romaji": "ofukuro",
          "baseForm": "お袋",
          "meanings": {
            "en": "my mother (informal)",
            "zh-TW": "我媽（非正式說法）"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "お袋は元気です。",
          "coreExampleKana": "おふくろは げんきです。",
          "coreExampleTranslations": {
            "en": "My mom is doing well.",
            "zh-TW": "我媽身體很好。"
          },
          "reviewerId": "",
          "reviewDate": "",
          "reviewEvidence": "",
          "exampleReviewEvidence": "",
          "draftReviewNote": "Draft: Check familiar register and speaker-specific nuance.",
          "reviewerApproved": false,
          "coreExampleReviewed": false
        },
        "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
        "eligibleForPromotion": false
      },
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-23",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-23 full-entry practice batch 2"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "REGISTER_QUALIFICATION",
      "original": {
        "sourceHeadword": "お袋",
        "sourceKana": "おふくろ",
        "draft": {
          "selectionId": "N4S005B004R054",
          "romaji": "ofukuro",
          "baseForm": "お袋",
          "canonicalHeadword": "お袋",
          "meanings": {
            "en": "my mother (informal)",
            "zh-TW": "我媽（非正式說法）"
          },
          "reviewNote": "Draft: Check familiar register and speaker-specific nuance.",
          "coreExampleJapanese": "お袋は元気です。",
          "coreExampleKana": "おふくろは げんきです。",
          "coreExampleTranslations": {
            "en": "My mom is doing well.",
            "zh-TW": "我媽身體很好。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "お袋",
        "kana": "おふくろ",
        "draft": {
          "selectionId": "N4S005B004R054",
          "romaji": "ofukuro",
          "baseForm": "お袋",
          "canonicalHeadword": "お袋",
          "meanings": {
            "en": "my mother (informal; chiefly male speech)",
            "zh-TW": "我媽（非正式；現代多為男性用語）"
          },
          "reviewNote": "Draft: Check familiar register and speaker-specific nuance.",
          "coreExampleJapanese": "お袋は元気です。",
          "coreExampleKana": "おふくろは げんきです。",
          "coreExampleTranslations": {
            "en": "My mom is doing well.",
            "zh-TW": "我媽身體很好。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "meanings": {
            "en": "my mother (informal; chiefly male speech)",
            "zh-TW": "我媽（非正式；現代多為男性用語）"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "AI_RECOMMEND_CORRECT",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "SUPPORTED",
          "basis": "DICTIONARY_AND_SOURCE",
          "rationale": "お袋 is familiar reference to one's own mother; 大辞泉 notes chiefly male speakers in present-day use, not exclusively men."
        },
        "romaji": {
          "finding": "SUPPORTED",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "ofukuro matches おふくろ under the existing plain Latin convention; サボる retains the katakana spelling where present. This is AI reading comparison, not dictionary romanization."
        },
        "orthographyPos": {
          "finding": "SUPPORTED",
          "basis": "SOURCE_AND_DICTIONARY",
          "rationale": "Retain お袋 / おふくろ and source N. The selected lexical entry and prefixed spelling are attested; no source rewrite is proposed."
        },
        "meanings": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_SENSE_COMPARISON",
          "rationale": "お袋 is familiar reference to one's own mother; 大辞泉 notes chiefly male speakers in present-day use, not exclusively men. My mom is doing well / 我媽身體很好 agrees. Add chiefly-male usage qualification to both glosses instead of implying a universally interchangeable mother term."
        },
        "japaneseExample": {
          "finding": "SUPPORTED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "お袋は元気です is a natural informal report about the speaker's mother."
        },
        "exampleKana": {
          "finding": "SUPPORTED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Complete example reading considered: おふくろは げんきです。 Particles and inflected readings agree; spacing is pedagogical and katakana source forms are retained."
        },
        "english": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "My mom is doing well / 我媽身體很好 agrees. Add chiefly-male usage qualification to both glosses instead of implying a universally interchangeable mother term."
        },
        "traditionalChinese": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "My mom is doing well / 我媽身體很好 agrees. Add chiefly-male usage qualification to both glosses instead of implying a universally interchangeable mother term."
        },
        "curriculumRegister": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "Useful register contrast with 母 V000024 and お母さん V000526; the chiefly-male qualification is a usage tendency, not a prohibition.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "NO_CURRENT_CANONICAL_COLLISION",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "お袋",
            "kana": "おふくろ",
            "exactMasterIds": [],
            "sameKanaMasterIds": [],
            "blockers": [],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "relatedMasterSnapshots": [
            {
              "id": "V000024",
              "japanese": "母",
              "kana": "はは",
              "pos": "N",
              "meanings": {
                "zh-TW": "母親；媽媽（自己的）",
                "en": "mother; my mother"
              }
            },
            {
              "id": "V000526",
              "japanese": "お母さん",
              "kana": "おかあさん",
              "pos": "N",
              "meanings": {
                "zh-TW": "母親；媽媽（敬稱）",
                "en": "mother; mom (respectful/familiar)"
              }
            }
          ],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1002370",
          "sourceSelection": {
            "reviewId": "N4S005B004R054",
            "japanese": "お袋",
            "kana": "おふくろ",
            "controlledPos": "N",
            "canonicalHeadword": "お袋",
            "sourceCategory": "additional-exact-new",
            "sourceEntryId": "1002370",
            "sourceGloss": "(one's) mother",
            "decision": "RETAIN",
            "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
            "lexicalVsConstructionReview": "LEXICAL",
            "registerDomainReview": "GENERAL",
            "sameKanaReview": "REVIEWED",
            "orthographicReview": "CANONICAL_FOR_SELECTION"
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "お袋 is familiar reference to one's own mother; 大辞泉 notes chiefly male speakers in present-day use, not exclusively men. お袋は元気です is a natural informal report about the speaker's mother. My mom is doing well / 我媽身體很好 agrees. Add chiefly-male usage qualification to both glosses instead of implying a universally interchangeable mother term. Useful register contrast with 母 V000024 and お母さん V000526; the chiefly-male qualification is a usage tendency, not a prohibition.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/%E5%BE%A1%E8%A2%8B-454143",
          "dictionary": "デジタル大辞泉（コトバンク）",
          "verifiedOn": "2026-10-23",
          "summary": "お袋 is familiar reference to one's own mother; 大辞泉 notes chiefly male speakers in present-day use, not exclusively men."
        },
        {
          "type": "PROJECT_SOURCE",
          "path": "web/data/n4-source005-selection-batch004.js",
          "entryId": "1002370",
          "method": "Exact retained-selection comparison; selection is not JLPT or editorial approval."
        }
      ],
      "remainingEvidence": [
        "Review the proposed chiefly-male qualification in both locales before applying it; avoid converting a usage tendency into an exclusive gender rule."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Chiefly male informal own-mother usage is a register limitation, not a prohibition on other speakers. おふくろはげんきです and both mother-doing-well translations remain compatible. The proposal does not make お袋 an appropriate general address to another person's mother.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "N4S005B004R109",
    "practiceBatchNumber": 3,
    "expectedBaseRecord": {
      "selectionId": "N4S005B004R109",
      "sourceRef": "Source005:1158690",
      "sourceSnapshot": {
        "slot": 55,
        "selectionId": "N4S005B004R109",
        "sourceOrigin": "SOURCE005_RESERVE",
        "sourceRef": "Source005:1158690",
        "sourceEntryId": "1158690",
        "japanese": "萎れる",
        "kana": "しおれる",
        "sourcePosEvidence": [
          "V2"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "萎れる",
          "correctedKana": "",
          "romaji": "shioreru",
          "baseForm": "萎れる",
          "meanings": {
            "en": "to wilt; to droop",
            "zh-TW": "枯萎；凋謝"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "花が萎れる前に水をあげましょう。",
          "coreExampleKana": "はなが しおれるまえに みずを あげましょう。",
          "coreExampleTranslations": {
            "en": "Let's water the flowers before they wilt.",
            "zh-TW": "趁花枯萎之前澆水吧。"
          },
          "reviewerId": "",
          "reviewDate": "",
          "reviewEvidence": "",
          "exampleReviewEvidence": "",
          "draftReviewNote": "Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.",
          "reviewerApproved": false,
          "coreExampleReviewed": false
        },
        "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
        "eligibleForPromotion": false
      },
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-23",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-23 full-entry practice batch 3"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "BILINGUAL_PRECISION",
      "original": {
        "sourceHeadword": "萎れる",
        "sourceKana": "しおれる",
        "draft": {
          "selectionId": "N4S005B004R109",
          "romaji": "shioreru",
          "baseForm": "萎れる",
          "canonicalHeadword": "萎れる",
          "meanings": {
            "en": "to wilt; to droop",
            "zh-TW": "枯萎；凋謝"
          },
          "reviewNote": "Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.",
          "coreExampleJapanese": "花が萎れる前に水をあげましょう。",
          "coreExampleKana": "はなが しおれるまえに みずを あげましょう。",
          "coreExampleTranslations": {
            "en": "Let's water the flowers before they wilt.",
            "zh-TW": "趁花枯萎之前澆水吧。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "萎れる",
        "kana": "しおれる",
        "draft": {
          "selectionId": "N4S005B004R109",
          "romaji": "shioreru",
          "baseForm": "萎れる",
          "canonicalHeadword": "萎れる",
          "meanings": {
            "en": "to wilt; to droop",
            "zh-TW": "萎蔫；低垂"
          },
          "reviewNote": "Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.",
          "coreExampleJapanese": "花が萎れる前に水をあげましょう。",
          "coreExampleKana": "はなが しおれるまえに みずを あげましょう。",
          "coreExampleTranslations": {
            "en": "Let's water the flowers before they wilt.",
            "zh-TW": "在花朵萎蔫之前澆水吧。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "meanings": {
            "en": "to wilt; to droop",
            "zh-TW": "萎蔫；低垂"
          },
          "coreExampleTranslations": {
            "en": "Let's water the flowers before they wilt.",
            "zh-TW": "在花朵萎蔫之前澆水吧。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "AI_RECOMMEND_CORRECT",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "SUPPORTED",
          "basis": "DICTIONARY_AND_SOURCE",
          "rationale": "萎れる/しおれる is wilting/drooping, often reversible with improved conditions; it need not mean dying or shedding flowers."
        },
        "romaji": {
          "finding": "SUPPORTED",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "shioreru matches しおれる under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
        },
        "orthographyPos": {
          "finding": "SUPPORTED",
          "basis": "SOURCE_AND_DICTIONARY",
          "rationale": "Preserve 萎れる / しおれる and source V2. The selected verb is ichidan (V2); lexical status and same-kana overlap are considered separately."
        },
        "meanings": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_SENSE_COMPARISON",
          "rationale": "萎れる/しおれる is wilting/drooping, often reversible with improved conditions; it need not mean dying or shedding flowers. English wilt is precise. Chinese 凋謝 can imply flowers fading/falling; propose 萎蔫/低垂 wording for the gloss and example rather than equating wilting with flower death."
        },
        "japaneseExample": {
          "finding": "SUPPORTED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "花が萎れる前に水をあげましょう is a natural invitation to water before wilting."
        },
        "exampleKana": {
          "finding": "SUPPORTED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Complete example reading considered: はなが しおれるまえに みずを あげましょう。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
        },
        "english": {
          "finding": "SUPPORTED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "English wilt is precise. Chinese 凋謝 can imply flowers fading/falling; propose 萎蔫/低垂 wording for the gloss and example rather than equating wilting with flower death."
        },
        "traditionalChinese": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "English wilt is precise. Chinese 凋謝 can imply flowers fading/falling; propose 萎蔫/低垂 wording for the gloss and example rather than equating wilting with flower death."
        },
        "curriculumRegister": {
          "finding": "AI_RATIONALE_PROVIDED",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "Useful plant-state vocabulary; the narrower Chinese proposal is an AI precision judgment informed by the dictionary distinction, not a claim that every use of 枯萎 is invalid.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "NO_CURRENT_CANONICAL_COLLISION",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "萎れる",
            "kana": "しおれる",
            "exactMasterIds": [],
            "sameKanaMasterIds": [],
            "blockers": [],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "relatedMasterSnapshots": [],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1158690",
          "sourceSelection": {
            "reviewId": "N4S005B004R109",
            "japanese": "萎れる",
            "kana": "しおれる",
            "controlledPos": "V2",
            "canonicalHeadword": "萎れる",
            "sourceCategory": "additional-exact-new",
            "sourceEntryId": "1158690",
            "sourceGloss": "to wither / to wilt / to droop / to fade / to be dejected / to be disheartened / to be depressed / to be crestfallen",
            "decision": "RETAIN",
            "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
            "lexicalVsConstructionReview": "LEXICAL",
            "registerDomainReview": "GENERAL",
            "sameKanaReview": "REVIEWED",
            "orthographicReview": "CANONICAL_FOR_SELECTION"
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "萎れる/しおれる is wilting/drooping, often reversible with improved conditions; it need not mean dying or shedding flowers. 花が萎れる前に水をあげましょう is a natural invitation to water before wilting. English wilt is precise. Chinese 凋謝 can imply flowers fading/falling; propose 萎蔫/低垂 wording for the gloss and example rather than equating wilting with flower death. Useful plant-state vocabulary; the narrower Chinese proposal is an AI precision judgment informed by the dictionary distinction, not a claim that every use of 枯萎 is invalid.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/%E8%90%8E%E3%82%8C%E3%82%8B-517011",
          "dictionary": "デジタル大辞泉（コトバンク）",
          "verifiedOn": "2026-10-23",
          "summary": "萎れる/しおれる is wilting/drooping, often reversible with improved conditions; it need not mean dying or shedding flowers."
        },
        {
          "type": "PROJECT_SOURCE",
          "path": "web/data/n4-source005-selection-batch004.js",
          "entryId": "1158690",
          "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
        }
      ],
      "remainingEvidence": [
        "Review the exact proposed bilingual precision changes against the full current draft before applying them."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "萎蔫/低垂 avoids equating reversible wilting with permanent death or flower shedding. はながしおれるまえにみずをあげましょう and both suggestions to water before wilting align. Traditional Chinese lexical familiarity and audience choice still need editorial review; botany is not being clinically certified.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "N4S005B004R126",
    "practiceBatchNumber": 3,
    "expectedBaseRecord": {
      "selectionId": "N4S005B004R126",
      "sourceRef": "Source005:1151090",
      "sourceSnapshot": {
        "slot": 62,
        "selectionId": "N4S005B004R126",
        "sourceOrigin": "SOURCE005_RESERVE",
        "sourceRef": "Source005:1151090",
        "sourceEntryId": "1151090",
        "japanese": "愛用",
        "kana": "あいよう",
        "sourcePosEvidence": [
          "V3"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "愛用",
          "correctedKana": "",
          "romaji": "aiyou",
          "baseForm": "愛用",
          "meanings": {
            "en": "regular use; favorite use",
            "zh-TW": "愛用；經常使用"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "このペンを長年愛用しています。",
          "coreExampleKana": "この ペンを ながねん あいようして います。",
          "coreExampleTranslations": {
            "en": "I have used this pen for years.",
            "zh-TW": "我多年來一直愛用這支筆。"
          },
          "reviewerId": "",
          "reviewDate": "",
          "reviewEvidence": "",
          "exampleReviewEvidence": "",
          "draftReviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
          "reviewerApproved": false,
          "coreExampleReviewed": false
        },
        "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
        "eligibleForPromotion": false
      },
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-23",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-23 full-entry practice batch 3"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "BILINGUAL_PRECISION",
      "original": {
        "sourceHeadword": "愛用",
        "sourceKana": "あいよう",
        "draft": {
          "selectionId": "N4S005B004R126",
          "romaji": "aiyou",
          "baseForm": "愛用",
          "canonicalHeadword": "愛用",
          "meanings": {
            "en": "regular use; favorite use",
            "zh-TW": "愛用；經常使用"
          },
          "reviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
          "coreExampleJapanese": "このペンを長年愛用しています。",
          "coreExampleKana": "この ペンを ながねん あいようして います。",
          "coreExampleTranslations": {
            "en": "I have used this pen for years.",
            "zh-TW": "我多年來一直愛用這支筆。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "愛用",
        "kana": "あいよう",
        "draft": {
          "selectionId": "N4S005B004R126",
          "romaji": "aiyou",
          "baseForm": "愛用",
          "canonicalHeadword": "愛用",
          "meanings": {
            "en": "to use regularly with fondness; habitual use of a favorite item",
            "zh-TW": "愛用；經常使用"
          },
          "reviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
          "coreExampleJapanese": "このペンを長年愛用しています。",
          "coreExampleKana": "この ペンを ながねん あいようして います。",
          "coreExampleTranslations": {
            "en": "I've been happily using this pen for years.",
            "zh-TW": "我多年來一直愛用這支筆。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "meanings": {
            "en": "to use regularly with fondness; habitual use of a favorite item",
            "zh-TW": "愛用；經常使用"
          },
          "coreExampleTranslations": {
            "en": "I've been happily using this pen for years.",
            "zh-TW": "我多年來一直愛用這支筆。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "AI_RECOMMEND_CORRECT",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "SUPPORTED",
          "basis": "DICTIONARY_AND_SOURCE",
          "rationale": "愛用 is a noun/suru expression meaning regularly using something one likes, not merely generic repeated use."
        },
        "romaji": {
          "finding": "SUPPORTED",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "aiyou matches あいよう under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
        },
        "orthographyPos": {
          "finding": "SUPPORTED",
          "basis": "SOURCE_AND_DICTIONARY",
          "rationale": "Preserve 愛用 / あいよう and source V3. The selected expression belongs to the suru family (V3); this report adds no conjugation logic."
        },
        "meanings": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_SENSE_COMPARISON",
          "rationale": "愛用 is a noun/suru expression meaning regularly using something one likes, not merely generic repeated use. Favorite use is awkward English and the example omits preference. Propose a natural fond-use gloss and an English sentence retaining both long use and liking; Chinese already preserves 愛用."
        },
        "japaneseExample": {
          "finding": "SUPPORTED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "このペンを長年愛用しています naturally expresses longstanding favored use of this pen."
        },
        "exampleKana": {
          "finding": "SUPPORTED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Complete example reading considered: この ペンを ながねん あいようして います。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
        },
        "english": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Favorite use is awkward English and the example omits preference. Propose a natural fond-use gloss and an English sentence retaining both long use and liking; Chinese already preserves 愛用."
        },
        "traditionalChinese": {
          "finding": "SUPPORTED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Favorite use is awkward English and the example omits preference. Propose a natural fond-use gloss and an English sentence retaining both long use and liking; Chinese already preserves 愛用."
        },
        "curriculumRegister": {
          "finding": "AI_RATIONALE_PROVIDED",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "Useful preferences and possessions; clarify the favored-use component instead of treating any frequent use as 愛用.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "NO_CURRENT_CANONICAL_COLLISION",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "愛用",
            "kana": "あいよう",
            "exactMasterIds": [],
            "sameKanaMasterIds": [],
            "blockers": [],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "relatedMasterSnapshots": [],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1151090",
          "sourceSelection": {
            "reviewId": "N4S005B004R126",
            "japanese": "愛用",
            "kana": "あいよう",
            "controlledPos": "V3",
            "canonicalHeadword": "愛用",
            "sourceCategory": "additional-exact-new",
            "sourceEntryId": "1151090",
            "sourceGloss": "favorite / favourite / habitually used",
            "decision": "RETAIN",
            "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
            "lexicalVsConstructionReview": "LEXICAL",
            "registerDomainReview": "GENERAL",
            "sameKanaReview": "REVIEWED",
            "orthographicReview": "CANONICAL_FOR_SELECTION"
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "愛用 is a noun/suru expression meaning regularly using something one likes, not merely generic repeated use. このペンを長年愛用しています naturally expresses longstanding favored use of this pen. Favorite use is awkward English and the example omits preference. Propose a natural fond-use gloss and an English sentence retaining both long use and liking; Chinese already preserves 愛用. Useful preferences and possessions; clarify the favored-use component instead of treating any frequent use as 愛用.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/%E6%84%9B%E7%94%A8-421944",
          "dictionary": "デジタル大辞泉（コトバンク）",
          "verifiedOn": "2026-10-23",
          "summary": "愛用 is a noun/suru expression meaning regularly using something one likes, not merely generic repeated use."
        },
        {
          "type": "PROJECT_SOURCE",
          "path": "web/data/n4-source005-selection-batch004.js",
          "entryId": "1151090",
          "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
        }
      ],
      "remainingEvidence": [
        "Review the exact proposed bilingual precision changes against the full current draft before applying them."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "The gloss restores affection/favored use missing from simple regular use. Happily in the proposed English is an interpretive affective rendering, stronger than mechanically repeated use; it is not evidence of measured happiness. このペンをながねんあいようしています and Chinese 愛用 retain habitual favored use. Keep that translation limitation visible.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "N4S005B004R150",
    "practiceBatchNumber": 3,
    "expectedBaseRecord": {
      "selectionId": "N4S005B004R150",
      "sourceRef": "Source005:1003730",
      "sourceSnapshot": {
        "slot": 72,
        "selectionId": "N4S005B004R150",
        "sourceOrigin": "SOURCE005_RESERVE",
        "sourceRef": "Source005:1003730",
        "sourceEntryId": "1003730",
        "japanese": "擽ったい",
        "kana": "くすぐったい",
        "sourcePosEvidence": [
          "A-i"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "擽ったい",
          "correctedKana": "",
          "romaji": "kusuguttai",
          "baseForm": "擽ったい",
          "meanings": {
            "en": "ticklish",
            "zh-TW": "怕癢的；發癢的"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "足の裏が擽ったいです。",
          "coreExampleKana": "あしの うらが くすぐったいです。",
          "coreExampleTranslations": {
            "en": "The soles of my feet are ticklish.",
            "zh-TW": "我的腳底很怕癢。"
          },
          "reviewerId": "",
          "reviewDate": "",
          "reviewEvidence": "",
          "exampleReviewEvidence": "",
          "draftReviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
          "reviewerApproved": false,
          "coreExampleReviewed": false
        },
        "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
        "eligibleForPromotion": false
      },
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-23",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-23 full-entry practice batch 3"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "BILINGUAL_PRECISION",
      "original": {
        "sourceHeadword": "擽ったい",
        "sourceKana": "くすぐったい",
        "draft": {
          "selectionId": "N4S005B004R150",
          "romaji": "kusuguttai",
          "baseForm": "擽ったい",
          "canonicalHeadword": "擽ったい",
          "meanings": {
            "en": "ticklish",
            "zh-TW": "怕癢的；發癢的"
          },
          "reviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
          "coreExampleJapanese": "足の裏が擽ったいです。",
          "coreExampleKana": "あしの うらが くすぐったいです。",
          "coreExampleTranslations": {
            "en": "The soles of my feet are ticklish.",
            "zh-TW": "我的腳底很怕癢。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "擽ったい",
        "kana": "くすぐったい",
        "draft": {
          "selectionId": "N4S005B004R150",
          "romaji": "kusuguttai",
          "baseForm": "擽ったい",
          "canonicalHeadword": "擽ったい",
          "meanings": {
            "en": "ticklish",
            "zh-TW": "怕癢的；受搔弄時感到癢的"
          },
          "reviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
          "coreExampleJapanese": "足の裏が擽ったいです。",
          "coreExampleKana": "あしの うらが くすぐったいです。",
          "coreExampleTranslations": {
            "en": "The soles of my feet are ticklish.",
            "zh-TW": "我的腳底很怕癢。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "meanings": {
            "en": "ticklish",
            "zh-TW": "怕癢的；受搔弄時感到癢的"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "AI_RECOMMEND_CORRECT",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "SUPPORTED",
          "basis": "DICTIONARY_AND_SOURCE",
          "rationale": "擽ったい/くすぐったい is an attested ticklish-sensation adjective, with a separate flattered/embarrassed sense not selected."
        },
        "romaji": {
          "finding": "SUPPORTED",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "kusuguttai matches くすぐったい under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
        },
        "orthographyPos": {
          "finding": "SUPPORTED",
          "basis": "SOURCE_AND_DICTIONARY",
          "rationale": "Preserve 擽ったい / くすぐったい and source A-i. The selected form is an i-adjective (A-i); marked kanji are retained as evidence, not silently normalized."
        },
        "meanings": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_SENSE_COMPARISON",
          "rationale": "擽ったい/くすぐったい is an attested ticklish-sensation adjective, with a separate flattered/embarrassed sense not selected. The English and example Chinese describe ticklishness. Generic 發癢 can suggest ordinary itching; propose a Chinese gloss that explicitly links the sensation to tickling."
        },
        "japaneseExample": {
          "finding": "SUPPORTED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "足の裏が擽ったいです naturally refers to the soles being ticklish; the rare kanji remains source evidence."
        },
        "exampleKana": {
          "finding": "SUPPORTED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Complete example reading considered: あしの うらが くすぐったいです。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
        },
        "english": {
          "finding": "SUPPORTED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "The English and example Chinese describe ticklishness. Generic 發癢 can suggest ordinary itching; propose a Chinese gloss that explicitly links the sensation to tickling."
        },
        "traditionalChinese": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "The English and example Chinese describe ticklishness. Generic 發癢 can suggest ordinary itching; propose a Chinese gloss that explicitly links the sensation to tickling."
        },
        "curriculumRegister": {
          "finding": "AI_RATIONALE_PROVIDED",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "Useful sensation vocabulary; distinguish ticklish response from unqualified itchy skin and do not infer a medical condition.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "NO_CURRENT_CANONICAL_COLLISION",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "擽ったい",
            "kana": "くすぐったい",
            "exactMasterIds": [],
            "sameKanaMasterIds": [],
            "blockers": [],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "relatedMasterSnapshots": [],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1003730",
          "sourceSelection": {
            "reviewId": "N4S005B004R150",
            "japanese": "擽ったい",
            "kana": "くすぐったい",
            "controlledPos": "A-i",
            "canonicalHeadword": "擽ったい",
            "sourceCategory": "additional-exact-new",
            "sourceEntryId": "1003730",
            "sourceGloss": "ticklish / embarrassing",
            "decision": "RETAIN",
            "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
            "lexicalVsConstructionReview": "LEXICAL",
            "registerDomainReview": "GENERAL",
            "sameKanaReview": "REVIEWED",
            "orthographicReview": "CANONICAL_FOR_SELECTION"
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "擽ったい/くすぐったい is an attested ticklish-sensation adjective, with a separate flattered/embarrassed sense not selected. 足の裏が擽ったいです naturally refers to the soles being ticklish; the rare kanji remains source evidence. The English and example Chinese describe ticklishness. Generic 發癢 can suggest ordinary itching; propose a Chinese gloss that explicitly links the sensation to tickling. Useful sensation vocabulary; distinguish ticklish response from unqualified itchy skin and do not infer a medical condition.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/%E6%93%BD%E3%81%A4%E3%81%9F%E3%81%84-3210033",
          "dictionary": "デジタル大辞泉（コトバンク）",
          "verifiedOn": "2026-10-23",
          "summary": "擽ったい/くすぐったい is an attested ticklish-sensation adjective, with a separate flattered/embarrassed sense not selected."
        },
        {
          "type": "PROJECT_SOURCE",
          "path": "web/data/n4-source005-selection-batch004.js",
          "entryId": "1003730",
          "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
        }
      ],
      "remainingEvidence": [
        "Review the exact proposed bilingual precision changes against the full current draft before applying them."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "The revised Chinese distinguishes ticklish response to touching from spontaneous itching. あしのうらがくすぐったいです and soles-of-feet translations remain aligned. Figurative embarrassment is not illustrated and the proposal does not settle every 擽ったい sense.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000071",
    "practiceBatchNumber": 7,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000071",
      "sourceRef": "Source005:1157000",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-23",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-23 full-entry practice batch 7"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "易しい",
        "sourceKana": "やさしい",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "易しい",
        "kana": "やさしい",
        "draft": {
          "selectionId": "V170S005D000071",
          "romaji": "yasashii",
          "baseForm": "易しい",
          "canonicalHeadword": "易しい",
          "meanings": {
            "en": "easy; simple",
            "zh-TW": "簡單；容易"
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
        "changes": {
          "meanings": {
            "en": "easy; simple",
            "zh-TW": "簡單；容易"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1157000",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 易しい/やさしい is attested as easy or simple; although etymologically related, its selected sense differs from Master 優しい kind. この問題は易しいです predicates an easy question/problem. Remove the draft’s unqualified variant-spelling gloss label in an unapplied bilingual proposal; it could imply easy and kind differ only in spelling. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment.",
        "Existing Master locale placeholders do not establish complete bilingual equivalence."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Removing variant-spelling annotation is appropriate for ordinary 易しい easy, while 優しい kindness is a different selected sense. このもんだいはやさしいです and both easy-question translations align. The change does not itself adjudicate Master overlap, Chinese placeholders or separate-slot allocation.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000075",
    "practiceBatchNumber": 7,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000075",
      "sourceRef": "Source005:1157760",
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-23",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-23 full-entry practice batch 7"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "異常",
        "sourceKana": "いじょう",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "異常",
        "kana": "いじょう",
        "draft": {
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
            "zh-TW": "發現機器有異常。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleTranslations": {
            "en": "An abnormality was found in the machine.",
            "zh-TW": "發現機器有異常。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedProvisionalComparisons": [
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
          ],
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1157760",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 異常 denotes departure from normal. Dictionary usage compares 異状 as an abnormal state and notes overlapping noun usage; this is not an absolute spelling rule. 機械に異常が見つかりました reports an abnormality found in the machine. Master 以上 is a distinct threshold expression; compare provisional 異状 before slot adjudication. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "發現機器有異常 correctly gives an implicit observer finding a machine abnormality; the old Chinese made the machine appear to discover it. きかいにいじょうがみつかりました and passive English align. 異常/異状 peer allocation remains pending and no actual malfunction is established.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000092",
    "practiceBatchNumber": 8,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000092",
      "sourceRef": "Source005:1165970",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-23",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-23 full-entry practice batch 8"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
      "original": {
        "sourceHeadword": "１番",
        "sourceKana": "いちばん",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "１番",
        "kana": "いちばん",
        "draft": {
          "selectionId": "V170S005D000092",
          "romaji": "ichiban",
          "baseForm": "１番",
          "canonicalHeadword": "１番",
          "meanings": {
            "en": "first; number one; most",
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
        "changes": {
          "meanings": {
            "en": "first; number one; most",
            "zh-TW": "第一；最"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "REJECT_CANDIDATE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1165970",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: この店が１番好きです selects most preferred, matching Master 一番's adverbial sense. The current English gloss first; number one omits that example-selected most sense; propose adding most without applying it. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Adding most covers selected 一番好き superlative without changing the full-width source １. このみせがいちばんすきです and both shop-preference translations align. First position/number one and degree use remain distinct subscopes; no general digit normalization is authorized.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000105",
    "practiceBatchNumber": 9,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000105",
      "sourceRef": "Source005:1174820",
      "sourceSnapshot": {
        "slot": 201,
        "selectionId": "V170S005D000105",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1174820",
        "sourceEntryId": "1174820",
        "japanese": "詠む",
        "kana": "よむ",
        "sourcePosEvidence": [
          "v5m",
          "vt"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "詠む",
          "correctedKana": "",
          "romaji": "yomu",
          "baseForm": "詠む",
          "meanings": {
            "en": "compose a poem; recite",
            "zh-TW": "吟詠；作詩"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "祖母は春の歌を詠みました。",
          "coreExampleKana": "そぼは はるの うたを よみました。",
          "coreExampleTranslations": {
            "en": "My grandmother composed a poem about spring.",
            "zh-TW": "祖母吟詠了一首春天的詩。"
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-23",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-23 full-entry practice batch 9"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "詠む",
        "sourceKana": "よむ",
        "draft": {
          "selectionId": "V170S005D000105",
          "romaji": "yomu",
          "baseForm": "詠む",
          "canonicalHeadword": "詠む",
          "meanings": {
            "en": "compose a poem; recite",
            "zh-TW": "吟詠；作詩"
          },
          "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
          "coreExampleJapanese": "祖母は春の歌を詠みました。",
          "coreExampleKana": "そぼは はるの うたを よみました。",
          "coreExampleTranslations": {
            "en": "My grandmother composed a poem about spring.",
            "zh-TW": "祖母吟詠了一首春天的詩。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [
            "HEADWORD_SURFACE_REQUIRES_INSPECTION"
          ],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "詠む",
        "kana": "よむ",
        "draft": {
          "selectionId": "V170S005D000105",
          "romaji": "yomu",
          "baseForm": "詠む",
          "canonicalHeadword": "詠む",
          "meanings": {
            "en": "compose a poem; recite",
            "zh-TW": "吟詠；作詩"
          },
          "reviewNote": "Provisional discovery sense: verify distinction from same-reading Master entries, contemporary orthography and curriculum suitability.",
          "coreExampleJapanese": "祖母は春の歌を詠みました。",
          "coreExampleKana": "そぼは はるの うたを よみました。",
          "coreExampleTranslations": {
            "en": "My grandmother composed a poem about spring.",
            "zh-TW": "祖母作了一首關於春天的詩。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [
            "HEADWORD_SURFACE_REQUIRES_INSPECTION"
          ],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleTranslations": {
            "en": "My grandmother composed a poem about spring.",
            "zh-TW": "祖母作了一首關於春天的詩。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "読む／詠む explicitly attests よむ for composing poetry, normally written 詠む in that sense. Reading text and composing a poem are related usages, not proof of an unrelated homophone or a duplicate slot."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "yomu compared with source よむ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "祖母は春の歌を詠みました selects the composition interpretation in the current English translation. Chinese 吟詠 can suggest recitation; propose clearer Chinese composition wording while retaining the Japanese and source reading, not declaring all recitation senses invalid. Raw v5m/vt evidence stays unchanged, controlled POS null/PENDING."
        },
        "meanings": {
          "finding": "AI_SENSE_CONSIDERED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"compose a poem; recite\",\"zh-TW\":\"吟詠；作詩\"}. My grandmother composed a poem about spring selects authorship. Proposed Chinese 祖母作了一首關於春天的詩。 makes that choice explicit; original 吟詠 is preserved in the snapshot and the proposal is unapplied."
        },
        "japaneseExample": {
          "finding": "AI_USAGE_CONSIDERED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "祖母は春の歌を詠みました selects the composition interpretation in the current English translation. Chinese 吟詠 can suggest recitation; propose clearer Chinese composition wording while retaining the Japanese and source reading, not declaring all recitation senses invalid."
        },
        "exampleKana": {
          "finding": "AI_READING_CONSIDERED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: そぼは はるの うたを よみました。 祖母は春の歌を詠みました selects the composition interpretation in the current English translation. Chinese 吟詠 can suggest recitation; propose clearer Chinese composition wording while retaining the Japanese and source reading, not declaring all recitation senses invalid."
        },
        "english": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "My grandmother composed a poem about spring selects authorship. Proposed Chinese 祖母作了一首關於春天的詩。 makes that choice explicit; original 吟詠 is preserved in the snapshot and the proposal is unapplied."
        },
        "traditionalChinese": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "My grandmother composed a poem about spring selects authorship. Proposed Chinese 祖母作了一首關於春天的詩。 makes that choice explicit; original 吟詠 is preserved in the snapshot and the proposal is unapplied."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "祖母は春の歌を詠みました selects the composition interpretation in the current English translation. Chinese 吟詠 can suggest recitation; propose clearer Chinese composition wording while retaining the Japanese and source reading, not declaring all recitation senses invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "詠む",
            "kana": "よむ",
            "exactMasterIds": [],
            "sameKanaMasterIds": [
              "V000009"
            ],
            "blockers": [
              "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
            ],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "DISTINCT_SELECTED_SENSES",
            "masterIds": [
              "V000009"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "読む／詠む explicitly attests よむ for composing poetry, normally written 詠む in that sense. Reading text and composing a poem are related usages, not proof of an unrelated homophone or a duplicate slot. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
            "adjudicated": false
          },
          "relatedMasterSnapshots": [
            {
              "id": "V000009",
              "japanese": "読む",
              "kana": "よむ",
              "pos": "V1",
              "meanings": {
                "zh-TW": "閱讀",
                "en": "read"
              }
            }
          ],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1174820",
          "sourceSelection": {
            "selectionId": "V170S005D000105",
            "sourceId": "N4-SRC-005",
            "entryId": "1174820",
            "japanese": "詠む",
            "kana": "よむ",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "v5m",
              "vt"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 祖母は春の歌を詠みました selects the composition interpretation in the current English translation. Chinese 吟詠 can suggest recitation; propose clearer Chinese composition wording while retaining the Japanese and source reading, not declaring all recitation senses invalid. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/%E8%AA%AD%E3%82%80-655005",
          "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
          "verifiedOn": "2026-10-23",
          "summary": "読む／詠む explicitly attests よむ for composing poetry, normally written 詠む in that sense. Reading text and composing a poem are related usages, not proof of an unrelated homophone or a duplicate slot."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
          "summary": "Current V000009 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "作了一首 aligns with the selected compose interpretation of 詠みました instead of Chinese recitation alone. そぼははるのうたをよみました is unchanged. 詠む can also recite; 春の歌 does not uniquely identify poem versus song, and the selected poem/about-spring interpretation remains an explicit AI contextual judgment.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000114",
    "practiceBatchNumber": 9,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000114",
      "sourceRef": "Source005:1180470",
      "sourceSnapshot": {
        "slot": 210,
        "selectionId": "V170S005D000114",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1180470",
        "sourceEntryId": "1180470",
        "japanese": "圧す",
        "kana": "おす",
        "sourcePosEvidence": [
          "v5s",
          "vi",
          "vt"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "圧す",
          "correctedKana": "",
          "romaji": "osu",
          "baseForm": "圧す",
          "meanings": {
            "en": "push; press (variant spelling)",
            "zh-TW": "推；按壓（異體寫法）"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "扉を強く圧しました。",
          "coreExampleKana": "とびらを つよく おしました。",
          "coreExampleTranslations": {
            "en": "I pushed the door hard.",
            "zh-TW": "我用力推了門。"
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-23",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-23 full-entry practice batch 9"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
      "original": {
        "sourceHeadword": "圧す",
        "sourceKana": "おす",
        "draft": {
          "selectionId": "V170S005D000114",
          "romaji": "osu",
          "baseForm": "圧す",
          "canonicalHeadword": "圧す",
          "meanings": {
            "en": "push; press (variant spelling)",
            "zh-TW": "推；按壓（異體寫法）"
          },
          "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
          "coreExampleJapanese": "扉を強く圧しました。",
          "coreExampleKana": "とびらを つよく おしました。",
          "coreExampleTranslations": {
            "en": "I pushed the door hard.",
            "zh-TW": "我用力推了門。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [
            "HEADWORD_SURFACE_REQUIRES_INSPECTION"
          ],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "圧す",
        "kana": "おす",
        "draft": {
          "selectionId": "V170S005D000114",
          "romaji": "osu",
          "baseForm": "圧す",
          "canonicalHeadword": "圧す",
          "meanings": {
            "en": "push; press (variant spelling)",
            "zh-TW": "推；按壓（異體寫法）"
          },
          "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
          "coreExampleJapanese": "扉を強く押しました。",
          "coreExampleKana": "とびらを つよく おしました。",
          "coreExampleTranslations": {
            "en": "I pushed the door hard.",
            "zh-TW": "我用力推了門。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [
            "HEADWORD_SURFACE_REQUIRES_INSPECTION"
          ],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleJapanese": "扉を強く押しました。"
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "REJECT_CANDIDATE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "押す supports pushing; its usage note associates 圧す with downward weight/pressure. The broad selected push/press identity overlaps Master 押す, but this does not certify 圧す for every door-pushing context."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "osu compared with source おす. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "扉を強く圧しました selects pushing a door hard. As an unapplied orthographic reuse proposal, prefer 扉を強く押しました。 while retaining source 圧す and the existing surface flag. Other 圧す contexts are not declared invalid. Raw v5s/vi/vt evidence stays unchanged, controlled POS null/PENDING."
        },
        "meanings": {
          "finding": "AI_SENSE_CONSIDERED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"push; press (variant spelling)\",\"zh-TW\":\"推；按壓（異體寫法）\"}. I pushed the door hard / 我用力推了門 preserves door, force and past event. The proposed Japanese uses ordinary 押す for that same meaning; no current draft content is rewritten."
        },
        "japaneseExample": {
          "finding": "AI_USAGE_CONSIDERED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "扉を強く圧しました selects pushing a door hard. As an unapplied orthographic reuse proposal, prefer 扉を強く押しました。 while retaining source 圧す and the existing surface flag. Other 圧す contexts are not declared invalid."
        },
        "exampleKana": {
          "finding": "AI_READING_CONSIDERED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: とびらを つよく おしました。 扉を強く圧しました selects pushing a door hard. As an unapplied orthographic reuse proposal, prefer 扉を強く押しました。 while retaining source 圧す and the existing surface flag. Other 圧す contexts are not declared invalid."
        },
        "english": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "I pushed the door hard / 我用力推了門 preserves door, force and past event. The proposed Japanese uses ordinary 押す for that same meaning; no current draft content is rewritten."
        },
        "traditionalChinese": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "I pushed the door hard / 我用力推了門 preserves door, force and past event. The proposed Japanese uses ordinary 押す for that same meaning; no current draft content is rewritten."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "扉を強く圧しました selects pushing a door hard. As an unapplied orthographic reuse proposal, prefer 扉を強く押しました。 while retaining source 圧す and the existing surface flag. Other 圧す contexts are not declared invalid. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "圧す",
            "kana": "おす",
            "exactMasterIds": [],
            "sameKanaMasterIds": [
              "V000374"
            ],
            "blockers": [
              "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
            ],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "DUPLICATE_SELECTED_SENSE",
            "masterIds": [
              "V000374"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "押す supports pushing; its usage note associates 圧す with downward weight/pressure. The broad selected push/press identity overlaps Master 押す, but this does not certify 圧す for every door-pushing context. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
            "adjudicated": false
          },
          "relatedMasterSnapshots": [
            {
              "id": "V000374",
              "japanese": "押す",
              "kana": "おす",
              "pos": "V1",
              "meanings": {
                "zh-TW": "按；推",
                "en": "push; press"
              }
            }
          ],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1180470",
          "sourceSelection": {
            "selectionId": "V170S005D000114",
            "sourceId": "N4-SRC-005",
            "entryId": "1180470",
            "japanese": "圧す",
            "kana": "おす",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "v5s",
              "vi",
              "vt"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 扉を強く圧しました selects pushing a door hard. As an unapplied orthographic reuse proposal, prefer 扉を強く押しました。 while retaining source 圧す and the existing surface flag. Other 圧す contexts are not declared invalid. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/%E6%8A%BC%E3%81%99-452579",
          "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
          "verifiedOn": "2026-10-23",
          "summary": "押す supports pushing; its usage note associates 圧す with downward weight/pressure. The broad selected push/press identity overlaps Master 押す, but this does not certify 圧す for every door-pushing context."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
          "summary": "Current V000374 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "MASTER_VARIANT_REUSE_ONLY",
    "rationale": "押しました supplies ordinary Master 押す spelling, with unchanged おしました reading and bilingual door-pushing translations. It does not exemplify the original provisional 圧す spelling. Keep the old proposal for variant/Master reuse only: applying it directly as target-example remediation would change lexical identity without source/curriculum adjudication.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000126",
    "practiceBatchNumber": 9,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000126",
      "sourceRef": "Source005:1190860",
      "sourceSnapshot": {
        "slot": 222,
        "selectionId": "V170S005D000126",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1190860",
        "sourceEntryId": "1190860",
        "japanese": "奇怪しい",
        "kana": "おかしい",
        "sourcePosEvidence": [
          "adj-i"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "奇怪しい",
          "correctedKana": "",
          "romaji": "okashii",
          "baseForm": "奇怪しい",
          "meanings": {
            "en": "strange; funny (variant spelling)",
            "zh-TW": "奇怪；可笑（異體寫法）"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "その話は奇怪しいです。",
          "coreExampleKana": "その はなしは おかしいです。",
          "coreExampleTranslations": {
            "en": "That story is strange.",
            "zh-TW": "那個故事很奇怪。"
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-23",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-23 full-entry practice batch 9"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
      "original": {
        "sourceHeadword": "奇怪しい",
        "sourceKana": "おかしい",
        "draft": {
          "selectionId": "V170S005D000126",
          "romaji": "okashii",
          "baseForm": "奇怪しい",
          "canonicalHeadword": "奇怪しい",
          "meanings": {
            "en": "strange; funny (variant spelling)",
            "zh-TW": "奇怪；可笑（異體寫法）"
          },
          "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
          "coreExampleJapanese": "その話は奇怪しいです。",
          "coreExampleKana": "その はなしは おかしいです。",
          "coreExampleTranslations": {
            "en": "That story is strange.",
            "zh-TW": "那個故事很奇怪。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "奇怪しい",
        "kana": "おかしい",
        "draft": {
          "selectionId": "V170S005D000126",
          "romaji": "okashii",
          "baseForm": "奇怪しい",
          "canonicalHeadword": "奇怪しい",
          "meanings": {
            "en": "strange; funny (variant spelling)",
            "zh-TW": "奇怪；可笑（異體寫法）"
          },
          "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
          "coreExampleJapanese": "その話はおかしいです。",
          "coreExampleKana": "その はなしは おかしいです。",
          "coreExampleTranslations": {
            "en": "That story is strange.",
            "zh-TW": "那個故事很奇怪。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleJapanese": "その話はおかしいです。"
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "REJECT_CANDIDATE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "The current JMdict publisher entry lists exact 奇怪しい/おかしい with sK, a search-only kanji form. Its official field documentation recommends lookup-key use rather than regular display; this does not prove every such form invalid."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "okashii compared with source おかしい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "その話は奇怪しいです selects strange. Recommend against another variant slot and propose ordinary kana その話はおかしいです。 for any reviewed reuse. Retain source 奇怪しい and pending orthography, without promoting search-only evidence into normal display approval. Raw adj-i evidence stays unchanged, controlled POS null/PENDING.",
          "headwordDisplayEvidence": {
            "dictionary": "JMdict",
            "sourceEntryId": "1190860",
            "sourceForm": "奇怪しい",
            "sourceKana": "おかしい",
            "tag": "sK",
            "status": "SEARCH_ONLY_KANJI_FORM",
            "regularDisplayRecommended": false,
            "adjudicated": false,
            "entryUrl": "https://www.edrdg.org/jmwsgi/entr.py?disp=ed&g=1190860.1~2320575&svc=jmdict",
            "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
          }
        },
        "meanings": {
          "finding": "AI_SENSE_CONSIDERED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"strange; funny (variant spelling)\",\"zh-TW\":\"奇怪；可笑（異體寫法）\"}. That story is strange / 那個故事很奇怪 preserves the selected odd/unusual sense. Funny/laughable is a broader gloss alternative, not the chosen example interpretation."
        },
        "japaneseExample": {
          "finding": "AI_USAGE_CONSIDERED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "その話は奇怪しいです selects strange. Recommend against another variant slot and propose ordinary kana その話はおかしいです。 for any reviewed reuse. Retain source 奇怪しい and pending orthography, without promoting search-only evidence into normal display approval."
        },
        "exampleKana": {
          "finding": "AI_READING_CONSIDERED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: その はなしは おかしいです。 その話は奇怪しいです selects strange. Recommend against another variant slot and propose ordinary kana その話はおかしいです。 for any reviewed reuse. Retain source 奇怪しい and pending orthography, without promoting search-only evidence into normal display approval."
        },
        "english": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "That story is strange / 那個故事很奇怪 preserves the selected odd/unusual sense. Funny/laughable is a broader gloss alternative, not the chosen example interpretation."
        },
        "traditionalChinese": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "That story is strange / 那個故事很奇怪 preserves the selected odd/unusual sense. Funny/laughable is a broader gloss alternative, not the chosen example interpretation."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "その話は奇怪しいです selects strange. Recommend against another variant slot and propose ordinary kana その話はおかしいです。 for any reviewed reuse. Retain source 奇怪しい and pending orthography, without promoting search-only evidence into normal display approval. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "奇怪しい",
            "kana": "おかしい",
            "exactMasterIds": [],
            "sameKanaMasterIds": [
              "V000673"
            ],
            "blockers": [
              "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
            ],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "DUPLICATE_SELECTED_SENSE",
            "masterIds": [
              "V000673"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "The current JMdict publisher entry lists exact 奇怪しい/おかしい with sK, a search-only kanji form. Its official field documentation recommends lookup-key use rather than regular display; this does not prove every such form invalid. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
            "adjudicated": false
          },
          "relatedMasterSnapshots": [
            {
              "id": "V000673",
              "japanese": "おかしい",
              "kana": "おかしい",
              "pos": "A-i",
              "meanings": {
                "zh-TW": "奇怪；好笑",
                "en": "strange; funny"
              }
            }
          ],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1190860",
          "sourceSelection": {
            "selectionId": "V170S005D000126",
            "sourceId": "N4-SRC-005",
            "entryId": "1190860",
            "japanese": "奇怪しい",
            "kana": "おかしい",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "adj-i"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: その話は奇怪しいです selects strange. Recommend against another variant slot and propose ordinary kana その話はおかしいです。 for any reviewed reuse. Retain source 奇怪しい and pending orthography, without promoting search-only evidence into normal display approval. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://www.edrdg.org/jmwsgi/entr.py?disp=ed&g=1190860.1~2320575&svc=jmdict",
          "dictionary": "JMdict（EDRDG publisher entry）",
          "verifiedOn": "2026-10-23",
          "summary": "The current JMdict publisher entry lists exact 奇怪しい/おかしい with sK, a search-only kanji form. Its official field documentation recommends lookup-key use rather than regular display; this does not prove every such form invalid."
        },
        {
          "type": "DICTIONARY_DOCUMENTATION",
          "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
          "publisher": "EDRDG",
          "verifiedOn": "2026-10-23",
          "summary": "sK means search-only kanji form: lookup-key use is recommended instead of regular display. The tag alone does not prove a form invalid."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "235851a139dfe89ca7b5f668bd3af65e71a24364",
          "summary": "Current V000673 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "MASTER_VARIANT_REUSE_ONLY",
    "rationale": "Ordinary kana おかしい removes search-only 奇怪しい from the proposed example while preserving complete おかしい reading and strange-story translations. It is a Master/display reuse option, not proof that source 奇怪しい has an ordinary target example. Reuse prior recorded sK evidence without claiming a fresh direct-primary lookup or clearing display decisions.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000133",
    "practiceBatchNumber": 10,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000133",
      "sourceRef": "Source005:1193450",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-23",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-23 full-entry practice batch 10"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "歌謡",
        "sourceKana": "かよう",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "歌謡",
        "kana": "かよう",
        "draft": {
          "selectionId": "V170S005D000133",
          "romaji": "kayou",
          "baseForm": "歌謡",
          "canonicalHeadword": "歌謡",
          "meanings": {
            "en": "songs; song literature",
            "zh-TW": "歌謠；歌曲"
          },
          "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
          "coreExampleJapanese": "祖父は昔の歌謡が好きです。",
          "coreExampleKana": "そふは むかしの かようが すきです。",
          "coreExampleTranslations": {
            "en": "My grandfather likes old songs.",
            "zh-TW": "祖父喜歡從前的歌謠。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "meanings": {
            "en": "songs; song literature",
            "zh-TW": "歌謠；歌曲"
          },
          "coreExampleTranslations": {
            "en": "My grandfather likes old songs.",
            "zh-TW": "祖父喜歡從前的歌謠。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1193450",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 祖父は昔の歌謡が好きです does not specify that all the old songs are popular music. Propose broader bilingual gloss/translation wording without silently replacing the current draft. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Songs/song literature avoids restricting 歌謡 to modern popular music. そふはむかしのかようがすきです and revised old-songs/從前歌謠 translations align. Song literature is a broader scholarly gloss, not proof that every historical or performance domain belongs in an introductory lesson.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000141",
    "practiceBatchNumber": 10,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000141",
      "sourceRef": "Source005:1196270",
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-23",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-23 full-entry practice batch 10"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "過程",
        "sourceKana": "かてい",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "過程",
        "kana": "かてい",
        "draft": {
          "selectionId": "V170S005D000141",
          "romaji": "katei",
          "baseForm": "過程",
          "canonicalHeadword": "過程",
          "meanings": {
            "en": "process; course",
            "zh-TW": "過程"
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
        "changes": {
          "meanings": {
            "en": "process; course",
            "zh-TW": "過程"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedProvisionalComparisons": [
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
          ],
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1196270",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 製造の過程を記録します selects recording a manufacturing process. Propose removing only the redundant Chinese gloss repetition, preserving source and example. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Deleting repeated Chinese 過程 changes presentation without adding a sense. せいぞうのかていをきろくします and both manufacturing-process translations align. 課程 curriculum and 過程 process remain separately scoped; no slot decision follows from de-duplication.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000145",
    "practiceBatchNumber": 10,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000145",
      "sourceRef": "Source005:1197050",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-23",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-23 full-entry practice batch 10"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "画",
        "sourceKana": "かく",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "画",
        "kana": "かく",
        "draft": {
          "selectionId": "V170S005D000145",
          "romaji": "kaku",
          "baseForm": "画",
          "canonicalHeadword": "画",
          "meanings": {
            "en": "stroke (of a character); stroke count",
            "zh-TW": "筆畫；畫數"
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
        "changes": {
          "meanings": {
            "en": "stroke (of a character); stroke count",
            "zh-TW": "筆畫；畫數"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
          "rationale": "この漢字は十画です selects ten strokes. Record 十画/じっかく as numeral-plus-counter evidence rather than a standalone picture noun; exact sound joining is an AI reading judgment, not a new morphology rule.",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1197050",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: この漢字は十画です selects ten strokes. Record 十画/じっかく as numeral-plus-counter evidence rather than a standalone picture noun; exact sound joining is an AI reading judgment, not a new morphology rule. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "BOUND_CONTEXT_ONLY",
    "rationale": "The narrowed stroke-count gloss matches 十画/じっかく and both ten-stroke translations; drawing/え is not selected. This remains numeral-counter evidence, not standalone 画 approval or a productive pronunciation rule. Source POS and the controlled counter context are preserved.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000155",
    "practiceBatchNumber": 11,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000155",
      "sourceRef": "Source005:1202450",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 11"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "空ける",
        "sourceKana": "あける",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "空ける",
        "kana": "あける",
        "draft": {
          "selectionId": "V170S005D000155",
          "romaji": "akeru",
          "baseForm": "空ける",
          "canonicalHeadword": "空ける",
          "meanings": {
            "en": "to empty; to make space; to vacate",
            "zh-TW": "騰空；騰出空間"
          },
          "reviewNote": "Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.",
          "coreExampleJapanese": "部屋を空けてください。",
          "coreExampleKana": "へやを あけて ください。",
          "coreExampleTranslations": {
            "en": "Please vacate the room.",
            "zh-TW": "請把房間騰空。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [
            "HEADWORD_SURFACE_REQUIRES_INSPECTION"
          ],
          "correctedKana": ""
        },
        "changes": {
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
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1202450",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: The window request uses the opening sense and leaves the HEADWORD_SURFACE_REQUIRES_INSPECTION flag pending. Propose a room-vacating example selecting 空ける; the source glyph, original example and flag remain intact. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Preserve production flags: HEADWORD_SURFACE_REQUIRES_INSPECTION. AI evidence does not close them.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "REVISE_AI_PROPOSAL",
    "revisedChanges": {
      "coreExampleJapanese": "この席を空けてください。",
      "coreExampleKana": "この せきを あけて ください。",
      "coreExampleTranslations": {
        "en": "Please leave this seat free.",
        "zh-TW": "請把這個座位空出來。"
      }
    },
    "exampleEvidenceScope": "PROPOSED_LEXICAL_EXAMPLE",
    "rationale": "The earlier 部屋を空けてください proposal is dictionary-attested but can mean vacating occupancy or emptying contents; English vacate versus Chinese 騰空 can select different readings. Revise the AI proposal to この席を空けてください with full このせきをあけてください and aligned keep-this-seat-free translations. This is an AI example, not a quoted dictionary sentence or applied draft correction.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/明ける-423836",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-24",
        "inspectionScope": "LEXICAL_SCOPE_ONLY_NOT_TRANSLATION_CERTIFICATION",
        "summary": "空ける includes removing occupancy/contents and creating free space. This supports selected free-seat semantics; the new sentence and translations are AI constructions, not dictionary quotations."
      }
    ],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000162",
    "practiceBatchNumber": 11,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000162",
      "sourceRef": "Source005:1205270",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 11"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "格",
        "sourceKana": "かく",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "格",
        "kana": "かく",
        "draft": {
          "selectionId": "V170S005D000162",
          "romaji": "kaku",
          "baseForm": "格",
          "canonicalHeadword": "格",
          "meanings": {
            "en": "rank; status",
            "zh-TW": "等級；地位"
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
        "changes": {
          "meanings": {
            "en": "rank; status",
            "zh-TW": "等級；地位"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1205270",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 彼は格の違いを説明しました uses rank noun+の; かれはかくのちがいをせつめいしました aligns. Curriculum/POS classification and contextual specificity remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "地位 fits rank/status better than qualification 資格 in the selected comparison. かれはかくのちがいをせつめいしました and both difference-in-rank translations align. Broader 格 senses, social hierarchy context and curriculum suitability remain pending.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000165",
    "practiceBatchNumber": 11,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000165",
      "sourceRef": "Source005:1206100",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 11"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "角",
        "sourceKana": "かく",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "角",
        "kana": "かく",
        "draft": {
          "selectionId": "V170S005D000165",
          "romaji": "kaku",
          "baseForm": "角",
          "canonicalHeadword": "角",
          "meanings": {
            "en": "angle (geometry)",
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
        "changes": {
          "meanings": {
            "en": "angle (geometry)",
            "zh-TW": "角；角度"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          ],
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1206100",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 三角形の角を数えます selects geometric angles. さんかくけいのかくをかぞえます aligns; separate angle/corner curriculum treatment remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Geometry-qualified angle matches 三角形の角 and さんかくけいのかくをかぞえます rather than corner/かど or horn/つの. Both translations count triangle angles. Narrowing this gloss does not invalidate the other source readings or automatically distinguish curricular family slots.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000173",
    "practiceBatchNumber": 11,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000173",
      "sourceRef": "Source005:1207670",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 11"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "笠",
        "sourceKana": "かさ",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "笠",
        "kana": "かさ",
        "draft": {
          "selectionId": "V170S005D000173",
          "romaji": "kasa",
          "baseForm": "笠",
          "canonicalHeadword": "笠",
          "meanings": {
            "en": "traditional sun hat",
            "zh-TW": "斗笠"
          },
          "reviewNote": "Source spelling and reading require human validation; possible historical orthography, uncommon usage, or homograph ambiguity.",
          "coreExampleJapanese": "農家の人が笠をかぶっています。",
          "coreExampleKana": "のうかの ひとが かさを かぶって います。",
          "coreExampleTranslations": {
            "en": "A farmer is wearing a traditional sun hat.",
            "zh-TW": "農夫戴著斗笠。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "meanings": {
            "en": "traditional sun hat",
            "zh-TW": "斗笠"
          },
          "coreExampleTranslations": {
            "en": "A farmer is wearing a traditional sun hat.",
            "zh-TW": "農夫戴著斗笠。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1207670",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 農家の人が笠をかぶっています uses a hat worn on the head; のうかのひとがかさをかぶっています aligns. Material and cultural/curriculum specificity remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "REVISE_AI_PROPOSAL",
    "revisedChanges": {
      "meanings": {
        "en": "traditional hat protecting against sun, rain or snow",
        "zh-TW": "笠（遮陽、遮雨或遮雪用的傳統帽）"
      },
      "coreExampleTranslations": {
        "en": "A farmer is wearing a traditional hat.",
        "zh-TW": "務農的人戴著笠。"
      }
    },
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "The earlier traditional sun hat proposal removes bamboo but still excludes dictionary rain/snow protection. Revise the AI gloss to a traditional protective hat against sun, rain or snow; avoid inventing material. Keep Japanese/kana unchanged and use gender-neutral farmer translations rather than infer that 農家の人 is male. No universal material or shape claim is made.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/笠-44046",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "inspectionScope": "LEXICAL_SCOPE_ONLY_NOT_TRANSLATION_CERTIFICATION",
        "summary": "Headwear shields sunlight, rain or snow; materials vary. No bamboo-only, sun-only or male-farmer restriction is licensed."
      }
    ],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000177",
    "practiceBatchNumber": 11,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000177",
      "sourceRef": "Source005:1208520",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 11"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "渇く",
        "sourceKana": "かわく",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "渇く",
        "kana": "かわく",
        "draft": {
          "selectionId": "V170S005D000177",
          "romaji": "kawaku",
          "baseForm": "渇く",
          "canonicalHeadword": "渇く",
          "meanings": {
            "en": "to become thirsty; to thirst for",
            "zh-TW": "口渴；渴望"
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
        "changes": {
          "meanings": {
            "en": "to become thirsty; to thirst for",
            "zh-TW": "口渴；渴望"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1208520",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 暑い日は喉が渇くことがあります selects thirst; あついひはのどがかわくことがあります aligns. No generic object-drying meaning is demonstrated. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Thirst/be thirsty and metaphorical thirst for distinguish 渇く from generic 乾く drying. あついひはのどがかわくことがあります and English throat-dry/Chinese 口渴 align contextually. The unchanged example does not illustrate figurative desire, and the revision does not add a medical conclusion.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000187",
    "practiceBatchNumber": 12,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000187",
      "sourceRef": "Source005:1213770",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 12"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "看る",
        "sourceKana": "みる",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "看る",
        "kana": "みる",
        "draft": {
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
            "en": "The work of doctors caring for patients is important.",
            "zh-TW": "醫師照看病人的工作很重要。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleTranslations": {
            "en": "The work of doctors caring for patients is important.",
            "zh-TW": "醫師照看病人的工作很重要。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1213770",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 医師が患者を看る仕事は大切です is interpretable as doctors' work caring for patients, but lexical care versus diagnosis and sentence style require review. いしがかんじゃをみるしごとはたいせつです aligns. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Restoring doctors in English retains 医師 from いしがかんじゃをみるしごとはたいせつです, matching Chinese. 看る caring/looking after versus 診る diagnostic examination remains a spelling/sense boundary. The translation is an AI interpretation of care, not dictionary certification that every physician/examination context uses 看る.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000203",
    "practiceBatchNumber": 12,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000203",
      "sourceRef": "Source005:1221240",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 12"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "帰す",
        "sourceKana": "かえす",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "帰す",
        "kana": "かえす",
        "draft": {
          "selectionId": "V170S005D000203",
          "romaji": "kaesu",
          "baseForm": "帰す",
          "canonicalHeadword": "帰す",
          "meanings": {
            "en": "to send back; return",
            "zh-TW": "讓回去；送回"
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
        "changes": {
          "meanings": {
            "en": "to send back; return",
            "zh-TW": "讓回去；送回"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          ],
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1221240",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 子どもを家に帰す時間です selects sending children home; こどもをいえにかえすじかんです aligns. The guideline is usage evidence, not a universal prohibition on every spelling alternative. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "讓回去/送回 fits sending children home rather than returning an object 歸還. こどもをいえにかえすじかんです and both current translations align. Return in English remains broad but the example disambiguates; 帰す/返す and other かえす identities remain separate.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000207",
    "practiceBatchNumber": 13,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000207",
      "sourceRef": "Source005:1222640",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 13"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "気味",
        "sourceKana": "きみ",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "気味",
        "kana": "きみ",
        "draft": {
          "selectionId": "V170S005D000207",
          "romaji": "kimi",
          "baseForm": "気味",
          "canonicalHeadword": "気味",
          "meanings": {
            "en": "feeling; tendency",
            "zh-TW": "感覺；傾向"
          },
          "reviewNote": "Unreviewed source spelling, reading, modern usage and curriculum level; editorial verification required.",
          "coreExampleJapanese": "気味が悪い話を聞きました。",
          "coreExampleKana": "きみが わるい はなしを ききました。",
          "coreExampleTranslations": {
            "en": "I heard an eerie story.",
            "zh-TW": "我聽到一個令人毛骨悚然的故事。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleJapanese": "気味が悪い話を聞きました。",
          "coreExampleKana": "きみが わるい はなしを ききました。",
          "coreExampleTranslations": {
            "en": "I heard an eerie story.",
            "zh-TW": "我聽到一個令人毛骨悚然的故事。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
          "rationale": "Current 少し風邪気味です is a bound-suffix example pronounced すこしかぜぎみです, not standalone source きみ. Preserve source きみ/kimi and current example. Propose a separate noun-reading example 気味が悪い話を聞きました with complete kana; both usage selection and curriculum remain pending.",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1222640",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: Current 少し風邪気味です is a bound-suffix example pronounced すこしかぜぎみです, not standalone source きみ. Preserve source きみ/kimi and current example. Propose a separate noun-reading example 気味が悪い話を聞きました with complete kana; both usage selection and curriculum remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "PROPOSED_LEXICAL_EXAMPLE",
    "rationale": "気味が悪い/きみがわるい illustrates source noun きみ, distinct from retained current 風邪気味/かぜぎみ suffix voicing. The complete proposed sentence and translations describe an eerie story. The old current suffix context and no-reading-amendment claim remain auditable; proposed noun evidence does not erase them.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000212",
    "practiceBatchNumber": 13,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000212",
      "sourceRef": "Source005:1223615",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 13"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
      "original": {
        "sourceHeadword": "貴方",
        "sourceKana": "あなた",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "貴方",
        "kana": "あなた",
        "draft": {
          "selectionId": "V170S005D000212",
          "romaji": "anata",
          "baseForm": "貴方",
          "canonicalHeadword": "貴方",
          "meanings": {
            "en": "you (context-sensitive address)",
            "zh-TW": "你（依對象使用，非通用敬稱）"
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
        "changes": {
          "meanings": {
            "en": "you (context-sensitive address)",
            "zh-TW": "你（依對象使用，非通用敬稱）"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "REJECT_CANDIDATE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1223615",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 貴方の名前を教えてください is structurally coherent with full あなたのなまえをおしえてください alignment. Address choice depends on relationship; kanji 貴 does not guarantee respectful address in every setting. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "The proposed address qualification removes blanket polite-you interpretation. あなたのなまえをおしえてください and both name requests align, but naturalness depends on relationship and setting. This does not make direct あなた appropriate in every formal interaction, or clear spelling/POS/slot decisions.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000222",
    "practiceBatchNumber": 13,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000222",
      "sourceRef": "Source005:1225880",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 13"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "義母",
        "sourceKana": "はは",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "義母",
        "kana": "ぎぼ",
        "draft": {
          "selectionId": "V170S005D000222",
          "romaji": "gibo",
          "baseForm": "義母",
          "canonicalHeadword": "義母",
          "meanings": {
            "en": "mother-in-law; stepmother; adoptive mother (source reading disputed)",
            "zh-TW": "婆婆／岳母；繼母；養母（來源讀音待核）"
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
        "existingReadingAmendment": {
          "sourceKana": "はは",
          "effectiveKana": "ぎぼ",
          "status": "PREEXISTING_CONTEXTUAL_AMENDMENT_NOT_EDITORIAL_ACCEPT",
          "appliedByThisAssessment": false,
          "sourcePreserved": true
        },
        "changes": {
          "meanings": {
            "en": "mother-in-law; stepmother; adoptive mother (source reading disputed)",
            "zh-TW": "婆婆／岳母；繼母；養母（來源讀音待核）"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "NO_CURRENT_CANONICAL_COLLISION",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "義母",
            "kana": "ぎぼ",
            "exactMasterIds": [],
            "sameKanaMasterIds": [],
            "blockers": [],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "NO_CURRENT_SAME_KANA_MATCH",
            "masterIds": [],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "義母/ぎぼ explicitly includes stepmother, spouse's mother and adoptive mother. Preserve original はは and existing contextual ぎぼ; source-kana Master 母 is a related basic kinship term. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
            "adjudicated": false
          },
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
          ],
          "relatedMasterSnapshots": [],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1225880",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 義母に手紙を書きました aligns with ぎぼにてがみをかきました. The supplied sentence does not identify the particular non-birth-mother relationship; SOURCE_READING_CONFLICT and curriculum decisions remain pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Adding adoptive mother aligns the fuller 義母 family while retaining original source reading and current provisional ぎぼ amendment. ぎぼにてがみをかきました selects mother-in-law in both translations; it does not illustrate every adoptive/step relation. The source-reading flag and family adjudication stay pending.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000234",
    "practiceBatchNumber": 14,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000234",
      "sourceRef": "Source005:1233320",
      "sourceSnapshot": {
        "slot": 330,
        "selectionId": "V170S005D000234",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1233320",
        "sourceEntryId": "1233320",
        "japanese": "京",
        "kana": "きょう",
        "sourcePosEvidence": [
          "n",
          "num"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "京",
          "correctedKana": "",
          "romaji": "kyou",
          "baseForm": "京",
          "meanings": {
            "en": "capital city",
            "zh-TW": "京；首都"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "昔の京について勉強しました。",
          "coreExampleKana": "むかしの きょうについて べんきょうしました。",
          "coreExampleTranslations": {
            "en": "We studied the old capital.",
            "zh-TW": "我們學習了古都。"
          },
          "reviewerId": "",
          "reviewDate": "",
          "reviewEvidence": "",
          "exampleReviewEvidence": "",
          "draftReviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
          "reviewerApproved": false,
          "coreExampleReviewed": false
        },
        "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
        "eligibleForPromotion": false
      },
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 14"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "京",
        "sourceKana": "きょう",
        "draft": {
          "selectionId": "V170S005D000234",
          "romaji": "kyou",
          "baseForm": "京",
          "canonicalHeadword": "京",
          "meanings": {
            "en": "capital city",
            "zh-TW": "京；首都"
          },
          "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
          "coreExampleJapanese": "昔の京について勉強しました。",
          "coreExampleKana": "むかしの きょうについて べんきょうしました。",
          "coreExampleTranslations": {
            "en": "We studied the old capital.",
            "zh-TW": "我們學習了古都。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "京",
        "kana": "きょう",
        "draft": {
          "selectionId": "V170S005D000234",
          "romaji": "kyou",
          "baseForm": "京",
          "canonicalHeadword": "京",
          "meanings": {
            "en": "imperial capital (especially Kyoto)",
            "zh-TW": "帝都（尤指京都）"
          },
          "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
          "coreExampleJapanese": "昔の京について勉強しました。",
          "coreExampleKana": "むかしの きょうについて べんきょうしました。",
          "coreExampleTranslations": {
            "en": "We studied the old capital.",
            "zh-TW": "我們學習了古都。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "meanings": {
            "en": "imperial capital (especially Kyoto)",
            "zh-TW": "帝都（尤指京都）"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "The separate 京/きょう entry supports imperial capital, especially Kyoto, and distinguishes numeric 10^16 usually read けい. Master 今日 today is unrelated; raw n/num source metadata is not a controlled decision."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "kyou compared with source きょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "昔の京について勉強しました selects historical capital study, with むかしのきょうについてべんきょうしました alignment. The intended Kyoto/imperial context and curriculum placement remain pending; no numeric reading is substituted. Raw n/num evidence stays unchanged, controlled POS null/PENDING."
        },
        "meanings": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"capital city\",\"zh-TW\":\"京；首都\"}. Current old-capital translations are plausible. Propose glosses imperial capital (especially Kyoto) / 帝都（尤指京都） to preserve the dictionary's selected historical specificity rather than implying every modern capital city."
        },
        "japaneseExample": {
          "finding": "AI_USAGE_CONSIDERED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "昔の京について勉強しました selects historical capital study, with むかしのきょうについてべんきょうしました alignment. The intended Kyoto/imperial context and curriculum placement remain pending; no numeric reading is substituted."
        },
        "exampleKana": {
          "finding": "AI_READING_CONSIDERED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: むかしの きょうについて べんきょうしました。 昔の京について勉強しました selects historical capital study, with むかしのきょうについてべんきょうしました alignment. The intended Kyoto/imperial context and curriculum placement remain pending; no numeric reading is substituted."
        },
        "english": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Current old-capital translations are plausible. Propose glosses imperial capital (especially Kyoto) / 帝都（尤指京都） to preserve the dictionary's selected historical specificity rather than implying every modern capital city."
        },
        "traditionalChinese": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Current old-capital translations are plausible. Propose glosses imperial capital (especially Kyoto) / 帝都（尤指京都） to preserve the dictionary's selected historical specificity rather than implying every modern capital city."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "昔の京について勉強しました selects historical capital study, with むかしのきょうについてべんきょうしました alignment. The intended Kyoto/imperial context and curriculum placement remain pending; no numeric reading is substituted. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "京",
            "kana": "きょう",
            "exactMasterIds": [],
            "sameKanaMasterIds": [
              "V000101"
            ],
            "blockers": [
              "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
            ],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "DISTINCT_HOMOPHONE",
            "masterIds": [
              "V000101"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "The separate 京/きょう entry supports imperial capital, especially Kyoto, and distinguishes numeric 10^16 usually read けい. Master 今日 today is unrelated; raw n/num source metadata is not a controlled decision. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
            "adjudicated": false
          },
          "relatedMasterSnapshots": [
            {
              "id": "V000101",
              "japanese": "今日",
              "kana": "きょう",
              "pos": "N",
              "meanings": {
                "zh-TW": "今天",
                "en": "today"
              }
            }
          ],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1233320",
          "sourceSelection": {
            "selectionId": "V170S005D000234",
            "sourceId": "N4-SRC-005",
            "entryId": "1233320",
            "japanese": "京",
            "kana": "きょう",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "n",
              "num"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 昔の京について勉強しました selects historical capital study, with むかしのきょうについてべんきょうしました alignment. The intended Kyoto/imperial context and curriculum placement remain pending; no numeric reading is substituted. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://www.japandict.com/%E4%BA%AC",
          "dictionary": "JapanDict / JMdict-derived",
          "verifiedOn": "2026-10-24",
          "summary": "The separate 京/きょう entry supports imperial capital, especially Kyoto, and distinguishes numeric 10^16 usually read けい. Master 今日 today is unrelated; raw n/num source metadata is not a controlled decision."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
          "summary": "Current V000101 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Imperial capital, especially Kyoto, narrows 京/きょう beyond an unrestricted modern capital-city gloss. むかしのきょうについてべんきょうしました and both old-capital translations align contextually. The example does not identify a particular reign or prove that every 京 token denotes Kyoto.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000235",
    "practiceBatchNumber": 14,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000235",
      "sourceRef": "Source005:1234190",
      "sourceSnapshot": {
        "slot": 331,
        "selectionId": "V170S005D000235",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1234190",
        "sourceEntryId": "1234190",
        "japanese": "競走",
        "kana": "きょうそう",
        "sourcePosEvidence": [
          "n",
          "vi",
          "vs"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "競走",
          "correctedKana": "",
          "romaji": "kyousou",
          "baseForm": "競走",
          "meanings": {
            "en": "race; competition",
            "zh-TW": "賽跑；競賽"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "学校で競走がありました。",
          "coreExampleKana": "がっこうで きょうそうが ありました。",
          "coreExampleTranslations": {
            "en": "There was a race at school.",
            "zh-TW": "學校舉行了賽跑。"
          },
          "reviewerId": "",
          "reviewDate": "",
          "reviewEvidence": "",
          "exampleReviewEvidence": "",
          "draftReviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
          "reviewerApproved": false,
          "coreExampleReviewed": false
        },
        "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
        "eligibleForPromotion": false
      },
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 14"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "競走",
        "sourceKana": "きょうそう",
        "draft": {
          "selectionId": "V170S005D000235",
          "romaji": "kyousou",
          "baseForm": "競走",
          "canonicalHeadword": "競走",
          "meanings": {
            "en": "race; competition",
            "zh-TW": "賽跑；競賽"
          },
          "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
          "coreExampleJapanese": "学校で競走がありました。",
          "coreExampleKana": "がっこうで きょうそうが ありました。",
          "coreExampleTranslations": {
            "en": "There was a race at school.",
            "zh-TW": "學校舉行了賽跑。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "競走",
        "kana": "きょうそう",
        "draft": {
          "selectionId": "V170S005D000235",
          "romaji": "kyousou",
          "baseForm": "競走",
          "canonicalHeadword": "競走",
          "meanings": {
            "en": "race; racing",
            "zh-TW": "競速；賽跑"
          },
          "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
          "coreExampleJapanese": "学校で競走がありました。",
          "coreExampleKana": "がっこうで きょうそうが ありました。",
          "coreExampleTranslations": {
            "en": "There was a race at school.",
            "zh-TW": "學校舉行了賽跑。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "meanings": {
            "en": "race; racing",
            "zh-TW": "競速；賽跑"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "競走/きょうそう denotes competing in speed over a distance, including running or vehicle races. Master 競争 competition is a related broader selected domain, not a universally identical or disjoint sense."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "kyousou compared with source きょうそう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "学校で競走がありました uses a race event noun; がっこうできょうそうがありました aligns. The Japanese does not explicitly name the racing mode, and related competition/race curriculum granularity remains pending. Raw n/vi/vs evidence stays unchanged, controlled POS null/PENDING."
        },
        "meanings": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"race; competition\",\"zh-TW\":\"賽跑；競賽\"}. English race is suitable; Chinese 賽跑 plausibly specializes the school context. Propose narrower lexical glosses race; racing / 競速；賽跑 instead of unqualified generic competition; example translations stay intact pending review."
        },
        "japaneseExample": {
          "finding": "AI_USAGE_CONSIDERED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "学校で競走がありました uses a race event noun; がっこうできょうそうがありました aligns. The Japanese does not explicitly name the racing mode, and related competition/race curriculum granularity remains pending."
        },
        "exampleKana": {
          "finding": "AI_READING_CONSIDERED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: がっこうで きょうそうが ありました。 学校で競走がありました uses a race event noun; がっこうできょうそうがありました aligns. The Japanese does not explicitly name the racing mode, and related competition/race curriculum granularity remains pending."
        },
        "english": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "English race is suitable; Chinese 賽跑 plausibly specializes the school context. Propose narrower lexical glosses race; racing / 競速；賽跑 instead of unqualified generic competition; example translations stay intact pending review."
        },
        "traditionalChinese": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "English race is suitable; Chinese 賽跑 plausibly specializes the school context. Propose narrower lexical glosses race; racing / 競速；賽跑 instead of unqualified generic competition; example translations stay intact pending review."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "学校で競走がありました uses a race event noun; がっこうできょうそうがありました aligns. The Japanese does not explicitly name the racing mode, and related competition/race curriculum granularity remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "競走",
            "kana": "きょうそう",
            "exactMasterIds": [],
            "sameKanaMasterIds": [
              "V000762"
            ],
            "blockers": [
              "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
            ],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "RELATED_DOMAIN_SENSES",
            "masterIds": [
              "V000762"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "競走/きょうそう denotes competing in speed over a distance, including running or vehicle races. Master 競争 competition is a related broader selected domain, not a universally identical or disjoint sense. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
            "adjudicated": false
          },
          "relatedMasterSnapshots": [
            {
              "id": "V000762",
              "japanese": "競争",
              "kana": "きょうそう",
              "pos": "N",
              "meanings": {
                "zh-TW": "競爭；比賽",
                "en": "competition"
              }
            }
          ],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1234190",
          "sourceSelection": {
            "selectionId": "V170S005D000235",
            "sourceId": "N4-SRC-005",
            "entryId": "1234190",
            "japanese": "競走",
            "kana": "きょうそう",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "n",
              "vi",
              "vs"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 学校で競走がありました uses a race event noun; がっこうできょうそうがありました aligns. The Japanese does not explicitly name the racing mode, and related competition/race curriculum granularity remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/%E7%AB%B6%E8%B5%B0-478566",
          "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
          "verifiedOn": "2026-10-24",
          "summary": "競走/きょうそう denotes competing in speed over a distance, including running or vehicle races. Master 競争 competition is a related broader selected domain, not a universally identical or disjoint sense."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
          "summary": "Current V000762 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Race/racing and 競速/賽跑 narrow 競走 relative to generic 競争 competition. がっこうできょうそうがありました and both school-race translations align, with Chinese choosing footracing. Sports/domain granularity and provisional peer overlap still need a separate decision.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000237",
    "practiceBatchNumber": 14,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000237",
      "sourceRef": "Source005:1235870",
      "sourceSnapshot": {
        "slot": 333,
        "selectionId": "V170S005D000237",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1235870",
        "sourceEntryId": "1235870",
        "japanese": "卿",
        "kana": "きょう",
        "sourcePosEvidence": [
          "n",
          "suf"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "卿",
          "correctedKana": "",
          "romaji": "kyou",
          "baseForm": "卿",
          "meanings": {
            "en": "lord; nobleman",
            "zh-TW": "卿；貴族稱謂"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "歴史の本に卿という称号が出てきます。",
          "coreExampleKana": "れきしの ほんに きょうという しょうごうが でてきます。",
          "coreExampleTranslations": {
            "en": "The title 'lord' appears in the history book.",
            "zh-TW": "歷史書中出現了「卿」這個稱號。"
          },
          "reviewerId": "",
          "reviewDate": "",
          "reviewEvidence": "",
          "exampleReviewEvidence": "",
          "draftReviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
          "reviewerApproved": false,
          "coreExampleReviewed": false
        },
        "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
        "eligibleForPromotion": false
      },
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 14"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "卿",
        "sourceKana": "きょう",
        "draft": {
          "selectionId": "V170S005D000237",
          "romaji": "kyou",
          "baseForm": "卿",
          "canonicalHeadword": "卿",
          "meanings": {
            "en": "lord; nobleman",
            "zh-TW": "卿；貴族稱謂"
          },
          "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
          "coreExampleJapanese": "歴史の本に卿という称号が出てきます。",
          "coreExampleKana": "れきしの ほんに きょうという しょうごうが でてきます。",
          "coreExampleTranslations": {
            "en": "The title 'lord' appears in the history book.",
            "zh-TW": "歷史書中出現了「卿」這個稱號。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "卿",
        "kana": "きょう",
        "draft": {
          "selectionId": "V170S005D000237",
          "romaji": "kyou",
          "baseForm": "卿",
          "canonicalHeadword": "卿",
          "meanings": {
            "en": "high-ranking minister (historical); Sir/Lord (title suffix)",
            "zh-TW": "古代高官；爵位敬稱（後綴）"
          },
          "reviewNote": "Source orthography, lexical sense, reading and JLPT suitability are pending independent editorial review.",
          "coreExampleJapanese": "歴史の本に卿という称号が出てきます。",
          "coreExampleKana": "れきしの ほんに きょうという しょうごうが でてきます。",
          "coreExampleTranslations": {
            "en": "The title 'lord' appears in the history book.",
            "zh-TW": "歷史書中出現了「卿」這個稱號。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "meanings": {
            "en": "high-ranking minister (historical); Sir/Lord (title suffix)",
            "zh-TW": "古代高官；爵位敬稱（後綴）"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "The 卿 page separately attests きょう as historical high officials and as a name-attached Sir/Lord title. The page-heading けい does not replace source きょう; Master 今日 today is distinct."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "kyou compared with source きょう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "歴史の本に卿という称号が出てきます mentions the word/title metalinguistically. れきしのほんにきょうというしょうごうがでてきます aligns, but quotation/mention does not demonstrate an ordinary named title suffix or every historical noun sense. Example/register placement remains deferred. Raw n/suf evidence stays unchanged, controlled POS null/PENDING."
        },
        "meanings": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"lord; nobleman\",\"zh-TW\":\"卿；貴族稱謂\"}. Current lord/nobleman glosses blur distinct historical-office and title functions. Propose high-ranking minister (historical); Sir/Lord (title suffix) / 古代高官；爵位敬稱（後綴）. Existing title-mentioned translations remain unchanged and context-limited."
        },
        "japaneseExample": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "歴史の本に卿という称号が出てきます mentions the word/title metalinguistically. れきしのほんにきょうというしょうごうがでてきます aligns, but quotation/mention does not demonstrate an ordinary named title suffix or every historical noun sense. Example/register placement remains deferred."
        },
        "exampleKana": {
          "finding": "AI_READING_CONSIDERED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: れきしの ほんに きょうという しょうごうが でてきます。 歴史の本に卿という称号が出てきます mentions the word/title metalinguistically. れきしのほんにきょうというしょうごうがでてきます aligns, but quotation/mention does not demonstrate an ordinary named title suffix or every historical noun sense. Example/register placement remains deferred."
        },
        "english": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Current lord/nobleman glosses blur distinct historical-office and title functions. Propose high-ranking minister (historical); Sir/Lord (title suffix) / 古代高官；爵位敬稱（後綴）. Existing title-mentioned translations remain unchanged and context-limited."
        },
        "traditionalChinese": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Current lord/nobleman glosses blur distinct historical-office and title functions. Propose high-ranking minister (historical); Sir/Lord (title suffix) / 古代高官；爵位敬稱（後綴）. Existing title-mentioned translations remain unchanged and context-limited."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "歴史の本に卿という称号が出てきます mentions the word/title metalinguistically. れきしのほんにきょうというしょうごうがでてきます aligns, but quotation/mention does not demonstrate an ordinary named title suffix or every historical noun sense. Example/register placement remains deferred. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "卿",
            "kana": "きょう",
            "exactMasterIds": [],
            "sameKanaMasterIds": [
              "V000101"
            ],
            "blockers": [
              "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
            ],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "DISTINCT_HOMOPHONE",
            "masterIds": [
              "V000101"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "The 卿 page separately attests きょう as historical high officials and as a name-attached Sir/Lord title. The page-heading けい does not replace source きょう; Master 今日 today is distinct. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
            "adjudicated": false
          },
          "relatedMasterSnapshots": [
            {
              "id": "V000101",
              "japanese": "今日",
              "kana": "きょう",
              "pos": "N",
              "meanings": {
                "zh-TW": "今天",
                "en": "today"
              }
            }
          ],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1235870",
          "sourceSelection": {
            "selectionId": "V170S005D000237",
            "sourceId": "N4-SRC-005",
            "entryId": "1235870",
            "japanese": "卿",
            "kana": "きょう",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "n",
              "suf"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 歴史の本に卿という称号が出てきます mentions the word/title metalinguistically. れきしのほんにきょうというしょうごうがでてきます aligns, but quotation/mention does not demonstrate an ordinary named title suffix or every historical noun sense. Example/register placement remains deferred. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/%E5%8D%BF-52358",
          "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
          "verifiedOn": "2026-10-24",
          "summary": "The 卿 page separately attests きょう as historical high officials and as a name-attached Sir/Lord title. The page-heading けい does not replace source きょう; Master 今日 today is distinct."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "a2363206810af9c55ae15e74f46f4e8926bd5314",
          "summary": "Current V000101 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "REVISE_AI_PROPOSAL",
    "revisedChanges": {
      "meanings": {
        "en": "high-ranking minister (historical); title or honorific suffix (e.g. Sir or Lord)",
        "zh-TW": "古代高官；人名後的敬稱（如 Sir、Lord 等稱號）"
      }
    },
    "exampleEvidenceScope": "FORM_MENTION_ONLY",
    "rationale": "Historical minister and name-attached Sir/Lord functions differ from generic nobleman. Further qualify the AI proposal: Chinese 爵位敬稱 can suggest peerage-only scope even though Sir also addresses knights/baronets. Fresh publisher 卿 and サー entries support separating title/honorific from peerage. Current title-mention sentence remains metalinguistic, not a name-attached suffix example.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/卿-52358",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-24",
        "inspectionScope": "LEXICAL_SCOPE_ONLY_NOT_TRANSLATION_CERTIFICATION",
        "summary": "きょう noun/suffix functions include historical chiefs and translation of Sir/Lord after a name."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/さー-3211129",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典・世界大百科事典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "inspectionScope": "LEXICAL_SCOPE_ONLY_NOT_TRANSLATION_CERTIFICATION",
        "summary": "Sir applies to knights/baronets; the encyclopedia distinguishes knight/Sir from peerage/Lord. Honorific scope should not be equated with peerage alone."
      }
    ],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000266",
    "practiceBatchNumber": 15,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000266",
      "sourceRef": "Source005:1252990",
      "sourceSnapshot": {
        "slot": 362,
        "selectionId": "V170S005D000266",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1252990",
        "sourceEntryId": "1252990",
        "japanese": "鶏",
        "kana": "とり",
        "sourcePosEvidence": [
          "n"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "鶏",
          "correctedKana": "",
          "romaji": "tori",
          "baseForm": "鶏",
          "meanings": {
            "en": "chicken; bird",
            "zh-TW": "雞；鳥"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "庭で鶏を飼っています。",
          "coreExampleKana": "にわで とりを かって います。",
          "coreExampleTranslations": {
            "en": "We keep chickens in the yard.",
            "zh-TW": "我們在庭院養雞。"
          },
          "reviewerId": "",
          "reviewDate": "",
          "reviewEvidence": "",
          "exampleReviewEvidence": "",
          "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
          "reviewerApproved": false,
          "coreExampleReviewed": false
        },
        "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
        "eligibleForPromotion": false
      },
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 15"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "鶏",
        "sourceKana": "とり",
        "draft": {
          "selectionId": "V170S005D000266",
          "romaji": "tori",
          "baseForm": "鶏",
          "canonicalHeadword": "鶏",
          "meanings": {
            "en": "chicken; bird",
            "zh-TW": "雞；鳥"
          },
          "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
          "coreExampleJapanese": "庭で鶏を飼っています。",
          "coreExampleKana": "にわで とりを かって います。",
          "coreExampleTranslations": {
            "en": "We keep chickens in the yard.",
            "zh-TW": "我們在庭院養雞。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "鶏",
        "kana": "とり",
        "draft": {
          "selectionId": "V170S005D000266",
          "romaji": "tori",
          "baseForm": "鶏",
          "canonicalHeadword": "鶏",
          "meanings": {
            "en": "chicken; domestic fowl",
            "zh-TW": "雞；家雞"
          },
          "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
          "coreExampleJapanese": "庭で鶏を飼っています。",
          "coreExampleKana": "にわで とりを かって います。",
          "coreExampleTranslations": {
            "en": "We keep chickens in the yard.",
            "zh-TW": "我們在庭院養雞。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "meanings": {
            "en": "chicken; domestic fowl",
            "zh-TW": "雞；家雞"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "Inspected とり entry explicitly distinguishes 鳥 bird from 鶏 chicken. The selected domestic-fowl sense is narrower than related Master 鳥 V000310; broad bird gloss risks losing the spelling-specific sense."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "tori compared with source とり. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "庭で鶏を飼っています selects keeping chickens; にわでとりをかっています matches the contextual とり reading. The dictionary's にわとり reading is not substituted for the selected source reading. Raw n evidence stays unchanged, controlled POS null/PENDING."
        },
        "meanings": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"chicken; bird\",\"zh-TW\":\"雞；鳥\"}. Propose chicken/domestic-fowl glosses in both locales. We and plural chickens are context inferences; Japanese does not specify speaker group or number, while Chinese 養雞 can remain number-neutral."
        },
        "japaneseExample": {
          "finding": "AI_USAGE_CONSIDERED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "庭で鶏を飼っています selects keeping chickens; にわでとりをかっています matches the contextual とり reading. The dictionary's にわとり reading is not substituted for the selected source reading."
        },
        "exampleKana": {
          "finding": "AI_READING_CONSIDERED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: にわで とりを かって います。 庭で鶏を飼っています selects keeping chickens; にわでとりをかっています matches the contextual とり reading. The dictionary's にわとり reading is not substituted for the selected source reading."
        },
        "english": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Propose chicken/domestic-fowl glosses in both locales. We and plural chickens are context inferences; Japanese does not specify speaker group or number, while Chinese 養雞 can remain number-neutral."
        },
        "traditionalChinese": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Propose chicken/domestic-fowl glosses in both locales. We and plural chickens are context inferences; Japanese does not specify speaker group or number, while Chinese 養雞 can remain number-neutral."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "庭で鶏を飼っています selects keeping chickens; にわでとりをかっています matches the contextual とり reading. The dictionary's にわとり reading is not substituted for the selected source reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "鶏",
            "kana": "とり",
            "exactMasterIds": [],
            "sameKanaMasterIds": [
              "V000310"
            ],
            "blockers": [
              "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
            ],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "RELATED_DOMAIN_SENSES",
            "masterIds": [
              "V000310"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "Inspected とり entry explicitly distinguishes 鳥 bird from 鶏 chicken. The selected domestic-fowl sense is narrower than related Master 鳥 V000310; broad bird gloss risks losing the spelling-specific sense. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
            "adjudicated": false
          },
          "relatedMasterSnapshots": [
            {
              "id": "V000310",
              "japanese": "鳥",
              "kana": "とり",
              "pos": "N",
              "meanings": {
                "zh-TW": "鳥",
                "en": "bird"
              }
            }
          ],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1252990",
          "sourceSelection": {
            "selectionId": "V170S005D000266",
            "sourceId": "N4-SRC-005",
            "entryId": "1252990",
            "japanese": "鶏",
            "kana": "とり",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "n"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 庭で鶏を飼っています selects keeping chickens; にわでとりをかっています matches the contextual とり reading. The dictionary's にわとり reading is not substituted for the selected source reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/鳥-106314",
          "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
          "verifiedOn": "2026-10-24",
          "summary": "Inspected とり entry explicitly distinguishes 鳥 bird from 鶏 chicken. The selected domestic-fowl sense is narrower than related Master 鳥 V000310; broad bird gloss risks losing the spelling-specific sense."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
          "summary": "Current V000310 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Chicken/domestic fowl removes unrestricted bird/鳥 scope while preserving 鶏 source reading とり. にわでとりをかっています and both chicken-keeping translations align. Domestic fowl here selects chicken, not all domesticated bird species; no source-reading or curriculum decision is closed.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000268",
    "practiceBatchNumber": 15,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000268",
      "sourceRef": "Source005:1253570",
      "sourceSnapshot": {
        "slot": 364,
        "selectionId": "V170S005D000268",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1253570",
        "sourceEntryId": "1253570",
        "japanese": "撃つ",
        "kana": "うつ",
        "sourcePosEvidence": [
          "v5t",
          "vt"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "撃つ",
          "correctedKana": "",
          "romaji": "utsu",
          "baseForm": "撃つ",
          "meanings": {
            "en": "to shoot; strike",
            "zh-TW": "射擊；擊打"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "標的を撃つ練習をします。",
          "coreExampleKana": "ひょうてきを うつ れんしゅうを します。",
          "coreExampleTranslations": {
            "en": "I practice shooting at a target.",
            "zh-TW": "我練習射擊標靶。"
          },
          "reviewerId": "",
          "reviewDate": "",
          "reviewEvidence": "",
          "exampleReviewEvidence": "",
          "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
          "reviewerApproved": false,
          "coreExampleReviewed": false
        },
        "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
        "eligibleForPromotion": false
      },
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 15"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "撃つ",
        "sourceKana": "うつ",
        "draft": {
          "selectionId": "V170S005D000268",
          "romaji": "utsu",
          "baseForm": "撃つ",
          "canonicalHeadword": "撃つ",
          "meanings": {
            "en": "to shoot; strike",
            "zh-TW": "射擊；擊打"
          },
          "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
          "coreExampleJapanese": "標的を撃つ練習をします。",
          "coreExampleKana": "ひょうてきを うつ れんしゅうを します。",
          "coreExampleTranslations": {
            "en": "I practice shooting at a target.",
            "zh-TW": "我練習射擊標靶。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "撃つ",
        "kana": "うつ",
        "draft": {
          "selectionId": "V170S005D000268",
          "romaji": "utsu",
          "baseForm": "撃つ",
          "canonicalHeadword": "撃つ",
          "meanings": {
            "en": "to shoot; to fire (a projectile)",
            "zh-TW": "射擊；發射"
          },
          "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
          "coreExampleJapanese": "標的を撃つ練習をします。",
          "coreExampleKana": "ひょうてきを うつ れんしゅうを します。",
          "coreExampleTranslations": {
            "en": "I practice shooting at a target.",
            "zh-TW": "我練習射擊標靶。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "meanings": {
            "en": "to shoot; to fire (a projectile)",
            "zh-TW": "射擊；發射"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "撃つ/うつ includes firing a projectile, while Master 打つ V000652 selects hitting/striking. Dictionary spelling guidance distinguishes contexts inside a related polysemous family; do not declare every うつ use disjoint."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "utsu compared with source うつ. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "標的を撃つ練習をします and ひょうてきをうつれんしゅうをします select target-shooting practice with godan-t transitive use. This is not evidence for unrestricted generic striking gloss. Raw v5t/vt evidence stays unchanged, controlled POS null/PENDING."
        },
        "meanings": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"to shoot; strike\",\"zh-TW\":\"射擊；擊打\"}. Propose shoot/fire-a-projectile glosses in both locales to match selected spelling and example. English/Chinese target-practice translations agree; I is an inferred omitted subject."
        },
        "japaneseExample": {
          "finding": "AI_USAGE_CONSIDERED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "標的を撃つ練習をします and ひょうてきをうつれんしゅうをします select target-shooting practice with godan-t transitive use. This is not evidence for unrestricted generic striking gloss."
        },
        "exampleKana": {
          "finding": "AI_READING_CONSIDERED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: ひょうてきを うつ れんしゅうを します。 標的を撃つ練習をします and ひょうてきをうつれんしゅうをします select target-shooting practice with godan-t transitive use. This is not evidence for unrestricted generic striking gloss."
        },
        "english": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Propose shoot/fire-a-projectile glosses in both locales to match selected spelling and example. English/Chinese target-practice translations agree; I is an inferred omitted subject."
        },
        "traditionalChinese": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Propose shoot/fire-a-projectile glosses in both locales to match selected spelling and example. English/Chinese target-practice translations agree; I is an inferred omitted subject."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "標的を撃つ練習をします and ひょうてきをうつれんしゅうをします select target-shooting practice with godan-t transitive use. This is not evidence for unrestricted generic striking gloss. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "撃つ",
            "kana": "うつ",
            "exactMasterIds": [],
            "sameKanaMasterIds": [
              "V000652"
            ],
            "blockers": [
              "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
            ],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "RELATED_POLYSEMOUS_SENSES",
            "masterIds": [
              "V000652"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "撃つ/うつ includes firing a projectile, while Master 打つ V000652 selects hitting/striking. Dictionary spelling guidance distinguishes contexts inside a related polysemous family; do not declare every うつ use disjoint. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
            "adjudicated": false
          },
          "relatedMasterSnapshots": [
            {
              "id": "V000652",
              "japanese": "打つ",
              "kana": "うつ",
              "pos": "V1",
              "meanings": {
                "zh-TW": "打；敲",
                "en": "hit; strike"
              }
            }
          ],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1253570",
          "sourceSelection": {
            "selectionId": "V170S005D000268",
            "sourceId": "N4-SRC-005",
            "entryId": "1253570",
            "japanese": "撃つ",
            "kana": "うつ",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "v5t",
              "vt"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 標的を撃つ練習をします and ひょうてきをうつれんしゅうをします select target-shooting practice with godan-t transitive use. This is not evidence for unrestricted generic striking gloss. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/撃つ-440731",
          "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
          "verifiedOn": "2026-10-24",
          "summary": "撃つ/うつ includes firing a projectile, while Master 打つ V000652 selects hitting/striking. Dictionary spelling guidance distinguishes contexts inside a related polysemous family; do not declare every うつ use disjoint."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
          "summary": "Current V000652 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Shoot/fire a projectile removes generic strike from selected 撃つ sense. ひょうてきをうつれんしゅうをします and both target-shooting translations align. This semantic scope does not assert that every 撃つ occurrence is a literal firearm event or authorize a production morphology change.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000270",
    "practiceBatchNumber": 15,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000270",
      "sourceRef": "Source005:1253900",
      "sourceSnapshot": {
        "slot": 366,
        "selectionId": "V170S005D000270",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1253900",
        "sourceEntryId": "1253900",
        "japanese": "欠く",
        "kana": "かく",
        "sourcePosEvidence": [
          "v5k",
          "vt"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "欠く",
          "correctedKana": "",
          "romaji": "kaku",
          "baseForm": "欠く",
          "meanings": {
            "en": "to lack; be missing",
            "zh-TW": "欠缺；缺少"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "睡眠を欠く生活はよくありません。",
          "coreExampleKana": "すいみんを かく せいかつは よく ありません。",
          "coreExampleTranslations": {
            "en": "A lifestyle lacking sleep is unhealthy.",
            "zh-TW": "缺乏睡眠的生活不好。"
          },
          "reviewerId": "",
          "reviewDate": "",
          "reviewEvidence": "",
          "exampleReviewEvidence": "",
          "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
          "reviewerApproved": false,
          "coreExampleReviewed": false
        },
        "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
        "eligibleForPromotion": false
      },
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 15"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "欠く",
        "sourceKana": "かく",
        "draft": {
          "selectionId": "V170S005D000270",
          "romaji": "kaku",
          "baseForm": "欠く",
          "canonicalHeadword": "欠く",
          "meanings": {
            "en": "to lack; be missing",
            "zh-TW": "欠缺；缺少"
          },
          "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
          "coreExampleJapanese": "睡眠を欠く生活はよくありません。",
          "coreExampleKana": "すいみんを かく せいかつは よく ありません。",
          "coreExampleTranslations": {
            "en": "A lifestyle lacking sleep is unhealthy.",
            "zh-TW": "缺乏睡眠的生活不好。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "欠く",
        "kana": "かく",
        "draft": {
          "selectionId": "V170S005D000270",
          "romaji": "kaku",
          "baseForm": "欠く",
          "canonicalHeadword": "欠く",
          "meanings": {
            "en": "to lack; be missing",
            "zh-TW": "欠缺；缺少"
          },
          "reviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
          "coreExampleJapanese": "睡眠を欠く生活はよくありません。",
          "coreExampleKana": "すいみんを かく せいかつは よく ありません。",
          "coreExampleTranslations": {
            "en": "A lifestyle lacking sleep is not good.",
            "zh-TW": "缺乏睡眠的生活不好。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleTranslations": {
            "en": "A lifestyle lacking sleep is not good.",
            "zh-TW": "缺乏睡眠的生活不好。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "欠く/かく covers lacking something and is transitive, distinct from Master 書く V000007 writing. Related provisional 欠ける needs explicit transitivity/sense linkage rather than a same-kana duplicate conclusion."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "kaku compared with source かく. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "睡眠を欠く生活はよくありません selects lacking sleep with を; すいみんをかくせいかつはよくありません aligns. Formal noun-modifying phrasing may be less introductory than an ordinary sleep-shortage expression; curriculum remains pending. Raw v5k/vt evidence stays unchanged, controlled POS null/PENDING."
        },
        "meanings": {
          "finding": "AI_SENSE_CONSIDERED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"to lack; be missing\",\"zh-TW\":\"欠缺；缺少\"}. Lack/be missing and 欠缺/缺少 align to the selected sense. Propose English A lifestyle lacking sleep is not good. to preserve よくありません without adding the narrower unhealthy interpretation; Chinese already retains 不好."
        },
        "japaneseExample": {
          "finding": "AI_USAGE_CONSIDERED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "睡眠を欠く生活はよくありません selects lacking sleep with を; すいみんをかくせいかつはよくありません aligns. Formal noun-modifying phrasing may be less introductory than an ordinary sleep-shortage expression; curriculum remains pending."
        },
        "exampleKana": {
          "finding": "AI_READING_CONSIDERED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: すいみんを かく せいかつは よく ありません。 睡眠を欠く生活はよくありません selects lacking sleep with を; すいみんをかくせいかつはよくありません aligns. Formal noun-modifying phrasing may be less introductory than an ordinary sleep-shortage expression; curriculum remains pending."
        },
        "english": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Lack/be missing and 欠缺/缺少 align to the selected sense. Propose English A lifestyle lacking sleep is not good. to preserve よくありません without adding the narrower unhealthy interpretation; Chinese already retains 不好."
        },
        "traditionalChinese": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Lack/be missing and 欠缺/缺少 align to the selected sense. Propose English A lifestyle lacking sleep is not good. to preserve よくありません without adding the narrower unhealthy interpretation; Chinese already retains 不好."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "睡眠を欠く生活はよくありません selects lacking sleep with を; すいみんをかくせいかつはよくありません aligns. Formal noun-modifying phrasing may be less introductory than an ordinary sleep-shortage expression; curriculum remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "欠く",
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "DISTINCT_HOMOPHONE",
            "masterIds": [
              "V000007"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "欠く/かく covers lacking something and is transitive, distinct from Master 書く V000007 writing. Related provisional 欠ける needs explicit transitivity/sense linkage rather than a same-kana duplicate conclusion. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
            "adjudicated": false
          },
          "relatedProvisionalComparisons": [
            {
              "selectionId": "V170S005D000271",
              "sourceSnapshot": {
                "slot": 367,
                "selectionId": "V170S005D000271",
                "sourceOrigin": "SOURCE005_DISCOVERY",
                "sourceRef": "Source005:1253920",
                "sourceEntryId": "1253920",
                "japanese": "欠ける",
                "kana": "かける",
                "sourcePosEvidence": [
                  "v1",
                  "vi"
                ],
                "sameKanaMasterIds": [],
                "review": {
                  "controlledPos": null,
                  "canonicalHeadword": "欠ける",
                  "correctedKana": "",
                  "romaji": "kakeru",
                  "baseForm": "欠ける",
                  "meanings": {
                    "en": "to be chipped; lack",
                    "zh-TW": "缺角；欠缺"
                  },
                  "curriculumDecision": "PENDING",
                  "orthographicDecision": "PENDING",
                  "registerDecision": "PENDING",
                  "sameKanaDecision": "PENDING",
                  "coreExampleJapanese": "皿の端が欠けることがあります。",
                  "coreExampleKana": "さらの はしが かけることが あります。",
                  "coreExampleTranslations": {
                    "en": "The edge of a plate may chip.",
                    "zh-TW": "盤子邊緣可能缺角。"
                  },
                  "reviewerId": "",
                  "reviewDate": "",
                  "reviewEvidence": "",
                  "exampleReviewEvidence": "",
                  "draftReviewNote": "Source005 spelling, readings and curriculum suitability require human adjudication before promotion.",
                  "reviewerApproved": false,
                  "coreExampleReviewed": false
                },
                "status": "PROVISIONAL_CONTENT_PENDING_REVIEW",
                "eligibleForPromotion": false
              },
              "linguisticRisks": [],
              "relationship": "RELATED_SELECTED_SENSES",
              "rationale": "欠く transitive lacking/chipping and 欠ける intransitive lacking/becoming chipped form a related lexical family. Current examples select lack of sleep versus plate-edge chipping; grammatical/sense scope and teaching linkage remain unadjudicated.",
              "adjudicated": false
            }
          ],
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1253900",
          "sourceSelection": {
            "selectionId": "V170S005D000270",
            "sourceId": "N4-SRC-005",
            "entryId": "1253900",
            "japanese": "欠く",
            "kana": "かく",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "v5k",
              "vt"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 睡眠を欠く生活はよくありません selects lacking sleep with を; すいみんをかくせいかつはよくありません aligns. Formal noun-modifying phrasing may be less introductory than an ordinary sleep-shortage expression; curriculum remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/欠く-459991",
          "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
          "verifiedOn": "2026-10-24",
          "summary": "欠く/かく covers lacking something and is transitive, distinct from Master 書く V000007 writing. Related provisional 欠ける needs explicit transitivity/sense linkage rather than a same-kana duplicate conclusion."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "86f04f87a7958a491579f4e41557519d0a7ec635",
          "summary": "Current V000007 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Not good preserves よくありません without making the stronger explicit unhealthy claim. すいみんをかくせいかつはよくありません and Chinese 不好 remain aligned. The wording is a lexical translation judgment, not new medical evidence or an editorial decision about 欠く/欠ける allocation.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000280",
    "practiceBatchNumber": 16,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000280",
      "sourceRef": "Source005:1259140",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 16"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
      "original": {
        "sourceHeadword": "視える",
        "sourceKana": "みえる",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "視える",
        "kana": "みえる",
        "draft": {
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
            "zh-TW": "有些日子能看見遠處的山。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleTranslations": {
            "en": "Some days the mountain is visible in the distance.",
            "zh-TW": "有些日子能看見遠處的山。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "REJECT_CANDIDATE",
      "confidence": "MEDIUM",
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
          "rationale": "山が遠くに視える日があります selects intransitive visibility, not honorific arrival or a newly generated potential. やま/とおくに/みえる/ひ/あります align throughout; original glyph and raw v1/vi are preserved. Raw v1/vi evidence stays unchanged, controlled POS null/PENDING.",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1259140",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 山が遠くに視える日があります selects intransitive visibility, not honorific arrival or a newly generated potential. やま/とおくに/みえる/ひ/あります align throughout; original glyph and raw v1/vi are preserved. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment.",
        "Existing Master locale placeholders do not establish complete bilingual equivalence."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Revised Chinese places distance on the mountain as 遠くに does, rather than on an observer 從遠處. やまがとおくにみえるひがあります and English in the distance align. Source 視える search-only display, Master Chinese placeholder and slot decisions stay pending.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000291",
    "practiceBatchNumber": 16,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000291",
      "sourceRef": "Source005:1268060",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 16"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "五",
        "sourceKana": "いつ",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "五",
        "kana": "いつ",
        "draft": {
          "selectionId": "V170S005D000291",
          "romaji": "itsu",
          "baseForm": "五",
          "canonicalHeadword": "五",
          "meanings": {
            "en": "five (native numeral; counting and compound uses depend on context)",
            "zh-TW": "五（和語數詞；數數與複合用法須按語境判定）"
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
        "changes": {
          "meanings": {
            "en": "five (native numeral; counting and compound uses depend on context)",
            "zh-TW": "五（和語數詞；數數與複合用法須按語境判定）"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
          "rationale": "Full example reading considered: いつつの りんごを かいました。 Current 五つのりんごを買いました uses the complete lexeme 五つ/いつつ, not independently spoken 五/いつ. The complete kana いつつのりんごをかいました matches. Preserve SOURCE_READING_CONFLICT and original num; no source replacement, productive suffix rule or standalone-example approval is implied.",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedProvisionalComparisons": [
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1268060",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: Current 五つのりんごを買いました uses the complete lexeme 五つ/いつつ, not independently spoken 五/いつ. The complete kana いつつのりんごをかいました matches. Preserve SOURCE_READING_CONFLICT and original num; no source replacement, productive suffix rule or standalone-example approval is implied. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "NUMERAL_LEXEME_ONLY",
    "rationale": "The native-numeral gloss removes an unsupported blanket archaic label while preserving original 五/いつ. Current 五つ/いつつ is whole-lexeme evidence; its full apple sentence and translations do not independently demonstrate standalone いつ. Existing numeralLexemeEvidence, pending source-reading flag and no productive suffix/reading amendment remain intact.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000303",
    "practiceBatchNumber": 16,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000303",
      "sourceRef": "Source005:1270910",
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 16"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "語",
        "sourceKana": "ご",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "語",
        "kana": "ご",
        "draft": {
          "selectionId": "V170S005D000303",
          "romaji": "go",
          "baseForm": "語",
          "canonicalHeadword": "語",
          "meanings": {
            "en": "word; language (suffix)",
            "zh-TW": "語；語言"
          },
          "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
          "coreExampleJapanese": "知らない語を辞書で調べます。",
          "coreExampleKana": "しらない ごを じしょで しらべます。",
          "coreExampleTranslations": {
            "en": "I look up an unfamiliar word in a dictionary.",
            "zh-TW": "我在字典中查詢不認識的詞。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleJapanese": "知らない語を辞書で調べます。",
          "coreExampleKana": "しらない ごを じしょで しらべます。",
          "coreExampleTranslations": {
            "en": "I look up an unfamiliar word in a dictionary.",
            "zh-TW": "我在字典中查詢不認識的詞。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedProvisionalComparisons": [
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1270910",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 日本語の語を調べます and にほんごのごをしらべます contain suffix-like 語 inside 日本語 and a separate noun 語 after の. The second occurrence is standalone noun evidence, so this must not be misclassified as compound-only; current phrasing is somewhat metalinguistic and pedagogic clarity remains pending. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "PROPOSED_LEXICAL_EXAMPLE",
    "rationale": "The replacement 知らない語を辞書で調べます gives a separate noun 語/ご instead of the earlier tautological 日本語の語. Full しらないごをじしょでしらべます and both unfamiliar-word/dictionary translations align. Raw noun/suffix alternatives and 詞/語 curriculum decisions remain pending.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000315",
    "practiceBatchNumber": 17,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000315",
      "sourceRef": "Source005:1278370",
      "sourceSnapshot": {
        "slot": 411,
        "selectionId": "V170S005D000315",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1278370",
        "sourceEntryId": "1278370",
        "japanese": "幸",
        "kana": "こう",
        "sourcePosEvidence": [
          "n"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "幸",
          "correctedKana": "",
          "romaji": "kou",
          "baseForm": "幸",
          "meanings": {
            "en": "happiness; fortune (rare reading)",
            "zh-TW": "幸運；幸福（罕見讀音）"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "幸運を祈っています。",
          "coreExampleKana": "こううんを いのっています。",
          "coreExampleTranslations": {
            "en": "I wish you good luck.",
            "zh-TW": "祝你好運。"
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 17"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "AI_EXAMPLE_LEXICAL_BOUNDARY_REQUIRES_REVIEW",
      "original": {
        "sourceHeadword": "幸",
        "sourceKana": "こう",
        "draft": {
          "selectionId": "V170S005D000315",
          "romaji": "kou",
          "baseForm": "幸",
          "canonicalHeadword": "幸",
          "meanings": {
            "en": "happiness; fortune (rare reading)",
            "zh-TW": "幸運；幸福（罕見讀音）"
          },
          "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
          "coreExampleJapanese": "幸運を祈っています。",
          "coreExampleKana": "こううんを いのっています。",
          "coreExampleTranslations": {
            "en": "I wish you good luck.",
            "zh-TW": "祝你好運。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "幸",
        "kana": "こう",
        "draft": {
          "selectionId": "V170S005D000315",
          "romaji": "kou",
          "baseForm": "幸",
          "canonicalHeadword": "幸",
          "meanings": {
            "en": "happiness; good fortune (こう noun; usage requires context)",
            "zh-TW": "幸福；幸運（こう 名詞；須按語境判定）"
          },
          "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
          "coreExampleJapanese": "幸運を祈っています。",
          "coreExampleKana": "こううんを いのっています。",
          "coreExampleTranslations": {
            "en": "I wish you good luck.",
            "zh-TW": "祝你好運。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "meanings": {
            "en": "happiness; good fortune (こう noun; usage requires context)",
            "zh-TW": "幸福；幸運（こう 名詞；須按語境判定）"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "The dictionary has an independent 幸/こう noun for happiness/good fortune, including 幸か不幸か. It differs from Master こう this-way. The current blanket rare-reading annotation is not established by a frequency study; source reading is not rejected."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "kou compared with source こう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "Current 幸 appears only inside 幸運/こううん. こううんをいのっています correctly reads wishing for luck, but does not independently demonstrate noun 幸/こう; lexical boundary/register remain pending despite mechanical character containment. Raw n evidence stays unchanged, controlled POS null/PENDING."
        },
        "meanings": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"happiness; fortune (rare reading)\",\"zh-TW\":\"幸運；幸福（罕見讀音）\"}. Both translations fit wishing good luck but add a recipient you/你. Propose a context-qualified こう-noun gloss without claiming measured rarity or replacing the current compound example. Original source and all current content remain unchanged."
        },
        "japaneseExample": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "Current 幸 appears only inside 幸運/こううん. こううんをいのっています correctly reads wishing for luck, but does not independently demonstrate noun 幸/こう; lexical boundary/register remain pending despite mechanical character containment."
        },
        "exampleKana": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: こううんを いのっています。 Current 幸 appears only inside 幸運/こううん. こううんをいのっています correctly reads wishing for luck, but does not independently demonstrate noun 幸/こう; lexical boundary/register remain pending despite mechanical character containment."
        },
        "english": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Both translations fit wishing good luck but add a recipient you/你. Propose a context-qualified こう-noun gloss without claiming measured rarity or replacing the current compound example. Original source and all current content remain unchanged."
        },
        "traditionalChinese": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Both translations fit wishing good luck but add a recipient you/你. Propose a context-qualified こう-noun gloss without claiming measured rarity or replacing the current compound example. Original source and all current content remain unchanged."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "Current 幸 appears only inside 幸運/こううん. こううんをいのっています correctly reads wishing for luck, but does not independently demonstrate noun 幸/こう; lexical boundary/register remain pending despite mechanical character containment. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "幸",
            "kana": "こう",
            "exactMasterIds": [],
            "sameKanaMasterIds": [
              "V000793"
            ],
            "blockers": [
              "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
            ],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "DISTINCT_HOMOPHONE",
            "masterIds": [
              "V000793"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "The dictionary has an independent 幸/こう noun for happiness/good fortune, including 幸か不幸か. It differs from Master こう this-way. The current blanket rare-reading annotation is not established by a frequency study; source reading is not rejected. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
            "adjudicated": false
          },
          "relatedMasterSnapshots": [
            {
              "id": "V000793",
              "japanese": "こう",
              "kana": "こう",
              "pos": "ADV",
              "meanings": {
                "zh-TW": "這樣；如此",
                "en": "this way; like this"
              }
            }
          ],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1278370",
          "sourceSelection": {
            "selectionId": "V170S005D000315",
            "sourceId": "N4-SRC-005",
            "entryId": "1278370",
            "japanese": "幸",
            "kana": "こう",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "n"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: Current 幸 appears only inside 幸運/こううん. こううんをいのっています correctly reads wishing for luck, but does not independently demonstrate noun 幸/こう; lexical boundary/register remain pending despite mechanical character containment. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/幸-493753",
          "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
          "verifiedOn": "2026-10-24",
          "summary": "The dictionary has an independent 幸/こう noun for happiness/good fortune, including 幸か不幸か. It differs from Master こう this-way. The current blanket rare-reading annotation is not established by a frequency study; source reading is not rejected."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
          "summary": "Current V000793 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "COMPOUND_CONTEXT_ONLY",
    "rationale": "The gloss qualifies independent 幸/こう noun without claiming measured rarity. The proposal changes meanings only; retained 幸運/こううん and luck-wishing translations still do not provide independent 幸 noun usage. This unresolved example scope must remain visible in the recheck rather than count as a repaired example.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000319",
    "practiceBatchNumber": 17,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000319",
      "sourceRef": "Source005:1279860",
      "sourceSnapshot": {
        "slot": 415,
        "selectionId": "V170S005D000319",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1279860",
        "sourceEntryId": "1279860",
        "japanese": "江",
        "kana": "え",
        "sourcePosEvidence": [
          "n"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "江",
          "correctedKana": "",
          "romaji": "e",
          "baseForm": "江",
          "meanings": {
            "en": "inlet; river (historical reading)",
            "zh-TW": "江河；水灣（古語讀法）"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "江戸時代の歴史を学びます。",
          "coreExampleKana": "えどじだいの れきしを まなびます。",
          "coreExampleTranslations": {
            "en": "I study the history of the Edo period.",
            "zh-TW": "我學習江戶時代的歷史。"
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 17"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "AI_EXAMPLE_LEXICAL_BOUNDARY_REQUIRES_REVIEW",
      "original": {
        "sourceHeadword": "江",
        "sourceKana": "え",
        "draft": {
          "selectionId": "V170S005D000319",
          "romaji": "e",
          "baseForm": "江",
          "canonicalHeadword": "江",
          "meanings": {
            "en": "inlet; river (historical reading)",
            "zh-TW": "江河；水灣（古語讀法）"
          },
          "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
          "coreExampleJapanese": "江戸時代の歴史を学びます。",
          "coreExampleKana": "えどじだいの れきしを まなびます。",
          "coreExampleTranslations": {
            "en": "I study the history of the Edo period.",
            "zh-TW": "我學習江戶時代的歷史。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "江",
        "kana": "え",
        "draft": {
          "selectionId": "V170S005D000319",
          "romaji": "e",
          "baseForm": "江",
          "canonicalHeadword": "江",
          "meanings": {
            "en": "inlet; cove (historically also waterways)",
            "zh-TW": "水灣；入江（古語亦泛指河川等）"
          },
          "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
          "coreExampleJapanese": "この江には船が泊まっています。",
          "coreExampleKana": "この えには ふねが とまって います。",
          "coreExampleTranslations": {
            "en": "Boats are moored in this inlet.",
            "zh-TW": "這個水灣裡停泊著船隻。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "meanings": {
            "en": "inlet; cove (historically also waterways)",
            "zh-TW": "水灣；入江（古語亦泛指河川等）"
          },
          "coreExampleJapanese": "この江には船が泊まっています。",
          "coreExampleKana": "この えには ふねが とまって います。",
          "coreExampleTranslations": {
            "en": "Boats are moored in this inlet.",
            "zh-TW": "這個水灣裡停泊著船隻。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "江/え dictionary independently denotes an inlet/cove and historically broader water features. Distinct from Master 絵 V000321 picture; modern inlet versus historical river gloss needs scope rather than invalidating the source reading."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "e compared with source え. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "Current 江 is inside the proper name 江戸/えど. えどじだいのれきしをまなびます coherently reads Edo-period history, but does not demonstrate an inlet/river noun. This AI example-sense gap is separate from the existing three controlled compound-only production gaps. Raw n evidence stays unchanged, controlled POS null/PENDING."
        },
        "meanings": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"inlet; river (historical reading)\",\"zh-TW\":\"江河；水灣（古語讀法）\"}. Both translations fit the historical-period sentence rather than the target water-feature sense. Propose narrower inlet/historical-waterway glosses and an independent inlet example with complete kana/bilingual translations; keep all current/source evidence unchanged."
        },
        "japaneseExample": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "Current 江 is inside the proper name 江戸/えど. えどじだいのれきしをまなびます coherently reads Edo-period history, but does not demonstrate an inlet/river noun. This AI example-sense gap is separate from the existing three controlled compound-only production gaps."
        },
        "exampleKana": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: えどじだいの れきしを まなびます。 Current 江 is inside the proper name 江戸/えど. えどじだいのれきしをまなびます coherently reads Edo-period history, but does not demonstrate an inlet/river noun. This AI example-sense gap is separate from the existing three controlled compound-only production gaps."
        },
        "english": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Both translations fit the historical-period sentence rather than the target water-feature sense. Propose narrower inlet/historical-waterway glosses and an independent inlet example with complete kana/bilingual translations; keep all current/source evidence unchanged."
        },
        "traditionalChinese": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Both translations fit the historical-period sentence rather than the target water-feature sense. Propose narrower inlet/historical-waterway glosses and an independent inlet example with complete kana/bilingual translations; keep all current/source evidence unchanged."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "Current 江 is inside the proper name 江戸/えど. えどじだいのれきしをまなびます coherently reads Edo-period history, but does not demonstrate an inlet/river noun. This AI example-sense gap is separate from the existing three controlled compound-only production gaps. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "江",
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "DISTINCT_HOMOPHONE",
            "masterIds": [
              "V000321"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "江/え dictionary independently denotes an inlet/cove and historically broader water features. Distinct from Master 絵 V000321 picture; modern inlet versus historical river gloss needs scope rather than invalidating the source reading. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
            "adjudicated": false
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1279860",
          "sourceSelection": {
            "selectionId": "V170S005D000319",
            "sourceId": "N4-SRC-005",
            "entryId": "1279860",
            "japanese": "江",
            "kana": "え",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "n"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: Current 江 is inside the proper name 江戸/えど. えどじだいのれきしをまなびます coherently reads Edo-period history, but does not demonstrate an inlet/river noun. This AI example-sense gap is separate from the existing three controlled compound-only production gaps. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/江-442792",
          "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
          "verifiedOn": "2026-10-24",
          "summary": "江/え dictionary independently denotes an inlet/cove and historically broader water features. Distinct from Master 絵 V000321 picture; modern inlet versus historical river gloss needs scope rather than invalidating the source reading."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
          "summary": "Current V000321 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "PROPOSED_LEXICAL_EXAMPLE",
    "rationale": "The new inlet example separates 江/え from current proper name 江戸. このえにはふねがとまっています and moored-boats/停泊 translations align; number is unmarked in Japanese and plural is contextual. Historical reading/register, boats' actual location and curriculum priority are not established by the constructed example.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000321",
    "practiceBatchNumber": 17,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000321",
      "sourceRef": "Source005:1280660",
      "sourceSnapshot": {
        "slot": 417,
        "selectionId": "V170S005D000321",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1280660",
        "sourceEntryId": "1280660",
        "japanese": "稿",
        "kana": "こう",
        "sourcePosEvidence": [
          "n",
          "vs"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "稿",
          "correctedKana": "",
          "romaji": "kou",
          "baseForm": "稿",
          "meanings": {
            "en": "draft; manuscript",
            "zh-TW": "稿件；草稿"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "原稿の稿を直しました。",
          "coreExampleKana": "げんこうの こうを なおしました。",
          "coreExampleTranslations": {
            "en": "I corrected part of the manuscript draft.",
            "zh-TW": "我修改了稿件的一部分。"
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 17"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "稿",
        "sourceKana": "こう",
        "draft": {
          "selectionId": "V170S005D000321",
          "romaji": "kou",
          "baseForm": "稿",
          "canonicalHeadword": "稿",
          "meanings": {
            "en": "draft; manuscript",
            "zh-TW": "稿件；草稿"
          },
          "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
          "coreExampleJapanese": "原稿の稿を直しました。",
          "coreExampleKana": "げんこうの こうを なおしました。",
          "coreExampleTranslations": {
            "en": "I corrected part of the manuscript draft.",
            "zh-TW": "我修改了稿件的一部分。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "稿",
        "kana": "こう",
        "draft": {
          "selectionId": "V170S005D000321",
          "romaji": "kou",
          "baseForm": "稿",
          "canonicalHeadword": "稿",
          "meanings": {
            "en": "draft; manuscript",
            "zh-TW": "稿件；草稿"
          },
          "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
          "coreExampleJapanese": "稿をもう一度読み直しました。",
          "coreExampleKana": "こうを もう いちど よみなおしました。",
          "coreExampleTranslations": {
            "en": "I reread the draft once more.",
            "zh-TW": "我再次重讀了草稿。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleJapanese": "稿をもう一度読み直しました。",
          "coreExampleKana": "こうを もう いちど よみなおしました。",
          "coreExampleTranslations": {
            "en": "I reread the draft once more.",
            "zh-TW": "我再次重讀了草稿。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "稿/こう is independently attested as a draft/manuscript, distinct from Master こう adverb. Raw n/vs evidence remains; formal written register and curriculum priority are unresolved."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "kou compared with source こう. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "原稿の稿を直しました and げんこうのこうをなおしました contain an actual separate 稿 after の, so are not compound-only. The phrase is tautological/unclear and does not expressly say part of the draft. Raw n/vs evidence stays unchanged, controlled POS null/PENDING."
        },
        "meanings": {
          "finding": "AI_SENSE_CONSIDERED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"draft; manuscript\",\"zh-TW\":\"稿件；草稿\"}. Draft/manuscript and 稿件草稿 glosses fit. Current English part and Chinese 一部分 add an unexpressed partition; propose a clearer rereading-draft example with full kana/translations instead of certifying the tautology."
        },
        "japaneseExample": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "原稿の稿を直しました and げんこうのこうをなおしました contain an actual separate 稿 after の, so are not compound-only. The phrase is tautological/unclear and does not expressly say part of the draft."
        },
        "exampleKana": {
          "finding": "AI_READING_CONSIDERED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: げんこうの こうを なおしました。 原稿の稿を直しました and げんこうのこうをなおしました contain an actual separate 稿 after の, so are not compound-only. The phrase is tautological/unclear and does not expressly say part of the draft."
        },
        "english": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Draft/manuscript and 稿件草稿 glosses fit. Current English part and Chinese 一部分 add an unexpressed partition; propose a clearer rereading-draft example with full kana/translations instead of certifying the tautology."
        },
        "traditionalChinese": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Draft/manuscript and 稿件草稿 glosses fit. Current English part and Chinese 一部分 add an unexpressed partition; propose a clearer rereading-draft example with full kana/translations instead of certifying the tautology."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "原稿の稿を直しました and げんこうのこうをなおしました contain an actual separate 稿 after の, so are not compound-only. The phrase is tautological/unclear and does not expressly say part of the draft. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "稿",
            "kana": "こう",
            "exactMasterIds": [],
            "sameKanaMasterIds": [
              "V000793"
            ],
            "blockers": [
              "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
            ],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "DISTINCT_HOMOPHONE",
            "masterIds": [
              "V000793"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "稿/こう is independently attested as a draft/manuscript, distinct from Master こう adverb. Raw n/vs evidence remains; formal written register and curriculum priority are unresolved. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
            "adjudicated": false
          },
          "relatedMasterSnapshots": [
            {
              "id": "V000793",
              "japanese": "こう",
              "kana": "こう",
              "pos": "ADV",
              "meanings": {
                "zh-TW": "這樣；如此",
                "en": "this way; like this"
              }
            }
          ],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1280660",
          "sourceSelection": {
            "selectionId": "V170S005D000321",
            "sourceId": "N4-SRC-005",
            "entryId": "1280660",
            "japanese": "稿",
            "kana": "こう",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "n",
              "vs"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 原稿の稿を直しました and げんこうのこうをなおしました contain an actual separate 稿 after の, so are not compound-only. The phrase is tautological/unclear and does not expressly say part of the draft. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/稿-493768",
          "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
          "verifiedOn": "2026-10-24",
          "summary": "稿/こう is independently attested as a draft/manuscript, distinct from Master こう adverb. Raw n/vs evidence remains; formal written register and curriculum priority are unresolved."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
          "summary": "Current V000793 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "PROPOSED_LEXICAL_EXAMPLE",
    "rationale": "Independent 稿/こう rereading replaces tautological 原稿の稿 and unsupported part-of-manuscript translation. Full こうをもういちどよみなおしました and both reread-once-more translations align. Repetition is explicit in もう一度/読み直す, without fixing the total number of prior readings; formal noun register remains pending.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000323",
    "practiceBatchNumber": 17,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000323",
      "sourceRef": "Source005:1281020",
      "sourceSnapshot": {
        "slot": 419,
        "selectionId": "V170S005D000323",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1281020",
        "sourceEntryId": "1281020",
        "japanese": "勘える",
        "kana": "かんがえる",
        "sourcePosEvidence": [
          "v1",
          "vt"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "勘える",
          "correctedKana": "",
          "romaji": "kangaeru",
          "baseForm": "勘える",
          "meanings": {
            "en": "to think (nonstandard orthography)",
            "zh-TW": "思考（非標準字形）"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "「勘える」は表記の確認が必要です。",
          "coreExampleKana": "「かんえる」という ひょうきは かくにんが ひつようです。",
          "coreExampleTranslations": {
            "en": "The spelling 勘える requires verification.",
            "zh-TW": "「勘える」的寫法需要核對。"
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 17"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "RETAINED_QUOTED_EXAMPLE_READING_MISMATCH",
      "original": {
        "sourceHeadword": "勘える",
        "sourceKana": "かんがえる",
        "draft": {
          "selectionId": "V170S005D000323",
          "romaji": "kangaeru",
          "baseForm": "勘える",
          "canonicalHeadword": "勘える",
          "meanings": {
            "en": "to think (nonstandard orthography)",
            "zh-TW": "思考（非標準字形）"
          },
          "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
          "coreExampleJapanese": "「勘える」は表記の確認が必要です。",
          "coreExampleKana": "「かんえる」という ひょうきは かくにんが ひつようです。",
          "coreExampleTranslations": {
            "en": "The spelling 勘える requires verification.",
            "zh-TW": "「勘える」的寫法需要核對。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [
            "NONSTANDARD_ORTHOGRAPHY"
          ],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "勘える",
        "kana": "かんがえる",
        "draft": {
          "selectionId": "V170S005D000323",
          "romaji": "kangaeru",
          "baseForm": "勘える",
          "canonicalHeadword": "勘える",
          "meanings": {
            "en": "to think (nonstandard orthography)",
            "zh-TW": "思考（非標準字形）"
          },
          "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
          "coreExampleJapanese": "「勘える」という表記を確認します。",
          "coreExampleKana": "「かんがえる」という ひょうきを かくにんします。",
          "coreExampleTranslations": {
            "en": "I will check the spelling 勘える.",
            "zh-TW": "我會確認「勘える」這個寫法。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [
            "NONSTANDARD_ORTHOGRAPHY"
          ],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleJapanese": "「勘える」という表記を確認します。",
          "coreExampleKana": "「かんがえる」という ひょうきを かくにんします。",
          "coreExampleTranslations": {
            "en": "I will check the spelling 勘える.",
            "zh-TW": "我會確認「勘える」這個寫法。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "REJECT_CANDIDATE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "Inspected JapanDict JMdict-derived entry 1281020 lists 勘える/かんがえる specifically as rK rarely used spelling of 考える, not sK or an unattested form. Selected thinking sense matches Master 考える V000739; preserve NONSTANDARD_ORTHOGRAPHY as pending production evidence."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "kangaeru compared with source かんがえる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "Current romanization kangaeru matches source かんがえる, but quoted example kana かんえる omits が. It also adds という absent from current Japanese wording. The metalinguistic example is not ordinary thinking usage; propose complete aligned quotation wording/kana without applying a repair. Raw v1/vt evidence stays unchanged, controlled POS null/PENDING."
        },
        "meanings": {
          "finding": "AI_SENSE_CONSIDERED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"to think (nonstandard orthography)\",\"zh-TW\":\"思考（非標準字形）\"}. Both translations convey verification of a spelling, not a thinking act. Proposed quotation text preserves 勘える and neutral verification meaning; dictionary rarity does not certify the current incomplete reading or invalidate the source."
        },
        "japaneseExample": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "Current romanization kangaeru matches source かんがえる, but quoted example kana かんえる omits が. It also adds という absent from current Japanese wording. The metalinguistic example is not ordinary thinking usage; propose complete aligned quotation wording/kana without applying a repair."
        },
        "exampleKana": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: 「かんえる」という ひょうきは かくにんが ひつようです。 Current romanization kangaeru matches source かんがえる, but quoted example kana かんえる omits が. It also adds という absent from current Japanese wording. The metalinguistic example is not ordinary thinking usage; propose complete aligned quotation wording/kana without applying a repair."
        },
        "english": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Both translations convey verification of a spelling, not a thinking act. Proposed quotation text preserves 勘える and neutral verification meaning; dictionary rarity does not certify the current incomplete reading or invalidate the source."
        },
        "traditionalChinese": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Both translations convey verification of a spelling, not a thinking act. Proposed quotation text preserves 勘える and neutral verification meaning; dictionary rarity does not certify the current incomplete reading or invalidate the source."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "Current romanization kangaeru matches source かんがえる, but quoted example kana かんえる omits が. It also adds という absent from current Japanese wording. The metalinguistic example is not ordinary thinking usage; propose complete aligned quotation wording/kana without applying a repair. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "勘える",
            "kana": "かんがえる",
            "exactMasterIds": [],
            "sameKanaMasterIds": [
              "V000739"
            ],
            "blockers": [
              "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
            ],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "DUPLICATE_SELECTED_SENSE",
            "masterIds": [
              "V000739"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "Inspected JapanDict JMdict-derived entry 1281020 lists 勘える/かんがえる specifically as rK rarely used spelling of 考える, not sK or an unattested form. Selected thinking sense matches Master 考える V000739; preserve NONSTANDARD_ORTHOGRAPHY as pending production evidence. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
            "adjudicated": false
          },
          "relatedMasterSnapshots": [
            {
              "id": "V000739",
              "japanese": "考える",
              "kana": "かんがえる",
              "pos": "V2",
              "meanings": {
                "zh-TW": "思考；考慮",
                "en": "think; consider"
              }
            }
          ],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1281020",
          "sourceSelection": {
            "selectionId": "V170S005D000323",
            "sourceId": "N4-SRC-005",
            "entryId": "1281020",
            "japanese": "勘える",
            "kana": "かんがえる",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "v1",
              "vt"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: Current romanization kangaeru matches source かんがえる, but quoted example kana かんえる omits が. It also adds という absent from current Japanese wording. The metalinguistic example is not ordinary thinking usage; propose complete aligned quotation wording/kana without applying a repair. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://www.japandict.com/勘える",
          "dictionary": "JapanDict / JMdict-derived",
          "verifiedOn": "2026-10-24",
          "summary": "Inspected JapanDict JMdict-derived entry 1281020 lists 勘える/かんがえる specifically as rK rarely used spelling of 考える, not sK or an unattested form. Selected thinking sense matches Master 考える V000739; preserve NONSTANDARD_ORTHOGRAPHY as pending production evidence."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
          "summary": "Current V000739 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Preserve production flags: NONSTANDARD_ORTHOGRAPHY. AI evidence does not close them.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "FORM_MENTION_ONLY",
    "rationale": "Neutral quoted verification aligns 勘える with complete かんがえる and removes the old missing が and mismatched という. Both translations accurately mention checking a spelling. This repairs a proposed quotation, not ordinary think-verb lexical usage, regular display or the retained NONSTANDARD_ORTHOGRAPHY flag.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000325",
    "practiceBatchNumber": 17,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000325",
      "sourceRef": "Source005:1282240",
      "sourceSnapshot": {
        "slot": 421,
        "selectionId": "V170S005D000325",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1282240",
        "sourceEntryId": "1282240",
        "japanese": "講演",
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
          "canonicalHeadword": "講演",
          "correctedKana": "",
          "romaji": "kouen",
          "baseForm": "講演",
          "meanings": {
            "en": "lecture; talk",
            "zh-TW": "演講；講演"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "先生の講演を聞きました。",
          "coreExampleKana": "せんせいの こうえんを ききました。",
          "coreExampleTranslations": {
            "en": "I attended the teacher's lecture.",
            "zh-TW": "我聽了老師的演講。"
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 17"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "講演",
        "sourceKana": "こうえん",
        "draft": {
          "selectionId": "V170S005D000325",
          "romaji": "kouen",
          "baseForm": "講演",
          "canonicalHeadword": "講演",
          "meanings": {
            "en": "lecture; talk",
            "zh-TW": "演講；講演"
          },
          "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
          "coreExampleJapanese": "先生の講演を聞きました。",
          "coreExampleKana": "せんせいの こうえんを ききました。",
          "coreExampleTranslations": {
            "en": "I attended the teacher's lecture.",
            "zh-TW": "我聽了老師的演講。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "講演",
        "kana": "こうえん",
        "draft": {
          "selectionId": "V170S005D000325",
          "romaji": "kouen",
          "baseForm": "講演",
          "canonicalHeadword": "講演",
          "meanings": {
            "en": "lecture; talk",
            "zh-TW": "演講；講演"
          },
          "reviewNote": "Draft pending human review of source spelling, reading, lexical sense and curriculum eligibility.",
          "coreExampleJapanese": "先生の講演を聞きました。",
          "coreExampleKana": "せんせいの こうえんを ききました。",
          "coreExampleTranslations": {
            "en": "I listened to the teacher's lecture.",
            "zh-TW": "我聽了老師的演講。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleTranslations": {
            "en": "I listened to the teacher's lecture.",
            "zh-TW": "我聽了老師的演講。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "講演/こうえん denotes a public lecture/talk, distinct from Master 公園 park. Related Master 講義/こうぎ lecture has different teaching/public-address scope and needs explicit semantic/curriculum comparison."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "kouen compared with source こうえん. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "先生の講演を聞きました and せんせいのこうえんをききました select listening to a teacher's lecture, not necessarily attending physically. Historical religious subentries are not the selected context. Raw n/vi/vs/vt evidence stays unchanged, controlled POS null/PENDING."
        },
        "meanings": {
          "finding": "AI_SENSE_CONSIDERED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"lecture; talk\",\"zh-TW\":\"演講；講演\"}. Lecture/talk and 演講講演 align. Propose English listened to the teacher's lecture instead of attended, which adds in-person participation not entailed by 聞く; Chinese already uses 聽了."
        },
        "japaneseExample": {
          "finding": "AI_USAGE_CONSIDERED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "先生の講演を聞きました and せんせいのこうえんをききました select listening to a teacher's lecture, not necessarily attending physically. Historical religious subentries are not the selected context."
        },
        "exampleKana": {
          "finding": "AI_READING_CONSIDERED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: せんせいの こうえんを ききました。 先生の講演を聞きました and せんせいのこうえんをききました select listening to a teacher's lecture, not necessarily attending physically. Historical religious subentries are not the selected context."
        },
        "english": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Lecture/talk and 演講講演 align. Propose English listened to the teacher's lecture instead of attended, which adds in-person participation not entailed by 聞く; Chinese already uses 聽了."
        },
        "traditionalChinese": {
          "finding": "AI_TRANSLATION_CONSIDERED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Lecture/talk and 演講講演 align. Propose English listened to the teacher's lecture instead of attended, which adds in-person participation not entailed by 聞く; Chinese already uses 聽了."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "先生の講演を聞きました and せんせいのこうえんをききました select listening to a teacher's lecture, not necessarily attending physically. Historical religious subentries are not the selected context. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "講演",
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "DISTINCT_HOMOPHONE",
            "masterIds": [
              "V000168"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "講演/こうえん denotes a public lecture/talk, distinct from Master 公園 park. Related Master 講義/こうぎ lecture has different teaching/public-address scope and needs explicit semantic/curriculum comparison. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
            "adjudicated": false
          },
          "additionalMasterComparisons": [
            {
              "masterSnapshot": {
                "id": "V000795",
                "japanese": "講義",
                "kana": "こうぎ",
                "pos": "N",
                "meanings": {
                  "zh-TW": "講義；課程",
                  "en": "lecture"
                }
              },
              "relationship": "RELATED_SELECTED_SENSES",
              "basis": "DIFFERENT_KANA_SEMANTIC_OVERLAP",
              "rationale": "Master 講義/こうぎ lecture is semantically related to 講演/こうえん public talk. Classroom/systematic exposition versus public-address distinctions and curriculum family granularity remain pending despite different readings.",
              "adjudicated": false,
              "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
              "masterLocaleLimitations": []
            }
          ],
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1282240",
          "sourceSelection": {
            "selectionId": "V170S005D000325",
            "sourceId": "N4-SRC-005",
            "entryId": "1282240",
            "japanese": "講演",
            "kana": "こうえん",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "n",
              "vi",
              "vs",
              "vt"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 先生の講演を聞きました and せんせいのこうえんをききました select listening to a teacher's lecture, not necessarily attending physically. Historical religious subentries are not the selected context. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/講演-494129",
          "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
          "verifiedOn": "2026-10-24",
          "summary": "講演/こうえん denotes a public lecture/talk, distinct from Master 公園 park. Related Master 講義/こうぎ lecture has different teaching/public-address scope and needs explicit semantic/curriculum comparison."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
          "summary": "Current V000168 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Listened to preserves 聞きました without inferring physical attendance. せんせいのこうえんをききました and Chinese 聽了 align. Teacher/speaker context remains unspecified; the proposal does not adjudicate 講演/講義 curriculum granularity.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000328",
    "practiceBatchNumber": 17,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000328",
      "sourceRef": "Source005:1283190",
      "sourceSnapshot": {
        "slot": 424,
        "selectionId": "V170S005D000328",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1283190",
        "sourceEntryId": "1283190",
        "japanese": "高価い",
        "kana": "たかい",
        "sourcePosEvidence": [
          "adj-i"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "高価い",
          "correctedKana": "",
          "romaji": "takai",
          "baseForm": "高価い",
          "meanings": {
            "en": "expensive (nonstandard orthography)",
            "zh-TW": "昂貴（非標準字形）"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "「高価い」は普通の表記ではありません。",
          "coreExampleKana": "「こうかい」という ひょうきは ふつうでは ありません。",
          "coreExampleTranslations": {
            "en": "高価い is not the usual spelling.",
            "zh-TW": "「高価い」不是一般寫法。"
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 17"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "RETAINED_QUOTED_EXAMPLE_READING_MISMATCH",
      "original": {
        "sourceHeadword": "高価い",
        "sourceKana": "たかい",
        "draft": {
          "selectionId": "V170S005D000328",
          "romaji": "takai",
          "baseForm": "高価い",
          "canonicalHeadword": "高価い",
          "meanings": {
            "en": "expensive (nonstandard orthography)",
            "zh-TW": "昂貴（非標準字形）"
          },
          "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
          "coreExampleJapanese": "「高価い」は普通の表記ではありません。",
          "coreExampleKana": "「こうかい」という ひょうきは ふつうでは ありません。",
          "coreExampleTranslations": {
            "en": "高価い is not the usual spelling.",
            "zh-TW": "「高価い」不是一般寫法。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [
            "NONSTANDARD_ORTHOGRAPHY"
          ],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "高価い",
        "kana": "たかい",
        "draft": {
          "selectionId": "V170S005D000328",
          "romaji": "takai",
          "baseForm": "高価い",
          "canonicalHeadword": "高価い",
          "meanings": {
            "en": "expensive (nonstandard orthography)",
            "zh-TW": "昂貴（非標準字形）"
          },
          "reviewNote": "Provisional only: source reading, orthography, register, meaning and JLPT suitability require independent linguistic review.",
          "coreExampleJapanese": "「高価い」という表記を確認します。",
          "coreExampleKana": "「たかい」という ひょうきを かくにんします。",
          "coreExampleTranslations": {
            "en": "I will check the spelling 高価い.",
            "zh-TW": "我會確認「高価い」這個寫法。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [
            "NONSTANDARD_ORTHOGRAPHY"
          ],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleJapanese": "「高価い」という表記を確認します。",
          "coreExampleKana": "「たかい」という ひょうきを かくにんします。",
          "coreExampleTranslations": {
            "en": "I will check the spelling 高価い.",
            "zh-TW": "我會確認「高価い」這個寫法。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "REJECT_CANDIDATE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "Inspected JapanDict JMdict-derived entry 1283190 lists 高価い/たかい with sK search-only kanji metadata. Selected expensive sense matches Master 高い V000055, without treating every 高い height/price sense as identical or rejecting the source as unattested."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "takai compared with source たかい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "Current romaji takai matches source たかい, while quoted example kana こうかい conflicts. The kana also inserts という absent from current Japanese. Propose neutral quoted-form verification wording with complete たかい reading; retain NONSTANDARD_ORTHOGRAPHY and original glyphs. Raw adj-i evidence stays unchanged, controlled POS null/PENDING.",
          "headwordDisplayEvidence": {
            "dictionary": "JMdict",
            "sourceEntryId": "1283190",
            "sourceForm": "高価い",
            "sourceKana": "たかい",
            "tag": "sK",
            "status": "SEARCH_ONLY_KANJI_FORM",
            "regularDisplayRecommended": false,
            "adjudicated": false,
            "entryUrl": "https://www.japandict.com/高価い",
            "documentationUrl": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html"
          }
        },
        "meanings": {
          "finding": "AI_SENSE_CONSIDERED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"expensive (nonstandard orthography)\",\"zh-TW\":\"昂貴（非標準字形）\"}. Expensive/昂貴 glosses fit selected dictionary sense; current sentence translations discuss an unusual spelling rather than expense. Proposed neutral verification text avoids inventing a blanket invalidity claim while leaving display/editorial decisions pending."
        },
        "japaneseExample": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "Current romaji takai matches source たかい, while quoted example kana こうかい conflicts. The kana also inserts という absent from current Japanese. Propose neutral quoted-form verification wording with complete たかい reading; retain NONSTANDARD_ORTHOGRAPHY and original glyphs."
        },
        "exampleKana": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: 「こうかい」という ひょうきは ふつうでは ありません。 Current romaji takai matches source たかい, while quoted example kana こうかい conflicts. The kana also inserts という absent from current Japanese. Propose neutral quoted-form verification wording with complete たかい reading; retain NONSTANDARD_ORTHOGRAPHY and original glyphs."
        },
        "english": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Expensive/昂貴 glosses fit selected dictionary sense; current sentence translations discuss an unusual spelling rather than expense. Proposed neutral verification text avoids inventing a blanket invalidity claim while leaving display/editorial decisions pending."
        },
        "traditionalChinese": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Expensive/昂貴 glosses fit selected dictionary sense; current sentence translations discuss an unusual spelling rather than expense. Proposed neutral verification text avoids inventing a blanket invalidity claim while leaving display/editorial decisions pending."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "Current romaji takai matches source たかい, while quoted example kana こうかい conflicts. The kana also inserts という absent from current Japanese. Propose neutral quoted-form verification wording with complete たかい reading; retain NONSTANDARD_ORTHOGRAPHY and original glyphs. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "高価い",
            "kana": "たかい",
            "exactMasterIds": [],
            "sameKanaMasterIds": [
              "V000055"
            ],
            "blockers": [
              "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
            ],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "DUPLICATE_SELECTED_SENSE",
            "masterIds": [
              "V000055"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "Inspected JapanDict JMdict-derived entry 1283190 lists 高価い/たかい with sK search-only kanji metadata. Selected expensive sense matches Master 高い V000055, without treating every 高い height/price sense as identical or rejecting the source as unattested. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
            "adjudicated": false
          },
          "relatedMasterSnapshots": [
            {
              "id": "V000055",
              "japanese": "高い",
              "kana": "たかい",
              "pos": "A-i",
              "meanings": {
                "zh-TW": "高的；昂貴的",
                "en": "high; tall; expensive"
              }
            }
          ],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1283190",
          "sourceSelection": {
            "selectionId": "V170S005D000328",
            "sourceId": "N4-SRC-005",
            "entryId": "1283190",
            "japanese": "高価い",
            "kana": "たかい",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "adj-i"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: Current romaji takai matches source たかい, while quoted example kana こうかい conflicts. The kana also inserts という absent from current Japanese. Propose neutral quoted-form verification wording with complete たかい reading; retain NONSTANDARD_ORTHOGRAPHY and original glyphs. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://www.japandict.com/高価い",
          "dictionary": "JapanDict / JMdict-derived",
          "verifiedOn": "2026-10-24",
          "summary": "Inspected JapanDict JMdict-derived entry 1283190 lists 高価い/たかい with sK search-only kanji metadata. Selected expensive sense matches Master 高い V000055, without treating every 高い height/price sense as identical or rejecting the source as unattested."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "5a2c7a5ad392e26e44f72bf8a22c83d57fedaaac",
          "summary": "Current V000055 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        },
        {
          "type": "DICTIONARY_DOCUMENTATION",
          "url": "https://www.edrdg.org/wiki/Kanji_and_Reading_Information_Fields.html",
          "dictionary": "EDRDG JMdict tag documentation",
          "verifiedOn": "2026-10-24",
          "summary": "sK directs lookup-only use rather than regular display. It is distinct from rK rarity and sk kana metadata and does not invalidate source evidence or authorize promotion."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Preserve production flags: NONSTANDARD_ORTHOGRAPHY. AI evidence does not close them.",
        "Recheck the unapplied bilingual proposal against current content before any later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "FORM_MENTION_ONLY",
    "rationale": "Complete たかい in the proposed quotation replaces current こうかい and aligns という across Japanese/kana. Both translations neutrally mention checking 高価い spelling. Search-only status and original NONSTANDARD_ORTHOGRAPHY survive; a quotation is not an ordinary expensive-item example.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000338",
    "practiceBatchNumber": 18,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000338",
      "sourceRef": "Source005:1291800",
      "sourceSnapshot": {
        "slot": 434,
        "selectionId": "V170S005D000338",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1291800",
        "sourceEntryId": "1291800",
        "japanese": "坐る",
        "kana": "すわる",
        "sourcePosEvidence": [
          "v5r",
          "vi"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "坐る",
          "correctedKana": "",
          "romaji": "suwaru",
          "baseForm": "坐る",
          "meanings": {
            "en": "to sit",
            "zh-TW": "坐下"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "椅子に坐る前に手を洗います。",
          "coreExampleKana": "いすに すわる まえに てを あらいます。",
          "coreExampleTranslations": {
            "en": "I wash my hands before sitting down.",
            "zh-TW": "我坐下前先洗手。"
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 18"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "SELECTED_SENSE_VARIANT_SLOT",
      "original": {
        "sourceHeadword": "坐る",
        "sourceKana": "すわる",
        "draft": {
          "selectionId": "V170S005D000338",
          "romaji": "suwaru",
          "baseForm": "坐る",
          "canonicalHeadword": "坐る",
          "meanings": {
            "en": "to sit",
            "zh-TW": "坐下"
          },
          "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
          "coreExampleJapanese": "椅子に坐る前に手を洗います。",
          "coreExampleKana": "いすに すわる まえに てを あらいます。",
          "coreExampleTranslations": {
            "en": "I wash my hands before sitting down.",
            "zh-TW": "我坐下前先洗手。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "坐る",
        "kana": "すわる",
        "draft": {
          "selectionId": "V170S005D000338",
          "romaji": "suwaru",
          "baseForm": "坐る",
          "canonicalHeadword": "坐る",
          "meanings": {
            "en": "to sit",
            "zh-TW": "坐下"
          },
          "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
          "coreExampleJapanese": "椅子に坐る前に手を洗います。",
          "coreExampleKana": "いすに すわる まえに てを あらいます。",
          "coreExampleTranslations": {
            "en": "I wash my hands before sitting down on a chair.",
            "zh-TW": "我坐到椅子上之前先洗手。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleTranslations": {
            "en": "I wash my hands before sitting down on a chair.",
            "zh-TW": "我坐到椅子上之前先洗手。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "REJECT_CANDIDATE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "Inspected JMdict-derived 坐る/すわる entry supports sitting, matching Master 座る. Variant orthography and dictionary family do not establish universal glyph interchangeability."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "suwaru compared with source すわる. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "椅子に坐る前に手を洗います and いすにすわるまえにてをあらいます align. Raw godan-r/intransitive evidence stays separate from the transitive hand-washing clause. Raw v5r/vi evidence stays unchanged, controlled POS null/PENDING."
        },
        "meanings": {
          "finding": "AI_SENSE_CONSIDERED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"to sit\",\"zh-TW\":\"坐下\"}. Sit/坐下 glosses fit. Both translations omit the explicit chair in 椅子に, so selected action aligns but full literal detail is incomplete; do not certify complete translation equivalence."
        },
        "japaneseExample": {
          "finding": "AI_USAGE_CONSIDERED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "椅子に坐る前に手を洗います and いすにすわるまえにてをあらいます align. Raw godan-r/intransitive evidence stays separate from the transitive hand-washing clause."
        },
        "exampleKana": {
          "finding": "AI_READING_CONSIDERED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: いすに すわる まえに てを あらいます。 椅子に坐る前に手を洗います and いすにすわるまえにてをあらいます align. Raw godan-r/intransitive evidence stays separate from the transitive hand-washing clause."
        },
        "english": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Sit/坐下 glosses fit. Both translations omit the explicit chair in 椅子に, so selected action aligns but full literal detail is incomplete; do not certify complete translation equivalence."
        },
        "traditionalChinese": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Sit/坐下 glosses fit. Both translations omit the explicit chair in 椅子に, so selected action aligns but full literal detail is incomplete; do not certify complete translation equivalence."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "椅子に坐る前に手を洗います and いすにすわるまえにてをあらいます align. Raw godan-r/intransitive evidence stays separate from the transitive hand-washing clause. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "坐る",
            "kana": "すわる",
            "exactMasterIds": [],
            "sameKanaMasterIds": [
              "V000129"
            ],
            "blockers": [
              "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
            ],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "DUPLICATE_SELECTED_SENSE",
            "masterIds": [
              "V000129"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "Inspected JMdict-derived 坐る/すわる entry supports sitting, matching Master 座る. Variant orthography and dictionary family do not establish universal glyph interchangeability. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
            "adjudicated": false
          },
          "relatedMasterSnapshots": [
            {
              "id": "V000129",
              "japanese": "座る",
              "kana": "すわる",
              "pos": "V1",
              "meanings": {
                "zh-TW": "坐",
                "en": "sit"
              }
            }
          ],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1291800",
          "sourceSelection": {
            "selectionId": "V170S005D000338",
            "sourceId": "N4-SRC-005",
            "entryId": "1291800",
            "japanese": "坐る",
            "kana": "すわる",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "v5r",
              "vi"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 椅子に坐る前に手を洗います and いすにすわるまえにてをあらいます align. Raw godan-r/intransitive evidence stays separate from the transitive hand-washing clause. AI recommends rejecting the additional selected-sense variant slot; editorial reconciliation or replacement is still pending.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://www.japandict.com/坐る",
          "dictionary": "JapanDict / JMdict-derived",
          "verifiedOn": "2026-10-24",
          "summary": "Inspected JMdict-derived 坐る/すわる entry supports sitting, matching Master 座る. Variant orthography and dictionary family do not establish universal glyph interchangeability."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
          "summary": "Current V000129 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied AI proposal against current content before a later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Both revised translations restore 椅子に chair detail omitted previously. いすにすわるまえにてをあらいます preserves the ordering before sitting and handwashing object. No material or specific chair is invented; source 坐る display and Master 座る identity remain unadjudicated.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000340",
    "practiceBatchNumber": 18,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000340",
      "sourceRef": "Source005:1292290",
      "sourceSnapshot": {
        "slot": 436,
        "selectionId": "V170S005D000340",
        "sourceOrigin": "SOURCE005_DISCOVERY",
        "sourceRef": "Source005:1292290",
        "sourceEntryId": "1292290",
        "japanese": "再",
        "kana": "さい",
        "sourcePosEvidence": [
          "pref"
        ],
        "sameKanaMasterIds": [],
        "review": {
          "controlledPos": null,
          "canonicalHeadword": "再",
          "correctedKana": "",
          "romaji": "sai",
          "baseForm": "再",
          "meanings": {
            "en": "again; re-",
            "zh-TW": "再；再次"
          },
          "curriculumDecision": "PENDING",
          "orthographicDecision": "PENDING",
          "registerDecision": "PENDING",
          "sameKanaDecision": "PENDING",
          "coreExampleJapanese": "再という漢字の使い方を学びます。",
          "coreExampleKana": "さいという かんじの つかいかたを まなびます。",
          "coreExampleTranslations": {
            "en": "I study how the kanji 再 is used.",
            "zh-TW": "我學習漢字「再」的用法。"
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 18"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "再",
        "sourceKana": "さい",
        "draft": {
          "selectionId": "V170S005D000340",
          "romaji": "sai",
          "baseForm": "再",
          "canonicalHeadword": "再",
          "meanings": {
            "en": "again; re-",
            "zh-TW": "再；再次"
          },
          "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
          "coreExampleJapanese": "再という漢字の使い方を学びます。",
          "coreExampleKana": "さいという かんじの つかいかたを まなびます。",
          "coreExampleTranslations": {
            "en": "I study how the kanji 再 is used.",
            "zh-TW": "我學習漢字「再」的用法。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        }
      },
      "proposed": {
        "headword": "再",
        "kana": "さい",
        "draft": {
          "selectionId": "V170S005D000340",
          "romaji": "sai",
          "baseForm": "再",
          "canonicalHeadword": "再",
          "meanings": {
            "en": "again; re-",
            "zh-TW": "再；再次"
          },
          "reviewNote": "Pending source reading, orthography, usage, and curriculum adjudication; not approved.",
          "coreExampleJapanese": "住所を再確認します。",
          "coreExampleKana": "じゅうしょを さいかくにんします。",
          "coreExampleTranslations": {
            "en": "I will check the address again.",
            "zh-TW": "我會再次確認地址。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "coreExampleJapanese": "住所を再確認します。",
          "coreExampleKana": "じゅうしょを さいかくにんします。",
          "coreExampleTranslations": {
            "en": "I will check the address again.",
            "zh-TW": "我會再次確認地址。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
      "dimensions": {
        "headwordKana": {
          "finding": "DICTIONARY_READING_CONSIDERED",
          "basis": "DICTIONARY_SCOPE_LIMITED",
          "rationale": "再/さい is an attested re-/again prefix, distinct from Master 歳 age. Raw pref must remain bound usage evidence, not an independently approved noun."
        },
        "romaji": {
          "finding": "SUPPORTED_FOR_AUTHORED_READING",
          "basis": "AI_KANA_COMPARISON",
          "rationale": "sai compared with source さい. Katakana and original source glyphs are preserved; romanization is an AI judgment, not a new source reading."
        },
        "orthographyPos": {
          "finding": "AI_ORTHOGRAPHY_POS_CONSIDERED",
          "basis": "DICTIONARY_AND_SOURCE_COMPARISON",
          "rationale": "Current 再という漢字の使い方を学びます and さいというかんじのつかいかたをまなびます are a character mention, not productive prefix use. Proposed-only 住所を再確認します／じゅうしょをさいかくにんします illustrates 再確認; original example remains unchanged. Raw pref evidence stays unchanged, controlled POS null/PENDING."
        },
        "meanings": {
          "finding": "AI_SENSE_CONSIDERED",
          "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
          "rationale": "Current bilingual glosses considered: {\"en\":\"again; re-\",\"zh-TW\":\"再；再次\"}. Again/re- and 再/再次 align. Current translations correctly discuss studying a character. The unapplied proposal conveys checking an address again in both locales, without pretending it is current content."
        },
        "japaneseExample": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_USAGE_ASSESSMENT",
          "rationale": "Current 再という漢字の使い方を学びます and さいというかんじのつかいかたをまなびます are a character mention, not productive prefix use. Proposed-only 住所を再確認します／じゅうしょをさいかくにんします illustrates 再確認; original example remains unchanged.",
          "targetUsageEvidence": {
            "kind": "BOUND_PREFIX_IN_EXAMPLE",
            "sourceHeadword": "再",
            "sourceKana": "さい",
            "sourcePos": "pref",
            "exampleJapaneseSegment": "再確認",
            "exampleKanaSegment": "さいかくにん",
            "exampleScope": "PROPOSED_EXAMPLE_ONLY",
            "standaloneEvidenceClaimed": false,
            "adjudicated": false,
            "dictionaryUrl": "https://kotobank.jp/word/再-506854",
            "rationale": "Current 再という漢字の使い方を学びます and さいというかんじのつかいかたをまなびます are a character mention, not productive prefix use. Proposed-only 住所を再確認します／じゅうしょをさいかくにんします illustrates 再確認; original example remains unchanged. Evidence scope is PROPOSED_EXAMPLE_ONLY; no content application, productive morphology or editorial approval."
          }
        },
        "exampleKana": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_READING_ASSESSMENT",
          "rationale": "Full example reading considered: さいという かんじの つかいかたを まなびます。 Current 再という漢字の使い方を学びます and さいというかんじのつかいかたをまなびます are a character mention, not productive prefix use. Proposed-only 住所を再確認します／じゅうしょをさいかくにんします illustrates 再確認; original example remains unchanged."
        },
        "english": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Again/re- and 再/再次 align. Current translations correctly discuss studying a character. The unapplied proposal conveys checking an address again in both locales, without pretending it is current content."
        },
        "traditionalChinese": {
          "finding": "CORRECTION_PROPOSED",
          "basis": "AI_TRANSLATION_ASSESSMENT",
          "rationale": "Again/re- and 再/再次 align. Current translations correctly discuss studying a character. The unapplied proposal conveys checking an address again in both locales, without pretending it is current content."
        },
        "curriculumRegister": {
          "finding": "DEFER_FOR_EVIDENCE",
          "basis": "AI_CURRICULUM_JUDGMENT",
          "rationale": "Current 再という漢字の使い方を学びます and さいというかんじのつかいかたをまなびます are a character mention, not productive prefix use. Proposed-only 住所を再確認します／じゅうしょをさいかくにんします illustrates 再確認; original example remains unchanged. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
          "jlptLevel": "UNVERIFIED",
          "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
            "headword": "再",
            "kana": "さい",
            "exactMasterIds": [],
            "sameKanaMasterIds": [
              "V000388"
            ],
            "blockers": [
              "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
            ],
            "promotionPerformed": false
          },
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
            "relationship": "DISTINCT_HOMOPHONE",
            "masterIds": [
              "V000388"
            ],
            "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
            "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
            "masterLocaleLimitations": [],
            "rationale": "再/さい is an attested re-/again prefix, distinct from Master 歳 age. Raw pref must remain bound usage evidence, not an independently approved noun. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
            "adjudicated": false
          },
          "relatedMasterSnapshots": [
            {
              "id": "V000388",
              "japanese": "歳",
              "kana": "さい",
              "pos": "N",
              "meanings": {
                "zh-TW": "歲（年齡）",
                "en": "years old; age"
              }
            }
          ],
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1292290",
          "sourceSelection": {
            "selectionId": "V170S005D000340",
            "sourceId": "N4-SRC-005",
            "entryId": "1292290",
            "japanese": "再",
            "kana": "さい",
            "sourceCategory": "same-kana-master-review",
            "posEvidence": [
              "pref"
            ]
          },
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: Current 再という漢字の使い方を学びます and さいというかんじのつかいかたをまなびます are a character mention, not productive prefix use. Proposed-only 住所を再確認します／じゅうしょをさいかくにんします illustrates 再確認; original example remains unchanged. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
      "citations": [
        {
          "type": "DICTIONARY",
          "url": "https://kotobank.jp/word/再-506854",
          "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
          "verifiedOn": "2026-10-24",
          "summary": "再/さい is an attested re-/again prefix, distinct from Master 歳 age. Raw pref must remain bound usage evidence, not an independently approved noun."
        },
        {
          "type": "REPOSITORY",
          "path": "web/data/master-vocabulary.js",
          "assessedAgainstCommit": "818025f1de15908f07acd6f9c71f881875babbd6",
          "summary": "Current V000388 identity/POS/meanings bound to the report; existing locale placeholders remain unverified."
        }
      ],
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied AI proposal against current content before a later amendment.",
        "Current retained example is a character mention; bound-prefix evidence belongs only to the unapplied replacement proposal."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "BOUND_CONTEXT_ONLY",
    "rationale": "Proposed 再確認/さいかくにん supplies a host for 再 prefix, separate from current character mention. Full じゅうしょをさいかくにんします and check-address-again translations align. The prefix evidence remains PROPOSED_EXAMPLE_ONLY, not current source-example proof or a productive morphology approval.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000360",
    "practiceBatchNumber": 19,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000360",
      "sourceRef": "Source005:1298670",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 19"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "刷る",
        "sourceKana": "する",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "刷る",
        "kana": "する",
        "draft": {
          "selectionId": "V170S005D000360",
          "romaji": "suru",
          "baseForm": "刷る",
          "canonicalHeadword": "刷る",
          "meanings": {
            "en": "to print; to imprint a pattern",
            "zh-TW": "印刷；印製圖案"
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
        "changes": {
          "meanings": {
            "en": "to print; to imprint a pattern",
            "zh-TW": "印刷；印製圖案"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1298670",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 紙に模様を刷る方法を学びます and かみにもようをするほうほうをまなびます align to learning to print patterns on paper. Raw v5r/vt differs from the homophonous irregular verb despite identical dictionary form/romaji. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied AI proposal against current content before a later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "LEXICAL_EXAMPLE_RETAINED",
    "rationale": "Print/imprint a pattern avoids unqualified rub, distinguishing source godan-r 刷る from irregular する. かみにもようをするほうほうをまなびます and both print-pattern-on-paper translations align. Source raw POS and transitivity remain intact; no new conjugation is inferred.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000376",
    "practiceBatchNumber": 19,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000376",
      "sourceRef": "Source005:1307770",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 19"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "INDEPENDENT_NOUN_ATTESTED_CURRENT_CHARACTER_READING_MISMATCH",
      "original": {
        "sourceHeadword": "児",
        "sourceKana": "こ",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "児",
        "kana": "こ",
        "draft": {
          "selectionId": "V170S005D000376",
          "romaji": "ko",
          "baseForm": "児",
          "canonicalHeadword": "児",
          "meanings": {
            "en": "child; infant (こ noun; variant spelling)",
            "zh-TW": "孩子；幼兒（こ 名詞，異體寫法）"
          },
          "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
          "coreExampleJapanese": "この児は元気です。",
          "coreExampleKana": "この こは げんきです。",
          "coreExampleTranslations": {
            "en": "This child is energetic.",
            "zh-TW": "這個孩子很有精神。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [
            "SOURCE_READING_CONFLICT"
          ],
          "correctedKana": ""
        },
        "changes": {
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
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1307770",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: Current 児という漢字を練習しました and じというかんじをれんしゅうしました mention character practice with じ, not lexical こ. Romaji ko preserves source reading and SOURCE_READING_CONFLICT stays pending. Proposed-only この児は元気です／このこはげんきです illustrates a noun without changing source or current draft. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Preserve production flags: SOURCE_READING_CONFLICT. AI evidence does not close them.",
        "Recheck the unapplied AI proposal against current content before a later amendment.",
        "Dictionary supports independent こ noun, not an inherently bound-only label. Current じ character-practice example and source-reading flag remain unchanged; propose-only replacement does not clear them."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "PROPOSED_LEXICAL_EXAMPLE",
    "rationale": "The independent 児/こ noun proposal is supported by previously inspected publisher evidence, distinct from current じ character practice. このこはげんきです and energetic/很有精神 translations align. This scoped recheck preserves the source-reading flag and Master 子 overlap; ordinary noun attestation does not decide spelling/register or curriculum acceptance.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000390",
    "practiceBatchNumber": 20,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000390",
      "sourceRef": "Source005:1312610",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 20"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "誌",
        "sourceKana": "し",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "誌",
        "kana": "し",
        "draft": {
          "selectionId": "V170S005D000390",
          "romaji": "shi",
          "baseForm": "誌",
          "canonicalHeadword": "誌",
          "meanings": {
            "en": "counter for magazines/journals; publication suffix",
            "zh-TW": "刊物量詞；雜誌／刊物後綴"
          },
          "reviewNote": "Provisional source spelling, reading, sense and curricular eligibility require human verification.",
          "coreExampleJapanese": "三誌を読み比べました。",
          "coreExampleKana": "さんしを よみくらべました。",
          "coreExampleTranslations": {
            "en": "I read and compared three magazines.",
            "zh-TW": "我比較閱讀了三份雜誌。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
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
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
          "rationale": "Current この誌に記事を書きました and このしにきじをかきました read a nominal magazine reference but are awkward as introductory bound-form evidence. Proposed-only 三誌を読み比べました／さんしをよみくらべました supplies numeral-counter context; current text remains intact.",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1312610",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: Current この誌に記事を書きました and このしにきじをかきました read a nominal magazine reference but are awkward as introductory bound-form evidence. Proposed-only 三誌を読み比べました／さんしをよみくらべました supplies numeral-counter context; current text remains intact. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied AI proposal against current content before a later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "REVISE_AI_PROPOSAL",
    "revisedChanges": {
      "meanings": {
        "en": "counter for magazine/journal publications or titles; publication suffix",
        "zh-TW": "雜誌、期刊的種類或刊物量詞；刊物後綴"
      },
      "coreExampleTranslations": {
        "en": "I read three different magazines and compared them.",
        "zh-TW": "我閱讀並比較了三種雜誌。"
      }
    },
    "exampleEvidenceScope": "BOUND_CONTEXT_ONLY",
    "rationale": "三誌/さんし counts magazine publications/types, while old Chinese 三份 can suggest physical copies. Revise the AI counter gloss and translations to three different magazines/三種雜誌 with idiomatic 閱讀並比較. Fresh publisher supports journal meaning; the inspected reading-guide table explicitly distinguishes magazine types, with its secondary-source limitation recorded. Keep Japanese/kana and proposed-only bound status unchanged.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/誌-515273",
        "dictionary": "デジタル大辞泉・精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-24",
        "inspectionScope": "LEXICAL_SCOPE_ONLY_NOT_TRANSLATION_CERTIFICATION",
        "summary": "誌 denotes records and periodical magazines. This lexical source alone does not establish magazine-title counting."
      },
      {
        "type": "SECONDARY_LANGUAGE_REFERENCE",
        "url": "https://hiramatu-hifuka.com/onyak/onyak2/josu-sa.html",
        "dictionary": "音訳の部屋・数詞／助数詞読み方（secondary reference table）",
        "verifiedOn": "2026-10-24",
        "inspectionScope": "LEXICAL_SCOPE_ONLY_NOT_TRANSLATION_CERTIFICATION",
        "summary": "The inspected table explicitly lists 誌/し for magazine types and 雑誌5誌発行. This is a secondary reading-guide table citing counting/pronunciation references, not a direct inspection of those books."
      }
    ],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  },
  {
    "selectionId": "V170S005D000400",
    "practiceBatchNumber": 20,
    "expectedBaseRecord": {
      "selectionId": "V170S005D000400",
      "sourceRef": "Source005:1316480",
      "sourceSnapshot": {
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
      "reviewerType": "AI",
      "reviewerId": "GPT-6",
      "assessmentDate": "2026-10-24",
      "modelProvenance": {
        "family": "GPT-6",
        "agent": "Codex",
        "exactModelId": "NOT_EXPOSED",
        "session": "2026-10-24 full-entry practice batch 20"
      },
      "assessmentScope": "FULL_ENTRY_AI_ASSESSMENT",
      "issueCategory": "HOMOPHONE_CURRICULUM_AND_SENSE_REVIEW",
      "original": {
        "sourceHeadword": "次官",
        "sourceKana": "じかん",
        "draft": {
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
        }
      },
      "proposed": {
        "headword": "次官",
        "kana": "じかん",
        "draft": {
          "selectionId": "V170S005D000400",
          "romaji": "jikan",
          "baseForm": "次官",
          "canonicalHeadword": "次官",
          "meanings": {
            "en": "senior official below a chief; administrative vice-minister (Japanese ministry context)",
            "zh-TW": "長官之下的高階官員；事務次官（日本省廳語境）"
          },
          "reviewNote": "Historical orthography, reading, semantics and JLPT suitability require independent editorial review.",
          "coreExampleJapanese": "外務次官が会議に出席しました。",
          "coreExampleKana": "がいむじかんが かいぎに しゅっせきしました。",
          "coreExampleTranslations": {
            "en": "The foreign-affairs vice-minister attended the meeting.",
            "zh-TW": "外務次官出席了會議。"
          },
          "status": "Draft",
          "eligibleForPromotion": false,
          "linguisticRisks": [],
          "correctedKana": ""
        },
        "changes": {
          "meanings": {
            "en": "senior official below a chief; administrative vice-minister (Japanese ministry context)",
            "zh-TW": "長官之下的高階官員；事務次官（日本省廳語境）"
          },
          "coreExampleTranslations": {
            "en": "The foreign-affairs vice-minister attended the meeting.",
            "zh-TW": "外務次官出席了會議。"
          }
        },
        "sourcePreserved": true,
        "contentChangeApplied": false
      },
      "recommendation": "DEFER_FOR_EVIDENCE",
      "confidence": "MEDIUM",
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
        },
        "collisions": {
          "finding": "CANONICAL_REVIEW_REQUIRED",
          "basis": "REPOSITORY_COMPARISON",
          "evidence": {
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
          "rationale": "Exact headword/kana and same-kana comparison against the current Master; synonym overlap is not ruled out.",
          "authoredComparison": {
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
          "relatedEvidenceScope": "Authored family/semantic comparisons, not exact canonical duplicates or automatic rejection."
        },
        "sourceTraceability": {
          "finding": "REPOSITORY_MATCH",
          "basis": "REPOSITORY_COMPARISON",
          "sourceRef": "Source005:1316480",
          "sourceSelection": {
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
          "rationale": "Exact source identity, POS and retained-selection metadata match. Selection is not lexical acceptance or assigned JLPT membership."
        }
      },
      "rationale": "GPT-6 AI recommendation: 外務次官が会議に出席しました and がいむじかんがかいぎにしゅっせきしました align to a foreign-affairs official attending. Small っ in 出席 and raw noun are retained; current 次官 is in 外務次官 rather than an independent bare example. Defer source/sense, curriculum and separate-slot adjudication; same kana alone is not duplicate evidence.",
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
      "remainingEvidence": [
        "Independent editorial source/POS/register/curriculum and separate-slot decision remains pending.",
        "Recheck the unapplied AI proposal against current content before a later amendment."
      ],
      "limitations": [
        "Full-entry means every named dimension was considered; it does not mean every issue is resolved or the entry is approved.",
        "Example naturalness, translation precision, romanization and register are explicitly AI judgments, not dictionary-certified translations.",
        "Curriculum rationale concerns general vocabulary expansion only; exact JLPT level remains UNVERIFIED.",
        "Canonical collision checks do not prove that synonym or curriculum overlap is absent.",
        "Exact serving-model identifier is not exposed. No human review, legacy editorial ACCEPT or risk closure is implied."
      ],
      "reviewerApproved": false,
      "eligibleForPromotion": false,
      "approvalImplied": false,
      "promotionPerformed": false
    },
    "proposalDisposition": "RETAIN_FOR_EDITORIAL_REVIEW",
    "revisedChanges": {},
    "exampleEvidenceScope": "COMPOUND_CONTEXT_ONLY",
    "rationale": "The proposal restores foreign-affairs scope and qualifies the administrative title rather than universally equating 次官 with 副大臣. がいむじかんがかいぎにしゅっせきしました and bilingual attendance translations align. Current 次官 is inside 外務次官; exact office/jurisdiction and standalone curricular evidence remain pending, not resolved by this translation/gloss change.",
    "recommendation": "DEFER_FOR_EVIDENCE",
    "confidence": "MEDIUM",
    "freshCitations": [],
    "remainingEvidence": [
      "Owner/editorial review of the proposed wording, exact source/POS/register/curriculum and allocation remains pending.",
      "All original Source005 evidence, current drafts, existing risk flags and primary full-entry recommendations remain unchanged."
    ]
  }
];
