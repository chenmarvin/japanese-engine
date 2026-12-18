'use strict';
// Individually authored discovery-batch AI recommendations; same kana is not an automatic duplicate judgment.
module.exports = [
  {
    "selectionId": "V170S005D000005",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1001560",
      "sourceEntryId": "1001560",
      "japanese": "おや",
      "kana": "おや",
      "sourcePosEvidence": [
        "int"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000005",
      "sourceId": "N4-SRC-005",
      "entryId": "1001560",
      "japanese": "おや",
      "kana": "おや",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "int"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000005",
      "romaji": "oya",
      "baseForm": "おや",
      "canonicalHeadword": "おや",
      "meanings": {
        "en": "oh!; well! (interjection)",
        "zh-TW": "哎呀；咦（感嘆詞）"
      },
      "reviewNote": "Provisional discovery draft: verify sense, spelling, reading and curriculum fit; variants require separate orthographic decision.",
      "coreExampleJapanese": "おや、もうこんな時間ですか。",
      "coreExampleKana": "おや、もう こんな じかんですか。",
      "coreExampleTranslations": {
        "en": "Oh, is it already this late?",
        "zh-TW": "咦，已經這麼晚了嗎？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "おや",
      "kana": "おや",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000699"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000699",
        "japanese": "親",
        "kana": "おや",
        "pos": "N",
        "meanings": {
          "zh-TW": "父母；家長",
          "en": "parent"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000699"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "おや is an attested interjection of surprise, distinct in sense and POS from Master 親/おや V000699 parent. Keep this potential distinct homophone pending canonical/sense adjudication. Do not reject it merely because its kana matches 親, and do not claim a risk closure.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "DISTINCT_INTERJECTION_HOMOPHONE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "おや is an attested interjection of surprise, distinct in sense and POS from Master 親/おや V000699 parent."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "oya matches おや in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "おや is an attested interjection of surprise, distinct in sense and POS from Master 親/おや V000699 parent. Preserve original raw int evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "おや is an attested interjection of surprise, distinct in sense and POS from Master 親/おや V000699 parent. Oh/well and 哎呀/咦 match the interjection; this late/這麼晚 is contextual interpretation of こんな時間, not an explicit clock time."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "おや、もうこんな時間ですか naturally reacts to noticing the time; もう and the question preserve surprise."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おや、もう こんな じかんですか。 おや、もうこんな時間ですか naturally reacts to noticing the time; もう and the question preserve surprise. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Oh/well and 哎呀/咦 match the interjection; this late/這麼晚 is contextual interpretation of こんな時間, not an explicit clock time."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Oh/well and 哎呀/咦 match the interjection; this late/這麼晚 is contextual interpretation of こんな時間, not an explicit clock time."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Keep this potential distinct homophone pending canonical/sense adjudication. Do not reject it merely because its kana matches 親, and do not claim a risk closure.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%8A%E3%82%84-454988",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "おや is an attested interjection of surprise, distinct in sense and POS from Master 親/おや V000699 parent."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1001560",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Adjudicate interjection おや versus noun 親 as distinct same-kana identities through the existing canonical review process; no blocker is cleared here."
    ],
    "rationale": "おや is an attested interjection of surprise, distinct in sense and POS from Master 親/おや V000699 parent. おや、もうこんな時間ですか naturally reacts to noticing the time; もう and the question preserve surprise. Oh/well and 哎呀/咦 match the interjection; this late/這麼晚 is contextual interpretation of こんな時間, not an explicit clock time. Keep this potential distinct homophone pending canonical/sense adjudication. Do not reject it merely because its kana matches 親, and do not claim a risk closure."
  },
  {
    "selectionId": "V170S005D000006",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1001710",
      "sourceEntryId": "1001710",
      "japanese": "御菓子",
      "kana": "おかし",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000006",
      "sourceId": "N4-SRC-005",
      "entryId": "1001710",
      "japanese": "御菓子",
      "kana": "おかし",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000006",
      "romaji": "okashi",
      "baseForm": "御菓子",
      "canonicalHeadword": "御菓子",
      "meanings": {
        "en": "sweets; snacks",
        "zh-TW": "點心；零食"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "御菓子を買いました。",
      "coreExampleKana": "おかしを かいました。",
      "coreExampleTranslations": {
        "en": "I bought some sweets.",
        "zh-TW": "我買了點心。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "御菓子",
      "kana": "おかし",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000527"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000527",
        "japanese": "お菓子",
        "kana": "おかし",
        "pos": "N",
        "meanings": {
          "zh-TW": "點心；糖果",
          "en": "snack; sweets"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000527"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "The inspected 菓子 entry supports sweets/snack foods; the attempted お菓子 bilingual page failed, so exact 御菓子 written-form verification is not claimed. The selected current sweets sense matches Master お菓子 V000527. Recommend against an additional slot for the current selected sense; verify any future written-variant presentation separately rather than treating the failed page as evidence.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "PARTIAL_EXTERNAL_FORM_EVIDENCE",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 菓子 entry supports sweets/snack foods; the attempted お菓子 bilingual page failed, so exact 御菓子 written-form verification is not claimed. The selected current sweets sense matches Master お菓子 V000527."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "okashi matches おかし in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 菓子 entry supports sweets/snack foods; the attempted お菓子 bilingual page failed, so exact 御菓子 written-form verification is not claimed. The selected current sweets sense matches Master お菓子 V000527. Preserve original raw n evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "The inspected 菓子 entry supports sweets/snack foods; the attempted お菓子 bilingual page failed, so exact 御菓子 written-form verification is not claimed. The selected current sweets sense matches Master お菓子 V000527. Sweets/snacks and 點心/零食 align with the food sense; I/我 and some are plausible contextual additions to the subject-omitted Japanese."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "御菓子を買いました is coherent as buying sweets; the full 御 spelling remains source evidence, not a newly endorsed presentation."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おかしを かいました。 御菓子を買いました is coherent as buying sweets; the full 御 spelling remains source evidence, not a newly endorsed presentation. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Sweets/snacks and 點心/零食 align with the food sense; I/我 and some are plausible contextual additions to the subject-omitted Japanese."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Sweets/snacks and 點心/零食 align with the food sense; I/我 and some are plausible contextual additions to the subject-omitted Japanese."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against an additional slot for the current selected sense; verify any future written-variant presentation separately rather than treating the failed page as evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%8F%93%E5%AD%90-44228",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected 菓子 entry supports sweets/snack foods; the attempted お菓子 bilingual page failed, so exact 御菓子 written-form verification is not claimed. The selected current sweets sense matches Master お菓子 V000527."
      },
      {
        "type": "UNVERIFIED",
        "url": "https://kotobank.jp/jeword/%E3%81%8A%E8%8F%93%E5%AD%90",
        "verifiedOn": null,
        "retrievedOn": "2026-10-23",
        "verification": "FULL_PAGE_FETCH_FAILED_INTERNAL_ERROR; HTTP_STATUS_NOT_EXPOSED",
        "summary": "Attempted bilingual お菓子 page could not be fetched. This failure is not evidence for exact 御菓子 spelling or against it."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1001710",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000527 for the selected current sense; assess a distinct replacement before changing any slot.",
      "Exact full 御菓子 written-form presentation still needs external evidence; preserve the failed lookup as unverified."
    ],
    "rationale": "The inspected 菓子 entry supports sweets/snack foods; the attempted お菓子 bilingual page failed, so exact 御菓子 written-form verification is not claimed. The selected current sweets sense matches Master お菓子 V000527. 御菓子を買いました is coherent as buying sweets; the full 御 spelling remains source evidence, not a newly endorsed presentation. Sweets/snacks and 點心/零食 align with the food sense; I/我 and some are plausible contextual additions to the subject-omitted Japanese. Recommend against an additional slot for the current selected sense; verify any future written-variant presentation separately rather than treating the failed page as evidence."
  },
  {
    "selectionId": "V170S005D000007",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1001720",
      "sourceEntryId": "1001720",
      "japanese": "御願いします",
      "kana": "おねがいします",
      "sourcePosEvidence": [
        "exp"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000007",
      "sourceId": "N4-SRC-005",
      "entryId": "1001720",
      "japanese": "御願いします",
      "kana": "おねがいします",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "exp"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000007",
      "romaji": "onegaishimasu",
      "baseForm": "御願いします",
      "canonicalHeadword": "御願いします",
      "meanings": {
        "en": "please; I request your help",
        "zh-TW": "拜託；麻煩您"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "御願いします、と伝えました。",
      "coreExampleKana": "おねがいします、と つたえました。",
      "coreExampleTranslations": {
        "en": "I said, 'Please.'",
        "zh-TW": "我說了「拜託您」。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "御願いします",
      "kana": "おねがいします",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000097"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000097",
        "japanese": "お願いします",
        "kana": "おねがいします",
        "pos": "EXP",
        "meanings": {
          "zh-TW": "拜託；麻煩您",
          "en": "please; I request it"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000097"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "The inspected 御願い entry attests おねがい as a humble/beautifying request noun. The full polite request 御願いします is assessed by AI usage and matches Master お願いします V000097; the noun entry alone is not an independent full-phrase citation. Recommend against a second slot for the same request formula. Preserve the source spelling and unsegmented onegaishimasu; romaji word-boundary presentation is a separate pending style decision.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 御願い entry attests おねがい as a humble/beautifying request noun. The full polite request 御願いします is assessed by AI usage and matches Master お願いします V000097; the noun entry alone is not an independent full-phrase citation."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "onegaishimasu matches おねがいします in the existing plain Latin long-vowel/gemination convention. The unsegmented request form differs from Master word spacing; no corpus-wide spacing convention is silently imposed."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 御願い entry attests おねがい as a humble/beautifying request noun. The full polite request 御願いします is assessed by AI usage and matches Master お願いします V000097; the noun entry alone is not an independent full-phrase citation. Preserve original raw exp evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "The inspected 御願い entry attests おねがい as a humble/beautifying request noun. The full polite request 御願いします is assessed by AI usage and matches Master お願いします V000097; the noun entry alone is not an independent full-phrase citation. I said Please / 我說了拜託您 is a reasonable rendering of conveying the request; the Japanese does not explicitly identify the speaker."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "御願いします、と伝えました is interpretable as reporting a polite request; quotation marks would make the reported formula clearer."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おねがいします、と つたえました。 御願いします、と伝えました is interpretable as reporting a polite request; quotation marks would make the reported formula clearer. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I said Please / 我說了拜託您 is a reasonable rendering of conveying the request; the Japanese does not explicitly identify the speaker."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I said Please / 我說了拜託您 is a reasonable rendering of conveying the request; the Japanese does not explicitly identify the speaker."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against a second slot for the same request formula. Preserve the source spelling and unsegmented onegaishimasu; romaji word-boundary presentation is a separate pending style decision.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E9%A1%98%E3%81%84-453759",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected 御願い entry attests おねがい as a humble/beautifying request noun. The full polite request 御願いします is assessed by AI usage and matches Master お願いします V000097; the noun entry alone is not an independent full-phrase citation."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1001720",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000097 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "The inspected 御願い entry attests おねがい as a humble/beautifying request noun. The full polite request 御願いします is assessed by AI usage and matches Master お願いします V000097; the noun entry alone is not an independent full-phrase citation. 御願いします、と伝えました is interpretable as reporting a polite request; quotation marks would make the reported formula clearer. I said Please / 我說了拜託您 is a reasonable rendering of conveying the request; the Japanese does not explicitly identify the speaker. Recommend against a second slot for the same request formula. Preserve the source spelling and unsegmented onegaishimasu; romaji word-boundary presentation is a separate pending style decision."
  },
  {
    "selectionId": "V170S005D000008",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1001820",
      "sourceEntryId": "1001820",
      "japanese": "御金",
      "kana": "おかね",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000008",
      "sourceId": "N4-SRC-005",
      "entryId": "1001820",
      "japanese": "御金",
      "kana": "おかね",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000008",
      "romaji": "okane",
      "baseForm": "御金",
      "canonicalHeadword": "御金",
      "meanings": {
        "en": "money",
        "zh-TW": "金錢"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "御金を大切に使います。",
      "coreExampleKana": "おかねを たいせつに つかいます。",
      "coreExampleTranslations": {
        "en": "I use money carefully.",
        "zh-TW": "我謹慎地花錢。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "御金",
      "kana": "おかね",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000186"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000186",
        "japanese": "お金",
        "kana": "おかね",
        "pos": "N",
        "meanings": {
          "zh-TW": "錢",
          "en": "money"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000186"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "御金/おかね is explicitly attested for money or property; the selected money sense matches Master お金 V000186. Recommend against another slot for the full-御 written variant; source spelling is not declared invalid.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御金/おかね is explicitly attested for money or property; the selected money sense matches Master お金 V000186."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "okane matches おかね in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御金/おかね is explicitly attested for money or property; the selected money sense matches Master お金 V000186. Preserve original raw n evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "御金/おかね is explicitly attested for money or property; the selected money sense matches Master お金 V000186. Money/金錢 and carefully/謹慎地 agree; spend in Chinese is a context-specific rendering of 使う."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "御金を大切に使います naturally describes careful use of money under the authored おかね reading."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おかねを たいせつに つかいます。 御金を大切に使います naturally describes careful use of money under the authored おかね reading. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Money/金錢 and carefully/謹慎地 agree; spend in Chinese is a context-specific rendering of 使う."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Money/金錢 and carefully/謹慎地 agree; spend in Chinese is a context-specific rendering of 使う."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another slot for the full-御 written variant; source spelling is not declared invalid.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E9%87%91-683194",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "御金/おかね is explicitly attested for money or property; the selected money sense matches Master お金 V000186."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1001820",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000186 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "御金/おかね is explicitly attested for money or property; the selected money sense matches Master お金 V000186. 御金を大切に使います naturally describes careful use of money under the authored おかね reading. Money/金錢 and carefully/謹慎地 agree; spend in Chinese is a context-specific rendering of 使う. Recommend against another slot for the full-御 written variant; source spelling is not declared invalid."
  },
  {
    "selectionId": "V170S005D000009",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1001830",
      "sourceEntryId": "1001830",
      "japanese": "御兄さん",
      "kana": "おにいさん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000009",
      "sourceId": "N4-SRC-005",
      "entryId": "1001830",
      "japanese": "御兄さん",
      "kana": "おにいさん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000009",
      "romaji": "oniisan",
      "baseForm": "御兄さん",
      "canonicalHeadword": "御兄さん",
      "meanings": {
        "en": "older brother",
        "zh-TW": "哥哥"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "御兄さんは大学生です。",
      "coreExampleKana": "おにいさんは だいがくせいです。",
      "coreExampleTranslations": {
        "en": "My older brother is a university student.",
        "zh-TW": "哥哥是大學生。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "御兄さん",
      "kana": "おにいさん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000369"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000369",
        "japanese": "お兄さん",
        "kana": "おにいさん",
        "pos": "N",
        "meanings": {
          "zh-TW": "哥哥（稱他人）",
          "en": "older brother (someone else’s)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000369"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "御兄さん/おにいさん is attested for one's own or another person's older brother and familiar address to a young man; the selected family sense overlaps V000369 お兄さん. Recommend against an additional variant slot. The existing Master someone-else gloss is narrower than all dictionary uses; this comparison concerns the selected older-brother sense and performs no Master edit.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御兄さん/おにいさん is attested for one's own or another person's older brother and familiar address to a young man; the selected family sense overlaps V000369 お兄さん."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "oniisan matches おにいさん in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御兄さん/おにいさん is attested for one's own or another person's older brother and familiar address to a young man; the selected family sense overlaps V000369 お兄さん. Preserve original raw n evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "御兄さん/おにいさん is attested for one's own or another person's older brother and familiar address to a young man; the selected family sense overlaps V000369 お兄さん. Older brother/哥哥 and university student/大學生 agree. Do not declare my inherently invalid when the dictionary explicitly allows family-internal own-brother use."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "御兄さんは大学生です is grammatical. My in the English is inferred context; family-internal use differs from formally describing one's family to outsiders."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おにいさんは だいがくせいです。 御兄さんは大学生です is grammatical. My in the English is inferred context; family-internal use differs from formally describing one's family to outsiders. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Older brother/哥哥 and university student/大學生 agree. Do not declare my inherently invalid when the dictionary explicitly allows family-internal own-brother use."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Older brother/哥哥 and university student/大學生 agree. Do not declare my inherently invalid when the dictionary explicitly allows family-internal own-brother use."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against an additional variant slot. The existing Master someone-else gloss is narrower than all dictionary uses; this comparison concerns the selected older-brother sense and performs no Master edit.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E5%85%84%E3%81%95%E3%82%93-453664",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "御兄さん/おにいさん is attested for one's own or another person's older brother and familiar address to a young man; the selected family sense overlaps V000369 お兄さん."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1001830",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000369 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "御兄さん/おにいさん is attested for one's own or another person's older brother and familiar address to a young man; the selected family sense overlaps V000369 お兄さん. 御兄さんは大学生です is grammatical. My in the English is inferred context; family-internal use differs from formally describing one's family to outsiders. Older brother/哥哥 and university student/大學生 agree. Do not declare my inherently invalid when the dictionary explicitly allows family-internal own-brother use. Recommend against an additional variant slot. The existing Master someone-else gloss is narrower than all dictionary uses; this comparison concerns the selected older-brother sense and performs no Master edit."
  },
  {
    "selectionId": "V170S005D000010",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1001990",
      "sourceEntryId": "1001990",
      "japanese": "お姐さん",
      "kana": "おねえさん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000010",
      "sourceId": "N4-SRC-005",
      "entryId": "1001990",
      "japanese": "お姐さん",
      "kana": "おねえさん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000010",
      "romaji": "oneesan",
      "baseForm": "お姐さん",
      "canonicalHeadword": "お姐さん",
      "meanings": {
        "en": "older sister",
        "zh-TW": "姊姊"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "お姐さんは親切です。",
      "coreExampleKana": "おねえさんは しんせつです。",
      "coreExampleTranslations": {
        "en": "My older sister is kind.",
        "zh-TW": "姊姊很親切。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お姐さん",
      "kana": "おねえさん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000368"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000368",
        "japanese": "お姉さん",
        "kana": "おねえさん",
        "pos": "N",
        "meanings": {
          "zh-TW": "姊姊；姐姐（稱他人）",
          "en": "older sister (someone else’s)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "AMBIGUOUS_SOURCE_SENSE",
      "masterIds": [
        "V000368"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "The inspected 御姉さん/御姐さん entry distinguishes 姉 family-sister use from 姐 marked attendant/senior-woman uses, confirmed in the inspected 姉さん entry. Current お姐さん with unqualified older-sister gloss requires sense/orthography adjudication. Defer whether this is a family-sister variant of V000368 or a different marked lexical use. Neither automatic duplicate rejection nor silent replacement of 姐 with 姉 settles the evidence.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "SOURCE_ORTHOGRAPHY_SENSE_CONFLICT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 御姉さん/御姐さん entry distinguishes 姉 family-sister use from 姐 marked attendant/senior-woman uses, confirmed in the inspected 姉さん entry. Current お姐さん with unqualified older-sister gloss requires sense/orthography adjudication."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "oneesan matches おねえさん in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 御姉さん/御姐さん entry distinguishes 姉 family-sister use from 姐 marked attendant/senior-woman uses, confirmed in the inspected 姉さん entry. Current お姐さん with unqualified older-sister gloss requires sense/orthography adjudication. Preserve original raw n evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "The inspected 御姉さん/御姐さん entry distinguishes 姉 family-sister use from 姐 marked attendant/senior-woman uses, confirmed in the inspected 姉さん entry. Current お姐さん with unqualified older-sister gloss requires sense/orthography adjudication. My older sister / 姊姊 cannot be certified for this exact written form from the inspected distinctions; my is also an inferred possessor."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "お姐さんは親切です is grammatical under a context, but the intended family-sister versus marked-address referent is not resolved by this sentence."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おねえさんは しんせつです。 お姐さんは親切です is grammatical under a context, but the intended family-sister versus marked-address referent is not resolved by this sentence. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "My older sister / 姊姊 cannot be certified for this exact written form from the inspected distinctions; my is also an inferred possessor."
      },
      "traditionalChinese": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "My older sister / 姊姊 cannot be certified for this exact written form from the inspected distinctions; my is also an inferred possessor."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Defer whether this is a family-sister variant of V000368 or a different marked lexical use. Neither automatic duplicate rejection nor silent replacement of 姐 with 姉 settles the evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E5%A7%89%E3%81%95%E3%82%93-453758",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected 御姉さん/御姐さん entry distinguishes 姉 family-sister use from 姐 marked attendant/senior-woman uses, confirmed in the inspected 姉さん entry. Current お姐さん with unqualified older-sister gloss requires sense/orthography adjudication."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%A7%89%E3%81%95%E3%82%93-426267",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "姉 and 姐 are distinguished by family versus marked attendant/senior-woman uses."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1001990",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Resolve the source 姐 spelling and intended marked address versus family-sister sense, with full bilingual example/context, before deciding duplicate or distinct status."
    ],
    "rationale": "The inspected 御姉さん/御姐さん entry distinguishes 姉 family-sister use from 姐 marked attendant/senior-woman uses, confirmed in the inspected 姉さん entry. Current お姐さん with unqualified older-sister gloss requires sense/orthography adjudication. お姐さんは親切です is grammatical under a context, but the intended family-sister versus marked-address referent is not resolved by this sentence. My older sister / 姊姊 cannot be certified for this exact written form from the inspected distinctions; my is also an inferred possessor. Defer whether this is a family-sister variant of V000368 or a different marked lexical use. Neither automatic duplicate rejection nor silent replacement of 姐 with 姉 settles the evidence."
  },
  {
    "selectionId": "V170S005D000011",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1002100",
      "sourceEntryId": "1002100",
      "japanese": "御手洗",
      "kana": "おてあらい",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000011",
      "sourceId": "N4-SRC-005",
      "entryId": "1002100",
      "japanese": "御手洗",
      "kana": "おてあらい",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000011",
      "romaji": "otearai",
      "baseForm": "御手洗",
      "canonicalHeadword": "御手洗",
      "meanings": {
        "en": "restroom",
        "zh-TW": "洗手間"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "御手洗は二階です。",
      "coreExampleKana": "おてあらいは にかいです。",
      "coreExampleTranslations": {
        "en": "The restroom is on the second floor.",
        "zh-TW": "洗手間在二樓。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "御手洗",
      "kana": "おてあらい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000375"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000375",
        "japanese": "お手洗い",
        "kana": "おてあらい",
        "pos": "N",
        "meanings": {
          "zh-TW": "洗手間",
          "en": "restroom; lavatory"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000375"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "The inspected 御手洗 page explicitly includes おてあらい as a respectful handwashing/restroom expression; the inspected 手洗い entry separately confirms the restroom sense. It is not limited to the page-title みたらし reading. Recommend against an additional slot for the selected restroom sense already in Master お手洗い V000375; retain original omitted-い spelling and reading evidence.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 御手洗 page explicitly includes おてあらい as a respectful handwashing/restroom expression; the inspected 手洗い entry separately confirms the restroom sense. It is not limited to the page-title みたらし reading."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "otearai matches おてあらい in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 御手洗 page explicitly includes おてあらい as a respectful handwashing/restroom expression; the inspected 手洗い entry separately confirms the restroom sense. It is not limited to the page-title みたらし reading. Preserve original raw n evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "The inspected 御手洗 page explicitly includes おてあらい as a respectful handwashing/restroom expression; the inspected 手洗い entry separately confirms the restroom sense. It is not limited to the page-title みたらし reading. Restroom / 洗手間 and second floor / 二樓 agree. The location rendering does not mistake this for shrine purification water."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "御手洗は二階です naturally locates the restroom under the authored おてあらい reading; visible 御手洗 can have other readings in other contexts."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おてあらいは にかいです。 御手洗は二階です naturally locates the restroom under the authored おてあらい reading; visible 御手洗 can have other readings in other contexts. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Restroom / 洗手間 and second floor / 二樓 agree. The location rendering does not mistake this for shrine purification water."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Restroom / 洗手間 and second floor / 二樓 agree. The location rendering does not mistake this for shrine purification water."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against an additional slot for the selected restroom sense already in Master お手洗い V000375; retain original omitted-い spelling and reading evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E6%89%8B%E6%B4%97-138778",
        "dictionary": "精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected 御手洗 page explicitly includes おてあらい as a respectful handwashing/restroom expression; the inspected 手洗い entry separately confirms the restroom sense. It is not limited to the page-title みたらし reading."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%89%8B%E6%B4%97%E3%81%84-573268",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The restroom sense of 手洗い is explicitly attested."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1002100",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000375 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "The inspected 御手洗 page explicitly includes おてあらい as a respectful handwashing/restroom expression; the inspected 手洗い entry separately confirms the restroom sense. It is not limited to the page-title みたらし reading. 御手洗は二階です naturally locates the restroom under the authored おてあらい reading; visible 御手洗 can have other readings in other contexts. Restroom / 洗手間 and second floor / 二樓 agree. The location rendering does not mistake this for shrine purification water. Recommend against an additional slot for the selected restroom sense already in Master お手洗い V000375; retain original omitted-い spelling and reading evidence."
  },
  {
    "selectionId": "V170S005D000012",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1002120",
      "sourceEntryId": "1002120",
      "japanese": "御巡りさん",
      "kana": "おまわりさん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000012",
      "sourceId": "N4-SRC-005",
      "entryId": "1002120",
      "japanese": "御巡りさん",
      "kana": "おまわりさん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000012",
      "romaji": "omawarisan",
      "baseForm": "御巡りさん",
      "canonicalHeadword": "御巡りさん",
      "meanings": {
        "en": "police officer (familiar address)",
        "zh-TW": "警察先生"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "御巡りさんに道を聞きました。",
      "coreExampleKana": "おまわりさんに みちを ききました。",
      "coreExampleTranslations": {
        "en": "I asked a police officer for directions.",
        "zh-TW": "我向警察先生問路。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "御巡りさん",
      "kana": "おまわりさん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000362"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000362",
        "japanese": "お巡りさん",
        "kana": "おまわりさん",
        "pos": "N",
        "meanings": {
          "zh-TW": "警察先生；警察",
          "en": "police officer (polite/familiar)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000362"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "御巡りさん/おまわりさん is an attested familiar reference to a patrol/uniformed police officer, matching V000362 お巡りさん. Recommend against an additional variant slot; future presentation should address familiar-register and gender-neutral glossing without treating the occupation as exclusively male.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御巡りさん/おまわりさん is an attested familiar reference to a patrol/uniformed police officer, matching V000362 お巡りさん."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "omawarisan matches おまわりさん in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御巡りさん/おまわりさん is an attested familiar reference to a patrol/uniformed police officer, matching V000362 お巡りさん. Preserve original raw n evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "御巡りさん/おまわりさん is an attested familiar reference to a patrol/uniformed police officer, matching V000362 お巡りさん. Police officer / 警察先生 and directions/問路 agree; the Japanese word does not encode male gender even though Chinese 先生 can sound male-specific."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "御巡りさんに道を聞きました naturally asks a police officer for directions with に marking the person asked."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おまわりさんに みちを ききました。 御巡りさんに道を聞きました naturally asks a police officer for directions with に marking the person asked. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Police officer / 警察先生 and directions/問路 agree; the Japanese word does not encode male gender even though Chinese 先生 can sound male-specific."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Police officer / 警察先生 and directions/問路 agree; the Japanese word does not encode male gender even though Chinese 先生 can sound male-specific."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against an additional variant slot; future presentation should address familiar-register and gender-neutral glossing without treating the occupation as exclusively male.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E5%B7%A1%E3%82%8A%E3%81%95%E3%82%93-454416",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "御巡りさん/おまわりさん is an attested familiar reference to a patrol/uniformed police officer, matching V000362 お巡りさん."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1002120",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000362 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "御巡りさん/おまわりさん is an attested familiar reference to a patrol/uniformed police officer, matching V000362 お巡りさん. 御巡りさんに道を聞きました naturally asks a police officer for directions with に marking the person asked. Police officer / 警察先生 and directions/問路 agree; the Japanese word does not encode male gender even though Chinese 先生 can sound male-specific. Recommend against an additional variant slot; future presentation should address familiar-register and gender-neutral glossing without treating the occupation as exclusively male."
  },
  {
    "selectionId": "V170S005D000013",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1002170",
      "sourceEntryId": "1002170",
      "japanese": "御嬢さん",
      "kana": "おじょうさん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000013",
      "sourceId": "N4-SRC-005",
      "entryId": "1002170",
      "japanese": "御嬢さん",
      "kana": "おじょうさん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000013",
      "romaji": "ojousan",
      "baseForm": "御嬢さん",
      "canonicalHeadword": "御嬢さん",
      "meanings": {
        "en": "daughter; young lady (polite)",
        "zh-TW": "令千金；小姐"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "御嬢さんは何歳ですか。",
      "coreExampleKana": "おじょうさんは なんさいですか。",
      "coreExampleTranslations": {
        "en": "How old is your daughter?",
        "zh-TW": "令千金幾歲？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "御嬢さん",
      "kana": "おじょうさん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000682"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000682",
        "japanese": "お嬢さん",
        "kana": "おじょうさん",
        "pos": "N",
        "meanings": {
          "zh-TW": "小姐；令愛",
          "en": "young lady; daughter"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000682"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "御嬢さん is a less formal form of お嬢様 and also addresses a young woman; the inspected お嬢様 entry supports respectful reference to another person's daughter. The selected daughter sense overlaps V000682. Recommend against a second slot for Master お嬢さん; contextual respectful daughter usage and source spelling remain available for variant reconciliation.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御嬢さん is a less formal form of お嬢様 and also addresses a young woman; the inspected お嬢様 entry supports respectful reference to another person's daughter. The selected daughter sense overlaps V000682."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ojousan matches おじょうさん in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御嬢さん is a less formal form of お嬢様 and also addresses a young woman; the inspected お嬢様 entry supports respectful reference to another person's daughter. The selected daughter sense overlaps V000682. Preserve original raw n evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "御嬢さん is a less formal form of お嬢様 and also addresses a young woman; the inspected お嬢様 entry supports respectful reference to another person's daughter. The selected daughter sense overlaps V000682. Your daughter / 令千金 selects the addressee-family reading; young-lady is the broader alternate gloss, not the only possible referent."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "御嬢さんは何歳ですか naturally asks a daughter's age in the intended respectful context."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おじょうさんは なんさいですか。 御嬢さんは何歳ですか naturally asks a daughter's age in the intended respectful context. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Your daughter / 令千金 selects the addressee-family reading; young-lady is the broader alternate gloss, not the only possible referent."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Your daughter / 令千金 selects the addressee-family reading; young-lady is the broader alternate gloss, not the only possible referent."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against a second slot for Master お嬢さん; contextual respectful daughter usage and source spelling remain available for variant reconciliation.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E5%AC%A2%E3%81%95%E3%82%93-452543",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "御嬢さん is a less formal form of お嬢様 and also addresses a young woman; the inspected お嬢様 entry supports respectful reference to another person's daughter. The selected daughter sense overlaps V000682."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E5%AC%A2%E6%A7%98-452542",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "お嬢様 respectfully refers to another person's daughter; お嬢さん is the less formal related form."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1002170",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000682 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "御嬢さん is a less formal form of お嬢様 and also addresses a young woman; the inspected お嬢様 entry supports respectful reference to another person's daughter. The selected daughter sense overlaps V000682. 御嬢さんは何歳ですか naturally asks a daughter's age in the intended respectful context. Your daughter / 令千金 selects the addressee-family reading; young-lady is the broader alternate gloss, not the only possible referent. Recommend against a second slot for Master お嬢さん; contextual respectful daughter usage and source spelling remain available for variant reconciliation."
  },
  {
    "selectionId": "V170S005D000014",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1002320",
      "sourceEntryId": "1002320",
      "japanese": "お祖父さん",
      "kana": "おじいさん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000014",
      "sourceId": "N4-SRC-005",
      "entryId": "1002320",
      "japanese": "お祖父さん",
      "kana": "おじいさん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000014",
      "romaji": "ojiisan",
      "baseForm": "お祖父さん",
      "canonicalHeadword": "お祖父さん",
      "meanings": {
        "en": "grandfather",
        "zh-TW": "祖父；爺爺"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "お祖父さんは元気です。",
      "coreExampleKana": "おじいさんは げんきです。",
      "coreExampleTranslations": {
        "en": "Grandfather is doing well.",
        "zh-TW": "爺爺身體很好。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お祖父さん",
      "kana": "おじいさん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000529"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000529",
        "japanese": "おじいさん",
        "kana": "おじいさん",
        "pos": "N",
        "meanings": {
          "zh-TW": "祖父；老爺爺（敬稱）",
          "en": "grandfather; elderly man (respectful)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000529"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "御祖父さん/おじいさん is explicitly attested as affectionate/respectful reference to a grandfather, already covered by V000529 おじいさん. Recommend against another slot for this grandfather written variant. The exact 祖父 form selects grandfather, while the existing kana Master also covers an elderly man; the narrower selected sense does not justify duplicate allocation.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御祖父さん/おじいさん is explicitly attested as affectionate/respectful reference to a grandfather, already covered by V000529 おじいさん."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ojiisan matches おじいさん in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御祖父さん/おじいさん is explicitly attested as affectionate/respectful reference to a grandfather, already covered by V000529 おじいさん. Preserve original raw n evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "御祖父さん/おじいさん is explicitly attested as affectionate/respectful reference to a grandfather, already covered by V000529 おじいさん. Grandfather is doing well / 爺爺身體很好 aligns; 身體很好 slightly emphasizes health within the broad 元気 sense."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "お祖父さんは元気です naturally describes grandfather doing well, without specifying a medical examination."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おじいさんは げんきです。 お祖父さんは元気です naturally describes grandfather doing well, without specifying a medical examination. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Grandfather is doing well / 爺爺身體很好 aligns; 身體很好 slightly emphasizes health within the broad 元気 sense."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Grandfather is doing well / 爺爺身體很好 aligns; 身體很好 slightly emphasizes health within the broad 元気 sense."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another slot for this grandfather written variant. The exact 祖父 form selects grandfather, while the existing kana Master also covers an elderly man; the narrower selected sense does not justify duplicate allocation.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E7%A5%96%E7%88%B6%E3%81%95%E3%82%93-452262",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "御祖父さん/おじいさん is explicitly attested as affectionate/respectful reference to a grandfather, already covered by V000529 おじいさん."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1002320",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000529 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "御祖父さん/おじいさん is explicitly attested as affectionate/respectful reference to a grandfather, already covered by V000529 おじいさん. お祖父さんは元気です naturally describes grandfather doing well, without specifying a medical examination. Grandfather is doing well / 爺爺身體很好 aligns; 身體很好 slightly emphasizes health within the broad 元気 sense. Recommend against another slot for this grandfather written variant. The exact 祖父 form selects grandfather, while the existing kana Master also covers an elderly man; the narrower selected sense does not justify duplicate allocation."
  },
  {
    "selectionId": "V170S005D000015",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1002330",
      "sourceEntryId": "1002330",
      "japanese": "お祖母さん",
      "kana": "おばあさん",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000015",
      "sourceId": "N4-SRC-005",
      "entryId": "1002330",
      "japanese": "お祖母さん",
      "kana": "おばあさん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000015",
      "romaji": "obaasan",
      "baseForm": "お祖母さん",
      "canonicalHeadword": "お祖母さん",
      "meanings": {
        "en": "grandmother",
        "zh-TW": "祖母；奶奶"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "お祖母さんと散歩します。",
      "coreExampleKana": "おばあさんと さんぽします。",
      "coreExampleTranslations": {
        "en": "I take a walk with Grandmother.",
        "zh-TW": "我和奶奶散步。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お祖母さん",
      "kana": "おばあさん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000531"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000531",
        "japanese": "おばあさん",
        "kana": "おばあさん",
        "pos": "N",
        "meanings": {
          "zh-TW": "祖母；老奶奶（敬稱）",
          "en": "grandmother; elderly woman (respectful)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000531"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "御祖母さん/おばあさん is explicitly attested for a grandmother, overlapping V000531 おばあさん. Recommend against a second slot for the written grandmother variant; keep it distinct from any claim that every elderly woman is the speaker's grandmother.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御祖母さん/おばあさん is explicitly attested for a grandmother, overlapping V000531 おばあさん."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "obaasan matches おばあさん in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御祖母さん/おばあさん is explicitly attested for a grandmother, overlapping V000531 おばあさん. Preserve original raw n evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "御祖母さん/おばあさん is explicitly attested for a grandmother, overlapping V000531 おばあさん. Take a walk with Grandmother / 我和奶奶散步 agrees; I/我 is context-inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "お祖母さんと散歩します naturally describes walking with grandmother; と marks accompaniment."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おばあさんと さんぽします。 お祖母さんと散歩します naturally describes walking with grandmother; と marks accompaniment. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Take a walk with Grandmother / 我和奶奶散步 agrees; I/我 is context-inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Take a walk with Grandmother / 我和奶奶散步 agrees; I/我 is context-inferred."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against a second slot for the written grandmother variant; keep it distinct from any claim that every elderly woman is the speaker's grandmother.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E7%A5%96%E6%AF%8D%E3%81%95%E3%82%93-453875",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "御祖母さん/おばあさん is explicitly attested for a grandmother, overlapping V000531 おばあさん."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1002330",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000531 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "御祖母さん/おばあさん is explicitly attested for a grandmother, overlapping V000531 おばあさん. お祖母さんと散歩します naturally describes walking with grandmother; と marks accompaniment. Take a walk with Grandmother / 我和奶奶散步 agrees; I/我 is context-inferred. Recommend against a second slot for the written grandmother variant; keep it distinct from any claim that every elderly woman is the speaker's grandmother."
  },
  {
    "selectionId": "V170S005D000016",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1002340",
      "sourceEntryId": "1002340",
      "japanese": "お早うございます",
      "kana": "おはようございます",
      "sourcePosEvidence": [
        "int"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000016",
      "sourceId": "N4-SRC-005",
      "entryId": "1002340",
      "japanese": "お早うございます",
      "kana": "おはようございます",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "int"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000016",
      "romaji": "ohayou gozaimasu",
      "baseForm": "お早うございます",
      "canonicalHeadword": "お早うございます",
      "meanings": {
        "en": "good morning (polite)",
        "zh-TW": "早安（禮貌語）"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "お早うございます、と挨拶しました。",
      "coreExampleKana": "おはようございます、と あいさつしました。",
      "coreExampleTranslations": {
        "en": "I greeted them with 'Good morning.'",
        "zh-TW": "我向他們說了「早安」。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お早うございます",
      "kana": "おはようございます",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000091"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000091",
        "japanese": "おはようございます",
        "kana": "おはようございます",
        "pos": "EXP",
        "meanings": {
          "zh-TW": "早安",
          "en": "good morning"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000091"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "The inspected 御早う entry explicitly gives おはようございます as its polite morning greeting, matching V000091. Recommend against another slot for the same morning formula; retain source kanji and the existing ohayou gozaimasu segmentation.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 御早う entry explicitly gives おはようございます as its polite morning greeting, matching V000091."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ohayou gozaimasu matches おはようございます in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 御早う entry explicitly gives おはようございます as its polite morning greeting, matching V000091. Preserve original raw int evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "The inspected 御早う entry explicitly gives おはようございます as its polite morning greeting, matching V000091. Good morning / 早安 agrees; them/他們 supplies recipients absent from the Japanese and is a contextual choice rather than encoded plurality."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "お早うございます、と挨拶しました naturally reports the greeting; quotation marks could clarify the formula but the current reading is coherent."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おはようございます、と あいさつしました。 お早うございます、と挨拶しました naturally reports the greeting; quotation marks could clarify the formula but the current reading is coherent. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Good morning / 早安 agrees; them/他們 supplies recipients absent from the Japanese and is a contextual choice rather than encoded plurality."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Good morning / 早安 agrees; them/他們 supplies recipients absent from the Japanese and is a contextual choice rather than encoded plurality."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another slot for the same morning formula; retain source kanji and the existing ohayou gozaimasu segmentation.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E6%97%A9%E3%81%86-453948",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected 御早う entry explicitly gives おはようございます as its polite morning greeting, matching V000091."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1002340",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000091 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "The inspected 御早う entry explicitly gives おはようございます as its polite morning greeting, matching V000091. お早うございます、と挨拶しました naturally reports the greeting; quotation marks could clarify the formula but the current reading is coherent. Good morning / 早安 agrees; them/他們 supplies recipients absent from the Japanese and is a contextual choice rather than encoded plurality. Recommend against another slot for the same morning formula; retain source kanji and the existing ohayou gozaimasu segmentation."
  },
  {
    "selectionId": "V170S005D000017",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1002400",
      "sourceEntryId": "1002400",
      "japanese": "御宅",
      "kana": "おたく",
      "sourcePosEvidence": [
        "n",
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000017",
      "sourceId": "N4-SRC-005",
      "entryId": "1002400",
      "japanese": "御宅",
      "kana": "おたく",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000017",
      "romaji": "otaku",
      "baseForm": "御宅",
      "canonicalHeadword": "御宅",
      "meanings": {
        "en": "your home (polite)",
        "zh-TW": "府上；您家"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "御宅には犬がいますか。",
      "coreExampleKana": "おたくには いぬが いますか。",
      "coreExampleTranslations": {
        "en": "Do you have a dog at home?",
        "zh-TW": "您家有養狗嗎？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "御宅",
      "kana": "おたく",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000683"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000683",
        "japanese": "お宅",
        "kana": "おたく",
        "pos": "N",
        "meanings": {
          "zh-TW": "府上；您家",
          "en": "your home (polite)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000683"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "御宅/おたく explicitly denotes a respected person's house/household, among other senses; the selected home sense matches V000683 お宅. Recommend against another slot for the selected home sense; the unrelated enthusiast/otaku extension is not silently imported into this example.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御宅/おたく explicitly denotes a respected person's house/household, among other senses; the selected home sense matches V000683 お宅."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "otaku matches おたく in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御宅/おたく explicitly denotes a respected person's house/household, among other senses; the selected home sense matches V000683 お宅. Preserve original raw n/pn evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "御宅/おたく explicitly denotes a respected person's house/household, among other senses; the selected home sense matches V000683 お宅. Do you have a dog at home / 您家有養狗嗎 matches the household context; ownership/keeping is a pragmatic rendering of existence."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "御宅には犬がいますか naturally asks whether there is a dog at the addressee's home."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おたくには いぬが いますか。 御宅には犬がいますか naturally asks whether there is a dog at the addressee's home. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Do you have a dog at home / 您家有養狗嗎 matches the household context; ownership/keeping is a pragmatic rendering of existence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Do you have a dog at home / 您家有養狗嗎 matches the household context; ownership/keeping is a pragmatic rendering of existence."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another slot for the selected home sense; the unrelated enthusiast/otaku extension is not silently imported into this example.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E5%AE%85-452808",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "御宅/おたく explicitly denotes a respected person's house/household, among other senses; the selected home sense matches V000683 お宅."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1002400",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000683 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "御宅/おたく explicitly denotes a respected person's house/household, among other senses; the selected home sense matches V000683 お宅. 御宅には犬がいますか naturally asks whether there is a dog at the addressee's home. Do you have a dog at home / 您家有養狗嗎 matches the household context; ownership/keeping is a pragmatic rendering of existence. Recommend against another slot for the selected home sense; the unrelated enthusiast/otaku extension is not silently imported into this example."
  },
  {
    "selectionId": "V170S005D000018",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1002430",
      "sourceEntryId": "1002430",
      "japanese": "御茶",
      "kana": "おちゃ",
      "sourcePosEvidence": [
        "n",
        "vi",
        "vs"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000018",
      "sourceId": "N4-SRC-005",
      "entryId": "1002430",
      "japanese": "御茶",
      "kana": "おちゃ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "vi",
        "vs"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000018",
      "romaji": "ocha",
      "baseForm": "御茶",
      "canonicalHeadword": "御茶",
      "meanings": {
        "en": "tea",
        "zh-TW": "茶"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "御茶を一杯ください。",
      "coreExampleKana": "おちゃを いっぱい ください。",
      "coreExampleTranslations": {
        "en": "Please give me a cup of tea.",
        "zh-TW": "請給我一杯茶。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "御茶",
      "kana": "おちゃ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000045"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000045",
        "japanese": "お茶",
        "kana": "おちゃ",
        "pos": "N",
        "meanings": {
          "zh-TW": "茶",
          "en": "tea"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000045"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "御茶/おちゃ is explicitly attested as beautifying 茶, with tea-break and tea-ceremony extensions; the beverage sense is selected and matches V000045. Recommend against a second slot for Master お茶; retain all original raw POS and do not manufacture controlled verb approval from unused source tags.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御茶/おちゃ is explicitly attested as beautifying 茶, with tea-break and tea-ceremony extensions; the beverage sense is selected and matches V000045."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ocha matches おちゃ in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御茶/おちゃ is explicitly attested as beautifying 茶, with tea-break and tea-ceremony extensions; the beverage sense is selected and matches V000045. Preserve original raw n/vi/vs evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "御茶/おちゃ is explicitly attested as beautifying 茶, with tea-break and tea-ceremony extensions; the beverage sense is selected and matches V000045. Cup of tea / 一杯茶 and the request are aligned. Original raw n/vi/vs tags do not mean this nominal example illustrates a verb."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "御茶を一杯ください naturally requests a cup of tea; 一杯 is read いっぱい, preserving gemination."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おちゃを いっぱい ください。 御茶を一杯ください naturally requests a cup of tea; 一杯 is read いっぱい, preserving gemination. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Cup of tea / 一杯茶 and the request are aligned. Original raw n/vi/vs tags do not mean this nominal example illustrates a verb."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Cup of tea / 一杯茶 and the request are aligned. Original raw n/vi/vs tags do not mean this nominal example illustrates a verb."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against a second slot for Master お茶; retain all original raw POS and do not manufacture controlled verb approval from unused source tags.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E8%8C%B6-452965",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "御茶/おちゃ is explicitly attested as beautifying 茶, with tea-break and tea-ceremony extensions; the beverage sense is selected and matches V000045."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1002430",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000045 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "御茶/おちゃ is explicitly attested as beautifying 茶, with tea-break and tea-ceremony extensions; the beverage sense is selected and matches V000045. 御茶を一杯ください naturally requests a cup of tea; 一杯 is read いっぱい, preserving gemination. Cup of tea / 一杯茶 and the request are aligned. Original raw n/vi/vs tags do not mean this nominal example illustrates a verb. Recommend against a second slot for Master お茶; retain all original raw POS and do not manufacture controlled verb approval from unused source tags."
  },
  {
    "selectionId": "V170S005D000019",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1002500",
      "sourceEntryId": "1002500",
      "japanese": "御土産",
      "kana": "おみやげ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000019",
      "sourceId": "N4-SRC-005",
      "entryId": "1002500",
      "japanese": "御土産",
      "kana": "おみやげ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000019",
      "romaji": "omiyage",
      "baseForm": "御土産",
      "canonicalHeadword": "御土産",
      "meanings": {
        "en": "souvenir",
        "zh-TW": "伴手禮"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "御土産を友達に渡しました。",
      "coreExampleKana": "おみやげを ともだちに わたしました。",
      "coreExampleTranslations": {
        "en": "I gave a souvenir to my friend.",
        "zh-TW": "我把伴手禮送給朋友。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "御土産",
      "kana": "おみやげ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000695"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000695",
        "japanese": "お土産",
        "kana": "おみやげ",
        "pos": "N",
        "meanings": {
          "zh-TW": "伴手禮；紀念品",
          "en": "souvenir"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000695"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "御土産/おみやげ is attested as respectful/beautifying 土産; the selected gift/souvenir sense matches V000695 お土産. Recommend against another slot for the selected souvenir sense; pejorative figurative gifts in historical entries are not the current example.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御土産/おみやげ is attested as respectful/beautifying 土産; the selected gift/souvenir sense matches V000695 お土産."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "omiyage matches おみやげ in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御土産/おみやげ is attested as respectful/beautifying 土産; the selected gift/souvenir sense matches V000695 お土産. Preserve original raw n evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "御土産/おみやげ is attested as respectful/beautifying 土産; the selected gift/souvenir sense matches V000695 お土産. Souvenir / 伴手禮 aligns; singular/plural and speaker ownership are contextual, not explicit in 友達 alone."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "御土産を友達に渡しました naturally marks the gift as object and friend as recipient."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おみやげを ともだちに わたしました。 御土産を友達に渡しました naturally marks the gift as object and friend as recipient. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Souvenir / 伴手禮 aligns; singular/plural and speaker ownership are contextual, not explicit in 友達 alone."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Souvenir / 伴手禮 aligns; singular/plural and speaker ownership are contextual, not explicit in 友達 alone."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another slot for the selected souvenir sense; pejorative figurative gifts in historical entries are not the current example.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E5%9C%9F%E7%94%A3-454465",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "御土産/おみやげ is attested as respectful/beautifying 土産; the selected gift/souvenir sense matches V000695 お土産."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1002500",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000695 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "御土産/おみやげ is attested as respectful/beautifying 土産; the selected gift/souvenir sense matches V000695 お土産. 御土産を友達に渡しました naturally marks the gift as object and friend as recipient. Souvenir / 伴手禮 aligns; singular/plural and speaker ownership are contextual, not explicit in 友達 alone. Recommend against another slot for the selected souvenir sense; pejorative figurative gifts in historical entries are not the current example."
  },
  {
    "selectionId": "V170S005D000020",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1002590",
      "sourceEntryId": "1002590",
      "japanese": "御父さん",
      "kana": "おとうさん",
      "sourcePosEvidence": [
        "n",
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000020",
      "sourceId": "N4-SRC-005",
      "entryId": "1002590",
      "japanese": "御父さん",
      "kana": "おとうさん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000020",
      "romaji": "otousan",
      "baseForm": "御父さん",
      "canonicalHeadword": "御父さん",
      "meanings": {
        "en": "father; dad",
        "zh-TW": "爸爸；父親"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "御父さんは料理が上手です。",
      "coreExampleKana": "おとうさんは りょうりが じょうずです。",
      "coreExampleTranslations": {
        "en": "Dad is good at cooking.",
        "zh-TW": "爸爸很會做菜。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "御父さん",
      "kana": "おとうさん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000378"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000378",
        "japanese": "お父さん",
        "kana": "おとうさん",
        "pos": "N",
        "meanings": {
          "zh-TW": "父親；爸爸（稱他人）",
          "en": "father (someone else’s)"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000378"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "御父さん/おとうさん is explicitly attested for family address and other familiar/respectful father references; V000378 お父さん already covers the selected father identity. Recommend against another variant slot while retaining the broader dictionary usage note. This does not endorse the narrower Master gloss as an exhaustive dictionary definition or edit it.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御父さん/おとうさん is explicitly attested for family address and other familiar/respectful father references; V000378 お父さん already covers the selected father identity."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "otousan matches おとうさん in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御父さん/おとうさん is explicitly attested for family address and other familiar/respectful father references; V000378 お父さん already covers the selected father identity. Preserve original raw n/pn evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "御父さん/おとうさん is explicitly attested for family address and other familiar/respectful father references; V000378 お父さん already covers the selected father identity. Dad is good at cooking / 爸爸很會做菜 agrees. Dad does not imply an explicitly stated possessor; context determines whose father is meant."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "御父さんは料理が上手です is natural in a family/familiar context; formal reference to one's father before outsiders normally uses 父."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おとうさんは りょうりが じょうずです。 御父さんは料理が上手です is natural in a family/familiar context; formal reference to one's father before outsiders normally uses 父. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Dad is good at cooking / 爸爸很會做菜 agrees. Dad does not imply an explicitly stated possessor; context determines whose father is meant."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Dad is good at cooking / 爸爸很會做菜 agrees. Dad does not imply an explicitly stated possessor; context determines whose father is meant."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another variant slot while retaining the broader dictionary usage note. This does not endorse the narrower Master gloss as an exhaustive dictionary definition or edit it.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E7%88%B6%E3%81%95%E3%82%93-453248",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "御父さん/おとうさん is explicitly attested for family address and other familiar/respectful father references; V000378 お父さん already covers the selected father identity."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1002590",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000378 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "御父さん/おとうさん is explicitly attested for family address and other familiar/respectful father references; V000378 お父さん already covers the selected father identity. 御父さんは料理が上手です is natural in a family/familiar context; formal reference to one's father before outsiders normally uses 父. Dad is good at cooking / 爸爸很會做菜 agrees. Dad does not imply an explicitly stated possessor; context determines whose father is meant. Recommend against another variant slot while retaining the broader dictionary usage note. This does not endorse the narrower Master gloss as an exhaustive dictionary definition or edit it."
  },
  {
    "selectionId": "V170S005D000021",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1002610",
      "sourceEntryId": "1002610",
      "japanese": "お中",
      "kana": "おなか",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000021",
      "sourceId": "N4-SRC-005",
      "entryId": "1002610",
      "japanese": "お中",
      "kana": "おなか",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000021",
      "romaji": "onaka",
      "baseForm": "お中",
      "canonicalHeadword": "お中",
      "meanings": {
        "en": "stomach; belly",
        "zh-TW": "肚子"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "お中がすきました。",
      "coreExampleKana": "おなかが すきました。",
      "coreExampleTranslations": {
        "en": "I'm hungry.",
        "zh-TW": "我肚子餓了。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "お中",
      "kana": "おなか",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000365"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000365",
        "japanese": "お腹",
        "kana": "おなか",
        "pos": "N",
        "meanings": {
          "zh-TW": "肚子",
          "en": "stomach; belly"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000365"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "御中/おなか is explicitly attested as a polite belly term, with お腹 as another spelling; おんちゅう for an address label is a separate reading. Master お腹 V000365 covers the selected belly sense. Recommend against another slot for the selected belly sense; retain source 中 and do not normalize its reading to おんちゅう.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御中/おなか is explicitly attested as a polite belly term, with お腹 as another spelling; おんちゅう for an address label is a separate reading. Master お腹 V000365 covers the selected belly sense."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "onaka matches おなか in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御中/おなか is explicitly attested as a polite belly term, with お腹 as another spelling; おんちゅう for an address label is a separate reading. Master お腹 V000365 covers the selected belly sense. Preserve original raw n evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "御中/おなか is explicitly attested as a polite belly term, with お腹 as another spelling; おんちゅう for an address label is a separate reading. Master お腹 V000365 covers the selected belly sense. I am hungry / 我肚子餓了 preserves the idiomatic stomach-is-empty meaning rather than translating an organ literally as an independent object."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "お中がすきました naturally means becoming hungry under the authored おなか reading, not a postal-address honorific."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おなかが すきました。 お中がすきました naturally means becoming hungry under the authored おなか reading, not a postal-address honorific. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I am hungry / 我肚子餓了 preserves the idiomatic stomach-is-empty meaning rather than translating an organ literally as an independent object."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "I am hungry / 我肚子餓了 preserves the idiomatic stomach-is-empty meaning rather than translating an organ literally as an independent object."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another slot for the selected belly sense; retain source 中 and do not normalize its reading to おんちゅう.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E4%B8%AD-453595",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "御中/おなか is explicitly attested as a polite belly term, with お腹 as another spelling; おんちゅう for an address label is a separate reading. Master お腹 V000365 covers the selected belly sense."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1002610",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000365 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "御中/おなか is explicitly attested as a polite belly term, with お腹 as another spelling; おんちゅう for an address label is a separate reading. Master お腹 V000365 covers the selected belly sense. お中がすきました naturally means becoming hungry under the authored おなか reading, not a postal-address honorific. I am hungry / 我肚子餓了 preserves the idiomatic stomach-is-empty meaning rather than translating an organ literally as an independent object. Recommend against another slot for the selected belly sense; retain source 中 and do not normalize its reading to おんちゅう."
  },
  {
    "selectionId": "V170S005D000022",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1002650",
      "sourceEntryId": "1002650",
      "japanese": "御母さん",
      "kana": "おかあさん",
      "sourcePosEvidence": [
        "n",
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000022",
      "sourceId": "N4-SRC-005",
      "entryId": "1002650",
      "japanese": "御母さん",
      "kana": "おかあさん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000022",
      "romaji": "okaasan",
      "baseForm": "御母さん",
      "canonicalHeadword": "御母さん",
      "meanings": {
        "en": "mother; mom",
        "zh-TW": "媽媽；母親"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "御母さんは仕事中です。",
      "coreExampleKana": "おかあさんは しごとちゅうです。",
      "coreExampleTranslations": {
        "en": "Mom is at work.",
        "zh-TW": "媽媽正在工作。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "御母さん",
      "kana": "おかあさん",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000526"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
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
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000526"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "御母さん/おかあさん explicitly covers family address and familiar/respectful mother reference, matching V000526 お母さん. Recommend against another variant slot. Family-internal mother reference and formal outsider-facing 母 require contextual register guidance.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御母さん/おかあさん explicitly covers family address and familiar/respectful mother reference, matching V000526 お母さん."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "okaasan matches おかあさん in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御母さん/おかあさん explicitly covers family address and familiar/respectful mother reference, matching V000526 お母さん. Preserve original raw n/pn evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "御母さん/おかあさん explicitly covers family address and familiar/respectful mother reference, matching V000526 お母さん. Mom is at work / 媽媽正在工作 is a common rendering, though the Japanese does not itself require a separate workplace building."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "御母さんは仕事中です naturally states that mom is working/in the middle of work; 仕事中 has the authored しごとちゅう reading."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: おかあさんは しごとちゅうです。 御母さんは仕事中です naturally states that mom is working/in the middle of work; 仕事中 has the authored しごとちゅう reading. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Mom is at work / 媽媽正在工作 is a common rendering, though the Japanese does not itself require a separate workplace building."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Mom is at work / 媽媽正在工作 is a common rendering, though the Japanese does not itself require a separate workplace building."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another variant slot. Family-internal mother reference and formal outsider-facing 母 require contextual register guidance.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E6%AF%8D%E3%81%95%E3%82%93-451183",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "御母さん/おかあさん explicitly covers family address and familiar/respectful mother reference, matching V000526 お母さん."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1002650",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000526 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "御母さん/おかあさん explicitly covers family address and familiar/respectful mother reference, matching V000526 お母さん. 御母さんは仕事中です naturally states that mom is working/in the middle of work; 仕事中 has the authored しごとちゅう reading. Mom is at work / 媽媽正在工作 is a common rendering, though the Japanese does not itself require a separate workplace building. Recommend against another variant slot. Family-internal mother reference and formal outsider-facing 母 require contextual register guidance."
  },
  {
    "selectionId": "V170S005D000023",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1003430",
      "sourceEntryId": "1003430",
      "japanese": "屹度",
      "kana": "きっと",
      "sourcePosEvidence": [
        "adv"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000023",
      "sourceId": "N4-SRC-005",
      "entryId": "1003430",
      "japanese": "屹度",
      "kana": "きっと",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000023",
      "romaji": "kitto",
      "baseForm": "屹度",
      "canonicalHeadword": "屹度",
      "meanings": {
        "en": "surely; certainly",
        "zh-TW": "一定；肯定"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "屹度間に合います。",
      "coreExampleKana": "きっと まにあいます。",
      "coreExampleTranslations": {
        "en": "We will surely make it in time.",
        "zh-TW": "我們一定趕得上。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "屹度",
      "kana": "きっと",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000280"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000280",
        "japanese": "きっと",
        "kana": "きっと",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "一定；肯定",
          "en": "surely; certainly"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000280"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "屹度/きっと is explicitly attested as an adverb of strong conviction/determination, among other senses; V000280 きっと covers the selected certainty sense. Recommend against another slot for the marked written variant, preserving certainty versus stern-expression/instantaneous senses outside this example.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "屹度/きっと is explicitly attested as an adverb of strong conviction/determination, among other senses; V000280 きっと covers the selected certainty sense."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kitto matches きっと in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "屹度/きっと is explicitly attested as an adverb of strong conviction/determination, among other senses; V000280 きっと covers the selected certainty sense. Preserve original raw adv evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "屹度/きっと is explicitly attested as an adverb of strong conviction/determination, among other senses; V000280 きっと covers the selected certainty sense. Surely/certainly and 一定/肯定 agree; We/我們 is inferred from the subjectless Japanese."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "屹度間に合います naturally expresses confidence in making it in time. Lexical きっと does not supply a structural quotation particle."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: きっと まにあいます。 屹度間に合います naturally expresses confidence in making it in time. Lexical きっと does not supply a structural quotation particle. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Surely/certainly and 一定/肯定 agree; We/我們 is inferred from the subjectless Japanese."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Surely/certainly and 一定/肯定 agree; We/我們 is inferred from the subjectless Japanese."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another slot for the marked written variant, preserving certainty versus stern-expression/instantaneous senses outside this example.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%B1%B9%E5%BA%A6-474795",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "屹度/きっと is explicitly attested as an adverb of strong conviction/determination, among other senses; V000280 きっと covers the selected certainty sense."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1003430",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000280 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "屹度/きっと is explicitly attested as an adverb of strong conviction/determination, among other senses; V000280 きっと covers the selected certainty sense. 屹度間に合います naturally expresses confidence in making it in time. Lexical きっと does not supply a structural quotation particle. Surely/certainly and 一定/肯定 agree; We/我們 is inferred from the subjectless Japanese. Recommend against another slot for the marked written variant, preserving certainty versus stern-expression/instantaneous senses outside this example."
  },
  {
    "selectionId": "V170S005D000024",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1004310",
      "sourceEntryId": "1004310",
      "japanese": "斯う",
      "kana": "こう",
      "sourcePosEvidence": [
        "adv",
        "int"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000024",
      "sourceId": "N4-SRC-005",
      "entryId": "1004310",
      "japanese": "斯う",
      "kana": "こう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv",
        "int"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000024",
      "romaji": "kou",
      "baseForm": "斯う",
      "canonicalHeadword": "斯う",
      "meanings": {
        "en": "like this; this way",
        "zh-TW": "這樣；如此"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "斯う書いてください。",
      "coreExampleKana": "こう かいて ください。",
      "coreExampleTranslations": {
        "en": "Please write it like this.",
        "zh-TW": "請這樣寫。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "斯う",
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
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000793"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "斯う/こう is explicitly attested as a demonstrative adverb this way/like this, matching V000793 こう. Recommend against another slot for a marked written variant; retain contextual manner use and do not invent a distinct construction solely from the written form.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "斯う/こう is explicitly attested as a demonstrative adverb this way/like this, matching V000793 こう."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kou matches こう in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "斯う/こう is explicitly attested as a demonstrative adverb this way/like this, matching V000793 こう. Preserve original raw adv/int evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "斯う/こう is explicitly attested as a demonstrative adverb this way/like this, matching V000793 こう. Please write it like this / 請這樣寫 agrees. The source int tag covers other uses and does not change the selected adverbial example."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "斯う書いてください naturally asks the addressee to write in the demonstrated manner; こう contains a long vowel, not two independent short syllables."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: こう かいて ください。 斯う書いてください naturally asks the addressee to write in the demonstrated manner; こう contains a long vowel, not two independent short syllables. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please write it like this / 請這樣寫 agrees. The source int tag covers other uses and does not change the selected adverbial example."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please write it like this / 請這樣寫 agrees. The source int tag covers other uses and does not change the selected adverbial example."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another slot for a marked written variant; retain contextual manner use and do not invent a distinct construction solely from the written form.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%96%AF%E3%81%86-493779",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "斯う/こう is explicitly attested as a demonstrative adverb this way/like this, matching V000793 こう."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1004310",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000793 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "斯う/こう is explicitly attested as a demonstrative adverb this way/like this, matching V000793 こう. 斯う書いてください naturally asks the addressee to write in the demonstrated manner; こう contains a long vowel, not two independent short syllables. Please write it like this / 請這樣寫 agrees. The source int tag covers other uses and does not change the selected adverbial example. Recommend against another slot for a marked written variant; retain contextual manner use and do not invent a distinct construction solely from the written form."
  },
  {
    "selectionId": "V170S005D000025",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1004500",
      "sourceEntryId": "1004500",
      "japanese": "此方",
      "kana": "こちら",
      "sourcePosEvidence": [
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000025",
      "sourceId": "N4-SRC-005",
      "entryId": "1004500",
      "japanese": "此方",
      "kana": "こちら",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000025",
      "romaji": "kochira",
      "baseForm": "此方",
      "canonicalHeadword": "此方",
      "meanings": {
        "en": "this way; this person (polite)",
        "zh-TW": "這邊；這位（禮貌語）"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "此方へどうぞ。",
      "coreExampleKana": "こちらへ どうぞ。",
      "coreExampleTranslations": {
        "en": "This way, please.",
        "zh-TW": "請往這邊走。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "此方",
      "kana": "こちら",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000558"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000558",
        "japanese": "こちら",
        "kana": "こちら",
        "pos": "N",
        "meanings": {
          "zh-TW": "這邊；這位",
          "en": "this way; this person"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000558"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "The inspected 此方 page separately attests こちら despite the initial こっち page title. Its proximal direction/person senses match Master V000558 こちら. Recommend against another written-variant slot; distinguish こちら from other readings such as こっち/こなた without silently choosing the page-title reading.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 此方 page separately attests こちら despite the initial こっち page title. Its proximal direction/person senses match Master V000558 こちら."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kochira matches こちら in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 此方 page separately attests こちら despite the initial こっち page title. Its proximal direction/person senses match Master V000558 こちら. Preserve original raw pn evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "The inspected 此方 page separately attests こちら despite the initial こっち page title. Its proximal direction/person senses match Master V000558 こちら. This way please / 請往這邊走 matches the direction sense; the gloss this person is a separate polite reference sense not illustrated here."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "此方へどうぞ is a natural elliptical invitation toward the speaker's side under the supplied こちら reading."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: こちらへ どうぞ。 此方へどうぞ is a natural elliptical invitation toward the speaker's side under the supplied こちら reading. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This way please / 請往這邊走 matches the direction sense; the gloss this person is a separate polite reference sense not illustrated here."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This way please / 請往這邊走 matches the direction sense; the gloss this person is a separate polite reference sense not illustrated here."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another written-variant slot; distinguish こちら from other readings such as こっち/こなた without silently choosing the page-title reading.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%AD%A4%E6%96%B9-163476",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected 此方 page separately attests こちら despite the initial こっち page title. Its proximal direction/person senses match Master V000558 こちら."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1004500",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000558 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "The inspected 此方 page separately attests こちら despite the initial こっち page title. Its proximal direction/person senses match Master V000558 こちら. 此方へどうぞ is a natural elliptical invitation toward the speaker's side under the supplied こちら reading. This way please / 請往這邊走 matches the direction sense; the gloss this person is a separate polite reference sense not illustrated here. Recommend against another written-variant slot; distinguish こちら from other readings such as こっち/こなた without silently choosing the page-title reading."
  },
  {
    "selectionId": "V170S005D000026",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1005080",
      "sourceEntryId": "1005080",
      "japanese": "ご馳走様でした",
      "kana": "ごちそうさまでした",
      "sourcePosEvidence": [
        "exp"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000026",
      "sourceId": "N4-SRC-005",
      "entryId": "1005080",
      "japanese": "ご馳走様でした",
      "kana": "ごちそうさまでした",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "exp"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000026",
      "romaji": "gochisousama deshita",
      "baseForm": "ご馳走様でした",
      "canonicalHeadword": "ご馳走様でした",
      "meanings": {
        "en": "thank you for the meal",
        "zh-TW": "多謝款待"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "食後にご馳走様でしたと言いました。",
      "coreExampleKana": "しょくごに ごちそうさまでしたと いいました。",
      "coreExampleTranslations": {
        "en": "I said thank you for the meal afterward.",
        "zh-TW": "餐後我說了多謝款待。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "ご馳走様でした",
      "kana": "ごちそうさまでした",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000099"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000099",
        "japanese": "ごちそうさまでした",
        "kana": "ごちそうさまでした",
        "pos": "EXP",
        "meanings": {
          "zh-TW": "多謝款待（用餐後）",
          "en": "thank you for the meal"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000099"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "御馳走様 is attested for gratitude after hospitality/food. The polite past formula ご馳走様でした is supported by AI composition/usage and matches Master ごちそうさまでした V000099; the cited headword is not the entire formula. Recommend against a second slot for the same post-meal formula. Do not conflate the separate teasing response to public affection with the selected meal thanks.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御馳走様 is attested for gratitude after hospitality/food. The polite past formula ご馳走様でした is supported by AI composition/usage and matches Master ごちそうさまでした V000099; the cited headword is not the entire formula."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "gochisousama deshita matches ごちそうさまでした in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "御馳走様 is attested for gratitude after hospitality/food. The polite past formula ご馳走様でした is supported by AI composition/usage and matches Master ごちそうさまでした V000099; the cited headword is not the entire formula. Preserve original raw exp evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "御馳走様 is attested for gratitude after hospitality/food. The polite past formula ご馳走様でした is supported by AI composition/usage and matches Master ごちそうさまでした V000099; the cited headword is not the entire formula. Thank you for the meal afterward / 餐後說多謝款待 agrees; the source does not state an addressee."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "食後にご馳走様でしたと言いました naturally reports the post-meal thanks; complete example kana preserves the quoted formula."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: しょくごに ごちそうさまでしたと いいました。 食後にご馳走様でしたと言いました naturally reports the post-meal thanks; complete example kana preserves the quoted formula. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Thank you for the meal afterward / 餐後說多謝款待 agrees; the source does not state an addressee."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Thank you for the meal afterward / 餐後說多謝款待 agrees; the source does not state an addressee."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against a second slot for the same post-meal formula. Do not conflate the separate teasing response to public affection with the selected meal thanks.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BE%A1%E9%A6%B3%E8%B5%B0%E6%A7%98-502227",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "御馳走様 is attested for gratitude after hospitality/food. The polite past formula ご馳走様でした is supported by AI composition/usage and matches Master ごちそうさまでした V000099; the cited headword is not the entire formula."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1005080",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000099 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "御馳走様 is attested for gratitude after hospitality/food. The polite past formula ご馳走様でした is supported by AI composition/usage and matches Master ごちそうさまでした V000099; the cited headword is not the entire formula. 食後にご馳走様でしたと言いました naturally reports the post-meal thanks; complete example kana preserves the quoted formula. Thank you for the meal afterward / 餐後說多謝款待 agrees; the source does not state an addressee. Recommend against a second slot for the same post-meal formula. Do not conflate the separate teasing response to public affection with the selected meal thanks."
  },
  {
    "selectionId": "V170S005D000027",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1005180",
      "sourceEntryId": "1005180",
      "japanese": "先",
      "kana": "さっき",
      "sourcePosEvidence": [
        "adv",
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000027",
      "sourceId": "N4-SRC-005",
      "entryId": "1005180",
      "japanese": "先",
      "kana": "さっき",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv",
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000027",
      "romaji": "sakki",
      "baseForm": "先",
      "canonicalHeadword": "先",
      "meanings": {
        "en": "a little while ago",
        "zh-TW": "剛才"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "先の話を覚えていますか。",
      "coreExampleKana": "さっきの はなしを おぼえて いますか。",
      "coreExampleTranslations": {
        "en": "Do you remember what we talked about earlier?",
        "zh-TW": "你記得剛才說的話嗎？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "先",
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
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000814"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "The inspected 先 page explicitly includes さっき for a short time before now, apart from its prominent さき/せん entries; V000814 さっき covers that selected sense. Recommend against another variant slot; preserve source さっき rather than replacing it with the more immediately visible さき reading.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 先 page explicitly includes さっき for a short time before now, apart from its prominent さき/せん entries; V000814 さっき covers that selected sense."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sakki matches さっき in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 先 page explicitly includes さっき for a short time before now, apart from its prominent さき/せん entries; V000814 さっき covers that selected sense. Preserve original raw adv/n evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "The inspected 先 page explicitly includes さっき for a short time before now, apart from its prominent さき/せん entries; V000814 さっき covers that selected sense. Remember what we talked about earlier / 記得剛才說的話 matches the intended recent-past reading; we talked is contextual expansion of 話."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "先の話を覚えていますか is coherent under the supplied さっき reading but visibly invites さき; kana presentation would be clearer for modern learning."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: さっきの はなしを おぼえて いますか。 先の話を覚えていますか is coherent under the supplied さっき reading but visibly invites さき; kana presentation would be clearer for modern learning. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Remember what we talked about earlier / 記得剛才說的話 matches the intended recent-past reading; we talked is contextual expansion of 話."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Remember what we talked about earlier / 記得剛才說的話 matches the intended recent-past reading; we talked is contextual expansion of 話."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another variant slot; preserve source さっき rather than replacing it with the more immediately visible さき reading.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%85%88-509271",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected 先 page explicitly includes さっき for a short time before now, apart from its prominent さき/せん entries; V000814 さっき covers that selected sense."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1005180",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000814 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "The inspected 先 page explicitly includes さっき for a short time before now, apart from its prominent さき/せん entries; V000814 さっき covers that selected sense. 先の話を覚えていますか is coherent under the supplied さっき reading but visibly invites さき; kana presentation would be clearer for modern learning. Remember what we talked about earlier / 記得剛才說的話 matches the intended recent-past reading; we talked is contextual expansion of 話. Recommend against another variant slot; preserve source さっき rather than replacing it with the more immediately visible さき reading."
  },
  {
    "selectionId": "V170S005D000028",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1005340",
      "sourceEntryId": "1005340",
      "japanese": "さん",
      "kana": "さん",
      "sourcePosEvidence": [
        "suf"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000028",
      "sourceId": "N4-SRC-005",
      "entryId": "1005340",
      "japanese": "さん",
      "kana": "さん",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "suf"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000028",
      "romaji": "san",
      "baseForm": "さん",
      "canonicalHeadword": "さん",
      "meanings": {
        "en": "Mr.; Ms.; honorific suffix",
        "zh-TW": "先生／女士；敬稱後綴"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "田中さんは先生です。",
      "coreExampleKana": "たなかさんは せんせいです。",
      "coreExampleTranslations": {
        "en": "Mr. Tanaka is a teacher.",
        "zh-TW": "田中先生是一位老師。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "さん",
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
      "rationale": "さん is explicitly attested as a respectful suffix after names/person terms, distinct from Master 三/さん V000393 numeral three. It is bound, not an independently inflecting noun. Defer canonical homophone adjudication and whether a bound honorific suffix belongs in vocabulary, Help or another controlled category. Do not reject it as numeral 三, assign an invented controlled POS, or treat the raw suf tag as approval.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "BOUND_SUFFIX_HOMOPHONE_AND_CURRICULUM",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "さん is explicitly attested as a respectful suffix after names/person terms, distinct from Master 三/さん V000393 numeral three. It is bound, not an independently inflecting noun."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "san matches さん in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "さん is explicitly attested as a respectful suffix after names/person terms, distinct from Master 三/さん V000393 numeral three. It is bound, not an independently inflecting noun. Preserve original raw suf evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "さん is explicitly attested as a respectful suffix after names/person terms, distinct from Master 三/さん V000393 numeral three. It is bound, not an independently inflecting noun. Mr. Tanaka adds a male context absent from Japanese. Chinese 田中先生 can conventionally render the courtesy title but also invites a male interpretation; decide learner-facing gender/context guidance before endorsement."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "田中さんは先生です naturally uses the suffix attached to Tanaka and 先生 as teacher; the suffix does not itself identify the person's gender."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: たなかさんは せんせいです。 田中さんは先生です naturally uses the suffix attached to Tanaka and 先生 as teacher; the suffix does not itself identify the person's gender. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Mr. Tanaka adds a male context absent from Japanese. Chinese 田中先生 can conventionally render the courtesy title but also invites a male interpretation; decide learner-facing gender/context guidance before endorsement."
      },
      "traditionalChinese": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Mr. Tanaka adds a male context absent from Japanese. Chinese 田中先生 can conventionally render the courtesy title but also invites a male interpretation; decide learner-facing gender/context guidance before endorsement."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Defer canonical homophone adjudication and whether a bound honorific suffix belongs in vocabulary, Help or another controlled category. Do not reject it as numeral 三, assign an invented controlled POS, or treat the raw suf tag as approval.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%95%E3%82%93-70293",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "さん is explicitly attested as a respectful suffix after names/person terms, distinct from Master 三/さん V000393 numeral three. It is bound, not an independently inflecting noun."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1005340",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Adjudicate honorific suffix versus numeral 三 without conflating meanings.",
      "Decide controlled suffix representation/curriculum placement and learner-facing gender-neutral example context; raw suf is evidence, not a controlled POS decision."
    ],
    "rationale": "さん is explicitly attested as a respectful suffix after names/person terms, distinct from Master 三/さん V000393 numeral three. It is bound, not an independently inflecting noun. 田中さんは先生です naturally uses the suffix attached to Tanaka and 先生 as teacher; the suffix does not itself identify the person's gender. Mr. Tanaka adds a male context absent from Japanese. Chinese 田中先生 can conventionally render the courtesy title but also invites a male interpretation; decide learner-facing gender/context guidance before endorsement. Defer canonical homophone adjudication and whether a bound honorific suffix belongs in vocabulary, Help or another controlled category. Do not reject it as numeral 三, assign an invented controlled POS, or treat the raw suf tag as approval."
  },
  {
    "selectionId": "V170S005D000029",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1006670",
      "sourceEntryId": "1006670",
      "japanese": "其処",
      "kana": "そこ",
      "sourcePosEvidence": [
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000029",
      "sourceId": "N4-SRC-005",
      "entryId": "1006670",
      "japanese": "其処",
      "kana": "そこ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000029",
      "romaji": "soko",
      "baseForm": "其処",
      "canonicalHeadword": "其処",
      "meanings": {
        "en": "there; that place",
        "zh-TW": "那裡"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "其処に座ってください。",
      "coreExampleKana": "そこに すわって ください。",
      "coreExampleTranslations": {
        "en": "Please sit there.",
        "zh-TW": "請坐在那裡。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "其処",
      "kana": "そこ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000575"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000575",
        "japanese": "そこ",
        "kana": "そこ",
        "pos": "N",
        "meanings": {
          "zh-TW": "那裡",
          "en": "there"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000575"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "rationale": "其処/そこ is explicitly attested for the listener-side/shared-context place; V000575 そこ already covers the selected there sense. Recommend against another written-variant slot; do not conflate そこ with the distant あそこ or proximal ここ merely because English can use there broadly.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "其処/そこ is explicitly attested for the listener-side/shared-context place; V000575 そこ already covers the selected there sense."
      },
      "romaji": {
        "finding": "SUPPORTED_WITH_SEGMENTATION_NOTE",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "soko matches そこ in the existing plain Latin long-vowel/gemination convention. Word spacing, where present, is pedagogical; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "其処/そこ is explicitly attested for the listener-side/shared-context place; V000575 そこ already covers the selected there sense. Preserve original raw pn evidence and null controlled POS; written variants and expression composition are not new editorial decisions."
      },
      "meanings": {
        "finding": "SUPPORTED_WITH_SENSE_NOTES",
        "basis": "AI_SENSE_ASSESSMENT",
        "rationale": "其処/そこ is explicitly attested for the listener-side/shared-context place; V000575 そこ already covers the selected there sense. Please sit there / 請坐在那裡 agrees without adding a specific seat identity."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "其処に座ってください naturally requests sitting at that place; the example uses location に and すわって."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: そこに すわって ください。 其処に座ってください naturally requests sitting at that place; the example uses location に and すわって. The supplied source reading is retained rather than replaced by a dictionary page title or a more familiar homograph."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please sit there / 請坐在那裡 agrees without adding a specific seat identity."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please sit there / 請坐在那裡 agrees without adding a specific seat identity."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another written-variant slot; do not conflate そこ with the distant あそこ or proximal ここ merely because English can use there broadly.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%85%B6%E5%87%A6-554198",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "其処/そこ is explicitly attested for the listener-side/shared-context place; V000575 そこ already covers the selected there sense."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1006670",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39936771338",
        "method": "Original identity and POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120358112301 at c5498473d7994c0e4387622a062a23bd4ad00fe5. Packet fields derived from freshly inspected packet/staging/discovery/reconciliation code and rebound to real packets in integration CI; same-kana source category is not a duplicate decision."
      }
    ],
    "remainingEvidence": [
      "Reconcile this written/formula variant with V000575 for the selected current sense; assess a distinct replacement before changing any slot."
    ],
    "rationale": "其処/そこ is explicitly attested for the listener-side/shared-context place; V000575 そこ already covers the selected there sense. 其処に座ってください naturally requests sitting at that place; the example uses location に and すわって. Please sit there / 請坐在那裡 agrees without adding a specific seat identity. Recommend against another written-variant slot; do not conflate そこ with the distant あそこ or proximal ここ merely because English can use there broadly."
  }
];
