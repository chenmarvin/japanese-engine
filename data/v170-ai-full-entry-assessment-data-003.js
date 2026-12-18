'use strict';
// Authored practice-batch-3 AI assessments; unresolved lookup and overlap evidence remain explicit.
module.exports = [
  {
    "selectionId": "N4S005B004R100",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1010300",
      "sourceEntryId": "1010300",
      "japanese": "ばてる",
      "kana": "ばてる",
      "sourcePosEvidence": [
        "V2"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R100",
      "japanese": "ばてる",
      "kana": "ばてる",
      "controlledPos": "V2",
      "canonicalHeadword": "ばてる",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1010300",
      "sourceGloss": "to be exhausted / to be worn out",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R100",
      "romaji": "bateru",
      "baseForm": "ばてる",
      "canonicalHeadword": "ばてる",
      "meanings": {
        "en": "to be exhausted; to wear out",
        "zh-TW": "累垮；筋疲力盡"
      },
      "reviewNote": "Draft: Check colloquial register and てしまう construction.",
      "coreExampleJapanese": "暑い日はすぐばてることがあります。",
      "coreExampleKana": "あつい ひは すぐ ばてることが あります。",
      "coreExampleTranslations": {
        "en": "On hot days I sometimes get exhausted quickly.",
        "zh-TW": "天熱時我有時很快就累垮了。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "ばてる",
      "kana": "ばてる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000439",
        "japanese": "疲れる",
        "kana": "つかれる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "疲累",
          "en": "become tired"
        }
      }
    ],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "ばてる is an ichidan intransitive verb for becoming thoroughly exhausted, with heat-related use explicitly attested."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "bateru matches ばてる under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve ばてる / ばてる and source V2. The selected verb is ichidan (V2); lexical status and same-kana overlap are considered separately."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "ばてる is an ichidan intransitive verb for becoming thoroughly exhausted, with heat-related use explicitly attested. Both translations preserve sometimes and quickly. The personal I/我 is a context inference from subject-omitted Japanese."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "暑い日はすぐばてることがあります naturally describes occasional quick exhaustion on hot days."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: あつい ひは すぐ ばてることが あります。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve sometimes and quickly. The personal I/我 is a context inference from subject-omitted Japanese."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve sometimes and quickly. The personal I/我 is a context inference from subject-omitted Japanese."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful colloquial exhaustion vocabulary, distinct in intensity/register from 疲れる V000439; no medical diagnosis is inferred.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%B0%E3%81%A6%E3%82%8B-360150",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "ばてる is an ichidan intransitive verb for becoming thoroughly exhausted, with heat-related use explicitly attested."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1010300",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "ばてる is an ichidan intransitive verb for becoming thoroughly exhausted, with heat-related use explicitly attested. 暑い日はすぐばてることがあります naturally describes occasional quick exhaustion on hot days. Both translations preserve sometimes and quickly. The personal I/我 is a context inference from subject-omitted Japanese. Useful colloquial exhaustion vocabulary, distinct in intensity/register from 疲れる V000439; no medical diagnosis is inferred."
  },
  {
    "selectionId": "N4S005B004R101",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1010350",
      "sourceEntryId": "1010350",
      "japanese": "ばれる",
      "kana": "ばれる",
      "sourcePosEvidence": [
        "V2"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R101",
      "japanese": "ばれる",
      "kana": "ばれる",
      "controlledPos": "V2",
      "canonicalHeadword": "ばれる",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1010350",
      "sourceGloss": "to leak out (of a secret) / to come out / to be exposed (of a lie, improper behaviour, etc.) / to be found out / to be discovered / to get away (of a fish)",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R101",
      "romaji": "bareru",
      "baseForm": "ばれる",
      "canonicalHeadword": "ばれる",
      "meanings": {
        "en": "to be found out; to be exposed",
        "zh-TW": "敗露；被發現"
      },
      "reviewNote": "Draft: Verify passive-like meaning without misclassifying as passive inflection.",
      "coreExampleJapanese": "秘密がばれるのは困ります。",
      "coreExampleKana": "ひみつが ばれるのは こまります。",
      "coreExampleTranslations": {
        "en": "It would be troublesome if the secret came out.",
        "zh-TW": "秘密曝光會很麻煩。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "ばれる",
      "kana": "ばれる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "ばれる is an ichidan intransitive verb for a secret or concealment becoming exposed; fishing and failed-arrangement senses are outside this example."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "bareru matches ばれる under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve ばれる / ばれる and source V2. The selected verb is ichidan (V2); lexical status and same-kana overlap are considered separately."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "ばれる is an ichidan intransitive verb for a secret or concealment becoming exposed; fishing and failed-arrangement senses are outside this example. If the secret came out / 秘密曝光 preserves disclosure and troublesome consequences rather than an agent deliberately exposing it."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "秘密がばれるのは困ります naturally makes the revealed secret the subject and nominalizes the unwelcome event."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: ひみつが ばれるのは こまります。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "If the secret came out / 秘密曝光 preserves disclosure and troublesome consequences rather than an agent deliberately exposing it."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "If the secret came out / 秘密曝光 preserves disclosure and troublesome consequences rather than an agent deliberately exposing it."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful informal disclosure narratives; distinguish intransitive ばれる from an intentional revealing action.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%B0%E3%82%8C%E3%82%8B-362475",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "ばれる is an ichidan intransitive verb for a secret or concealment becoming exposed; fishing and failed-arrangement senses are outside this example."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1010350",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "ばれる is an ichidan intransitive verb for a secret or concealment becoming exposed; fishing and failed-arrangement senses are outside this example. 秘密がばれるのは困ります naturally makes the revealed secret the subject and nominalizes the unwelcome event. If the secret came out / 秘密曝光 preserves disclosure and troublesome consequences rather than an agent deliberately exposing it. Useful informal disclosure narratives; distinguish intransitive ばれる from an intentional revealing action."
  },
  {
    "selectionId": "N4S005B004R102",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1011860",
      "sourceEntryId": "1011860",
      "japanese": "ぼやける",
      "kana": "ぼやける",
      "sourcePosEvidence": [
        "V2"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R102",
      "japanese": "ぼやける",
      "kana": "ぼやける",
      "controlledPos": "V2",
      "canonicalHeadword": "ぼやける",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1011860",
      "sourceGloss": "to become dim / to become blurred",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R102",
      "romaji": "boyakeru",
      "baseForm": "ぼやける",
      "canonicalHeadword": "ぼやける",
      "meanings": {
        "en": "to become blurred; to be out of focus",
        "zh-TW": "模糊不清"
      },
      "reviewNote": "Draft: Verify stative ～ている usage and verb class.",
      "coreExampleJapanese": "写真がぼやけることがあります。",
      "coreExampleKana": "しゃしんが ぼやけることが あります。",
      "coreExampleTranslations": {
        "en": "Photos sometimes turn out blurry.",
        "zh-TW": "照片有時會變得模糊。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "ぼやける",
      "kana": "ぼやける",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "DICTIONARY_ENTRY_UNVERIFIED",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "SOURCE_AND_AI_EXTERNAL_ENTRY_UNVERIFIED",
        "rationale": "The source selects ぼやける for blurred/out-of-focus appearance. A dictionary search snippet supports that meaning, but the requested goo dictionary page returned 502 and its full entry remains UNVERIFIED."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "boyakeru matches ぼやける under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve ぼやける / ぼやける and source V2. The selected verb is ichidan (V2); lexical status and same-kana overlap are considered separately."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "The source selects ぼやける for blurred/out-of-focus appearance. A dictionary search snippet supports that meaning, but the requested goo dictionary page returned 502 and its full entry remains UNVERIFIED. Turn out blurry / 變得模糊 and both glosses align by AI translation judgment."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "写真がぼやけることがあります is natural by AI usage assessment; this is not presented as verified dictionary example evidence."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: しゃしんが ぼやけることが あります。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Turn out blurry / 變得模糊 and both glosses align by AI translation judgment."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Turn out blurry / 變得模糊 and both glosses align by AI translation judgment."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful image-clarity vocabulary; defer the overall recommendation until an authoritative full entry verifies the exact reading and lexical category.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "UNVERIFIED",
        "url": "https://dictionary.goo.ne.jp/word/%E3%81%BC%E3%82%84%E3%81%91%E3%82%8B/",
        "dictionary": "デジタル大辞泉（goo国語辞書）",
        "verifiedOn": null,
        "retrievedOn": "2026-10-23",
        "verification": "SEARCH_SNIPPET_ONLY; FULL_PAGE_FETCH_FAILED_502",
        "summary": "Search snippet says ぼんやりとする; full lexical entry was not retrieved and is not claimed verified."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1011860",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [
      "Retrieve a complete authoritative ぼやける dictionary entry for independent spelling/reading/category evidence; the failed page and search snippet are not full verification."
    ],
    "rationale": "The source selects ぼやける for blurred/out-of-focus appearance. A dictionary search snippet supports that meaning, but the requested goo dictionary page returned 502 and its full entry remains UNVERIFIED. 写真がぼやけることがあります is natural by AI usage assessment; this is not presented as verified dictionary example evidence. Turn out blurry / 變得模糊 and both glosses align by AI translation judgment. Useful image-clarity vocabulary; defer the overall recommendation until an authoritative full entry verifies the exact reading and lexical category."
  },
  {
    "selectionId": "N4S005B004R108",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1158670",
      "sourceEntryId": "1158670",
      "japanese": "萎える",
      "kana": "なえる",
      "sourcePosEvidence": [
        "V2"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R108",
      "japanese": "萎える",
      "kana": "なえる",
      "controlledPos": "V2",
      "canonicalHeadword": "萎える",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1158670",
      "sourceGloss": "to lose strength / to become weak / to disappear (of energy, drive, etc.) / to wither / to droop / to wilt / to feel demotivated / to lose interest / to become disappointed",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R108",
      "romaji": "naeru",
      "baseForm": "萎える",
      "canonicalHeadword": "萎える",
      "meanings": {
        "en": "to lose strength or motivation",
        "zh-TW": "失去力氣；意志消沉"
      },
      "reviewNote": "Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.",
      "coreExampleJapanese": "失敗すると気持ちが萎えることがあります。",
      "coreExampleKana": "しっぱいすると きもちが なえることが あります。",
      "coreExampleTranslations": {
        "en": "Failure can sometimes sap your motivation.",
        "zh-TW": "失敗有時會使人意志消沉。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "萎える",
      "kana": "なえる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "萎える/なえる describes loss of physical or mental strength; the motivational sense is selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "naeru matches なえる under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve 萎える / なえる and source V2. The selected verb is ichidan (V2); lexical status and same-kana overlap are considered separately."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "萎える/なえる describes loss of physical or mental strength; the motivational sense is selected. Failure can sap motivation / 失敗使人意志消沉 matches; no plant-wilting sense is imposed on this example."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "失敗すると気持ちが萎えることがあります is natural conditional loss of motivation."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: しっぱいすると きもちが なえることが あります。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Failure can sap motivation / 失敗使人意志消沉 matches; no plant-wilting sense is imposed on this example."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Failure can sap motivation / 失敗使人意志消沉 matches; no plant-wilting sense is imposed on this example."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful descriptions of discouragement; distinguish なえる from the separately selected 萎れる/しおれる reading and plant example.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%90%8E%E3%81%88%E3%82%8B-587466",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "萎える/なえる describes loss of physical or mental strength; the motivational sense is selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1158670",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "萎える/なえる describes loss of physical or mental strength; the motivational sense is selected. 失敗すると気持ちが萎えることがあります is natural conditional loss of motivation. Failure can sap motivation / 失敗使人意志消沉 matches; no plant-wilting sense is imposed on this example. Useful descriptions of discouragement; distinguish なえる from the separately selected 萎れる/しおれる reading and plant example."
  },
  {
    "selectionId": "N4S005B004R109",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1158690",
      "sourceEntryId": "1158690",
      "japanese": "萎れる",
      "kana": "しおれる",
      "sourcePosEvidence": [
        "V2"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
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
    "expectedDraft": {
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
    },
    "expectedCollision": {
      "headword": "萎れる",
      "kana": "しおれる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_CORRECT",
    "issueCategory": "BILINGUAL_PRECISION",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "to wilt; to droop",
        "zh-TW": "萎蔫；低垂"
      },
      "coreExampleTranslations": {
        "en": "Let's water the flowers before they wilt.",
        "zh-TW": "在花朵萎蔫之前澆水吧。"
      }
    },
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
      }
    },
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
    "rationale": "萎れる/しおれる is wilting/drooping, often reversible with improved conditions; it need not mean dying or shedding flowers. 花が萎れる前に水をあげましょう is a natural invitation to water before wilting. English wilt is precise. Chinese 凋謝 can imply flowers fading/falling; propose 萎蔫/低垂 wording for the gloss and example rather than equating wilting with flower death. Useful plant-state vocabulary; the narrower Chinese proposal is an AI precision judgment informed by the dictionary distinction, not a claim that every use of 枯萎 is invalid."
  },
  {
    "selectionId": "N4S005B004R112",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1167610",
      "sourceEntryId": "1167610",
      "japanese": "溢れる",
      "kana": "あふれる",
      "sourcePosEvidence": [
        "V2"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R112",
      "japanese": "溢れる",
      "kana": "あふれる",
      "controlledPos": "V2",
      "canonicalHeadword": "溢れる",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1167610",
      "sourceGloss": "to overflow / to brim over / to flood",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R112",
      "romaji": "afureru",
      "baseForm": "溢れる",
      "canonicalHeadword": "溢れる",
      "meanings": {
        "en": "to overflow; to brim over",
        "zh-TW": "溢出；滿溢"
      },
      "reviewNote": "Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.",
      "coreExampleJapanese": "川から水が溢れることがあります。",
      "coreExampleKana": "かわから みずが あふれることが あります。",
      "coreExampleTranslations": {
        "en": "Water sometimes overflows from the river.",
        "zh-TW": "河水有時會溢出。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "溢れる",
      "kana": "あふれる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "溢れる/あふれる describes liquid overflowing, with crowding and abundant-emotion extensions outside the selected example."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "afureru matches あふれる under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve 溢れる / あふれる and source V2. The selected verb is ichidan (V2); lexical status and same-kana overlap are considered separately."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "溢れる/あふれる describes liquid overflowing, with crowding and abundant-emotion extensions outside the selected example. Water overflows from the river / 河水溢出 and brim-over glosses preserve the liquid sense."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "川から水が溢れることがあります naturally describes river water overflowing; kana and occasional-event construction align."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: かわから みずが あふれることが あります。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Water overflows from the river / 河水溢出 and brim-over glosses preserve the liquid sense."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Water overflows from the river / 河水溢出 and brim-over glosses preserve the liquid sense."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful quantities and overflow descriptions; the kanji spelling is attested even though kana is also common.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%BA%A2%E3%82%8C%E3%82%8B-426691",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "溢れる/あふれる describes liquid overflowing, with crowding and abundant-emotion extensions outside the selected example."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1167610",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "溢れる/あふれる describes liquid overflowing, with crowding and abundant-emotion extensions outside the selected example. 川から水が溢れることがあります naturally describes river water overflowing; kana and occasional-event construction align. Water overflows from the river / 河水溢出 and brim-over glosses preserve the liquid sense. Useful quantities and overflow descriptions; the kanji spelling is attested even though kana is also common."
  },
  {
    "selectionId": "N4S005B004R113",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1168800",
      "sourceEntryId": "1168800",
      "japanese": "惹かれる",
      "kana": "ひかれる",
      "sourcePosEvidence": [
        "V2"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R113",
      "japanese": "惹かれる",
      "kana": "ひかれる",
      "controlledPos": "V2",
      "canonicalHeadword": "惹かれる",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1168800",
      "sourceGloss": "to be charmed by / to be attracted to / to be taken with / to be drawn to",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R113",
      "romaji": "hikareru",
      "baseForm": "惹かれる",
      "canonicalHeadword": "惹かれる",
      "meanings": {
        "en": "to be attracted to; to be charmed by",
        "zh-TW": "被吸引；著迷"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "彼女の考え方に惹かれる人は多いです。",
      "coreExampleKana": "かのじょの かんがえかたに ひかれる ひとは おおいです。",
      "coreExampleTranslations": {
        "en": "Many people are drawn to her way of thinking.",
        "zh-TW": "很多人被她的思考方式吸引。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "惹かれる",
      "kana": "ひかれる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001399"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001399",
        "japanese": "引かれる",
        "kana": "ひかれる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "被吸引；受到吸引",
          "en": "to be attracted to; be drawn to"
        }
      },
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
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "広辞典 explicitly attests 惹かれる/ひかれる as being attracted/charmed. Its current attraction sense matches approved Master 引かれる V001399 with the same reading."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hikareru matches ひかれる under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve 惹かれる / ひかれる and source V2. The selected verb is ichidan (V2); lexical status and same-kana overlap are considered separately."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "広辞典 explicitly attests 惹かれる/ひかれる as being attracted/charmed. Its current attraction sense matches approved Master 引かれる V001399 with the same reading. Drawn to her way of thinking / 被她的思考方式吸引 aligns with both the draft and the existing Master sense."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼女の考え方に惹かれる人は多いです naturally expresses attraction to her way of thinking."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: かのじょの かんがえかたに ひかれる ひとは おおいです。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Drawn to her way of thinking / 被她的思考方式吸引 aligns with both the draft and the existing Master sense."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Drawn to her way of thinking / 被她的思考方式吸引 aligns with both the draft and the existing Master sense."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against an additional vocabulary slot for this current variant identity. This is an AI sense/variant-overlap judgment, not an exact written canonical collision or a rejection of the source spelling.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://imidas.jp/kojiten/detail/W-27-0-170-06.html",
        "dictionary": "広辞典（集英社 imidas）",
        "verifiedOn": "2026-10-23",
        "summary": "広辞典 explicitly attests 惹かれる/ひかれる as being attracted/charmed. Its current attraction sense matches approved Master 引かれる V001399 with the same reading."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1168800",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [
      "Reconcile the source spelling/senses with V001399; decide whether to teach a variant link instead of allocating another vocabulary slot.",
      "Independently assess any distinct replacement before changing the allocation; the source spelling is not rejected as invalid."
    ],
    "rationale": "広辞典 explicitly attests 惹かれる/ひかれる as being attracted/charmed. Its current attraction sense matches approved Master 引かれる V001399 with the same reading. 彼女の考え方に惹かれる人は多いです naturally expresses attraction to her way of thinking. Drawn to her way of thinking / 被她的思考方式吸引 aligns with both the draft and the existing Master sense. Recommend against an additional vocabulary slot for this current variant identity. This is an AI sense/variant-overlap judgment, not an exact written canonical collision or a rejection of the source spelling."
  },
  {
    "selectionId": "N4S005B004R115",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1169360",
      "sourceEntryId": "1169360",
      "japanese": "引っ掛ける",
      "kana": "ひっかける",
      "sourcePosEvidence": [
        "V2"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R115",
      "japanese": "引っ掛ける",
      "kana": "ひっかける",
      "controlledPos": "V2",
      "canonicalHeadword": "引っ掛ける",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1169360",
      "sourceGloss": "to hang (something) on (something) / to throw on (clothes) / to hook / to catch / to trap / to ensnare / to cheat / to evade payment / to jump a bill / to drink (alcohol) / to splash someone (with) / to hit the ball off the end of the bat",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R115",
      "romaji": "hikkakeru",
      "baseForm": "引っ掛ける",
      "canonicalHeadword": "引っ掛ける",
      "meanings": {
        "en": "to hang on; to hook onto",
        "zh-TW": "掛上；鉤住"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "壁に上着を引っ掛ける場所があります。",
      "coreExampleKana": "かべに うわぎを ひっかける ばしょが あります。",
      "coreExampleTranslations": {
        "en": "There is a place to hang a jacket on the wall.",
        "zh-TW": "牆上有可以掛外套的地方。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "引っ掛ける",
      "kana": "ひっかける",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "引っ掛ける is ichidan and transitive in the selected hanging/hooking sense; tricking and other extensions are not selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hikkakeru matches ひっかける under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve 引っ掛ける / ひっかける and source V2. The selected verb is ichidan (V2); lexical status and same-kana overlap are considered separately."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "引っ掛ける is ichidan and transitive in the selected hanging/hooking sense; tricking and other extensions are not selected. Place to hang a jacket / 掛外套的地方 agrees; hang on in the gloss is understood with an object here, not the English instruction to wait."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "壁に上着を引っ掛ける場所があります naturally describes a place for hanging a jacket on a wall."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: かべに うわぎを ひっかける ばしょが あります。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Place to hang a jacket / 掛外套的地方 agrees; hang on in the gloss is understood with an object here, not the English instruction to wait."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Place to hang a jacket / 掛外套的地方 agrees; hang on in the gloss is understood with an object here, not the English instruction to wait."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful household actions; teach transitivity explicitly and do not conflate its other dictionary senses with this example.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BC%95%E3%81%A4%E6%8E%9B%E3%81%91%E3%82%8B-3216912",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "引っ掛ける is ichidan and transitive in the selected hanging/hooking sense; tricking and other extensions are not selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1169360",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "引っ掛ける is ichidan and transitive in the selected hanging/hooking sense; tricking and other extensions are not selected. 壁に上着を引っ掛ける場所があります naturally describes a place for hanging a jacket on a wall. Place to hang a jacket / 掛外套的地方 agrees; hang on in the gloss is understood with an object here, not the English instruction to wait. Useful household actions; teach transitivity explicitly and do not conflate its other dictionary senses with this example."
  },
  {
    "selectionId": "N4S005B004R118",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1170660",
      "sourceEntryId": "1170660",
      "japanese": "隠れる",
      "kana": "かくれる",
      "sourcePosEvidence": [
        "V2"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R118",
      "japanese": "隠れる",
      "kana": "かくれる",
      "controlledPos": "V2",
      "canonicalHeadword": "隠れる",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1170660",
      "sourceGloss": "to hide / to conceal oneself / to take cover / to disappear (behind) / to be hidden (by) / to be covered / to go out of sight / to live in seclusion / to retire (from the world) / to be unknown (e.g. of a talent) / to be undiscovered / to be hidden (e.g. of a meaning) / to pass away (of a person of high position)",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R118",
      "romaji": "kakureru",
      "baseForm": "隠れる",
      "canonicalHeadword": "隠れる",
      "meanings": {
        "en": "to hide; to take cover",
        "zh-TW": "躲藏；藏起來"
      },
      "reviewNote": "Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.",
      "coreExampleJapanese": "猫は机の下に隠れるのが好きです。",
      "coreExampleKana": "ねこは つくえの したに かくれるのが すきです。",
      "coreExampleTranslations": {
        "en": "The cat likes hiding under the desk.",
        "zh-TW": "貓喜歡躲在桌子底下。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "隠れる",
      "kana": "かくれる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001355",
        "japanese": "隠す",
        "kana": "かくす",
        "pos": "V1",
        "meanings": {
          "zh-TW": "隱藏；隱瞞",
          "en": "to hide; conceal"
        }
      }
    ],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "隠れる is ichidan and intransitive, describing going out of sight or concealing oneself."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kakureru matches かくれる under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve 隠れる / かくれる and source V2. The selected verb is ichidan (V2); lexical status and same-kana overlap are considered separately."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "隠れる is ichidan and intransitive, describing going out of sight or concealing oneself. Cat likes hiding / 貓喜歡躲 preserves the animate subject and location; the cat is not hiding another object."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "猫は机の下に隠れるのが好きです naturally describes the cat's preference for hiding under a desk."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: ねこは つくえの したに かくれるのが すきです。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Cat likes hiding / 貓喜歡躲 preserves the animate subject and location; the cat is not hiding another object."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Cat likes hiding / 貓喜歡躲 preserves the animate subject and location; the cat is not hiding another object."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful location/action vocabulary; contrast Master 隠す V001355 as transitive rather than rejecting a distinct verb as a duplicate.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%9A%A0%E3%82%8C%E3%82%8B-460944",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "隠れる is ichidan and intransitive, describing going out of sight or concealing oneself."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1170660",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "隠れる is ichidan and intransitive, describing going out of sight or concealing oneself. 猫は机の下に隠れるのが好きです naturally describes the cat's preference for hiding under a desk. Cat likes hiding / 貓喜歡躲 preserves the animate subject and location; the cat is not hiding another object. Useful location/action vocabulary; contrast Master 隠す V001355 as transitive rather than rejecting a distinct verb as a duplicate."
  },
  {
    "selectionId": "N4S005B004R120",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1180360",
      "sourceEntryId": "1180360",
      "japanese": "押し付ける",
      "kana": "おしつける",
      "sourcePosEvidence": [
        "V2"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R120",
      "japanese": "押し付ける",
      "kana": "おしつける",
      "controlledPos": "V2",
      "canonicalHeadword": "押し付ける",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1180360",
      "sourceGloss": "to press against / to push against / to force against / to foist on (task, responsibility) / to impose (one's will)",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R120",
      "romaji": "oshitsukeru",
      "baseForm": "押し付ける",
      "canonicalHeadword": "押し付ける",
      "meanings": {
        "en": "to press against; to impose on someone",
        "zh-TW": "壓住；強加於人"
      },
      "reviewNote": "Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.",
      "coreExampleJapanese": "自分の考えを人に押し付けるべきではありません。",
      "coreExampleKana": "じぶんの かんがえを ひとに おしつけるべきでは ありません。",
      "coreExampleTranslations": {
        "en": "You should not impose your ideas on others.",
        "zh-TW": "不應該把自己的想法強加於人。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "押し付ける",
      "kana": "おしつける",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "押し付ける is ichidan with physical pressing and figurative imposition senses; the idea-imposition sense is selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "oshitsukeru matches おしつける under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve 押し付ける / おしつける and source V2. The selected verb is ichidan (V2); lexical status and same-kana overlap are considered separately."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "押し付ける is ichidan with physical pressing and figurative imposition senses; the idea-imposition sense is selected. Should not impose your ideas on others / 不應把想法強加於人 preserves negative obligation and recipient."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "自分の考えを人に押し付けるべきではありません naturally marks imposed content with を and recipient with に."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: じぶんの かんがえを ひとに おしつけるべきでは ありません。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Should not impose your ideas on others / 不應把想法強加於人 preserves negative obligation and recipient."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Should not impose your ideas on others / 不應把想法強加於人 preserves negative obligation and recipient."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful interpersonal-boundary vocabulary; 自分 is rendered as generic your/自己的 through context, not as an asserted named person.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%8A%BC%E4%BB%98%E3%81%91%E3%82%8B-452406",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "押し付ける is ichidan with physical pressing and figurative imposition senses; the idea-imposition sense is selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1180360",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "押し付ける is ichidan with physical pressing and figurative imposition senses; the idea-imposition sense is selected. 自分の考えを人に押し付けるべきではありません naturally marks imposed content with を and recipient with に. Should not impose your ideas on others / 不應把想法強加於人 preserves negative obligation and recipient. Useful interpersonal-boundary vocabulary; 自分 is rendered as generic your/自己的 through context, not as an asserted named person."
  },
  {
    "selectionId": "N4S005B004R123",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1192910",
      "sourceEntryId": "1192910",
      "japanese": "果てる",
      "kana": "はてる",
      "sourcePosEvidence": [
        "V2"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R123",
      "japanese": "果てる",
      "kana": "はてる",
      "controlledPos": "V2",
      "canonicalHeadword": "果てる",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1192910",
      "sourceGloss": "to end / to be finished / to be exhausted / to die / to perish / to do utterly / to do completely",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R123",
      "romaji": "hateru",
      "baseForm": "果てる",
      "canonicalHeadword": "果てる",
      "meanings": {
        "en": "to come to an end; to be exhausted",
        "zh-TW": "終結；耗盡"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "旅が果てるまで歩き続けます。",
      "coreExampleKana": "たびが はてるまで あるきつづけます。",
      "coreExampleTranslations": {
        "en": "I will keep walking until the journey ends.",
        "zh-TW": "我會一直走到旅程結束。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "果てる",
      "kana": "はてる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "果てる is an ichidan verb for reaching an end, with death and completive suffix uses also attested."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hateru matches はてる under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve 果てる / はてる and source V2. The selected verb is ichidan (V2); lexical status and same-kana overlap are considered separately."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "果てる is an ichidan verb for reaching an end, with death and completive suffix uses also attested. Until the journey ends / 直到旅程結束 matches. Exhausted/耗盡 is a broader resource/completion sense, not simply the bodily tiredness of ばてる."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "旅が果てるまで歩き続けます is literary rather than everyday-neutral, but coherent for continuing until a journey ends."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: たびが はてるまで あるきつづけます。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Until the journey ends / 直到旅程結束 matches. Exhausted/耗盡 is a broader resource/completion sense, not simply the bodily tiredness of ばてる."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Until the journey ends / 直到旅程結束 matches. Exhausted/耗盡 is a broader resource/completion sense, not simply the bodily tiredness of ばてる."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful narrative/literary end-point vocabulary; retain register distinction rather than claiming universal interchangeability with 終わる.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%9E%9C%E3%81%A6%E3%82%8B-603146",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "果てる is an ichidan verb for reaching an end, with death and completive suffix uses also attested."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1192910",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "果てる is an ichidan verb for reaching an end, with death and completive suffix uses also attested. 旅が果てるまで歩き続けます is literary rather than everyday-neutral, but coherent for continuing until a journey ends. Until the journey ends / 直到旅程結束 matches. Exhausted/耗盡 is a broader resource/completion sense, not simply the bodily tiredness of ばてる. Useful narrative/literary end-point vocabulary; retain register distinction rather than claiming universal interchangeability with 終わる."
  },
  {
    "selectionId": "N4S005B004R126",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1151090",
      "sourceEntryId": "1151090",
      "japanese": "愛用",
      "kana": "あいよう",
      "sourcePosEvidence": [
        "V3"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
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
    "expectedDraft": {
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
    },
    "expectedCollision": {
      "headword": "愛用",
      "kana": "あいよう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_CORRECT",
    "issueCategory": "BILINGUAL_PRECISION",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "to use regularly with fondness; habitual use of a favorite item",
        "zh-TW": "愛用；經常使用"
      },
      "coreExampleTranslations": {
        "en": "I've been happily using this pen for years.",
        "zh-TW": "我多年來一直愛用這支筆。"
      }
    },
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
      }
    },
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
    "rationale": "愛用 is a noun/suru expression meaning regularly using something one likes, not merely generic repeated use. このペンを長年愛用しています naturally expresses longstanding favored use of this pen. Favorite use is awkward English and the example omits preference. Propose a natural fond-use gloss and an English sentence retaining both long use and liking; Chinese already preserves 愛用. Useful preferences and possessions; clarify the favored-use component instead of treating any frequent use as 愛用."
  },
  {
    "selectionId": "N4S005B004R129",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1254140",
      "sourceEntryId": "1254140",
      "japanese": "決する",
      "kana": "けっする",
      "sourcePosEvidence": [
        "V3"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R129",
      "japanese": "決する",
      "kana": "けっする",
      "controlledPos": "V3",
      "canonicalHeadword": "決する",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1254140",
      "sourceGloss": "to decide / to determine / to resolve / to be decided / to break and overflow (e.g. levee) / to collapse / to give way / to breach",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R129",
      "romaji": "kessuru",
      "baseForm": "決する",
      "canonicalHeadword": "決する",
      "meanings": {
        "en": "to decide; to settle",
        "zh-TW": "決定；裁決"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "勝負を決するのは最後の一手です。",
      "coreExampleKana": "しょうぶを けっするのは さいごの いってです。",
      "coreExampleTranslations": {
        "en": "The final move decides the match.",
        "zh-TW": "最後一招決定勝負。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "決する",
      "kana": "けっする",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000755",
        "japanese": "決める",
        "kana": "きめる",
        "pos": "V2",
        "meanings": {
          "zh-TW": "決定",
          "en": "decide"
        }
      }
    ],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "決する is a suru-family verb for deciding/settling a result; it can occur transitively or intransitively in different constructions."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kessuru matches けっする under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve 決する / けっする and source V3. The selected expression belongs to the suru family (V3); this report adds no conjugation logic."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "決する is a suru-family verb for deciding/settling a result; it can occur transitively or intransitively in different constructions. The final move decides the match / 最後一招決定勝負 agrees without requiring a specific board-game identity."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "勝負を決するのは最後の一手です naturally focuses the deciding final move."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: しょうぶを けっするのは さいごの いってです。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The final move decides the match / 最後一招決定勝負 agrees without requiring a specific board-game identity."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The final move decides the match / 最後一招決定勝負 agrees without requiring a specific board-game identity."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful somewhat formal outcome descriptions; compare 決める V000755 without collapsing distinct lexical forms.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%B1%BA%E3%81%99%E3%82%8B-490603",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "決する is a suru-family verb for deciding/settling a result; it can occur transitively or intransitively in different constructions."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1254140",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "決する is a suru-family verb for deciding/settling a result; it can occur transitively or intransitively in different constructions. 勝負を決するのは最後の一手です naturally focuses the deciding final move. The final move decides the match / 最後一招決定勝負 agrees without requiring a specific board-game identity. Useful somewhat formal outcome descriptions; compare 決める V000755 without collapsing distinct lexical forms."
  },
  {
    "selectionId": "N4S005B004R133",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1385350",
      "sourceEntryId": "1385350",
      "japanese": "接する",
      "kana": "せっする",
      "sourcePosEvidence": [
        "V3"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R133",
      "japanese": "接する",
      "kana": "せっする",
      "controlledPos": "V3",
      "canonicalHeadword": "接する",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1385350",
      "sourceGloss": "to touch / to come in contact with / to border on / to adjoin / to be adjacent / to be close / to receive (e.g. visitor) / to attend to / to serve / to take care of / to look after / to act towards / to deal with / to see / to receive (news) / to get / to hear / to encounter / to come across / to be tangent to / to make touch / to bring into contact with / to bring adjacent to / to bring close / to connect",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R133",
      "romaji": "sessuru",
      "baseForm": "接する",
      "canonicalHeadword": "接する",
      "meanings": {
        "en": "to interact with; to come into contact with",
        "zh-TW": "接觸；相處"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "人に接する時は礼儀が大切です。",
      "coreExampleKana": "ひとに せっする ときは れいぎが たいせつです。",
      "coreExampleTranslations": {
        "en": "Courtesy matters when interacting with people.",
        "zh-TW": "與人相處時禮貌很重要。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "接する",
      "kana": "せっする",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "接する is suru-family and includes responding/interacting with people, besides physical touching/bordering senses."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sessuru matches せっする under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve 接する / せっする and source V3. The selected expression belongs to the suru family (V3); this report adds no conjugation logic."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "接する is suru-family and includes responding/interacting with people, besides physical touching/bordering senses. Courtesy when interacting with people / 與人相處時禮貌重要 selects interpersonal conduct rather than literal physical contact."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "人に接する時は礼儀が大切です naturally uses に for people being interacted with and 時 for the situation."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: ひとに せっする ときは れいぎが たいせつです。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Courtesy when interacting with people / 與人相處時禮貌重要 selects interpersonal conduct rather than literal physical contact."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Courtesy when interacting with people / 與人相處時禮貌重要 selects interpersonal conduct rather than literal physical contact."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful interaction and conduct descriptions; selected sense and particle pattern matter more than a generic contact gloss.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%8E%A5%E3%81%99%E3%82%8B-548224",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "接する is suru-family and includes responding/interacting with people, besides physical touching/bordering senses."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1385350",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "接する is suru-family and includes responding/interacting with people, besides physical touching/bordering senses. 人に接する時は礼儀が大切です naturally uses に for people being interacted with and 時 for the situation. Courtesy when interacting with people / 與人相處時禮貌重要 selects interpersonal conduct rather than literal physical contact. Useful interaction and conduct descriptions; selected sense and particle pattern matter more than a generic contact gloss."
  },
  {
    "selectionId": "N4S005B004R136",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1405710",
      "sourceEntryId": "1405710",
      "japanese": "属する",
      "kana": "ぞくする",
      "sourcePosEvidence": [
        "V3"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R136",
      "japanese": "属する",
      "kana": "ぞくする",
      "controlledPos": "V3",
      "canonicalHeadword": "属する",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1405710",
      "sourceGloss": "to belong to / to come under / to be affiliated with / to be subject to",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R136",
      "romaji": "zokusuru",
      "baseForm": "属する",
      "canonicalHeadword": "属する",
      "meanings": {
        "en": "to belong to; to be affiliated with",
        "zh-TW": "屬於；隸屬"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "この島は日本に属する地域です。",
      "coreExampleKana": "この しまは にほんに ぞくする ちいきです。",
      "coreExampleTranslations": {
        "en": "This island is a region belonging to Japan.",
        "zh-TW": "這座島是屬於日本的地區。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "属する",
      "kana": "ぞくする",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "属する is suru-family for belonging/affiliation or inclusion; the territorial/group-membership sense is selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "zokusuru matches ぞくする under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve 属する / ぞくする and source V3. The selected expression belongs to the suru family (V3); this report adds no conjugation logic."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "属する is suru-family for belonging/affiliation or inclusion; the territorial/group-membership sense is selected. Both translations preserve the island belonging to Japan; no extra named place is introduced."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この島は日本に属する地域です is a grammatical generic island example, with no named territorial dispute asserted."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: この しまは にほんに ぞくする ちいきです。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve the island belonging to Japan; no extra named place is introduced."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Both translations preserve the island belonging to Japan; no extra named place is introduced."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful membership/classification vocabulary; explain belonging versus ownership and keep the example generic.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%B1%9E%E3%81%99%E3%82%8B-534198",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "属する is suru-family for belonging/affiliation or inclusion; the territorial/group-membership sense is selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1405710",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "属する is suru-family for belonging/affiliation or inclusion; the territorial/group-membership sense is selected. この島は日本に属する地域です is a grammatical generic island example, with no named territorial dispute asserted. Both translations preserve the island belonging to Japan; no extra named place is introduced. Useful membership/classification vocabulary; explain belonging versus ownership and keep the example generic."
  },
  {
    "selectionId": "N4S005B004R137",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1416230",
      "sourceEntryId": "1416230",
      "japanese": "達する",
      "kana": "たっする",
      "sourcePosEvidence": [
        "V3"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R137",
      "japanese": "達する",
      "kana": "たっする",
      "controlledPos": "V3",
      "canonicalHeadword": "達する",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1416230",
      "sourceGloss": "to reach / to get to / to arrive at",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R137",
      "romaji": "tassuru",
      "baseForm": "達する",
      "canonicalHeadword": "達する",
      "meanings": {
        "en": "to reach; to attain",
        "zh-TW": "達到；抵達"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "気温が三十度に達する日もあります。",
      "coreExampleKana": "きおんが さんじゅうどに たっする ひも あります。",
      "coreExampleTranslations": {
        "en": "On some days the temperature reaches thirty degrees.",
        "zh-TW": "有些日子氣溫會達到三十度。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "達する",
      "kana": "たっする",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "達する is suru-family for reaching a place, value or degree; the numerical-temperature sense is selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tassuru matches たっする under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve 達する / たっする and source V3. The selected expression belongs to the suru family (V3); this report adds no conjugation logic."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "達する is suru-family for reaching a place, value or degree; the numerical-temperature sense is selected. Temperature reaches thirty degrees / 氣溫達到三十度 preserves the numeric value and occasional occurrence."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "気温が三十度に達する日もあります naturally uses に for the attained value and 日も for some days."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: きおんが さんじゅうどに たっする ひも あります。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Temperature reaches thirty degrees / 氣溫達到三十度 preserves the numeric value and occasional occurrence."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Temperature reaches thirty degrees / 氣溫達到三十度 preserves the numeric value and occasional occurrence."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful quantities and thresholds; the example does not illustrate every destination or mastery sense.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%81%94%E3%81%99%E3%82%8B-561301",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "達する is suru-family for reaching a place, value or degree; the numerical-temperature sense is selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1416230",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "達する is suru-family for reaching a place, value or degree; the numerical-temperature sense is selected. 気温が三十度に達する日もあります naturally uses に for the attained value and 日も for some days. Temperature reaches thirty degrees / 氣溫達到三十度 preserves the numeric value and occasional occurrence. Useful quantities and thresholds; the example does not illustrate every destination or mastery sense."
  },
  {
    "selectionId": "N4S005B004R139",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1437340",
      "sourceEntryId": "1437340",
      "japanese": "適する",
      "kana": "てきする",
      "sourcePosEvidence": [
        "V3"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R139",
      "japanese": "適する",
      "kana": "てきする",
      "controlledPos": "V3",
      "canonicalHeadword": "適する",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1437340",
      "sourceGloss": "to fit / to suit",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R139",
      "romaji": "tekisuru",
      "baseForm": "適する",
      "canonicalHeadword": "適する",
      "meanings": {
        "en": "to be suitable for",
        "zh-TW": "適合"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "この土地は米作りに適する場所です。",
      "coreExampleKana": "この とちは こめづくりに てきする ばしょです。",
      "coreExampleTranslations": {
        "en": "This land is suitable for growing rice.",
        "zh-TW": "這片土地適合種稻米。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "適する",
      "kana": "てきする",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "適する is suru-family for fitting a purpose, condition or capability; land suitable for rice growing is selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tekisuru matches てきする under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve 適する / てきする and source V3. The selected expression belongs to the suru family (V3); this report adds no conjugation logic."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "適する is suru-family for fitting a purpose, condition or capability; land suitable for rice growing is selected. Suitable for growing rice / 適合種稻米 agrees in both locales."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "米作りに適する naturally uses に for the purpose; the surrounding 土地/場所 wording is grammatical though redundant."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: この とちは こめづくりに てきする ばしょです。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Suitable for growing rice / 適合種稻米 agrees in both locales."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Suitable for growing rice / 適合種稻米 agrees in both locales."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful suitability descriptions; distinguish purpose/condition fit from merely liking something.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%81%A9%E3%81%99%E3%82%8B-575388",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "適する is suru-family for fitting a purpose, condition or capability; land suitable for rice growing is selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1437340",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "適する is suru-family for fitting a purpose, condition or capability; land suitable for rice growing is selected. 米作りに適する naturally uses に for the purpose; the surrounding 土地/場所 wording is grammatical though redundant. Suitable for growing rice / 適合種稻米 agrees in both locales. Useful suitability descriptions; distinguish purpose/condition fit from merely liking something."
  },
  {
    "selectionId": "N4S005B004R142",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1477130",
      "sourceEntryId": "1477130",
      "japanese": "発する",
      "kana": "はっする",
      "sourcePosEvidence": [
        "V3"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R142",
      "japanese": "発する",
      "kana": "はっする",
      "controlledPos": "V3",
      "canonicalHeadword": "発する",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1477130",
      "sourceGloss": "to let out / to utter / to produce / to emit / to give forth / to discharge / to issue / to send / to give / to leave / to depart / to occur / to appear / to shoot (an arrow or bullet) / to fire",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R142",
      "romaji": "hassuru",
      "baseForm": "発する",
      "canonicalHeadword": "発する",
      "meanings": {
        "en": "to emit; to utter",
        "zh-TW": "發出；說出"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "機械が大きな音を発することがあります。",
      "coreExampleKana": "きかいが おおきな おとを はっすることが あります。",
      "coreExampleTranslations": {
        "en": "Machines sometimes emit loud noises.",
        "zh-TW": "機器有時會發出很大的聲音。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "発する",
      "kana": "はっする",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "発する is suru-family with emitting/uttering as selected transitive senses and other arising/departing senses outside this example."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hassuru matches はっする under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve 発する / はっする and source V3. The selected expression belongs to the suru family (V3); this report adds no conjugation logic."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "発する is suru-family with emitting/uttering as selected transitive senses and other arising/departing senses outside this example. Machines sometimes emit loud noises / 機器有時發出很大的聲音 agrees; singular/plural is a context choice not encoded in 機械 alone."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "機械が大きな音を発することがあります naturally marks the emitted sound with を."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: きかいが おおきな おとを はっすることが あります。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Machines sometimes emit loud noises / 機器有時發出很大的聲音 agrees; singular/plural is a context choice not encoded in 機械 alone."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Machines sometimes emit loud noises / 機器有時發出很大的聲音 agrees; singular/plural is a context choice not encoded in 機械 alone."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful physical emissions/reporting vocabulary; teach the selected argument pattern instead of generalizing all senses to transitive use.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%99%BA%E3%81%99%E3%82%8B-602687",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "発する is suru-family with emitting/uttering as selected transitive senses and other arising/departing senses outside this example."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1477130",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "発する is suru-family with emitting/uttering as selected transitive senses and other arising/departing senses outside this example. 機械が大きな音を発することがあります naturally marks the emitted sound with を. Machines sometimes emit loud noises / 機器有時發出很大的聲音 agrees; singular/plural is a context choice not encoded in 機械 alone. Useful physical emissions/reporting vocabulary; teach the selected argument pattern instead of generalizing all senses to transitive use."
  },
  {
    "selectionId": "N4S005B004R144",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1480080",
      "sourceEntryId": "1480080",
      "japanese": "反する",
      "kana": "はんする",
      "sourcePosEvidence": [
        "V3"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R144",
      "japanese": "反する",
      "kana": "はんする",
      "controlledPos": "V3",
      "canonicalHeadword": "反する",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1480080",
      "sourceGloss": "to be contrary (to) / to go against / to run counter (to) / to contradict / to be opposite (to) / to infringe / to violate / to transgress / to disobey (an order, teachings, etc.) / to defy / to rebel / to revolt",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R144",
      "romaji": "hansuru",
      "baseForm": "反する",
      "canonicalHeadword": "反する",
      "meanings": {
        "en": "to go against; to contradict",
        "zh-TW": "違反；背離"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "規則に反する行動はやめましょう。",
      "coreExampleKana": "きそくに はんする こうどうは やめましょう。",
      "coreExampleTranslations": {
        "en": "Let's avoid actions that violate the rules.",
        "zh-TW": "不要做違反規則的行為。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "反する",
      "kana": "はんする",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "反する is suru-family for contradicting or violating; the rules-violation sense is selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hansuru matches はんする under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve 反する / はんする and source V3. The selected expression belongs to the suru family (V3); this report adds no conjugation logic."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "反する is suru-family for contradicting or violating; the rules-violation sense is selected. Let's avoid violating actions / 不要做違反規則的行為 preserves the practical instruction; the Chinese softens the inclusive invitation slightly without changing the prohibition."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "規則に反する行動はやめましょう naturally uses に for the violated standard and a negative-action invitation."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: きそくに はんする こうどうは やめましょう。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Let's avoid violating actions / 不要做違反規則的行為 preserves the practical instruction; the Chinese softens the inclusive invitation slightly without changing the prohibition."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Let's avoid violating actions / 不要做違反規則的行為 preserves the practical instruction; the Chinese softens the inclusive invitation slightly without changing the prohibition."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful standards and expectations vocabulary; distinguish violation from simple physical reversal.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%8F%8D%E3%81%99%E3%82%8B-606693",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "反する is suru-family for contradicting or violating; the rules-violation sense is selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1480080",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "反する is suru-family for contradicting or violating; the rules-violation sense is selected. 規則に反する行動はやめましょう naturally uses に for the violated standard and a negative-action invitation. Let's avoid violating actions / 不要做違反規則的行為 preserves the practical instruction; the Chinese softens the inclusive invitation slightly without changing the prohibition. Useful standards and expectations vocabulary; distinguish violation from simple physical reversal."
  },
  {
    "selectionId": "N4S005B004R148",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1003450",
      "sourceEntryId": "1003450",
      "japanese": "きつい",
      "kana": "きつい",
      "sourcePosEvidence": [
        "A-i"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R148",
      "japanese": "きつい",
      "kana": "きつい",
      "controlledPos": "A-i",
      "canonicalHeadword": "きつい",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1003450",
      "sourceGloss": "tough / hard / severe / demanding / harsh / determined / strong-minded / forceful / formidable / fierce / strong (e.g. sunlight, alcohol) / intense / (too) tight / constricting / close / extreme / unusually strong",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R148",
      "romaji": "kitsui",
      "baseForm": "きつい",
      "canonicalHeadword": "きつい",
      "meanings": {
        "en": "tough; strenuous; tight",
        "zh-TW": "辛苦的；緊的"
      },
      "reviewNote": "Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.",
      "coreExampleJapanese": "この靴は少しきついです。",
      "coreExampleKana": "この くつは すこし きついです。",
      "coreExampleTranslations": {
        "en": "These shoes are a little tight.",
        "zh-TW": "這雙鞋有點緊。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "きつい",
      "kana": "きつい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "きつい is an i-adjective with tightness, severity and strenuousness senses; shoe fit is selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kitsui matches きつい under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve きつい / きつい and source A-i. The selected form is an i-adjective (A-i); marked kanji are retained as evidence, not silently normalized."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "きつい is an i-adjective with tightness, severity and strenuousness senses; shoe fit is selected. A little tight / 有點緊 aligns; tough/strenuous are broader senses outside this example."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この靴は少しきついです naturally describes slightly tight shoes."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: この くつは すこし きついです。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "A little tight / 有點緊 aligns; tough/strenuous are broader senses outside this example."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "A little tight / 有點緊 aligns; tough/strenuous are broader senses outside this example."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful fit and workload polysemy; avoid teaching every sense as an identical English adjective.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%8D%E3%81%A4%E3%81%84-241591",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "きつい is an i-adjective with tightness, severity and strenuousness senses; shoe fit is selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1003450",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "きつい is an i-adjective with tightness, severity and strenuousness senses; shoe fit is selected. この靴は少しきついです naturally describes slightly tight shoes. A little tight / 有點緊 aligns; tough/strenuous are broader senses outside this example. Useful fit and workload polysemy; avoid teaching every sense as an identical English adjective."
  },
  {
    "selectionId": "N4S005B004R149",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1003550",
      "sourceEntryId": "1003550",
      "japanese": "ぎこちない",
      "kana": "ぎこちない",
      "sourcePosEvidence": [
        "A-i"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R149",
      "japanese": "ぎこちない",
      "kana": "ぎこちない",
      "controlledPos": "A-i",
      "canonicalHeadword": "ぎこちない",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1003550",
      "sourceGloss": "awkward / clumsy / stiff / crude / unrefined / constrained",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R149",
      "romaji": "gikochinai",
      "baseForm": "ぎこちない",
      "canonicalHeadword": "ぎこちない",
      "meanings": {
        "en": "awkward; stiff; unnatural",
        "zh-TW": "生硬的；不自然的"
      },
      "reviewNote": "Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.",
      "coreExampleJapanese": "初めての会話はぎこちないものでした。",
      "coreExampleKana": "はじめての かいわは ぎこちないものでした。",
      "coreExampleTranslations": {
        "en": "Our first conversation was awkward.",
        "zh-TW": "我們第一次交談有點生硬。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "ぎこちない",
      "kana": "ぎこちない",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "ぎこちない is an i-adjective for movements/speech lacking smoothness; conversational awkwardness is selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "gikochinai matches ぎこちない under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve ぎこちない / ぎこちない and source A-i. The selected form is an i-adjective (A-i); marked kanji are retained as evidence, not silently normalized."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "ぎこちない is an i-adjective for movements/speech lacking smoothness; conversational awkwardness is selected. Our first conversation / 我們第一次交談 supplies shared-participant context, while awkward / 生硬 preserves the selected quality."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "初めての会話はぎこちないものでした is a natural past assessment of a first conversation."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: はじめての かいわは ぎこちないものでした。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Our first conversation / 我們第一次交談 supplies shared-participant context, while awkward / 生硬 preserves the selected quality."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Our first conversation / 我們第一次交談 supplies shared-participant context, while awkward / 生硬 preserves the selected quality."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful communication descriptions; ours is contextual rather than an explicit possessive in the Japanese.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%8E%E3%81%93%E3%81%A1%E3%81%AA%E3%81%84-240259",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "ぎこちない is an i-adjective for movements/speech lacking smoothness; conversational awkwardness is selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1003550",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "ぎこちない is an i-adjective for movements/speech lacking smoothness; conversational awkwardness is selected. 初めての会話はぎこちないものでした is a natural past assessment of a first conversation. Our first conversation / 我們第一次交談 supplies shared-participant context, while awkward / 生硬 preserves the selected quality. Useful communication descriptions; ours is contextual rather than an explicit possessive in the Japanese."
  },
  {
    "selectionId": "N4S005B004R150",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1003730",
      "sourceEntryId": "1003730",
      "japanese": "擽ったい",
      "kana": "くすぐったい",
      "sourcePosEvidence": [
        "A-i"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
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
    "expectedDraft": {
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
    },
    "expectedCollision": {
      "headword": "擽ったい",
      "kana": "くすぐったい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_CORRECT",
    "issueCategory": "BILINGUAL_PRECISION",
    "confidence": "MEDIUM",
    "proposedChanges": {
      "meanings": {
        "en": "ticklish",
        "zh-TW": "怕癢的；受搔弄時感到癢的"
      }
    },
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
      }
    },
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
    "rationale": "擽ったい/くすぐったい is an attested ticklish-sensation adjective, with a separate flattered/embarrassed sense not selected. 足の裏が擽ったいです naturally refers to the soles being ticklish; the rare kanji remains source evidence. The English and example Chinese describe ticklishness. Generic 發癢 can suggest ordinary itching; propose a Chinese gloss that explicitly links the sensation to tickling. Useful sensation vocabulary; distinguish ticklish response from unqualified itchy skin and do not infer a medical condition."
  },
  {
    "selectionId": "N4S005B004R152",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1005550",
      "sourceEntryId": "1005550",
      "japanese": "執拗い",
      "kana": "しつこい",
      "sourcePosEvidence": [
        "A-i"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R152",
      "japanese": "執拗い",
      "kana": "しつこい",
      "controlledPos": "A-i",
      "canonicalHeadword": "執拗い",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1005550",
      "sourceGloss": "insistent / obstinate / persistent / tenacious / too rich (taste, etc.) / fatty / heavy / greasy",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R152",
      "romaji": "shitsukoi",
      "baseForm": "執拗い",
      "canonicalHeadword": "執拗い",
      "meanings": {
        "en": "persistent; insistent; annoying",
        "zh-TW": "糾纏不休的；煩人的"
      },
      "reviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
      "coreExampleJapanese": "その質問は執拗いです。",
      "coreExampleKana": "その しつもんは しつこいです。",
      "coreExampleTranslations": {
        "en": "That question is annoyingly persistent.",
        "zh-TW": "那個問題問得太糾纏不休了。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "執拗い",
      "kana": "しつこい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "ORTHOGRAPHY_AND_EXAMPLE_EVIDENCE_GAP",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "SOURCE_AND_KANA_DICTIONARY_ONLY",
        "rationale": "The cited しつこい entry supports persistent/annoying senses, but does not independently attest the exact source spelling 執拗い. Preserve that spelling pending evidence."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "shitsukoi matches しつこい under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "SOURCE_AND_PARTIAL_DICTIONARY_EVIDENCE",
        "rationale": "Preserve 執拗い / しつこい and source A-i. The kana dictionary headword does not establish the exact source kanji spelling."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "The cited しつこい entry supports persistent/annoying senses, but does not independently attest the exact source spelling 執拗い. Preserve that spelling pending evidence. The current English and Chinese awkwardly assign persistence to a single question. Defer exact replacement wording until a repeated-questioning context and complete bilingual example are reviewed."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "その質問は執拗いです is interpretable as repeated/annoying questioning; a clearer ordinary example and the marked orthography need review."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: その しつもんは しつこいです。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The current English and Chinese awkwardly assign persistence to a single question. Defer exact replacement wording until a repeated-questioning context and complete bilingual example are reviewed."
      },
      "traditionalChinese": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The current English and Chinese awkwardly assign persistence to a single question. Defer exact replacement wording until a repeated-questioning context and complete bilingual example are reviewed."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Resolve exact orthographic attestation and presentation choice before endorsing the written form; do not silently replace the source with kana or label the source unattested solely from one dictionary.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%97%E3%81%A4%E3%81%93%E3%81%84-521284",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The cited しつこい entry supports persistent/annoying senses, but does not independently attest the exact source spelling 執拗い. Preserve that spelling pending evidence."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1005550",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [
      "Obtain evidence for exact 執拗い/しつこい spelling and decide whether the draft should present kana while preserving source identity.",
      "Author and review a natural repeated-questioning example with complete kana and both translations before proposing an exact content replacement."
    ],
    "rationale": "The cited しつこい entry supports persistent/annoying senses, but does not independently attest the exact source spelling 執拗い. Preserve that spelling pending evidence. その質問は執拗いです is interpretable as repeated/annoying questioning; a clearer ordinary example and the marked orthography need review. The current English and Chinese awkwardly assign persistence to a single question. Defer exact replacement wording until a repeated-questioning context and complete bilingual example are reviewed. Resolve exact orthographic attestation and presentation choice before endorsing the written form; do not silently replace the source with kana or label the source unattested solely from one dictionary."
  },
  {
    "selectionId": "N4S005B004R153",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1005800",
      "sourceEntryId": "1005800",
      "japanese": "しんどい",
      "kana": "しんどい",
      "sourcePosEvidence": [
        "A-i"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R153",
      "japanese": "しんどい",
      "kana": "しんどい",
      "controlledPos": "A-i",
      "canonicalHeadword": "しんどい",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1005800",
      "sourceGloss": "tired / frazzled / tiresome / tiring / draining / bothersome / worrisome",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R153",
      "romaji": "shindoi",
      "baseForm": "しんどい",
      "canonicalHeadword": "しんどい",
      "meanings": {
        "en": "exhausting; tiring",
        "zh-TW": "疲累的；吃力的"
      },
      "reviewNote": "Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.",
      "coreExampleJapanese": "今日は仕事がしんどいです。",
      "coreExampleKana": "きょうは しごとが しんどいです。",
      "coreExampleTranslations": {
        "en": "Work is exhausting today.",
        "zh-TW": "今天工作很累。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "しんどい",
      "kana": "しんどい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "しんどい is an i-adjective for feeling very tired or finding something burdensome; the exhausting-work sense is selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "shindoi matches しんどい under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve しんどい / しんどい and source A-i. The selected form is an i-adjective (A-i); marked kanji are retained as evidence, not silently normalized."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "しんどい is an i-adjective for feeling very tired or finding something burdensome; the exhausting-work sense is selected. Work is exhausting today / 今天工作很累 agrees; it does not state a diagnosis or a fixed permanent inability."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "今日は仕事がしんどいです naturally describes demanding work today."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: きょうは しごとが しんどいです。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Work is exhausting today / 今天工作很累 agrees; it does not state a diagnosis or a fixed permanent inability."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Work is exhausting today / 今天工作很累 agrees; it does not state a diagnosis or a fixed permanent inability."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful colloquial effort/fatigue vocabulary; avoid an unsupported claim that its use is exclusively regional.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%97%E3%82%93%E3%81%A9%E3%81%84-299498",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "しんどい is an i-adjective for feeling very tired or finding something burdensome; the exhausting-work sense is selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1005800",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "しんどい is an i-adjective for feeling very tired or finding something burdensome; the exhausting-work sense is selected. 今日は仕事がしんどいです naturally describes demanding work today. Work is exhausting today / 今天工作很累 agrees; it does not state a diagnosis or a fixed permanent inability. Useful colloquial effort/fatigue vocabulary; avoid an unsupported claim that its use is exclusively regional."
  },
  {
    "selectionId": "N4S005B004R154",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1006740",
      "sourceEntryId": "1006740",
      "japanese": "そそっかしい",
      "kana": "そそっかしい",
      "sourcePosEvidence": [
        "A-i"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R154",
      "japanese": "そそっかしい",
      "kana": "そそっかしい",
      "controlledPos": "A-i",
      "canonicalHeadword": "そそっかしい",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1006740",
      "sourceGloss": "careless / thoughtless / hasty / rash",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R154",
      "romaji": "sosokkashii",
      "baseForm": "そそっかしい",
      "canonicalHeadword": "そそっかしい",
      "meanings": {
        "en": "careless; hasty",
        "zh-TW": "粗心的；冒失的"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "彼はそそっかしいところがあります。",
      "coreExampleKana": "かれは そそっかしい ところが あります。",
      "coreExampleTranslations": {
        "en": "He can be rather careless.",
        "zh-TW": "他有時相當粗心。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "そそっかしい",
      "kana": "そそっかしい",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "AI_RECOMMEND_ACCEPT",
    "issueCategory": "NO_MATERIAL_CONTENT_ISSUE_FOUND",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "そそっかしい is an i-adjective for hasty, inattentive behavior prone to mistakes."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sosokkashii matches そそっかしい under the existing plain Latin long-vowel convention; this is an AI comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Preserve そそっかしい / そそっかしい and source A-i. The selected form is an i-adjective (A-i); marked kanji are retained as evidence, not silently normalized."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "そそっかしい is an i-adjective for hasty, inattentive behavior prone to mistakes. He can be rather careless / 他有時相當粗心 preserves a nonabsolute behavioral tendency."
      },
      "japaneseExample": {
        "finding": "SUPPORTED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼はそそっかしいところがあります naturally describes a careless side/tendency rather than an absolute identity."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete example reading considered: かれは そそっかしい ところが あります。 Particles, contracted consonants and inflected readings align; spacing is pedagogical."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "He can be rather careless / 他有時相當粗心 preserves a nonabsolute behavioral tendency."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "He can be rather careless / 他有時相當粗心 preserves a nonabsolute behavioral tendency."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful personality/behavior descriptions; teach the evaluative tone and distinguish haste from speed alone.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%9D%E3%81%9D%E3%81%A4%E3%81%8B%E3%81%97%E3%81%84-3213428",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "そそっかしい is an i-adjective for hasty, inattentive behavior prone to mistakes."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1006740",
        "method": "Exact live retained-selection identity/POS/gloss snapshot; selection is not independent editorial approval or assigned JLPT membership."
      }
    ],
    "remainingEvidence": [],
    "rationale": "そそっかしい is an i-adjective for hasty, inattentive behavior prone to mistakes. 彼はそそっかしいところがあります naturally describes a careless side/tendency rather than an absolute identity. He can be rather careless / 他有時相當粗心 preserves a nonabsolute behavioral tendency. Useful personality/behavior descriptions; teach the evaluative tone and distinguish haste from speed alone."
  }
];
