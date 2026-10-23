'use strict';
// Authored batch-4 AI assessments; raw discovery POS and all pending editorial states are preserved.
module.exports = [
  {
    "selectionId": "N4S005B004R155",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1007500",
      "sourceEntryId": "1007500",
      "japanese": "だらし無い",
      "kana": "だらしない",
      "sourcePosEvidence": [
        "A-i"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R155",
      "japanese": "だらし無い",
      "kana": "だらしない",
      "controlledPos": "A-i",
      "canonicalHeadword": "だらし無い",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1007500",
      "sourceGloss": "slovenly (appearance, work, etc.) / sloppy / untidy / undisciplined / careless / loose / slack / weak / feeble / weak-willed / cowardly / gutless",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R155",
      "romaji": "darashinai",
      "baseForm": "だらし無い",
      "canonicalHeadword": "だらし無い",
      "meanings": {
        "en": "sloppy; untidy",
        "zh-TW": "邋遢的；散漫的"
      },
      "reviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
      "coreExampleJapanese": "彼の部屋はだらし無いです。",
      "coreExampleKana": "かれの へやは だらしないです。",
      "coreExampleTranslations": {
        "en": "His room is untidy.",
        "zh-TW": "他的房間很凌亂。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "だらし無い",
      "kana": "だらしない",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "ORTHOGRAPHY_PRESENTATION_EVIDENCE_GAP",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "SOURCE_AND_KANA_DICTIONARY_ONLY",
        "rationale": "The inspected だらしない entry supports untidiness, lack of discipline and weakness, but does not independently display exact source だらし無い."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "darashinai matches だらしない under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "The inspected だらしない entry supports untidiness, lack of discipline and weakness, but does not independently display exact source だらし無い. Preserve source bucket A-i; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "The inspected だらしない entry supports untidiness, lack of discipline and weakness, but does not independently display exact source だらし無い. Sloppy/untidy and 邋遢/散漫 support the intended disordered state; both room translations agree with that intent."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼の部屋はだらし無いです is interpretable as an untidy room, but person/appearance collocations are clearer teaching examples; defer the example and written presentation rather than assert the source spelling invalid."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: かれの へやは だらしないです。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Sloppy/untidy and 邋遢/散漫 support the intended disordered state; both room translations agree with that intent."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Sloppy/untidy and 邋遢/散漫 support the intended disordered state; both room translations agree with that intent."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful behavior/appearance vocabulary; resolve exact written-form evidence and example collocation before endorsing the draft.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%A0%E3%82%89%E3%81%97%E3%81%AA%E3%81%84-322655",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected だらしない entry supports untidiness, lack of discipline and weakness, but does not independently display exact source だらし無い."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1007500",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [
      "Resolve exact source written-form attestation/presentation without treating a kana-only dictionary headword as proof of invalidity.",
      "Review person/appearance versus room collocation and a complete bilingual example before proposing an exact replacement."
    ],
    "rationale": "The inspected だらしない entry supports untidiness, lack of discipline and weakness, but does not independently display exact source だらし無い. 彼の部屋はだらし無いです is interpretable as an untidy room, but person/appearance collocations are clearer teaching examples; defer the example and written presentation rather than assert the source spelling invalid. Sloppy/untidy and 邋遢/散漫 support the intended disordered state; both room translations agree with that intent. Useful behavior/appearance vocabulary; resolve exact written-form evidence and example collocation before endorsing the draft."
  },
  {
    "selectionId": "N4S005B004R156",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1007520",
      "sourceEntryId": "1007520",
      "japanese": "怠い",
      "kana": "だるい",
      "sourcePosEvidence": [
        "A-i"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R156",
      "japanese": "怠い",
      "kana": "だるい",
      "controlledPos": "A-i",
      "canonicalHeadword": "怠い",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1007520",
      "sourceGloss": "sluggish / languid / listless / heavy (heart, legs, etc.) / dull / bothersome / tiresome / pain-in-the-ass",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R156",
      "romaji": "darui",
      "baseForm": "怠い",
      "canonicalHeadword": "怠い",
      "meanings": {
        "en": "sluggish; weary",
        "zh-TW": "倦怠的；無精打采的"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "今日は体が怠いです。",
      "coreExampleKana": "きょうは からだが だるいです。",
      "coreExampleTranslations": {
        "en": "My body feels sluggish today.",
        "zh-TW": "今天身體覺得很倦怠。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "怠い",
      "kana": "だるい",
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
        "rationale": "怠い/だるい is an attested i-adjective for fatigue or reluctance to move the body; older loose/slow senses are not selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "darui matches だるい under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "怠い/だるい is an attested i-adjective for fatigue or reluctance to move the body; older loose/slow senses are not selected. Preserve source bucket A-i; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "怠い/だるい is an attested i-adjective for fatigue or reluctance to move the body; older loose/slow senses are not selected. Sluggish/weary and 倦怠/無精打采 align with the selected physical sensation; both example translations preserve today without diagnosing illness."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "今日は体が怠いです naturally describes the body feeling weary today."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: きょうは からだが だるいです。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Sluggish/weary and 倦怠/無精打采 align with the selected physical sensation; both example translations preserve today without diagnosing illness."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Sluggish/weary and 倦怠/無精打采 align with the selected physical sensation; both example translations preserve today without diagnosing illness."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful bodily-condition vocabulary; distinguish feeling weary from a moral claim that someone is lazy.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%80%A0%E3%81%84-563322",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "怠い/だるい is an attested i-adjective for fatigue or reluctance to move the body; older loose/slow senses are not selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1007520",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "怠い/だるい is an attested i-adjective for fatigue or reluctance to move the body; older loose/slow senses are not selected. 今日は体が怠いです naturally describes the body feeling weary today. Sluggish/weary and 倦怠/無精打采 align with the selected physical sensation; both example translations preserve today without diagnosing illness. Useful bodily-condition vocabulary; distinguish feeling weary from a moral claim that someone is lazy."
  },
  {
    "selectionId": "N4S005B004R161",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1008370",
      "sourceEntryId": "1008370",
      "japanese": "でかい",
      "kana": "でかい",
      "sourcePosEvidence": [
        "A-i"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R161",
      "japanese": "でかい",
      "kana": "でかい",
      "controlledPos": "A-i",
      "canonicalHeadword": "でかい",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1008370",
      "sourceGloss": "huge / big / enormous",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R161",
      "romaji": "dekai",
      "baseForm": "でかい",
      "canonicalHeadword": "でかい",
      "meanings": {
        "en": "huge; big (informal)",
        "zh-TW": "巨大的；很大（口語）"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "あの犬は本当にでかいです。",
      "coreExampleKana": "あの いぬは ほんとうに でかいです。",
      "coreExampleTranslations": {
        "en": "That dog is really huge.",
        "zh-TW": "那隻狗真的很大。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "でかい",
      "kana": "でかい",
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
        "rationale": "でかい is an attested i-adjective for large or striking size; the example selects physical size."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "dekai matches でかい under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "でかい is an attested i-adjective for large or striking size; the example selects physical size. Preserve source bucket A-i; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "でかい is an attested i-adjective for large or striking size; the example selects physical size. Huge/big and 巨大/很大 agree; both translations preserve 本当に as really/真的."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "あの犬は本当にでかいです naturally describes a really big dog; informal lexical choice can occur with polite です."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: あの いぬは ほんとうに でかいです。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Huge/big and 巨大/很大 agree; both translations preserve 本当に as really/真的."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Huge/big and 巨大/很大 agree; both translations preserve 本当に as really/真的."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful colloquial size vocabulary; informal does not imply suitable in every formal situation or interchangeable with neutral 大きい in tone.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%A7%E3%81%8B%E3%81%84-333805",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "でかい is an attested i-adjective for large or striking size; the example selects physical size."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1008370",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "でかい is an attested i-adjective for large or striking size; the example selects physical size. あの犬は本当にでかいです naturally describes a really big dog; informal lexical choice can occur with polite です. Huge/big and 巨大/很大 agree; both translations preserve 本当に as really/真的. Useful colloquial size vocabulary; informal does not imply suitable in every formal situation or interchangeable with neutral 大きい in tone."
  },
  {
    "selectionId": "N4S005B004R163",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1008790",
      "sourceEntryId": "1008790",
      "japanese": "とんでも無い",
      "kana": "とんでもない",
      "sourcePosEvidence": [
        "A-i"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R163",
      "japanese": "とんでも無い",
      "kana": "とんでもない",
      "controlledPos": "A-i",
      "canonicalHeadword": "とんでも無い",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1008790",
      "sourceGloss": "unthinkable / unexpected / absurd / outrageous / preposterous / terrible / absolutely not! / far from it! / impossible! / preposterous! / what a thing to say! / no way! / (it was) no bother at all / not at all / don't mention it",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R163",
      "romaji": "tondemonai",
      "baseForm": "とんでも無い",
      "canonicalHeadword": "とんでも無い",
      "meanings": {
        "en": "outrageous; unthinkable",
        "zh-TW": "荒唐的；意想不到的"
      },
      "reviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
      "coreExampleJapanese": "それはとんでも無い話です。",
      "coreExampleKana": "それは とんでもない はなしです。",
      "coreExampleTranslations": {
        "en": "That is an outrageous story.",
        "zh-TW": "那是很荒唐的說法。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "とんでも無い",
      "kana": "とんでもない",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [],
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "ORTHOGRAPHY_PRESENTATION_EVIDENCE_GAP",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "SOURCE_AND_KANA_DICTIONARY_ONLY",
        "rationale": "The inspected とんでもない entry supports unexpected and outrageous senses, but does not independently establish exact source とんでも無い."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tondemonai matches とんでもない under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "The inspected とんでもない entry supports unexpected and outrageous senses, but does not independently establish exact source とんでも無い. Preserve source bucket A-i; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "The inspected とんでもない entry supports unexpected and outrageous senses, but does not independently establish exact source とんでも無い. Outrageous/unthinkable and 荒唐/意想不到 cover dictionary senses; the example English story and Chinese 說法 choose slightly different but compatible readings of 話."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "それはとんでも無い話です naturally selects an outrageous account/claim by AI usage judgment; written presentation remains unresolved."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: それは とんでもない はなしです。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Outrageous/unthinkable and 荒唐/意想不到 cover dictionary senses; the example English story and Chinese 說法 choose slightly different but compatible readings of 話."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Outrageous/unthinkable and 荒唐/意想不到 cover dictionary senses; the example English story and Chinese 說法 choose slightly different but compatible readings of 話."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful evaluation and strong denial; defer exact orthography, and do not generalize this example to every polite-response use.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%A8%E3%82%93%E3%81%A7%E3%82%82%E3%81%AA%E3%81%84-344924",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected とんでもない entry supports unexpected and outrageous senses, but does not independently establish exact source とんでも無い."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1008790",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [
      "Resolve exact source written-form attestation/presentation without treating a kana-only dictionary headword as proof of invalidity."
    ],
    "rationale": "The inspected とんでもない entry supports unexpected and outrageous senses, but does not independently establish exact source とんでも無い. それはとんでも無い話です naturally selects an outrageous account/claim by AI usage judgment; written presentation remains unresolved. Outrageous/unthinkable and 荒唐/意想不到 cover dictionary senses; the example English story and Chinese 說法 choose slightly different but compatible readings of 話. Useful evaluation and strong denial; defer exact orthography, and do not generalize this example to every polite-response use."
  },
  {
    "selectionId": "N4S005B004R165",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1012840",
      "sourceEntryId": "1012840",
      "japanese": "やばい",
      "kana": "やばい",
      "sourcePosEvidence": [
        "A-i"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R165",
      "japanese": "やばい",
      "kana": "やばい",
      "controlledPos": "A-i",
      "canonicalHeadword": "やばい",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1012840",
      "sourceGloss": "dangerous / risky / awful / terrible / crap / terrific / amazing / cool / crazy / insane / not normal / unhinged / extreme",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R165",
      "romaji": "yabai",
      "baseForm": "やばい",
      "canonicalHeadword": "やばい",
      "meanings": {
        "en": "risky; dangerous (informal)",
        "zh-TW": "危險的；不妙的（口語）"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "この道は夜になるとやばいです。",
      "coreExampleKana": "この みちは よるに なると やばいです。",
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
      "headword": "やばい",
      "kana": "やばい",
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
        "rationale": "やばい is an i-adjective for an anticipated dangerous or unfavorable situation; the dictionary also records positive youth usage, which is not selected here."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yabai matches やばい under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "やばい is an i-adjective for an anticipated dangerous or unfavorable situation; the dictionary also records positive youth usage, which is not selected here. Preserve source bucket A-i; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "やばい is an i-adjective for an anticipated dangerous or unfavorable situation; the dictionary also records positive youth usage, which is not selected here. Risky/dangerous and 危險/不妙 select the negative sense; both translations preserve nighttime without claiming a measured safety assessment of an actual named road."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この道は夜になるとやばいです naturally presents the road as risky when night comes."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: この みちは よるに なると やばいです。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Risky/dangerous and 危險/不妙 select the negative sense; both translations preserve nighttime without claiming a measured safety assessment of an actual named road."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Risky/dangerous and 危險/不妙 select the negative sense; both translations preserve nighttime without claiming a measured safety assessment of an actual named road."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful informal risk evaluations; positive slang is context-dependent, not an automatic interpretation of this example.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%82%84%E3%81%B0%E3%81%84-400880",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "やばい is an i-adjective for an anticipated dangerous or unfavorable situation; the dictionary also records positive youth usage, which is not selected here."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1012840",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "やばい is an i-adjective for an anticipated dangerous or unfavorable situation; the dictionary also records positive youth usage, which is not selected here. この道は夜になるとやばいです naturally presents the road as risky when night comes. Risky/dangerous and 危險/不妙 select the negative sense; both translations preserve nighttime without claiming a measured safety assessment of an actual named road. Useful informal risk evaluations; positive slang is context-dependent, not an automatic interpretation of this example."
  },
  {
    "selectionId": "N4S005B004R166",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1000220",
      "sourceEntryId": "1000220",
      "japanese": "明白",
      "kana": "めいはく",
      "sourcePosEvidence": [
        "A-na"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R166",
      "japanese": "明白",
      "kana": "めいはく",
      "controlledPos": "A-na",
      "canonicalHeadword": "明白",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1000220",
      "sourceGloss": "obvious / clear / plain / evident / apparent / explicit / overt",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R166",
      "romaji": "meihaku",
      "baseForm": "明白",
      "canonicalHeadword": "明白",
      "meanings": {
        "en": "clear; obvious",
        "zh-TW": "明白的；顯而易見的"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "理由は明白です。",
      "coreExampleKana": "りゆうは めいはくです。",
      "coreExampleTranslations": {
        "en": "The reason is obvious.",
        "zh-TW": "理由很明顯。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "明白",
      "kana": "めいはく",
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
        "rationale": "明白/めいはく is dictionary-attested as noun/na-adjectival for being clear beyond doubt."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "meihaku matches めいはく under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "明白/めいはく is dictionary-attested as noun/na-adjectival for being clear beyond doubt. Preserve source bucket A-na; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "明白/めいはく is dictionary-attested as noun/na-adjectival for being clear beyond doubt. Clear/obvious and 明白/顯而易見 agree; both example translations identify an obvious reason."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "理由は明白です is a natural nominal/na-adjectival predicate; no i-adjective ending is inferred."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: りゆうは めいはくです。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Clear/obvious and 明白/顯而易見 agree; both example translations identify an obvious reason."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Clear/obvious and 明白/顯而易見 agree; both example translations identify an obvious reason."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful somewhat formal reasoning vocabulary; preserve めいはく despite the older めいばく alternative.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%98%8E%E7%99%BD-643162",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "明白/めいはく is dictionary-attested as noun/na-adjectival for being clear beyond doubt."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1000220",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "明白/めいはく is dictionary-attested as noun/na-adjectival for being clear beyond doubt. 理由は明白です is a natural nominal/na-adjectival predicate; no i-adjective ending is inferred. Clear/obvious and 明白/顯而易見 agree; both example translations identify an obvious reason. Useful somewhat formal reasoning vocabulary; preserve めいはく despite the older めいばく alternative."
  },
  {
    "selectionId": "N4S005B004R167",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1000510",
      "sourceEntryId": "1000510",
      "japanese": "あやふや",
      "kana": "あやふや",
      "sourcePosEvidence": [
        "A-na"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R167",
      "japanese": "あやふや",
      "kana": "あやふや",
      "controlledPos": "A-na",
      "canonicalHeadword": "あやふや",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1000510",
      "sourceGloss": "uncertain / indefinite / vague / ambiguous / equivocal / dubious / doubtful / non-committal",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R167",
      "romaji": "ayafuya",
      "baseForm": "あやふや",
      "canonicalHeadword": "あやふや",
      "meanings": {
        "en": "vague; uncertain",
        "zh-TW": "模糊不清的；不確定的"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "説明があやふやで困りました。",
      "coreExampleKana": "せつめいが あやふやで こまりました。",
      "coreExampleTranslations": {
        "en": "The explanation was vague and caused trouble.",
        "zh-TW": "說明含糊不清，讓人很困擾。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "あやふや",
      "kana": "あやふや",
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
        "rationale": "あやふや is na-adjectival for uncertainty, vagueness or unreliability, rather than the literal optical blur of ぼやける."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ayafuya matches あやふや under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "あやふや is na-adjectival for uncertainty, vagueness or unreliability, rather than the literal optical blur of ぼやける. Preserve source bucket A-na; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "あやふや is na-adjectival for uncertainty, vagueness or unreliability, rather than the literal optical blur of ぼやける. Vague/uncertain and 模糊不清/不確定 match; caused trouble / 讓人困擾 renders the Japanese difficulty without assigning a named experiencer."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "説明があやふやで困りました naturally links a vague explanation to ensuing difficulty using で."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: せつめいが あやふやで こまりました。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Vague/uncertain and 模糊不清/不確定 match; caused trouble / 讓人困擾 renders the Japanese difficulty without assigning a named experiencer."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Vague/uncertain and 模糊不清/不確定 match; caused trouble / 讓人困擾 renders the Japanese difficulty without assigning a named experiencer."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful explanation/certainty vocabulary; distinguish uncertain information from physical fuzziness.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%82%E3%82%84%E3%81%B5%E3%82%84-427646",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "あやふや is na-adjectival for uncertainty, vagueness or unreliability, rather than the literal optical blur of ぼやける."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1000510",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "あやふや is na-adjectival for uncertainty, vagueness or unreliability, rather than the literal optical blur of ぼやける. 説明があやふやで困りました naturally links a vague explanation to ensuing difficulty using で. Vague/uncertain and 模糊不清/不確定 match; caused trouble / 讓人困擾 renders the Japanese difficulty without assigning a named experiencer. Useful explanation/certainty vocabulary; distinguish uncertain information from physical fuzziness."
  },
  {
    "selectionId": "N4S005B004R172",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1007170",
      "sourceEntryId": "1007170",
      "japanese": "ぞんざい",
      "kana": "ぞんざい",
      "sourcePosEvidence": [
        "A-na"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R172",
      "japanese": "ぞんざい",
      "kana": "ぞんざい",
      "controlledPos": "A-na",
      "canonicalHeadword": "ぞんざい",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1007170",
      "sourceGloss": "rough / careless / slovenly / slipshod / rude / impolite",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R172",
      "romaji": "zonzai",
      "baseForm": "ぞんざい",
      "canonicalHeadword": "ぞんざい",
      "meanings": {
        "en": "rude; careless",
        "zh-TW": "粗魯的；草率的"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "ぞんざいな言葉遣いは避けましょう。",
      "coreExampleKana": "ぞんざいな ことばづかいは さけましょう。",
      "coreExampleTranslations": {
        "en": "Let's avoid rude language.",
        "zh-TW": "應避免粗魯的措辭。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "ぞんざい",
      "kana": "ぞんざい",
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
        "rationale": "ぞんざい is na-adjectival for careless treatment or rude behavior; speech manners are selected."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "zonzai matches ぞんざい under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "ぞんざい is na-adjectival for careless treatment or rude behavior; speech manners are selected. Preserve source bucket A-na; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "ぞんざい is na-adjectival for careless treatment or rude behavior; speech manners are selected. Rude language and 粗魯的措辭 preserve the speech sense; Chinese 應避免 is a mild impersonal rendering of the inclusive invitation."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "ぞんざいな言葉遣いは避けましょう naturally uses な before 言葉遣い and a hortative invitation."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: ぞんざいな ことばづかいは さけましょう。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Rude language and 粗魯的措辭 preserve the speech sense; Chinese 應避免 is a mild impersonal rendering of the inclusive invitation."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Rude language and 粗魯的措辭 preserve the speech sense; Chinese 應避免 is a mild impersonal rendering of the inclusive invitation."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful interpersonal register awareness; do not confuse kana ぞんざい with the noun 存在.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%9E%E3%82%93%E3%81%96%E3%81%84-555841",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "ぞんざい is na-adjectival for careless treatment or rude behavior; speech manners are selected."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1007170",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "ぞんざい is na-adjectival for careless treatment or rude behavior; speech manners are selected. ぞんざいな言葉遣いは避けましょう naturally uses な before 言葉遣い and a hortative invitation. Rude language and 粗魯的措辭 preserve the speech sense; Chinese 應避免 is a mild impersonal rendering of the inclusive invitation. Useful interpersonal register awareness; do not confuse kana ぞんざい with the noun 存在."
  },
  {
    "selectionId": "N4S005B004R175",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1011330",
      "sourceEntryId": "1011330",
      "japanese": "ヘトヘト",
      "kana": "ヘトヘト",
      "sourcePosEvidence": [
        "A-na"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R175",
      "japanese": "ヘトヘト",
      "kana": "ヘトヘト",
      "controlledPos": "A-na",
      "canonicalHeadword": "ヘトヘト",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1011330",
      "sourceGloss": "completely exhausted / dead tired / knackered",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R175",
      "romaji": "hetoheto",
      "baseForm": "ヘトヘト",
      "canonicalHeadword": "ヘトヘト",
      "meanings": {
        "en": "completely exhausted",
        "zh-TW": "筋疲力盡的"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "仕事の後はヘトヘトです。",
      "coreExampleKana": "しごとの あとは ヘトヘトです。",
      "coreExampleTranslations": {
        "en": "I'm completely exhausted after work.",
        "zh-TW": "工作後我筋疲力盡。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "ヘトヘト",
      "kana": "ヘトヘト",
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
        "rationale": "へとへと is dictionary-attested na-adjectival for complete exhaustion; the source katakana ヘトヘト is retained as its script presentation."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "hetoheto matches ヘトヘト under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "へとへと is dictionary-attested na-adjectival for complete exhaustion; the source katakana ヘトヘト is retained as its script presentation. Preserve source bucket A-na; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "へとへと is dictionary-attested na-adjectival for complete exhaustion; the source katakana ヘトヘト is retained as its script presentation. Completely exhausted / 筋疲力盡 preserves the intensity; I/我 is inferred from the omitted subject."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "仕事の後はヘトヘトです naturally describes exhaustion after work."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: しごとの あとは ヘトヘトです。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Completely exhausted / 筋疲力盡 preserves the intensity; I/我 is inferred from the omitted subject."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Completely exhausted / 筋疲力盡 preserves the intensity; I/我 is inferred from the omitted subject."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful expressive fatigue vocabulary; contrast colloquial intensity with neutral 疲れる, rather than adding a medical meaning.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%B8%E3%81%A8%E3%81%B8%E3%81%A8-625303",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "へとへと is dictionary-attested na-adjectival for complete exhaustion; the source katakana ヘトヘト is retained as its script presentation."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1011330",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "へとへと is dictionary-attested na-adjectival for complete exhaustion; the source katakana ヘトヘト is retained as its script presentation. 仕事の後はヘトヘトです naturally describes exhaustion after work. Completely exhausted / 筋疲力盡 preserves the intensity; I/我 is inferred from the omitted subject. Useful expressive fatigue vocabulary; contrast colloquial intensity with neutral 疲れる, rather than adding a medical meaning."
  },
  {
    "selectionId": "N4S005B004R178",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1027680",
      "sourceEntryId": "1027680",
      "japanese": "エキサイティング",
      "kana": "エキサイティング",
      "sourcePosEvidence": [
        "A-na"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R178",
      "japanese": "エキサイティング",
      "kana": "エキサイティング",
      "controlledPos": "A-na",
      "canonicalHeadword": "エキサイティング",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1027680",
      "sourceGloss": "exciting",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R178",
      "romaji": "ekisaitingu",
      "baseForm": "エキサイティング",
      "canonicalHeadword": "エキサイティング",
      "meanings": {
        "en": "exciting; thrilling",
        "zh-TW": "刺激的；令人興奮的"
      },
      "reviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
      "coreExampleJapanese": "試合はエキサイティングでした。",
      "coreExampleKana": "しあいは エキサイティングでした。",
      "coreExampleTranslations": {
        "en": "The match was exciting.",
        "zh-TW": "比賽非常刺激。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "エキサイティング",
      "kana": "エキサイティング",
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
        "rationale": "エキサイティング is an attested loanword na-adjective meaning causing excitement or being thrilling."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ekisaitingu matches エキサイティング under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "エキサイティング is an attested loanword na-adjective meaning causing excitement or being thrilling. Preserve source bucket A-na; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "エキサイティング is an attested loanword na-adjective meaning causing excitement or being thrilling. The English exciting and Chinese 刺激 preserve the stimulus sense. Chinese 非常 adds mild emphasis not explicit in the Japanese; it does not alter the event identity."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "試合はエキサイティングでした naturally describes the match, not an excited person; past copula is appropriate."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: しあいは エキサイティングでした。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The English exciting and Chinese 刺激 preserve the stimulus sense. Chinese 非常 adds mild emphasis not explicit in the Japanese; it does not alter the event identity."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The English exciting and Chinese 刺激 preserve the stimulus sense. Chinese 非常 adds mild emphasis not explicit in the Japanese; it does not alter the event identity."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful sports/event evaluation; distinguish exciting from excited and do not treat English spelling as Japanese romaji.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%88%E3%81%8D%E3%81%95%E3%81%84%E3%81%A6%E3%81%84%E3%82%93%E3%81%90-3207811",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "エキサイティング is an attested loanword na-adjective meaning causing excitement or being thrilling."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1027680",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "エキサイティング is an attested loanword na-adjective meaning causing excitement or being thrilling. 試合はエキサイティングでした naturally describes the match, not an excited person; past copula is appropriate. The English exciting and Chinese 刺激 preserve the stimulus sense. Chinese 非常 adds mild emphasis not explicit in the Japanese; it does not alter the event identity. Useful sports/event evaluation; distinguish exciting from excited and do not treat English spelling as Japanese romaji."
  },
  {
    "selectionId": "N4S005B004R180",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1029440",
      "sourceEntryId": "1029440",
      "japanese": "エネルギッシュ",
      "kana": "エネルギッシュ",
      "sourcePosEvidence": [
        "A-na"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R180",
      "japanese": "エネルギッシュ",
      "kana": "エネルギッシュ",
      "controlledPos": "A-na",
      "canonicalHeadword": "エネルギッシュ",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1029440",
      "sourceGloss": "energetic / vigorous",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R180",
      "romaji": "enerugisshu",
      "baseForm": "エネルギッシュ",
      "canonicalHeadword": "エネルギッシュ",
      "meanings": {
        "en": "energetic; vigorous",
        "zh-TW": "精力充沛的"
      },
      "reviewNote": "Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.",
      "coreExampleJapanese": "彼女はいつもエネルギッシュです。",
      "coreExampleKana": "かのじょは いつも エネルギッシュです。",
      "coreExampleTranslations": {
        "en": "She is always energetic.",
        "zh-TW": "她總是精力充沛。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "エネルギッシュ",
      "kana": "エネルギッシュ",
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
        "rationale": "エネルギッシュ is an attested na-adjectival loanword for energetic/vigorous activity; the dictionary identifies German energisch as its source."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "enerugisshu matches エネルギッシュ under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "エネルギッシュ is an attested na-adjectival loanword for energetic/vigorous activity; the dictionary identifies German energisch as its source. Preserve source bucket A-na; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "エネルギッシュ is an attested na-adjectival loanword for energetic/vigorous activity; the dictionary identifies German energisch as its source. Energetic/vigorous and 精力充沛 align; both example translations preserve いつも."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼女はいつもエネルギッシュです naturally presents her as consistently energetic."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: かのじょは いつも エネルギッシュです。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Energetic/vigorous and 精力充沛 align; both example translations preserve いつも."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Energetic/vigorous and 精力充沛 align; both example translations preserve いつも."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful positive activity/person descriptions; no unsupported claim of direct English etymology is made.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%88%E3%81%AD%E3%82%8B%E3%81%8E%E3%81%A4%E3%81%97%E3%82%86-3208197",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "エネルギッシュ is an attested na-adjectival loanword for energetic/vigorous activity; the dictionary identifies German energisch as its source."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1029440",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "エネルギッシュ is an attested na-adjectival loanword for energetic/vigorous activity; the dictionary identifies German energisch as its source. 彼女はいつもエネルギッシュです naturally presents her as consistently energetic. Energetic/vigorous and 精力充沛 align; both example translations preserve いつも. Useful positive activity/person descriptions; no unsupported claim of direct English etymology is made."
  },
  {
    "selectionId": "N4S005B004R181",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1030350",
      "sourceEntryId": "1030350",
      "japanese": "エレガント",
      "kana": "エレガント",
      "sourcePosEvidence": [
        "A-na"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R181",
      "japanese": "エレガント",
      "kana": "エレガント",
      "controlledPos": "A-na",
      "canonicalHeadword": "エレガント",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1030350",
      "sourceGloss": "elegant",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R181",
      "romaji": "ereganto",
      "baseForm": "エレガント",
      "canonicalHeadword": "エレガント",
      "meanings": {
        "en": "elegant",
        "zh-TW": "優雅的"
      },
      "reviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
      "coreExampleJapanese": "彼女の服はエレガントです。",
      "coreExampleKana": "かのじょの ふくは エレガントです。",
      "coreExampleTranslations": {
        "en": "Her clothes are elegant.",
        "zh-TW": "她的服裝很優雅。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "エレガント",
      "kana": "エレガント",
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
        "rationale": "エレガント is an attested na-adjective for refined elegance; the selected clothes example is distinct from technical elegant-solution usage."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ereganto matches エレガント under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "エレガント is an attested na-adjective for refined elegance; the selected clothes example is distinct from technical elegant-solution usage. Preserve source bucket A-na; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "エレガント is an attested na-adjective for refined elegance; the selected clothes example is distinct from technical elegant-solution usage. Elegant / 優雅 aligns with both the glosses and the clothes example."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼女の服はエレガントです naturally evaluates her clothes."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: かのじょの ふくは エレガントです。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Elegant / 優雅 aligns with both the glosses and the clothes example."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Elegant / 優雅 aligns with both the glosses and the clothes example."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful style/appearance evaluation; the word does not require the subject to be female despite this example.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%88%E3%82%8C%E3%81%8C%E3%82%93%E3%81%A8-3208439",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "エレガント is an attested na-adjective for refined elegance; the selected clothes example is distinct from technical elegant-solution usage."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1030350",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "エレガント is an attested na-adjective for refined elegance; the selected clothes example is distinct from technical elegant-solution usage. 彼女の服はエレガントです naturally evaluates her clothes. Elegant / 優雅 aligns with both the glosses and the clothes example. Useful style/appearance evaluation; the word does not require the subject to be female despite this example."
  },
  {
    "selectionId": "N4S005B004R186",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1000660",
      "sourceEntryId": "1000660",
      "japanese": "如何にも",
      "kana": "いかにも",
      "sourcePosEvidence": [
        "ADV"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R186",
      "japanese": "如何にも",
      "kana": "いかにも",
      "controlledPos": "ADV",
      "canonicalHeadword": "如何にも",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1000660",
      "sourceGloss": "indeed / really / truly / just (like) / very / extremely / totally / terribly / absolutely / certainly / for sure",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R186",
      "romaji": "ikanimo",
      "baseForm": "如何にも",
      "canonicalHeadword": "如何にも",
      "meanings": {
        "en": "indeed; just as expected",
        "zh-TW": "果然；確實"
      },
      "reviewNote": "Provisional: validate sense, pronunciation, grammar, orthography, register, level and example translations.",
      "coreExampleJapanese": "如何にも彼らしい答えです。",
      "coreExampleKana": "いかにも かれらしい こたえです。",
      "coreExampleTranslations": {
        "en": "That is just the sort of answer he would give.",
        "zh-TW": "那的確是很符合他作風的回答。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "如何にも",
      "kana": "いかにも",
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
        "rationale": "如何にも/いかにも is explicitly attested. The dictionary labels it 連語; ADV is the project source bucket, not a claim that all dictionaries use that POS label."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ikanimo matches いかにも under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "如何にも/いかにも is explicitly attested. The dictionary labels it 連語; ADV is the project source bucket, not a claim that all dictionaries use that POS label. Preserve source bucket ADV; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "如何にも/いかにも is explicitly attested. The dictionary labels it 連語; ADV is the project source bucket, not a claim that all dictionaries use that POS label. Just the sort of answer he would give / 符合他作風的回答 agrees; indeed/確實 and just as expected/果然 are broader gloss choices whose context matters."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "如何にも彼らしい答えです naturally means an answer characteristically like him, matching the dictionary まさしく/さも sense."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: いかにも かれらしい こたえです。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Just the sort of answer he would give / 符合他作風的回答 agrees; indeed/確實 and just as expected/果然 are broader gloss choices whose context matters."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Just the sort of answer he would give / 符合他作風的回答 agrees; indeed/確實 and just as expected/果然 are broader gloss choices whose context matters."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful evaluative adverbial expression; preserve written-form evidence and distinguish characteristically-so from every historical sense.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%A6%82%E4%BD%95%E3%81%AB%E3%82%82-430981",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "如何にも/いかにも is explicitly attested. The dictionary labels it 連語; ADV is the project source bucket, not a claim that all dictionaries use that POS label."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1000660",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "如何にも/いかにも is explicitly attested. The dictionary labels it 連語; ADV is the project source bucket, not a claim that all dictionaries use that POS label. 如何にも彼らしい答えです naturally means an answer characteristically like him, matching the dictionary まさしく/さも sense. Just the sort of answer he would give / 符合他作風的回答 agrees; indeed/確實 and just as expected/果然 are broader gloss choices whose context matters. Useful evaluative adverbial expression; preserve written-form evidence and distinguish characteristically-so from every historical sense."
  },
  {
    "selectionId": "N4S005B004R188",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1003590",
      "sourceEntryId": "1003590",
      "japanese": "ぎっしり",
      "kana": "ぎっしり",
      "sourcePosEvidence": [
        "ADV"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R188",
      "japanese": "ぎっしり",
      "kana": "ぎっしり",
      "controlledPos": "ADV",
      "canonicalHeadword": "ぎっしり",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1003590",
      "sourceGloss": "tightly (packed) / densely / closely / crammed",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R188",
      "romaji": "gisshiri",
      "baseForm": "ぎっしり",
      "canonicalHeadword": "ぎっしり",
      "meanings": {
        "en": "tightly packed; crammed",
        "zh-TW": "塞得滿滿的；密密麻麻"
      },
      "reviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
      "coreExampleJapanese": "箱に本がぎっしり入っています。",
      "coreExampleKana": "はこに ほんが ぎっしり はいって います。",
      "coreExampleTranslations": {
        "en": "The box is tightly packed with books.",
        "zh-TW": "箱子裡塞滿了書。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "ぎっしり",
      "kana": "ぎっしり",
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
        "rationale": "ぎっしり is an adverb for being packed with no gaps; the example selects physical contents rather than a busy schedule."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "gisshiri matches ぎっしり under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "ぎっしり is an adverb for being packed with no gaps; the example selects physical contents rather than a busy schedule. Preserve source bucket ADV; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "ぎっしり is an adverb for being packed with no gaps; the example selects physical contents rather than a busy schedule. Tightly packed with books / 塞滿了書 aligns; 密密麻麻 is the broader dense-distribution gloss."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "箱に本がぎっしり入っています naturally locates tightly packed books in the box; 入っている describes the resulting state."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: はこに ほんが ぎっしり はいって います。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Tightly packed with books / 塞滿了書 aligns; 密密麻麻 is the broader dense-distribution gloss."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Tightly packed with books / 塞滿了書 aligns; 密密麻麻 is the broader dense-distribution gloss."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful density/contents descriptions; an adverb can accompany a state without becoming a noun.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%8E%E3%81%A4%E3%81%97%E3%82%8A-3209653",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "ぎっしり is an adverb for being packed with no gaps; the example selects physical contents rather than a busy schedule."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1003590",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "ぎっしり is an adverb for being packed with no gaps; the example selects physical contents rather than a busy schedule. 箱に本がぎっしり入っています naturally locates tightly packed books in the box; 入っている describes the resulting state. Tightly packed with books / 塞滿了書 aligns; 密密麻麻 is the broader dense-distribution gloss. Useful density/contents descriptions; an adverb can accompany a state without becoming a noun."
  },
  {
    "selectionId": "N4S005B004R191",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1004060",
      "sourceEntryId": "1004060",
      "japanese": "ぐっすり",
      "kana": "ぐっすり",
      "sourcePosEvidence": [
        "ADV"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R191",
      "japanese": "ぐっすり",
      "kana": "ぐっすり",
      "controlledPos": "ADV",
      "canonicalHeadword": "ぐっすり",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1004060",
      "sourceGloss": "soundly (sleeping) / fast (asleep)",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R191",
      "romaji": "gussuri",
      "baseForm": "ぐっすり",
      "canonicalHeadword": "ぐっすり",
      "meanings": {
        "en": "soundly (sleeping)",
        "zh-TW": "熟睡地"
      },
      "reviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
      "coreExampleJapanese": "昨夜はぐっすり眠りました。",
      "coreExampleKana": "さくやは ぐっすり ねむりました。",
      "coreExampleTranslations": {
        "en": "I slept soundly last night.",
        "zh-TW": "昨晚我睡得很熟。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "ぐっすり",
      "kana": "ぐっすり",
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
        "rationale": "ぐっすり is an adverb for sleeping deeply in the selected current sense; historical stabbing-sound or thoroughly senses are outside the lesson."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "gussuri matches ぐっすり under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "ぐっすり is an adverb for sleeping deeply in the selected current sense; historical stabbing-sound or thoroughly senses are outside the lesson. Preserve source bucket ADV; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "ぐっすり is an adverb for sleeping deeply in the selected current sense; historical stabbing-sound or thoroughly senses are outside the lesson. Slept soundly / 睡得很熟 preserves sleep quality and last night; I/我 is contextual."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "昨夜はぐっすり眠りました naturally describes sound sleep; 昨夜 has the valid さくや reading used in the kana."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: さくやは ぐっすり ねむりました。 Inflected forms, lexical readings and particles match the authored intended sense. さくや is a valid reading of 昨夜."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Slept soundly / 睡得很熟 preserves sleep quality and last night; I/我 is contextual."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Slept soundly / 睡得很熟 preserves sleep quality and last night; I/我 is contextual."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful sleep-quality vocabulary; do not infer duration, medical status or certified sleep quality.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%90%E3%81%A4%E3%81%99%E3%82%8A-3210058",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "ぐっすり is an adverb for sleeping deeply in the selected current sense; historical stabbing-sound or thoroughly senses are outside the lesson."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1004060",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "ぐっすり is an adverb for sleeping deeply in the selected current sense; historical stabbing-sound or thoroughly senses are outside the lesson. 昨夜はぐっすり眠りました naturally describes sound sleep; 昨夜 has the valid さくや reading used in the kana. Slept soundly / 睡得很熟 preserves sleep quality and last night; I/我 is contextual. Useful sleep-quality vocabulary; do not infer duration, medical status or certified sleep quality."
  },
  {
    "selectionId": "N4S005B004R192",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1004140",
      "sourceEntryId": "1004140",
      "japanese": "ぐるぐる",
      "kana": "ぐるぐる",
      "sourcePosEvidence": [
        "ADV"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R192",
      "japanese": "ぐるぐる",
      "kana": "ぐるぐる",
      "controlledPos": "ADV",
      "canonicalHeadword": "ぐるぐる",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1004140",
      "sourceGloss": "(turning) round and round / in circles / wrapping around / winding around",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R192",
      "romaji": "guruguru",
      "baseForm": "ぐるぐる",
      "canonicalHeadword": "ぐるぐる",
      "meanings": {
        "en": "round and round",
        "zh-TW": "團團轉；不停旋轉"
      },
      "reviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
      "coreExampleJapanese": "犬が庭をぐるぐる回っています。",
      "coreExampleKana": "いぬが にわを ぐるぐる まわって います。",
      "coreExampleTranslations": {
        "en": "The dog is circling around the yard.",
        "zh-TW": "狗在院子裡不停地繞圈。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "ぐるぐる",
      "kana": "ぐるぐる",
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
        "rationale": "ぐるぐる is an adverb for continued repeated rotation; multiple winding is another sense not selected here."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "guruguru matches ぐるぐる under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "ぐるぐる is an adverb for continued repeated rotation; multiple winding is another sense not selected here. Preserve source bucket ADV; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "ぐるぐる is an adverb for continued repeated rotation; multiple winding is another sense not selected here. Circling around the yard / 在院子裡不停繞圈 preserves repetition; the gloss 團團轉 is selected spatially, not figuratively being confused."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "犬が庭をぐるぐる回っています naturally uses を for the area traversed while circling."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: いぬが にわを ぐるぐる まわって います。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Circling around the yard / 在院子裡不停繞圈 preserves repetition; the gloss 團團轉 is selected spatially, not figuratively being confused."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Circling around the yard / 在院子裡不停繞圈 preserves repetition; the gloss 團團轉 is selected spatially, not figuratively being confused."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful motion and mimetic vocabulary; retain distinction between repeated circling and one isolated turn.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%90%E3%82%8B%E3%81%90%E3%82%8B-486441",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "ぐるぐる is an adverb for continued repeated rotation; multiple winding is another sense not selected here."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1004140",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "ぐるぐる is an adverb for continued repeated rotation; multiple winding is another sense not selected here. 犬が庭をぐるぐる回っています naturally uses を for the area traversed while circling. Circling around the yard / 在院子裡不停繞圈 preserves repetition; the gloss 團團轉 is selected spatially, not figuratively being confused. Useful motion and mimetic vocabulary; retain distinction between repeated circling and one isolated turn."
  },
  {
    "selectionId": "N4S005B004R193",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1004520",
      "sourceEntryId": "1004520",
      "japanese": "こっそり",
      "kana": "こっそり",
      "sourcePosEvidence": [
        "ADV"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R193",
      "japanese": "こっそり",
      "kana": "こっそり",
      "controlledPos": "ADV",
      "canonicalHeadword": "こっそり",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1004520",
      "sourceGloss": "stealthily / secretly / in secret",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R193",
      "romaji": "kossori",
      "baseForm": "こっそり",
      "canonicalHeadword": "こっそり",
      "meanings": {
        "en": "secretly; stealthily",
        "zh-TW": "偷偷地；悄悄地"
      },
      "reviewNote": "Provisional draft: verify lexical sense, orthography, reading, grammar, curriculum suitability and bilingual translation.",
      "coreExampleJapanese": "彼はこっそり部屋を出ました。",
      "coreExampleKana": "かれは こっそり へやを でました。",
      "coreExampleTranslations": {
        "en": "He quietly slipped out of the room.",
        "zh-TW": "他悄悄地離開了房間。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "こっそり",
      "kana": "こっそり",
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
        "rationale": "こっそり is an adverb for acting so others do not notice; secrecy is stronger than mere low volume."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kossori matches こっそり under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "こっそり is an adverb for acting so others do not notice; secrecy is stronger than mere low volume. Preserve source bucket ADV; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "こっそり is an adverb for acting so others do not notice; secrecy is stronger than mere low volume. Quietly slipped out / 悄悄離開 preserves covert departure through slipped out, rather than reducing the sense to quiet sound alone."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼はこっそり部屋を出ました naturally describes leaving the room unnoticed."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: かれは こっそり へやを でました。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Quietly slipped out / 悄悄離開 preserves covert departure through slipped out, rather than reducing the sense to quiet sound alone."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Quietly slipped out / 悄悄離開 preserves covert departure through slipped out, rather than reducing the sense to quiet sound alone."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful unobtrusive-action vocabulary; secrecy in this example does not itself imply wrongdoing.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%93%E3%81%A4%E3%81%9D%E3%82%8A-3210791",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "こっそり is an adverb for acting so others do not notice; secrecy is stronger than mere low volume."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1004520",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "こっそり is an adverb for acting so others do not notice; secrecy is stronger than mere low volume. 彼はこっそり部屋を出ました naturally describes leaving the room unnoticed. Quietly slipped out / 悄悄離開 preserves covert departure through slipped out, rather than reducing the sense to quiet sound alone. Useful unobtrusive-action vocabulary; secrecy in this example does not itself imply wrongdoing."
  },
  {
    "selectionId": "N4S005B004R194",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1004530",
      "sourceEntryId": "1004530",
      "japanese": "コツコツ",
      "kana": "コツコツ",
      "sourcePosEvidence": [
        "ADV"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R194",
      "japanese": "コツコツ",
      "kana": "コツコツ",
      "controlledPos": "ADV",
      "canonicalHeadword": "コツコツ",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1004530",
      "sourceGloss": "steadily / unflaggingly / untiringly / laboriously / diligently / knocking / tapping / clicking / drumming",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R194",
      "romaji": "kotsukotsu",
      "baseForm": "コツコツ",
      "canonicalHeadword": "コツコツ",
      "meanings": {
        "en": "steadily; diligently",
        "zh-TW": "踏實地；持之以恆地"
      },
      "reviewNote": "Provisional: validate sense, pronunciation, grammar, orthography, register, level and example translations.",
      "coreExampleJapanese": "毎日コツコツ勉強しています。",
      "coreExampleKana": "まいにち コツコツ べんきょうして います。",
      "coreExampleTranslations": {
        "en": "I study steadily every day.",
        "zh-TW": "我每天持之以恆地學習。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "コツコツ",
      "kana": "コツコツ",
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
        "rationale": "The initial sound-symbolic こつこつ page did not establish diligence. The separately inspected 兀々/矻矻 entry explicitly supports steady persistent effort and includes katakana コツコツ in an example."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kotsukotsu matches コツコツ under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "The initial sound-symbolic こつこつ page did not establish diligence. The separately inspected 兀々/矻矻 entry explicitly supports steady persistent effort and includes katakana コツコツ in an example. Preserve source bucket ADV; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "The initial sound-symbolic こつこつ page did not establish diligence. The separately inspected 兀々/矻矻 entry explicitly supports steady persistent effort and includes katakana コツコツ in an example. Steadily/diligently and 踏實/持之以恆 align; both translations preserve daily study."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "毎日コツコツ勉強しています naturally expresses steady diligent study each day, not repeated knocking noises."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: まいにち コツコツ べんきょうして います。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Steadily/diligently and 踏實/持之以恆 align; both translations preserve daily study."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Steadily/diligently and 踏實/持之以恆 align; both translations preserve daily study."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful learning-habit vocabulary; keep the effort sense separate from the homophonous hard tapping sound.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%85%80%E3%80%85-267577",
        "dictionary": "精選版 日本国語大辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The initial sound-symbolic こつこつ page did not establish diligence. The separately inspected 兀々/矻矻 entry explicitly supports steady persistent effort and includes katakana コツコツ in an example."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1004530",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "The initial sound-symbolic こつこつ page did not establish diligence. The separately inspected 兀々/矻矻 entry explicitly supports steady persistent effort and includes katakana コツコツ in an example. 毎日コツコツ勉強しています naturally expresses steady diligent study each day, not repeated knocking noises. Steadily/diligently and 踏實/持之以恆 align; both translations preserve daily study. Useful learning-habit vocabulary; keep the effort sense separate from the homophonous hard tapping sound."
  },
  {
    "selectionId": "N4S005B004R198",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1004890",
      "sourceEntryId": "1004890",
      "japanese": "こんなに",
      "kana": "こんなに",
      "sourcePosEvidence": [
        "ADV"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R198",
      "japanese": "こんなに",
      "kana": "こんなに",
      "controlledPos": "ADV",
      "canonicalHeadword": "こんなに",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1004890",
      "sourceGloss": "so / like this / in this way / this much / to this extent",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R198",
      "romaji": "konnani",
      "baseForm": "こんなに",
      "canonicalHeadword": "こんなに",
      "meanings": {
        "en": "this much; so",
        "zh-TW": "這麼；如此"
      },
      "reviewNote": "Provisional: validate sense, pronunciation, grammar, orthography, register, level and example translations.",
      "coreExampleJapanese": "こんなに寒いとは思いませんでした。",
      "coreExampleKana": "こんなに さむいとは おもいませんでした。",
      "coreExampleTranslations": {
        "en": "I didn't expect it to be this cold.",
        "zh-TW": "沒想到會這麼冷。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "こんなに",
      "kana": "こんなに",
      "exactMasterIds": [],
      "sameKanaMasterIds": [],
      "blockers": [],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000563",
        "japanese": "こんな",
        "kana": "こんな",
        "pos": "Prenoun",
        "meanings": {
          "zh-TW": "這樣的",
          "en": "this kind of"
        }
      }
    ],
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "ADVERBIAL_FORM_SLOT_REVIEW",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "The inspected こんな entry explicitly illustrates こんなに as the adverbial degree form. This verifies usage, not independent lexical-slot suitability."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "konnani matches こんなに under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "The inspected こんな entry explicitly illustrates こんなに as the adverbial degree form. This verifies usage, not independent lexical-slot suitability. Preserve source bucket ADV; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "The inspected こんな entry explicitly illustrates こんなに as the adverbial degree form. This verifies usage, not independent lexical-slot suitability. This cold / 這麼冷 preserves degree and surprise; this much/so glosses fit the degree expression."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "こんなに寒いとは思いませんでした naturally expresses unexpected degree of cold."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: こんなに さむいとは おもいませんでした。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This cold / 這麼冷 preserves degree and surprise; this much/so glosses fit the degree expression."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This cold / 這麼冷 preserves degree and surprise; this much/so glosses fit the degree expression."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Defer a separate vocabulary slot versus teaching the adverbial form under existing Master こんな V000563. Source ADV versus Master Prenoun is a project labeling distinction, not proof of a distinct lexeme.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%93%E3%82%93%E3%81%AA-506490",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected こんな entry explicitly illustrates こんなに as the adverbial degree form. This verifies usage, not independent lexical-slot suitability."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1004890",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [
      "Decide whether こんなに merits a separate slot or should be taught as the adverbial degree form under V000563 こんな."
    ],
    "rationale": "The inspected こんな entry explicitly illustrates こんなに as the adverbial degree form. This verifies usage, not independent lexical-slot suitability. こんなに寒いとは思いませんでした naturally expresses unexpected degree of cold. This cold / 這麼冷 preserves degree and surprise; this much/so glosses fit the degree expression. Defer a separate vocabulary slot versus teaching the adverbial form under existing Master こんな V000563. Source ADV versus Master Prenoun is a project labeling distinction, not proof of a distinct lexeme."
  },
  {
    "selectionId": "N4S005B004R199",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1005190",
      "sourceEntryId": "1005190",
      "japanese": "さっさと",
      "kana": "さっさと",
      "sourcePosEvidence": [
        "ADV"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R199",
      "japanese": "さっさと",
      "kana": "さっさと",
      "controlledPos": "ADV",
      "canonicalHeadword": "さっさと",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1005190",
      "sourceGloss": "quickly / promptly / immediately / without delay / without hesitation / briskly / hurriedly / hastily / indifferently / coldly",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R199",
      "romaji": "sassato",
      "baseForm": "さっさと",
      "canonicalHeadword": "さっさと",
      "meanings": {
        "en": "quickly; without delay",
        "zh-TW": "趕快；迅速地"
      },
      "reviewNote": "Provisional: validate sense, pronunciation, grammar, orthography, register, level and example translations.",
      "coreExampleJapanese": "宿題をさっさと終わらせましょう。",
      "coreExampleKana": "しゅくだいを さっさと おわらせましょう。",
      "coreExampleTranslations": {
        "en": "Let's finish our homework quickly.",
        "zh-TW": "我們趕快把作業做完吧。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "さっさと",
      "kana": "さっさと",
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
        "rationale": "さっさと is attested as an adverb, with quickly/briskly supported by the inspected Progressive bilingual entry rather than only a cross-reference page."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sassato matches さっさと under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "さっさと is attested as an adverb, with quickly/briskly supported by the inspected Progressive bilingual entry rather than only a cross-reference page. Preserve source bucket ADV; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "さっさと is attested as an adverb, with quickly/briskly supported by the inspected Progressive bilingual entry rather than only a cross-reference page. Quickly / 趕快 and the inclusive invitation agree; our/我們 is inferred from the hortative context."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "宿題をさっさと終わらせましょう naturally invites prompt completion; 終わらせる is causative/transitive finish in this context."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: しゅくだいを さっさと おわらせましょう。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Quickly / 趕快 and the inclusive invitation agree; our/我們 is inferred from the hortative context."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Quickly / 趕快 and the inclusive invitation agree; our/我們 is inferred from the hortative context."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful prompt-action vocabulary; mention possible impatience/directness by AI usage judgment without declaring every use rude.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/jeword/%E3%81%95%E3%81%A3%E3%81%95%E3%81%A8",
        "dictionary": "プログレッシブ和英中辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "さっさと is attested as an adverb, with quickly/briskly supported by the inspected Progressive bilingual entry rather than only a cross-reference page."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1005190",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "さっさと is attested as an adverb, with quickly/briskly supported by the inspected Progressive bilingual entry rather than only a cross-reference page. 宿題をさっさと終わらせましょう naturally invites prompt completion; 終わらせる is causative/transitive finish in this context. Quickly / 趕快 and the inclusive invitation agree; our/我們 is inferred from the hortative context. Useful prompt-action vocabulary; mention possible impatience/directness by AI usage judgment without declaring every use rude."
  },
  {
    "selectionId": "N4S005B004R200",
    "selectionSourcePath": "./n4-source005-selection-batch004.js",
    "expectedSource": {
      "sourceRef": "Source005:1005200",
      "sourceEntryId": "1005200",
      "japanese": "颯と",
      "kana": "さっと",
      "sourcePosEvidence": [
        "ADV"
      ],
      "sourceOrigin": "SOURCE005_RESERVE"
    },
    "expectedSelection": {
      "reviewId": "N4S005B004R200",
      "japanese": "颯と",
      "kana": "さっと",
      "controlledPos": "ADV",
      "canonicalHeadword": "颯と",
      "sourceCategory": "additional-exact-new",
      "sourceEntryId": "1005200",
      "sourceGloss": "quickly (esp. actions) / suddenly (esp. wind, rain, etc.)",
      "decision": "RETAIN",
      "curriculumRationale": "Retain as a general-purpose lexical item for the controlled N4 expansion selection reservoir.",
      "lexicalVsConstructionReview": "LEXICAL",
      "registerDomainReview": "GENERAL",
      "sameKanaReview": "REVIEWED",
      "orthographicReview": "CANONICAL_FOR_SELECTION"
    },
    "expectedDraft": {
      "selectionId": "N4S005B004R200",
      "romaji": "satto",
      "baseForm": "颯と",
      "canonicalHeadword": "颯と",
      "meanings": {
        "en": "swiftly; in one quick motion",
        "zh-TW": "迅速地；一下子"
      },
      "reviewNote": "Provisional: validate sense, pronunciation, grammar, orthography, register, level and example translations.",
      "coreExampleJapanese": "彼は颯と席を立ちました。",
      "coreExampleKana": "かれは さっと せきを たちました。",
      "coreExampleTranslations": {
        "en": "He quickly stood up from his seat.",
        "zh-TW": "他迅速地從座位上站起來。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "颯と",
      "kana": "さっと",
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
        "rationale": "颯と/さっと is explicitly attested for swift action or sudden change; the kanji is marked outside ordinary standard spelling in the dictionary."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "satto matches さっと under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "颯と/さっと is explicitly attested for swift action or sudden change; the kanji is marked outside ordinary standard spelling in the dictionary. Preserve source bucket ADV; the current workbook controlled POS decision remains null/PENDING."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "颯と/さっと is explicitly attested for swift action or sudden change; the kanji is marked outside ordinary standard spelling in the dictionary. Quickly stood up / 迅速從座位站起來 preserves swift movement, without adding an unexpressed reason for departure."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼は颯と席を立ちました naturally describes promptly standing from his seat."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: かれは さっと せきを たちました。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Quickly stood up / 迅速從座位站起來 preserves swift movement, without adding an unexpressed reason for departure."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Quickly stood up / 迅速從座位站起來 preserves swift movement, without adding an unexpressed reason for departure."
      },
      "curriculumRegister": {
        "finding": "AI_RATIONALE_PROVIDED",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Useful quick-motion vocabulary; attested marked kanji need presentation guidance, not automatic rejection or silent normalization.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%A2%AF%E3%81%A8-511157",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "颯と/さっと is explicitly attested for swift action or sudden change; the kanji is marked outside ordinary standard spelling in the dictionary."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/n4-source005-selection-batch004.js",
        "entryId": "1005200",
        "method": "Exact live retained-selection snapshot read at 960b933d5feb84c81492480d8f1ade0ed6b63e67."
      }
    ],
    "remainingEvidence": [],
    "rationale": "颯と/さっと is explicitly attested for swift action or sudden change; the kanji is marked outside ordinary standard spelling in the dictionary. 彼は颯と席を立ちました naturally describes promptly standing from his seat. Quickly stood up / 迅速從座位站起來 preserves swift movement, without adding an unexpressed reason for departure. Useful quick-motion vocabulary; attested marked kanji need presentation guidance, not automatic rejection or silent normalization."
  },
  {
    "selectionId": "V170S005D000001",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1000320",
      "sourceEntryId": "1000320",
      "japanese": "彼処",
      "kana": "あそこ",
      "sourcePosEvidence": [
        "n",
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000001",
      "sourceId": "N4-SRC-005",
      "entryId": "1000320",
      "japanese": "彼処",
      "kana": "あそこ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000001",
      "romaji": "asoko",
      "baseForm": "彼処",
      "canonicalHeadword": "彼処",
      "meanings": {
        "en": "over there",
        "zh-TW": "那邊"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "彼処に駅があります。",
      "coreExampleKana": "あそこに えきが あります。",
      "coreExampleTranslations": {
        "en": "There is a station over there.",
        "zh-TW": "那邊有車站。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "彼処",
      "kana": "あそこ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000212"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000212",
        "japanese": "あそこ",
        "kana": "あそこ",
        "pos": "N",
        "meanings": {
          "zh-TW": "那裡",
          "en": "over there"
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
        "rationale": "彼処/あそこ is an attested demonstrative place expression. Its selected over-there sense matches approved Master あそこ V000212."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "asoko matches あそこ under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "彼処/あそこ is an attested demonstrative place expression. Its selected over-there sense matches approved Master あそこ V000212. Preserve raw source POS evidence n, pn; no controlled POS decision or morphology implementation is invented."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "彼処/あそこ is an attested demonstrative place expression. Its selected over-there sense matches approved Master あそこ V000212. Over there / 那邊 and both station translations agree with the existing Master sense."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼処に駅があります is grammatical for a station over there; modern learners would ordinarily meet kana あそこ."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: あそこに えきが あります。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Over there / 那邊 and both station translations agree with the existing Master sense."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Over there / 那邊 and both station translations agree with the existing Master sense."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against an additional variant slot; reconcile the written form as a variant of V000212 while preserving original source evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BD%BC%E5%87%A6-423851",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "彼処/あそこ is an attested demonstrative place expression. Its selected over-there sense matches approved Master あそこ V000212."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1000320",
        "method": "Identity and original POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120331866451 at 960b933d5feb84c81492480d8f1ade0ed6b63e67; packet source metadata derived from the inspected packet/staging/discovery/reconciliation code and bound again to actual packets in CI.",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39928862992"
      }
    ],
    "remainingEvidence": [
      "Reconcile source identity/sense with V000212; assess any distinct replacement before reallocating this slot.",
      "Decide how to present the attested written variant alongside the existing Master entry; no source deletion or replacement is performed."
    ],
    "rationale": "彼処/あそこ is an attested demonstrative place expression. Its selected over-there sense matches approved Master あそこ V000212. 彼処に駅があります is grammatical for a station over there; modern learners would ordinarily meet kana あそこ. Over there / 那邊 and both station translations agree with the existing Master sense. Recommend against an additional variant slot; reconcile the written form as a variant of V000212 while preserving original source evidence."
  },
  {
    "selectionId": "V170S005D000002",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1000420",
      "sourceEntryId": "1000420",
      "japanese": "彼の",
      "kana": "あの",
      "sourcePosEvidence": [
        "adj-pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000002",
      "sourceId": "N4-SRC-005",
      "entryId": "1000420",
      "japanese": "彼の",
      "kana": "あの",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000002",
      "romaji": "ano",
      "baseForm": "彼の",
      "canonicalHeadword": "彼の",
      "meanings": {
        "en": "that (before a noun)",
        "zh-TW": "那個（連體詞）"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "彼の店は人気があります。",
      "coreExampleKana": "あの みせは にんきが あります。",
      "coreExampleTranslations": {
        "en": "That shop is popular.",
        "zh-TW": "那家店很受歡迎。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "彼の",
      "kana": "あの",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000512"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000512",
        "japanese": "あの",
        "kana": "あの",
        "pos": "DET",
        "meanings": {
          "zh-TW": "那個；那位",
          "en": "that; those"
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
        "rationale": "Progressive explicitly attests 彼の read あの for distal/shared-reference that, matching approved Master あの V000512."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ano matches あの under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "Progressive explicitly attests 彼の read あの for distal/shared-reference that, matching approved Master あの V000512. Preserve raw source POS evidence adj-pn; no controlled POS decision or morphology implementation is invented."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "Progressive explicitly attests 彼の read あの for distal/shared-reference that, matching approved Master あの V000512. That shop is popular / 那家店很受歡迎 matches the authored あの reading, not his shop."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼の店は人気があります is coherent under authored あの reading but visually also invites かれの (his); kana presentation avoids that ambiguity."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: あの みせは にんきが あります。 Inflected forms, lexical readings and particles match the authored intended sense. あの is intentional, not possessive かれの."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "That shop is popular / 那家店很受歡迎 matches the authored あの reading, not his shop."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "That shop is popular / 那家店很受歡迎 matches the authored あの reading, not his shop."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against an additional variant slot; do not misread source あの as かれの or silently rewrite its identity.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/jeword/%E5%BD%BC%E3%81%AE",
        "dictionary": "プログレッシブ和英中辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "Progressive explicitly attests 彼の read あの for distal/shared-reference that, matching approved Master あの V000512."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1000420",
        "method": "Identity and original POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120331866451 at 960b933d5feb84c81492480d8f1ade0ed6b63e67; packet source metadata derived from the inspected packet/staging/discovery/reconciliation code and bound again to actual packets in CI.",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39928862992"
      }
    ],
    "remainingEvidence": [
      "Reconcile source identity/sense with V000512; assess any distinct replacement before reallocating this slot.",
      "Decide how to present the attested written variant alongside the existing Master entry; no source deletion or replacement is performed."
    ],
    "rationale": "Progressive explicitly attests 彼の read あの for distal/shared-reference that, matching approved Master あの V000512. 彼の店は人気があります is coherent under authored あの reading but visually also invites かれの (his); kana presentation avoids that ambiguity. That shop is popular / 那家店很受歡迎 matches the authored あの reading, not his shop. Recommend against an additional variant slot; do not misread source あの as かれの or silently rewrite its identity."
  },
  {
    "selectionId": "V170S005D000003",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1000580",
      "sourceEntryId": "1000580",
      "japanese": "彼",
      "kana": "あれ",
      "sourcePosEvidence": [
        "n",
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000003",
      "sourceId": "N4-SRC-005",
      "entryId": "1000580",
      "japanese": "彼",
      "kana": "あれ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n",
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000003",
      "romaji": "are",
      "baseForm": "彼",
      "canonicalHeadword": "彼",
      "meanings": {
        "en": "that one over there",
        "zh-TW": "那個（遠指）"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "彼は何ですか。",
      "coreExampleKana": "あれは なんですか。",
      "coreExampleTranslations": {
        "en": "What is that over there?",
        "zh-TW": "那邊那個是什麼？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "彼",
      "kana": "あれ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000513"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000513",
        "japanese": "あれ",
        "kana": "あれ",
        "pos": "PRON",
        "meanings": {
          "zh-TW": "那個",
          "en": "that (over there)"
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
        "rationale": "The inspected 彼 kanji entry lists あれ as a reading; the separate 彼れ/あれ bilingual entry confirms the demonstrative sense, matching Master あれ V000513."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "are matches あれ under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "The inspected 彼 kanji entry lists あれ as a reading; the separate 彼れ/あれ bilingual entry confirms the demonstrative sense, matching Master あれ V000513. Preserve raw source POS evidence n, pn; no controlled POS decision or morphology implementation is invented."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "The inspected 彼 kanji entry lists あれ as a reading; the separate 彼れ/あれ bilingual entry confirms the demonstrative sense, matching Master あれ V000513. What is that over there / 那邊那個是什麼 matches the authored demonstrative reading, not a question about who he is."
      },
      "japaneseExample": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "彼は何ですか is interpretable under supplied あれ reading, but the visible 彼 strongly suggests modern かれ; kana あれ would be clearer for that teaching sense."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: あれは なんですか。 Inflected forms, lexical readings and particles match the authored intended sense. あれ is intentionally demonstrative and must not be silently read かれ."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "What is that over there / 那邊那個是什麼 matches the authored demonstrative reading, not a question about who he is."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "What is that over there / 那邊那個是什麼 matches the authored demonstrative reading, not a question about who he is."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against an additional variant slot; retain attested reading evidence and reconcile with V000513 without deleting historical/source alternatives.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%BD%BC-420496",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected 彼 kanji entry lists あれ as a reading; the separate 彼れ/あれ bilingual entry confirms the demonstrative sense, matching Master あれ V000513."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/jeword/%E5%BD%BC%E3%82%8C",
        "dictionary": "プログレッシブ和英中辞典（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The あれ/彼れ entry confirms the distal demonstrative sense and question usage; the kanji page separately lists あれ."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1000580",
        "method": "Identity and original POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120331866451 at 960b933d5feb84c81492480d8f1ade0ed6b63e67; packet source metadata derived from the inspected packet/staging/discovery/reconciliation code and bound again to actual packets in CI.",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39928862992"
      }
    ],
    "remainingEvidence": [
      "Reconcile source identity/sense with V000513; assess any distinct replacement before reallocating this slot.",
      "Decide how to present the attested written variant alongside the existing Master entry; no source deletion or replacement is performed."
    ],
    "rationale": "The inspected 彼 kanji entry lists あれ as a reading; the separate 彼れ/あれ bilingual entry confirms the demonstrative sense, matching Master あれ V000513. 彼は何ですか is interpretable under supplied あれ reading, but the visible 彼 strongly suggests modern かれ; kana あれ would be clearer for that teaching sense. What is that over there / 那邊那個是什麼 matches the authored demonstrative reading, not a question about who he is. Recommend against an additional variant slot; retain attested reading evidence and reconcile with V000513 without deleting historical/source alternatives."
  },
  {
    "selectionId": "V170S005D000004",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1000940",
      "sourceEntryId": "1000940",
      "japanese": "居らっしゃる",
      "kana": "いらっしゃる",
      "sourcePosEvidence": [
        "aux-v",
        "v5aru",
        "vi"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000004",
      "sourceId": "N4-SRC-005",
      "entryId": "1000940",
      "japanese": "居らっしゃる",
      "kana": "いらっしゃる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "aux-v",
        "v5aru",
        "vi"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000004",
      "romaji": "irassharu",
      "baseForm": "居らっしゃる",
      "canonicalHeadword": "居らっしゃる",
      "meanings": {
        "en": "be; come; go (honorific)",
        "zh-TW": "在；來；去（尊敬語）"
      },
      "reviewNote": "Historical spelling: verify modern orthography, Master collision, naturalness and curriculum suitability before approval.",
      "coreExampleJapanese": "先生が居らっしゃる時間を確認します。",
      "coreExampleKana": "せんせいが いらっしゃる じかんを かくにんします。",
      "coreExampleTranslations": {
        "en": "I'll check when the teacher is here.",
        "zh-TW": "我會確認老師在的時間。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "居らっしゃる",
      "kana": "いらっしゃる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000644"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000644",
        "japanese": "いらっしゃる",
        "kana": "いらっしゃる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "在；來；去（尊敬語）",
          "en": "be; come; go (honorific)"
        }
      }
    ],
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "ORTHOGRAPHY_AND_DUPLICATE_VARIANT",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED",
        "basis": "DICTIONARY_AND_SOURCE",
        "rationale": "大辞泉 explicitly warns against spelling いらっしゃる as 居らっしゃる, linking its origin to 入らせらる. The selected honorific be/come/go senses already match Master いらっしゃる V000644."
      },
      "romaji": {
        "finding": "SUPPORTED",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "irassharu matches いらっしゃる under existing plain Latin long-vowel/geminate conventions; this is an AI kana comparison, not dictionary romanization."
      },
      "orthographyPos": {
        "finding": "CORRECTION_REQUIRED_FOR_REUSE",
        "basis": "SOURCE_AND_DICTIONARY",
        "rationale": "大辞泉 explicitly warns against spelling いらっしゃる as 居らっしゃる, linking its origin to 入らせらる. The selected honorific be/come/go senses already match Master いらっしゃる V000644. Preserve raw source POS evidence aux-v, v5aru, vi; no controlled POS decision or morphology implementation is invented."
      },
      "meanings": {
        "finding": "SUPPORTED",
        "basis": "AI_SENSE_COMPARISON",
        "rationale": "大辞泉 explicitly warns against spelling いらっしゃる as 居らっしゃる, linking its origin to 入らせらる. The selected honorific be/come/go senses already match Master いらっしゃる V000644. Check when the teacher is here / 確認老師在的時間 preserves existence; will/我會 is a plausible contextual intention, not a tense marked by the verb alone."
      },
      "japaneseExample": {
        "finding": "CORRECTION_REQUIRED_FOR_REUSE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "先生が居らっしゃる時間を確認します is coherent in the honorific existence sense, but the inspected dictionary cautions against the written form."
      },
      "exampleKana": {
        "finding": "SUPPORTED",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading assessed: せんせいが いらっしゃる じかんを かくにんします。 Inflected forms, lexical readings and particles match the authored intended sense. Kana/katakana and pedagogical spacing are retained."
      },
      "english": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Check when the teacher is here / 確認老師在的時間 preserves existence; will/我會 is a plausible contextual intention, not a tense marked by the verb alone."
      },
      "traditionalChinese": {
        "finding": "SUPPORTED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Check when the teacher is here / 確認老師在的時間 preserves existence; will/我會 is a plausible contextual intention, not a tense marked by the verb alone."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another vocabulary slot, with explicit orthographic correction needed for any later reuse of this draft example. Preserve Source005 spelling and all pending state; no correction or replacement is applied.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%84%E3%82%89%E3%81%A4%E3%81%97%E3%82%84%E3%82%8B-3207277",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "大辞泉 explicitly warns against spelling いらっしゃる as 居らっしゃる, linking its origin to 入らせらる. The selected honorific be/come/go senses already match Master いらっしゃる V000644."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1000940",
        "method": "Identity and original POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120331866451 at 960b933d5feb84c81492480d8f1ade0ed6b63e67; packet source metadata derived from the inspected packet/staging/discovery/reconciliation code and bound again to actual packets in CI.",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39928862992"
      }
    ],
    "remainingEvidence": [
      "Reconcile source identity/sense with V000644; assess any distinct replacement before reallocating this slot.",
      "For any later example reuse, review an exact kana-written correction against the original full draft; dictionary explicitly cautions against 居らっしゃる."
    ],
    "rationale": "大辞泉 explicitly warns against spelling いらっしゃる as 居らっしゃる, linking its origin to 入らせらる. The selected honorific be/come/go senses already match Master いらっしゃる V000644. 先生が居らっしゃる時間を確認します is coherent in the honorific existence sense, but the inspected dictionary cautions against the written form. Check when the teacher is here / 確認老師在的時間 preserves existence; will/我會 is a plausible contextual intention, not a tense marked by the verb alone. Recommend against another vocabulary slot, with explicit orthographic correction needed for any later reuse of this draft example. Preserve Source005 spelling and all pending state; no correction or replacement is applied."
  }
];
