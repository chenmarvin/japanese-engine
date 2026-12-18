'use strict';
// Authored batch-6 AI recommendations; source readings and existing Master locale limitations remain explicit.
module.exports = [
  {
    "selectionId": "V170S005D000030",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1006730",
      "sourceEntryId": "1006730",
      "japanese": "而して",
      "kana": "そして",
      "sourcePosEvidence": [
        "conj"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000030",
      "sourceId": "N4-SRC-005",
      "entryId": "1006730",
      "japanese": "而して",
      "kana": "そして",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "conj"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000030",
      "romaji": "soshite",
      "baseForm": "而して",
      "canonicalHeadword": "而して",
      "meanings": {
        "en": "and then; furthermore",
        "zh-TW": "然後；而且"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "朝ご飯を食べ、而して学校へ行きました。",
      "coreExampleKana": "あさごはんを たべ、そして がっこうへ いきました。",
      "coreExampleTranslations": {
        "en": "I ate breakfast and then went to school.",
        "zh-TW": "我吃完早餐，然後去學校。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "而して",
      "kana": "そして",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000086"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000086",
        "japanese": "そして",
        "kana": "そして",
        "pos": "CONJ",
        "meanings": {
          "zh-TW": "然後；而且",
          "en": "and; and then"
        }
      }
    ],
    "masterComparison": {
      "relationship": "AMBIGUOUS_SOURCE_READING",
      "masterIds": [
        "V000086"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The inspected 而して entry attests しこうして, while the separate そして entry supports the current and/then sense. A Japanese-language examination publisher search snippet links historical 而して to そして, but its full page timed out. Exact source 而して/そして remains independently unresolved, not declared invalid. Defer source reading/written-form evidence before deciding a variant link to Master そして V000086. Do not replace source そして with the dictionary page-title しこうして or treat the failed full-page lookup as verification.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "SOURCE_WRITTEN_READING_EVIDENCE_GAP",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 而して entry attests しこうして, while the separate そして entry supports the current and/then sense. A Japanese-language examination publisher search snippet links historical 而して to そして, but its full page timed out. Exact source 而して/そして remains independently unresolved, not declared invalid."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "soshite matches source そして in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 而して entry attests しこうして, while the separate そして entry supports the current and/then sense. A Japanese-language examination publisher search snippet links historical 而して to そして, but its full page timed out. Exact source 而して/そして remains independently unresolved, not declared invalid. Original raw conj is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "The inspected 而して entry attests しこうして, while the separate そして entry supports the current and/then sense. A Japanese-language examination publisher search snippet links historical 而して to そして, but its full page timed out. Exact source 而して/そして remains independently unresolved, not declared invalid. And then / 然後 preserves sequence; I/我 is inferred from subject-omitted Japanese. Furthermore/而且 is a broader additive gloss, not the selected sequence."
      },
      "japaneseExample": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "朝ご飯を食べ、而して学校へ行きました is interpretable as sequential breakfast then school under the supplied そして reading; written register and that exact reading need adjudication."
      },
      "exampleKana": {
        "finding": "SUPPORTED_ONLY_UNDER_UNRESOLVED_SOURCE_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: あさごはんを たべ、そして がっこうへ いきました。 朝ご飯を食べ、而して学校へ行きました is interpretable as sequential breakfast then school under the supplied そして reading; written register and that exact reading need adjudication. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "And then / 然後 preserves sequence; I/我 is inferred from subject-omitted Japanese. Furthermore/而且 is a broader additive gloss, not the selected sequence."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "And then / 然後 preserves sequence; I/我 is inferred from subject-omitted Japanese. Furthermore/而且 is a broader additive gloss, not the selected sequence."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Defer source reading/written-form evidence before deciding a variant link to Master そして V000086. Do not replace source そして with the dictionary page-title しこうして or treat the failed full-page lookup as verification.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%80%8C%E3%81%97%E3%81%A6-518572",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected 而して entry attests しこうして, while the separate そして entry supports the current and/then sense. A Japanese-language examination publisher search snippet links historical 而して to そして, but its full page timed out. Exact source 而して/そして remains independently unresolved, not declared invalid."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%9D%E3%81%97%E3%81%A6-554367",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The kana そして entry supports its connective meaning; it does not independently establish exact source 而して/そして."
      },
      {
        "type": "UNVERIFIED",
        "url": "https://www.nihongokentei.jp/column/nakagawa-shuta/column-37.php",
        "verifiedOn": null,
        "retrievedOn": "2026-10-23",
        "verification": "SEARCH_SNIPPET_ONLY; FULL_PAGE_FETCH_TIMEOUT",
        "summary": "Search excerpt discusses historical 然して/而して for そして; full page timed out and is not claimed verified."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1006730",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Retrieve complete independent evidence for exact 而して/そして and its register; the inspected 而して dictionary headword uses しこうして and the publisher full page timed out.",
      "Adjudicate variant identity against V000086 before any slot decision; no source reading is declared invalid or changed."
    ],
    "rationale": "The inspected 而して entry attests しこうして, while the separate そして entry supports the current and/then sense. A Japanese-language examination publisher search snippet links historical 而して to そして, but its full page timed out. Exact source 而して/そして remains independently unresolved, not declared invalid. 朝ご飯を食べ、而して学校へ行きました is interpretable as sequential breakfast then school under the supplied そして reading; written register and that exact reading need adjudication. And then / 然後 preserves sequence; I/我 is inferred from subject-omitted Japanese. Furthermore/而且 is a broader additive gloss, not the selected sequence. Defer source reading/written-form evidence before deciding a variant link to Master そして V000086. Do not replace source そして with the dictionary page-title しこうして or treat the failed full-page lookup as verification."
  },
  {
    "selectionId": "V170S005D000031",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1006780",
      "sourceEntryId": "1006780",
      "japanese": "其方",
      "kana": "そちら",
      "sourcePosEvidence": [
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000031",
      "sourceId": "N4-SRC-005",
      "entryId": "1006780",
      "japanese": "其方",
      "kana": "そちら",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000031",
      "romaji": "sochira",
      "baseForm": "其方",
      "canonicalHeadword": "其方",
      "meanings": {
        "en": "that way; there (polite)",
        "zh-TW": "那邊（禮貌語）"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "其方の席は空いています。",
      "coreExampleKana": "そちらの せきは あいて います。",
      "coreExampleTranslations": {
        "en": "That seat over there is available.",
        "zh-TW": "那邊的座位是空的。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "其方",
      "kana": "そちら",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000576"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000576",
        "japanese": "そちら",
        "kana": "そちら",
        "pos": "N",
        "meanings": {
          "zh-TW": "那邊；那位",
          "en": "there; that way/person"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000576"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "其方/そちら is explicitly attested for listener-side direction/place/person and is more polite than そっち; selected place/direction overlaps V000576. Recommend against another selected-sense variant slot; retain the authored そちら reading rather than other dictionary readings of 其方.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "其方/そちら is explicitly attested for listener-side direction/place/person and is more polite than そっち; selected place/direction overlaps V000576."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sochira matches source そちら in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "其方/そちら is explicitly attested for listener-side direction/place/person and is more polite than そっち; selected place/direction overlaps V000576. Original raw pn is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "其方/そちら is explicitly attested for listener-side direction/place/person and is more polite than そっち; selected place/direction overlaps V000576. That seat over there is available / 那邊的座位是空的 aligns; over there is contextual English and does not force distant あちら."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "其方の席は空いています naturally indicates the seat on the addressee's side being available."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: そちらの せきは あいて います。 其方の席は空いています naturally indicates the seat on the addressee's side being available. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "That seat over there is available / 那邊的座位是空的 aligns; over there is contextual English and does not force distant あちら."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "That seat over there is available / 那邊的座位是空的 aligns; over there is contextual English and does not force distant あちら."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another selected-sense variant slot; retain the authored そちら reading rather than other dictionary readings of 其方.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%85%B6%E6%96%B9-554547",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "其方/そちら is explicitly attested for listener-side direction/place/person and is more polite than そっち; selected place/direction overlaps V000576."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1006780",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000576 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "其方/そちら is explicitly attested for listener-side direction/place/person and is more polite than そっち; selected place/direction overlaps V000576. 其方の席は空いています naturally indicates the seat on the addressee's side being available. That seat over there is available / 那邊的座位是空的 aligns; over there is contextual English and does not force distant あちら. Recommend against another selected-sense variant slot; retain the authored そちら reading rather than other dictionary readings of 其方."
  },
  {
    "selectionId": "V170S005D000032",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1006830",
      "sourceEntryId": "1006830",
      "japanese": "其の",
      "kana": "その",
      "sourcePosEvidence": [
        "adj-pn",
        "int"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000032",
      "sourceId": "N4-SRC-005",
      "entryId": "1006830",
      "japanese": "其の",
      "kana": "その",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-pn",
        "int"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000032",
      "romaji": "sono",
      "baseForm": "其の",
      "canonicalHeadword": "其の",
      "meanings": {
        "en": "that (before a noun)",
        "zh-TW": "那個（連體詞）"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "其の本を見せてください。",
      "coreExampleKana": "その ほんを みせて ください。",
      "coreExampleTranslations": {
        "en": "Please show me that book.",
        "zh-TW": "請讓我看那本書。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "其の",
      "kana": "その",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000578"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000578",
        "japanese": "その",
        "kana": "その",
        "pos": "Prenoun",
        "meanings": {
          "zh-TW": "那個；那",
          "en": "that"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000578"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "其の/その is explicitly attested as a prenominal demonstrative; the dictionary also records a filler use, which is outside the example. V000578 covers the selected demonstrative sense. Recommend against another written-variant slot. Raw adj-pn/int alternatives are evidence, not simultaneous controlled POS approvals.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "其の/その is explicitly attested as a prenominal demonstrative; the dictionary also records a filler use, which is outside the example. V000578 covers the selected demonstrative sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sono matches source その in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "其の/その is explicitly attested as a prenominal demonstrative; the dictionary also records a filler use, which is outside the example. V000578 covers the selected demonstrative sense. Original raw adj-pn/int is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "其の/その is explicitly attested as a prenominal demonstrative; the dictionary also records a filler use, which is outside the example. V000578 covers the selected demonstrative sense. Please show me that book / 請讓我看那本書 preserves the request and object; the Japanese does not explicitly name the recipient."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "其の本を見せてください naturally asks to see that book; the demonstrative modifies 本."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: その ほんを みせて ください。 其の本を見せてください naturally asks to see that book; the demonstrative modifies 本. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please show me that book / 請讓我看那本書 preserves the request and object; the Japanese does not explicitly name the recipient."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Please show me that book / 請讓我看那本書 preserves the request and object; the Japanese does not explicitly name the recipient."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another written-variant slot. Raw adj-pn/int alternatives are evidence, not simultaneous controlled POS approvals.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%85%B6%E3%81%AE-554958",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "其の/その is explicitly attested as a prenominal demonstrative; the dictionary also records a filler use, which is outside the example. V000578 covers the selected demonstrative sense."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1006830",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000578 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "其の/その is explicitly attested as a prenominal demonstrative; the dictionary also records a filler use, which is outside the example. V000578 covers the selected demonstrative sense. 其の本を見せてください naturally asks to see that book; the demonstrative modifies 本. Please show me that book / 請讓我看那本書 preserves the request and object; the Japanese does not explicitly name the recipient. Recommend against another written-variant slot. Raw adj-pn/int alternatives are evidence, not simultaneous controlled POS approvals."
  },
  {
    "selectionId": "V170S005D000033",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1006970",
      "sourceEntryId": "1006970",
      "japanese": "其れ",
      "kana": "それ",
      "sourcePosEvidence": [
        "pn"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000033",
      "sourceId": "N4-SRC-005",
      "entryId": "1006970",
      "japanese": "其れ",
      "kana": "それ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "pn"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000033",
      "romaji": "sore",
      "baseForm": "其れ",
      "canonicalHeadword": "其れ",
      "meanings": {
        "en": "that one",
        "zh-TW": "那個"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "其れは私の傘です。",
      "coreExampleKana": "それは わたしの かさです。",
      "coreExampleTranslations": {
        "en": "That is my umbrella.",
        "zh-TW": "那是我的傘。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "其れ",
      "kana": "それ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000579"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000579",
        "japanese": "それ",
        "kana": "それ",
        "pos": "N",
        "meanings": {
          "zh-TW": "那個",
          "en": "that"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000579"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "其れ/それ explicitly refers to a listener-side or previously mentioned entity, matching selected that in Master V000579. Recommend against a duplicate selected-sense variant; dictionary pronoun labeling and the Master N bucket are preserved as different metadata conventions, not proof of distinct lexical identities.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "其れ/それ explicitly refers to a listener-side or previously mentioned entity, matching selected that in Master V000579."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sore matches source それ in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "其れ/それ explicitly refers to a listener-side or previously mentioned entity, matching selected that in Master V000579. Original raw pn is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "其れ/それ explicitly refers to a listener-side or previously mentioned entity, matching selected that in Master V000579. That is my umbrella / 那是我的傘 agrees without adding a new owner or plural umbrellas."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "其れは私の傘です naturally identifies that as the speaker's umbrella; 私の is explicit possession."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: それは わたしの かさです。 其れは私の傘です naturally identifies that as the speaker's umbrella; 私の is explicit possession. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "That is my umbrella / 那是我的傘 agrees without adding a new owner or plural umbrellas."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "That is my umbrella / 那是我的傘 agrees without adding a new owner or plural umbrellas."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against a duplicate selected-sense variant; dictionary pronoun labeling and the Master N bucket are preserved as different metadata conventions, not proof of distinct lexical identities.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%85%B6%E3%82%8C-555591",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "其れ/それ explicitly refers to a listener-side or previously mentioned entity, matching selected that in Master V000579."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1006970",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000579 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "其れ/それ explicitly refers to a listener-side or previously mentioned entity, matching selected that in Master V000579. 其れは私の傘です naturally identifies that as the speaker's umbrella; 私の is explicit possession. That is my umbrella / 那是我的傘 agrees without adding a new owner or plural umbrellas. Recommend against a duplicate selected-sense variant; dictionary pronoun labeling and the Master N bucket are preserved as different metadata conventions, not proof of distinct lexical identities."
  },
  {
    "selectionId": "V170S005D000034",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1006980",
      "sourceEntryId": "1006980",
      "japanese": "其れから",
      "kana": "それから",
      "sourcePosEvidence": [
        "exp"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000034",
      "sourceId": "N4-SRC-005",
      "entryId": "1006980",
      "japanese": "其れから",
      "kana": "それから",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "exp"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000034",
      "romaji": "sorekara",
      "baseForm": "其れから",
      "canonicalHeadword": "其れから",
      "meanings": {
        "en": "after that; and then",
        "zh-TW": "然後；接著"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "其れから何をしましたか。",
      "coreExampleKana": "それから なにを しましたか。",
      "coreExampleTranslations": {
        "en": "What did you do after that?",
        "zh-TW": "接著你做了什麼？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "其れから",
      "kana": "それから",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000088"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000088",
        "japanese": "それから",
        "kana": "それから",
        "pos": "CONJ",
        "meanings": {
          "zh-TW": "然後；之後",
          "en": "and then; after that"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000088"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The inspected それから entry supports subsequent/additional connection; source 其れから retains its written variant, and V000088 already covers the selected after-that expression. Exact kanji presentation is not certified by the kana headword alone. Recommend against an extra slot for the current after-that sense; preserve raw exp versus dictionary conjunction/project CONJ distinctions and pending controlled POS.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected それから entry supports subsequent/additional connection; source 其れから retains its written variant, and V000088 already covers the selected after-that expression. Exact kanji presentation is not certified by the kana headword alone."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sorekara matches source それから in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected それから entry supports subsequent/additional connection; source 其れから retains its written variant, and V000088 already covers the selected after-that expression. Exact kanji presentation is not certified by the kana headword alone. Original raw exp is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "The inspected それから entry supports subsequent/additional connection; source 其れから retains its written variant, and V000088 already covers the selected after-that expression. Exact kanji presentation is not certified by the kana headword alone. What did you do after that / 接著你做了什麼 agrees; you is a plausible omitted subject, not encoded person marking."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "其れから何をしましたか naturally asks what happened next in a prior discourse context."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: それから なにを しましたか。 其れから何をしましたか naturally asks what happened next in a prior discourse context. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "What did you do after that / 接著你做了什麼 agrees; you is a plausible omitted subject, not encoded person marking."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "What did you do after that / 接著你做了什麼 agrees; you is a plausible omitted subject, not encoded person marking."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against an extra slot for the current after-that sense; preserve raw exp versus dictionary conjunction/project CONJ distinctions and pending controlled POS.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%9D%E3%82%8C%E3%81%8B%E3%82%89-555618",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected それから entry supports subsequent/additional connection; source 其れから retains its written variant, and V000088 already covers the selected after-that expression. Exact kanji presentation is not certified by the kana headword alone."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1006980",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000088 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "The inspected それから entry supports subsequent/additional connection; source 其れから retains its written variant, and V000088 already covers the selected after-that expression. Exact kanji presentation is not certified by the kana headword alone. 其れから何をしましたか naturally asks what happened next in a prior discourse context. What did you do after that / 接著你做了什麼 agrees; you is a plausible omitted subject, not encoded person marking. Recommend against an extra slot for the current after-that sense; preserve raw exp versus dictionary conjunction/project CONJ distinctions and pending controlled POS."
  },
  {
    "selectionId": "V170S005D000035",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1007000",
      "sourceEntryId": "1007000",
      "japanese": "其れで",
      "kana": "それで",
      "sourcePosEvidence": [
        "conj"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000035",
      "sourceId": "N4-SRC-005",
      "entryId": "1007000",
      "japanese": "其れで",
      "kana": "それで",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "conj"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000035",
      "romaji": "sorede",
      "baseForm": "其れで",
      "canonicalHeadword": "其れで",
      "meanings": {
        "en": "so; therefore",
        "zh-TW": "所以；因此"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "其れで遅れたのですね。",
      "coreExampleKana": "それで おくれたのですね。",
      "coreExampleTranslations": {
        "en": "So that is why you were late.",
        "zh-TW": "原來你是因此遲到的。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "其れで",
      "kana": "それで",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000913"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000913",
        "japanese": "それで",
        "kana": "それで",
        "pos": "CONJ",
        "meanings": {
          "zh-TW": "因此；所以",
          "en": "therefore; because of that"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000913"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The inspected それで entry supports reason/result connection, matching selected so/therefore in V000913. The source written form is retained without overclaiming independent exact-form attestation. Recommend against another selected-sense slot; do not confuse the whole connector with every pronoun-plus-instrumental-で use.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected それで entry supports reason/result connection, matching selected so/therefore in V000913. The source written form is retained without overclaiming independent exact-form attestation."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sorede matches source それで in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected それで entry supports reason/result connection, matching selected so/therefore in V000913. The source written form is retained without overclaiming independent exact-form attestation. Original raw conj is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "The inspected それで entry supports reason/result connection, matching selected so/therefore in V000913. The source written form is retained without overclaiming independent exact-form attestation. So that is why you were late / 原來你是因此遲到的 renders the explanatory force; you is context-inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "其れで遅れたのですね naturally confirms an inferred reason for lateness; ですね seeks agreement/explanation."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: それで おくれたのですね。 其れで遅れたのですね naturally confirms an inferred reason for lateness; ですね seeks agreement/explanation. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "So that is why you were late / 原來你是因此遲到的 renders the explanatory force; you is context-inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "So that is why you were late / 原來你是因此遲到的 renders the explanatory force; you is context-inferred."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another selected-sense slot; do not confuse the whole connector with every pronoun-plus-instrumental-で use.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%9D%E3%82%8C%E3%81%A7-555637",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected それで entry supports reason/result connection, matching selected so/therefore in V000913. The source written form is retained without overclaiming independent exact-form attestation."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1007000",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000913 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "The inspected それで entry supports reason/result connection, matching selected so/therefore in V000913. The source written form is retained without overclaiming independent exact-form attestation. 其れで遅れたのですね naturally confirms an inferred reason for lateness; ですね seeks agreement/explanation. So that is why you were late / 原來你是因此遲到的 renders the explanatory force; you is context-inferred. Recommend against another selected-sense slot; do not confuse the whole connector with every pronoun-plus-instrumental-で use."
  },
  {
    "selectionId": "V170S005D000036",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1007040",
      "sourceEntryId": "1007040",
      "japanese": "其れに",
      "kana": "それに",
      "sourcePosEvidence": [
        "conj"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000036",
      "sourceId": "N4-SRC-005",
      "entryId": "1007040",
      "japanese": "其れに",
      "kana": "それに",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "conj"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000036",
      "romaji": "soreni",
      "baseForm": "其れに",
      "canonicalHeadword": "其れに",
      "meanings": {
        "en": "besides; moreover",
        "zh-TW": "而且；此外"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "其れに値段も安いです。",
      "coreExampleKana": "それに ねだんも やすいです。",
      "coreExampleTranslations": {
        "en": "Besides, the price is low.",
        "zh-TW": "而且價格也便宜。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "其れに",
      "kana": "それに",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000914"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000914",
        "japanese": "それに",
        "kana": "それに",
        "pos": "CONJ",
        "meanings": {
          "zh-TW": "而且；此外",
          "en": "moreover"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000914"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The inspected それに entry supports additive moreover/besides; its historical adversative/result senses are not selected. V000914 covers the current additive sense. Recommend against an additional selected-sense variant slot. The connector is assessed as a whole, not automatically as target-particle に evidence.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected それに entry supports additive moreover/besides; its historical adversative/result senses are not selected. V000914 covers the current additive sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "soreni matches source それに in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected それに entry supports additive moreover/besides; its historical adversative/result senses are not selected. V000914 covers the current additive sense. Original raw conj is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "The inspected それに entry supports additive moreover/besides; its historical adversative/result senses are not selected. V000914 covers the current additive sense. Besides the price is low / 而且價格也便宜 preserves addition. English does not separately render も as also, but besides supplies the connective addition."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "其れに値段も安いです naturally adds low price to a preceding benefit; も reinforces the addition."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: それに ねだんも やすいです。 其れに値段も安いです naturally adds low price to a preceding benefit; も reinforces the addition. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Besides the price is low / 而且價格也便宜 preserves addition. English does not separately render も as also, but besides supplies the connective addition."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Besides the price is low / 而且價格也便宜 preserves addition. English does not separately render も as also, but besides supplies the connective addition."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against an additional selected-sense variant slot. The connector is assessed as a whole, not automatically as target-particle に evidence.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%9D%E3%82%8C%E3%81%AB-555653",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected それに entry supports additive moreover/besides; its historical adversative/result senses are not selected. V000914 covers the current additive sense."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1007040",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000914 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "The inspected それに entry supports additive moreover/besides; its historical adversative/result senses are not selected. V000914 covers the current additive sense. 其れに値段も安いです naturally adds low price to a preceding benefit; も reinforces the addition. Besides the price is low / 而且價格也便宜 preserves addition. English does not separately render も as also, but besides supplies the connective addition. Recommend against an additional selected-sense variant slot. The connector is assessed as a whole, not automatically as target-particle に evidence."
  },
  {
    "selectionId": "V170S005D000037",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1007060",
      "sourceEntryId": "1007060",
      "japanese": "それ程",
      "kana": "それほど",
      "sourcePosEvidence": [
        "adv"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000037",
      "sourceId": "N4-SRC-005",
      "entryId": "1007060",
      "japanese": "それ程",
      "kana": "それほど",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000037",
      "romaji": "sorehodo",
      "baseForm": "それ程",
      "canonicalHeadword": "それ程",
      "meanings": {
        "en": "to that extent; so much",
        "zh-TW": "那麼；那種程度"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "それ程難しくありません。",
      "coreExampleKana": "それほど むずかしく ありません。",
      "coreExampleTranslations": {
        "en": "It isn't that difficult.",
        "zh-TW": "沒有那麼難。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "それ程",
      "kana": "それほど",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000915"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000915",
        "japanese": "それほど",
        "kana": "それほど",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "到那種程度",
          "en": "to that extent"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000915"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "其れ程/それほど is attested for degree, including a not-particularly construction with negation; the source mixed spelling それ程 is preserved and V000915 covers the selected degree sense. Recommend against another written-variant slot; the generic to-that-extent gloss should be taught with context, not recast as always negative.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "其れ程/それほど is attested for degree, including a not-particularly construction with negation; the source mixed spelling それ程 is preserved and V000915 covers the selected degree sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "sorehodo matches source それほど in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "其れ程/それほど is attested for degree, including a not-particularly construction with negation; the source mixed spelling それ程 is preserved and V000915 covers the selected degree sense. Original raw adv is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "其れ程/それほど is attested for degree, including a not-particularly construction with negation; the source mixed spelling それ程 is preserved and V000915 covers the selected degree sense. It is not that difficult / 沒有那麼難 agrees with the degree-plus-negation scope."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "それ程難しくありません naturally means not that difficult; the adverbial degree use is distinct from a standalone noun claim."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: それほど むずかしく ありません。 それ程難しくありません naturally means not that difficult; the adverbial degree use is distinct from a standalone noun claim. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "It is not that difficult / 沒有那麼難 agrees with the degree-plus-negation scope."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "It is not that difficult / 沒有那麼難 agrees with the degree-plus-negation scope."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another written-variant slot; the generic to-that-extent gloss should be taught with context, not recast as always negative.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%85%B6%E3%82%8C%E7%A8%8B-555662",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "其れ程/それほど is attested for degree, including a not-particularly construction with negation; the source mixed spelling それ程 is preserved and V000915 covers the selected degree sense."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1007060",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000915 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "其れ程/それほど is attested for degree, including a not-particularly construction with negation; the source mixed spelling それ程 is preserved and V000915 covers the selected degree sense. それ程難しくありません naturally means not that difficult; the adverbial degree use is distinct from a standalone noun claim. It is not that difficult / 沒有那麼難 agrees with the degree-plus-negation scope. Recommend against another written-variant slot; the generic to-that-extent gloss should be taught with context, not recast as always negative."
  },
  {
    "selectionId": "V170S005D000038",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1007560",
      "sourceEntryId": "1007560",
      "japanese": "些とも",
      "kana": "ちっとも",
      "sourcePosEvidence": [
        "adv"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000038",
      "sourceId": "N4-SRC-005",
      "entryId": "1007560",
      "japanese": "些とも",
      "kana": "ちっとも",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000038",
      "romaji": "chittomo",
      "baseForm": "些とも",
      "canonicalHeadword": "些とも",
      "meanings": {
        "en": "not at all (with negative)",
        "zh-TW": "一點也不"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "些とも分かりません。",
      "coreExampleKana": "ちっとも わかりません。",
      "coreExampleTranslations": {
        "en": "I don't understand at all.",
        "zh-TW": "我一點也不懂。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "些とも",
      "kana": "ちっとも",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000949"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000949",
        "japanese": "ちっとも",
        "kana": "ちっとも",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "完全不",
          "en": "not at all"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000949"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "些とも/ちっとも is explicitly attested to intensify a following negative; rare positive senses are outside this draft. V000949 covers the selected not-at-all sense. Recommend against another marked-orthography slot. Lexical とも inside ちっとも is not automatically a productive companion/quotation particle.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "些とも/ちっとも is explicitly attested to intensify a following negative; rare positive senses are outside this draft. V000949 covers the selected not-at-all sense."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "chittomo matches source ちっとも in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "些とも/ちっとも is explicitly attested to intensify a following negative; rare positive senses are outside this draft. V000949 covers the selected not-at-all sense. Original raw adv is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "些とも/ちっとも is explicitly attested to intensify a following negative; rare positive senses are outside this draft. V000949 covers the selected not-at-all sense. Do not understand at all / 一點也不懂 preserves full negation rather than merely a little understanding; I/我 is inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "些とも分かりません naturally combines the adverb with negative 分かりません."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: ちっとも わかりません。 些とも分かりません naturally combines the adverb with negative 分かりません. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Do not understand at all / 一點也不懂 preserves full negation rather than merely a little understanding; I/我 is inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Do not understand at all / 一點也不懂 preserves full negation rather than merely a little understanding; I/我 is inferred."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another marked-orthography slot. Lexical とも inside ちっとも is not automatically a productive companion/quotation particle.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E4%BA%9B%E3%81%A8%E3%82%82-566144",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "些とも/ちっとも is explicitly attested to intensify a following negative; rare positive senses are outside this draft. V000949 covers the selected not-at-all sense."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1007560",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000949 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "些とも/ちっとも is explicitly attested to intensify a following negative; rare positive senses are outside this draft. V000949 covers the selected not-at-all sense. 些とも分かりません naturally combines the adverb with negative 分かりません. Do not understand at all / 一點也不懂 preserves full negation rather than merely a little understanding; I/我 is inferred. Recommend against another marked-orthography slot. Lexical とも inside ちっとも is not automatically a productive companion/quotation particle."
  },
  {
    "selectionId": "V170S005D000039",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1008190",
      "sourceEntryId": "1008190",
      "japanese": "詰らない",
      "kana": "つまらない",
      "sourcePosEvidence": [
        "adj-i"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000039",
      "sourceId": "N4-SRC-005",
      "entryId": "1008190",
      "japanese": "詰らない",
      "kana": "つまらない",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adj-i"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000039",
      "romaji": "tsumaranai",
      "baseForm": "詰らない",
      "canonicalHeadword": "詰らない",
      "meanings": {
        "en": "boring; trivial",
        "zh-TW": "無聊；沒意思"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "この映画は詰らないです。",
      "coreExampleKana": "この えいがは つまらないです。",
      "coreExampleTranslations": {
        "en": "This movie is boring.",
        "zh-TW": "這部電影很無聊。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "詰らない",
      "kana": "つまらない",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000443"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000443",
        "japanese": "詰まらない",
        "kana": "つまらない",
        "pos": "A-i",
        "meanings": {
          "zh-TW": "無聊的；沒意思的",
          "en": "boring; uninteresting"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000443"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "詰（ま）らない is explicitly attested for uninteresting or trivial; the selected boring-movie sense matches V000443 詰まらない. The dictionary labels its formation 連語 rather than certifying the project adj-i bucket. Recommend against a second slot for omitted-ま orthography; do not generate a new verb-negative construction solely to increase vocabulary or pattern counts.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "詰（ま）らない is explicitly attested for uninteresting or trivial; the selected boring-movie sense matches V000443 詰まらない. The dictionary labels its formation 連語 rather than certifying the project adj-i bucket."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "tsumaranai matches source つまらない in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "詰（ま）らない is explicitly attested for uninteresting or trivial; the selected boring-movie sense matches V000443 詰まらない. The dictionary labels its formation 連語 rather than certifying the project adj-i bucket. Original raw adj-i is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "詰（ま）らない is explicitly attested for uninteresting or trivial; the selected boring-movie sense matches V000443 詰まらない. The dictionary labels its formation 連語 rather than certifying the project adj-i bucket. This movie is boring / 這部電影很無聊 aligns; trivial is a broader gloss not necessarily a claim about this movie's importance."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この映画は詰らないです naturally evaluates the movie as boring; supplied つまらない reading and polite predicate are coherent."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: この えいがは つまらないです。 この映画は詰らないです naturally evaluates the movie as boring; supplied つまらない reading and polite predicate are coherent. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This movie is boring / 這部電影很無聊 aligns; trivial is a broader gloss not necessarily a claim about this movie's importance."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "This movie is boring / 這部電影很無聊 aligns; trivial is a broader gloss not necessarily a claim about this movie's importance."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against a second slot for omitted-ま orthography; do not generate a new verb-negative construction solely to increase vocabulary or pattern counts.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%A9%B0%E3%82%89%E3%81%AA%E3%81%84-572462",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "詰（ま）らない is explicitly attested for uninteresting or trivial; the selected boring-movie sense matches V000443 詰まらない. The dictionary labels its formation 連語 rather than certifying the project adj-i bucket."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1008190",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000443 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "詰（ま）らない is explicitly attested for uninteresting or trivial; the selected boring-movie sense matches V000443 詰まらない. The dictionary labels its formation 連語 rather than certifying the project adj-i bucket. この映画は詰らないです naturally evaluates the movie as boring; supplied つまらない reading and polite predicate are coherent. This movie is boring / 這部電影很無聊 aligns; trivial is a broader gloss not necessarily a claim about this movie's importance. Recommend against a second slot for omitted-ま orthography; do not generate a new verb-negative construction solely to increase vocabulary or pattern counts."
  },
  {
    "selectionId": "V170S005D000040",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1008490",
      "sourceEntryId": "1008490",
      "japanese": "と",
      "kana": "と",
      "sourcePosEvidence": [
        "conj",
        "prt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000040",
      "sourceId": "N4-SRC-005",
      "entryId": "1008490",
      "japanese": "と",
      "kana": "と",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "conj",
        "prt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000040",
      "romaji": "to",
      "baseForm": "と",
      "canonicalHeadword": "と",
      "meanings": {
        "en": "and; with (particle)",
        "zh-TW": "和；與（助詞）"
      },
      "reviewNote": "Provisional only: verify orthographic equivalence to Master, lexical reading and JLPT suitability before any approval.",
      "coreExampleJapanese": "母と公園に行きます。",
      "coreExampleKana": "ははと こうえんに いきます。",
      "coreExampleTranslations": {
        "en": "I go to the park with my mother.",
        "zh-TW": "我和母親一起去公園。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "と",
      "kana": "と",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000430"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000430",
        "japanese": "戸",
        "kana": "と",
        "pos": "N",
        "meanings": {
          "zh-TW": "門；拉門",
          "en": "door; sliding door"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DISTINCT_HOMOPHONE",
      "masterIds": [
        "V000430"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "DISTINCT_GRAMMATICAL_FUNCTION",
      "masterLocaleLimitations": [],
      "rationale": "The inspected と entry explicitly marks a companion among its particle functions. This differs in sense and POS from Master 戸/と V000430 door; raw source conj/prt alternatives remain evidence. Defer homophone adjudication and curriculum placement in the existing particle/Help model versus an additional lexical slot. Do not reject it as door, manufacture a controlled POS decision, or generalize this example to quotation/conditional と.",
      "adjudicated": false
    },
    "recommendation": "DEFER_FOR_EVIDENCE",
    "issueCategory": "PARTICLE_HOMOPHONE_AND_CURRICULUM",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected と entry explicitly marks a companion among its particle functions. This differs in sense and POS from Master 戸/と V000430 door; raw source conj/prt alternatives remain evidence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "to matches source と in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected と entry explicitly marks a companion among its particle functions. This differs in sense and POS from Master 戸/と V000430 door; raw source conj/prt alternatives remain evidence. Original raw conj/prt is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "The inspected と entry explicitly marks a companion among its particle functions. This differs in sense and POS from Master 戸/と V000430 door; raw source conj/prt alternatives remain evidence. Go to the park with my mother / 我和母親一起去公園 preserves companionship. I/my is inferred in English, while 母 supports the speaker-family context."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "母と公園に行きます naturally uses companion と; the park is destination with に and is not the noun 戸."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: ははと こうえんに いきます。 母と公園に行きます naturally uses companion と; the park is destination with に and is not the noun 戸. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Go to the park with my mother / 我和母親一起去公園 preserves companionship. I/my is inferred in English, while 母 supports the speaker-family context."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Go to the park with my mother / 我和母親一起去公園 preserves companionship. I/my is inferred in English, while 母 supports the speaker-family context."
      },
      "curriculumRegister": {
        "finding": "DEFER_FOR_EVIDENCE",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Defer homophone adjudication and curriculum placement in the existing particle/Help model versus an additional lexical slot. Do not reject it as door, manufacture a controlled POS decision, or generalize this example to quotation/conditional と.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%A8-579147",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected と entry explicitly marks a companion among its particle functions. This differs in sense and POS from Master 戸/と V000430 door; raw source conj/prt alternatives remain evidence."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1008490",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Adjudicate particle と versus noun 戸 without equating same kana with duplicate sense.",
      "Decide vocabulary-slot versus existing particle/Help placement; preserve raw conj/prt rather than inventing controlled approval."
    ],
    "rationale": "The inspected と entry explicitly marks a companion among its particle functions. This differs in sense and POS from Master 戸/と V000430 door; raw source conj/prt alternatives remain evidence. 母と公園に行きます naturally uses companion と; the park is destination with に and is not the noun 戸. Go to the park with my mother / 我和母親一起去公園 preserves companionship. I/my is inferred in English, while 母 supports the speaker-family context. Defer homophone adjudication and curriculum placement in the existing particle/Help model versus an additional lexical slot. Do not reject it as door, manufacture a controlled POS decision, or generalize this example to quotation/conditional と."
  },
  {
    "selectionId": "V170S005D000041",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1008630",
      "sourceEntryId": "1008630",
      "japanese": "迚も",
      "kana": "とても",
      "sourcePosEvidence": [
        "adv"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000041",
      "sourceId": "N4-SRC-005",
      "entryId": "1008630",
      "japanese": "迚も",
      "kana": "とても",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000041",
      "romaji": "totemo",
      "baseForm": "迚も",
      "canonicalHeadword": "迚も",
      "meanings": {
        "en": "very; extremely",
        "zh-TW": "非常；很"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "今日は迚も暑いです。",
      "coreExampleKana": "きょうは とても あついです。",
      "coreExampleTranslations": {
        "en": "It is very hot today.",
        "zh-TW": "今天非常熱。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "迚も",
      "kana": "とても",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000438"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000438",
        "japanese": "とても",
        "kana": "とても",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "非常",
          "en": "very"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000438"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "迚も/とても is explicitly attested as very/extremely, besides an impossible-with-negative use; the positive degree sense matches V000438. Recommend against another marked written-variant slot; preserve the distinction between positive very and negative cannot-possibly readings.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "迚も/とても is explicitly attested as very/extremely, besides an impossible-with-negative use; the positive degree sense matches V000438."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "totemo matches source とても in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "迚も/とても is explicitly attested as very/extremely, besides an impossible-with-negative use; the positive degree sense matches V000438. Original raw adv is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "迚も/とても is explicitly attested as very/extremely, besides an impossible-with-negative use; the positive degree sense matches V000438. Very hot today / 今天非常熱 agrees with the degree and temporal reference."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "今日は迚も暑いです naturally describes a very hot day; no negative impossibility sense is selected."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: きょうは とても あついです。 今日は迚も暑いです naturally describes a very hot day; no negative impossibility sense is selected. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Very hot today / 今天非常熱 agrees with the degree and temporal reference."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Very hot today / 今天非常熱 agrees with the degree and temporal reference."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another marked written-variant slot; preserve the distinction between positive very and negative cannot-possibly readings.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%BF%9A%E3%82%82-584164",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "迚も/とても is explicitly attested as very/extremely, besides an impossible-with-negative use; the positive degree sense matches V000438."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1008630",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000438 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "迚も/とても is explicitly attested as very/extremely, besides an impossible-with-negative use; the positive degree sense matches V000438. 今日は迚も暑いです naturally describes a very hot day; no negative impossibility sense is selected. Very hot today / 今天非常熱 agrees with the degree and temporal reference. Recommend against another marked written-variant slot; preserve the distinction between positive very and negative cannot-possibly readings."
  },
  {
    "selectionId": "V170S005D000042",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1008910",
      "sourceEntryId": "1008910",
      "japanese": "如何",
      "kana": "どう",
      "sourcePosEvidence": [
        "adv"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000042",
      "sourceId": "N4-SRC-005",
      "entryId": "1008910",
      "japanese": "如何",
      "kana": "どう",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000042",
      "romaji": "dou",
      "baseForm": "如何",
      "canonicalHeadword": "如何",
      "meanings": {
        "en": "how; in what way",
        "zh-TW": "怎樣；如何"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "これは如何使いますか。",
      "coreExampleKana": "これは どう つかいますか。",
      "coreExampleTranslations": {
        "en": "How do you use this?",
        "zh-TW": "這個怎麼用？"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "如何",
      "kana": "どう",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000595"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000595",
        "japanese": "どう",
        "kana": "どう",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "如何；怎麼樣",
          "en": "how"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000595"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The inspected 如何 page separately attests どう as a manner/state question, despite its prominent いかが/いかん headings. V000595 covers selected how. Recommend against another written-variant slot; do not replace source どう with page-title いかが or create a different polite-register identity.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 如何 page separately attests どう as a manner/state question, despite its prominent いかが/いかん headings. V000595 covers selected how."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "dou matches source どう in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 如何 page separately attests どう as a manner/state question, despite its prominent いかが/いかん headings. V000595 covers selected how. Original raw adv is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "The inspected 如何 page separately attests どう as a manner/state question, despite its prominent いかが/いかん headings. V000595 covers selected how. How do you use this / 這個怎麼用 agrees; generic you is contextual, not explicit in the Japanese."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "これは如何使いますか naturally asks how to use this under the supplied どう reading, not how pleasant it is."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: これは どう つかいますか。 これは如何使いますか naturally asks how to use this under the supplied どう reading, not how pleasant it is. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "How do you use this / 這個怎麼用 agrees; generic you is contextual, not explicit in the Japanese."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "How do you use this / 這個怎麼用 agrees; generic you is contextual, not explicit in the Japanese."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another written-variant slot; do not replace source どう with page-title いかが or create a different polite-register identity.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E5%A6%82%E4%BD%95-430876",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected 如何 page separately attests どう as a manner/state question, despite its prominent いかが/いかん headings. V000595 covers selected how."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1008910",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000595 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "The inspected 如何 page separately attests どう as a manner/state question, despite its prominent いかが/いかん headings. V000595 covers selected how. これは如何使いますか naturally asks how to use this under the supplied どう reading, not how pleasant it is. How do you use this / 這個怎麼用 agrees; generic you is contextual, not explicit in the Japanese. Recommend against another written-variant slot; do not replace source どう with page-title いかが or create a different polite-register identity."
  },
  {
    "selectionId": "V170S005D000043",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1012500",
      "sourceEntryId": "1012500",
      "japanese": "若し",
      "kana": "もし",
      "sourcePosEvidence": [
        "adv"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000043",
      "sourceId": "N4-SRC-005",
      "entryId": "1012500",
      "japanese": "若し",
      "kana": "もし",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000043",
      "romaji": "moshi",
      "baseForm": "若し",
      "canonicalHeadword": "若し",
      "meanings": {
        "en": "if; supposing",
        "zh-TW": "如果；假如"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "若し雨なら家にいます。",
      "coreExampleKana": "もし あめなら いえに います。",
      "coreExampleTranslations": {
        "en": "If it rains, I'll stay home.",
        "zh-TW": "如果下雨，我會待在家。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "若し",
      "kana": "もし",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001114"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001114",
        "japanese": "もし",
        "kana": "もし",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "待審：if",
          "en": "if"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001114"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001114",
          "locale": "zh-TW",
          "value": "待審：if",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "若し/もし is explicitly attested as an adverb accompanying a hypothetical condition, matching V001114 English if. Its current Master Traditional Chinese value is 待審：if, a retained placeholder, not confirmed bilingual equivalence. Recommend against another slot for the selected conditional adverb identity, based on dictionary/reading/English comparison. Preserve and disclose the existing Master locale limitation; do not silently repair or endorse its Chinese text.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "VARIANT_DUPLICATE_WITH_MASTER_LOCALE_LIMITATION",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "若し/もし is explicitly attested as an adverb accompanying a hypothetical condition, matching V001114 English if. Its current Master Traditional Chinese value is 待審：if, a retained placeholder, not confirmed bilingual equivalence."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "moshi matches source もし in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "若し/もし is explicitly attested as an adverb accompanying a hypothetical condition, matching V001114 English if. Its current Master Traditional Chinese value is 待審：if, a retained placeholder, not confirmed bilingual equivalence. Original raw adv is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "MASTER_LOCALE_EVIDENCE_LIMITED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "若し/もし is explicitly attested as an adverb accompanying a hypothetical condition, matching V001114 English if. Its current Master Traditional Chinese value is 待審：if, a retained placeholder, not confirmed bilingual equivalence. If it rains I will stay home / 如果下雨我會待在家 aligns by AI judgment. This validates neither the Master placeholder nor a claim that もし itself inflects."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "若し雨なら家にいます naturally states remaining at home in a hypothetical rainy condition; なら supplies the condition, not もし alone."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: もし あめなら いえに います。 若し雨なら家にいます naturally states remaining at home in a hypothetical rainy condition; なら supplies the condition, not もし alone. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "If it rains I will stay home / 如果下雨我會待在家 aligns by AI judgment. This validates neither the Master placeholder nor a claim that もし itself inflects."
      },
      "traditionalChinese": {
        "finding": "MASTER_LOCALE_EVIDENCE_LIMITED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "If it rains I will stay home / 如果下雨我會待在家 aligns by AI judgment. This validates neither the Master placeholder nor a claim that もし itself inflects."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another slot for the selected conditional adverb identity, based on dictionary/reading/English comparison. Preserve and disclose the existing Master locale limitation; do not silently repair or endorse its Chinese text.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E8%8B%A5%E3%81%97-645497",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "若し/もし is explicitly attested as an adverb accompanying a hypothetical condition, matching V001114 English if. Its current Master Traditional Chinese value is 待審：if, a retained placeholder, not confirmed bilingual equivalence."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1012500",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V001114 and assess any distinct replacement before reallocating the slot.",
      "Review existing Master V001114 zh-TW value 待審：if separately; this report retains it without bilingual approval."
    ],
    "rationale": "若し/もし is explicitly attested as an adverb accompanying a hypothetical condition, matching V001114 English if. Its current Master Traditional Chinese value is 待審：if, a retained placeholder, not confirmed bilingual equivalence. 若し雨なら家にいます naturally states remaining at home in a hypothetical rainy condition; なら supplies the condition, not もし alone. If it rains I will stay home / 如果下雨我會待在家 aligns by AI judgment. This validates neither the Master placeholder nor a claim that もし itself inflects. Recommend against another slot for the selected conditional adverb identity, based on dictionary/reading/English comparison. Preserve and disclose the existing Master locale limitation; do not silently repair or endorse its Chinese text."
  },
  {
    "selectionId": "V170S005D000044",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1012800",
      "sourceEntryId": "1012800",
      "japanese": "漸と",
      "kana": "やっと",
      "sourcePosEvidence": [
        "adv"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000044",
      "sourceId": "N4-SRC-005",
      "entryId": "1012800",
      "japanese": "漸と",
      "kana": "やっと",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "adv"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000044",
      "romaji": "yatto",
      "baseForm": "漸と",
      "canonicalHeadword": "漸と",
      "meanings": {
        "en": "finally; at last",
        "zh-TW": "終於；好不容易"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "漸と仕事が終わりました。",
      "coreExampleKana": "やっと しごとが おわりました。",
      "coreExampleTranslations": {
        "en": "I finally finished my work.",
        "zh-TW": "我終於完成工作了。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "漸と",
      "kana": "やっと",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V001127"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V001127",
        "japanese": "やっと",
        "kana": "やっと",
        "pos": "ADV",
        "meanings": {
          "zh-TW": "待審：at last",
          "en": "at last"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V001127"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [
        {
          "masterId": "V001127",
          "locale": "zh-TW",
          "value": "待審：at last",
          "status": "EXISTING_MASTER_MEANING_UNVERIFIED"
        }
      ],
      "rationale": "漸と/やっと is explicitly attested for eventual realization after effort/time, matching V001127 English at last. Its Master Chinese 待審：at last remains a placeholder. Recommend against another selected-sense variant slot while preserving the current Master placeholder and independent locale-review need. No approved Master content is modified.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "VARIANT_DUPLICATE_WITH_MASTER_LOCALE_LIMITATION",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "漸と/やっと is explicitly attested for eventual realization after effort/time, matching V001127 English at last. Its Master Chinese 待審：at last remains a placeholder."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yatto matches source やっと in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "漸と/やっと is explicitly attested for eventual realization after effort/time, matching V001127 English at last. Its Master Chinese 待審：at last remains a placeholder. Original raw adv is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "MASTER_LOCALE_EVIDENCE_LIMITED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "漸と/やっと is explicitly attested for eventual realization after effort/time, matching V001127 English at last. Its Master Chinese 待審：at last remains a placeholder. Finally finished my work / 終於完成工作 agrees with completion and effort/delay implication; I/my is contextual. Master Chinese is not used as a verified translation reference."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "漸と仕事が終わりました naturally states work finally ending; English I finished is a pragmatic agentive rendering of the Japanese intransitive event."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: やっと しごとが おわりました。 漸と仕事が終わりました naturally states work finally ending; English I finished is a pragmatic agentive rendering of the Japanese intransitive event. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Finally finished my work / 終於完成工作 agrees with completion and effort/delay implication; I/my is contextual. Master Chinese is not used as a verified translation reference."
      },
      "traditionalChinese": {
        "finding": "MASTER_LOCALE_EVIDENCE_LIMITED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Finally finished my work / 終於完成工作 agrees with completion and effort/delay implication; I/my is contextual. Master Chinese is not used as a verified translation reference."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another selected-sense variant slot while preserving the current Master placeholder and independent locale-review need. No approved Master content is modified.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%BC%B8%E3%81%A8-648653",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "漸と/やっと is explicitly attested for eventual realization after effort/time, matching V001127 English at last. Its Master Chinese 待審：at last remains a placeholder."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1012800",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V001127 and assess any distinct replacement before reallocating the slot.",
      "Review existing Master V001127 zh-TW value 待審：at last separately; this report retains it without bilingual approval."
    ],
    "rationale": "漸と/やっと is explicitly attested for eventual realization after effort/time, matching V001127 English at last. Its Master Chinese 待審：at last remains a placeholder. 漸と仕事が終わりました naturally states work finally ending; English I finished is a pragmatic agentive rendering of the Japanese intransitive event. Finally finished my work / 終於完成工作 agrees with completion and effort/delay implication; I/my is contextual. Master Chinese is not used as a verified translation reference. Recommend against another selected-sense variant slot while preserving the current Master placeholder and independent locale-review need. No approved Master content is modified."
  },
  {
    "selectionId": "V170S005D000045",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1012980",
      "sourceEntryId": "1012980",
      "japanese": "遣る",
      "kana": "やる",
      "sourcePosEvidence": [
        "aux-v",
        "suf",
        "v5r",
        "vi",
        "vt"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000045",
      "sourceId": "N4-SRC-005",
      "entryId": "1012980",
      "japanese": "遣る",
      "kana": "やる",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "aux-v",
        "suf",
        "v5r",
        "vi",
        "vt"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000045",
      "romaji": "yaru",
      "baseForm": "遣る",
      "canonicalHeadword": "遣る",
      "meanings": {
        "en": "to do; to give",
        "zh-TW": "做；給予"
      },
      "reviewNote": "Historical orthography or possible existing Master equivalent; require explicit linguistic and curricular review.",
      "coreExampleJapanese": "明日その仕事を遣る予定です。",
      "coreExampleKana": "あした その しごとを やる よていです。",
      "coreExampleTranslations": {
        "en": "I plan to do that work tomorrow.",
        "zh-TW": "我打算明天做那項工作。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "遣る",
      "kana": "やる",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000459"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000459",
        "japanese": "やる",
        "kana": "やる",
        "pos": "V1",
        "meanings": {
          "zh-TW": "做；給（較口語）",
          "en": "do; give"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000459"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "遣る/やる is explicitly attested for doing work and other senses including giving to someone lower in status or animals. V000459 covers the selected do/give identity. Recommend against another written-variant slot for the selected work-doing sense. Preserve all aux-v/suf/v5r/vi/vt tags without claiming the example illustrates each or adding new conjugation logic.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "遣る/やる is explicitly attested for doing work and other senses including giving to someone lower in status or animals. V000459 covers the selected do/give identity."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "yaru matches source やる in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "遣る/やる is explicitly attested for doing work and other senses including giving to someone lower in status or animals. V000459 covers the selected do/give identity. Original raw aux-v/suf/v5r/vi/vt is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "遣る/やる is explicitly attested for doing work and other senses including giving to someone lower in status or animals. V000459 covers the selected do/give identity. Plan to do that work tomorrow / 打算明天做那項工作 agrees. Generic give/給予 is broader than polite universal transfer; recipient/status context must be taught separately."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "明日その仕事を遣る予定です naturally plans doing that work tomorrow; the work is marked with を."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: あした その しごとを やる よていです。 明日その仕事を遣る予定です naturally plans doing that work tomorrow; the work is marked with を. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Plan to do that work tomorrow / 打算明天做那項工作 agrees. Generic give/給予 is broader than polite universal transfer; recipient/status context must be taught separately."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Plan to do that work tomorrow / 打算明天做那項工作 agrees. Generic give/給予 is broader than polite universal transfer; recipient/status context must be taught separately."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another written-variant slot for the selected work-doing sense. Preserve all aux-v/suf/v5r/vi/vt tags without claiming the example illustrates each or adding new conjugation logic.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E9%81%A3%E3%82%8B-649916",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "遣る/やる is explicitly attested for doing work and other senses including giving to someone lower in status or animals. V000459 covers the selected do/give identity."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1012980",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000459 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "遣る/やる is explicitly attested for doing work and other senses including giving to someone lower in status or animals. V000459 covers the selected do/give identity. 明日その仕事を遣る予定です naturally plans doing that work tomorrow; the work is marked with を. Plan to do that work tomorrow / 打算明天做那項工作 agrees. Generic give/給予 is broader than polite universal transfer; recipient/status context must be taught separately. Recommend against another written-variant slot for the selected work-doing sense. Preserve all aux-v/suf/v5r/vi/vt tags without claiming the example illustrates each or adding new conjugation logic."
  },
  {
    "selectionId": "V170S005D000046",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1015840",
      "sourceEntryId": "1015840",
      "japanese": "亜細亜",
      "kana": "アジア",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000046",
      "sourceId": "N4-SRC-005",
      "entryId": "1015840",
      "japanese": "亜細亜",
      "kana": "アジア",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000046",
      "romaji": "ajia",
      "baseForm": "亜細亜",
      "canonicalHeadword": "亜細亜",
      "meanings": {
        "en": "Asia",
        "zh-TW": "亞洲"
      },
      "reviewNote": "Historical or rare kanji spelling: check modern orthography, duplicate Master equivalents, kana fidelity, and curriculum suitability before approval.",
      "coreExampleJapanese": "亜細亜には多くの国があります。",
      "coreExampleKana": "アジアには おおくの くにが あります。",
      "coreExampleTranslations": {
        "en": "There are many countries in Asia.",
        "zh-TW": "亞洲有許多國家。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "亜細亜",
      "kana": "アジア",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000611"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000611",
        "japanese": "アジア",
        "kana": "アジア",
        "pos": "N",
        "meanings": {
          "zh-TW": "亞洲",
          "en": "Asia"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000611"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "漢字ペディア explicitly attests 亜細亜/アジア for Asia, matching V000611 アジア. Recommend against another ateji slot for the same geographic identity; standard katakana presentation and the retained written variant require editorial choice, not a new approved word.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "漢字ペディア explicitly attests 亜細亜/アジア for Asia, matching V000611 アジア."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "ajia matches source アジア in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "漢字ペディア explicitly attests 亜細亜/アジア for Asia, matching V000611 アジア. Original raw n is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "漢字ペディア explicitly attests 亜細亜/アジア for Asia, matching V000611 アジア. Many countries in Asia / 亞洲有許多國家 aligns; no current country count, disputed boundary or population statistic is inferred."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "亜細亜には多くの国があります naturally states many countries exist in Asia; アジア is the authored reading."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: アジアには おおくの くにが あります。 亜細亜には多くの国があります naturally states many countries exist in Asia; アジア is the authored reading. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Many countries in Asia / 亞洲有許多國家 aligns; no current country count, disputed boundary or population statistic is inferred."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Many countries in Asia / 亞洲有許多國家 aligns; no current country count, disputed boundary or population statistic is inferred."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another ateji slot for the same geographic identity; standard katakana presentation and the retained written variant require editorial choice, not a new approved word.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kotoba/0000001500",
        "dictionary": "漢字ペディア（日本漢字能力検定協会）",
        "verifiedOn": "2026-10-23",
        "summary": "漢字ペディア explicitly attests 亜細亜/アジア for Asia, matching V000611 アジア."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1015840",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000611 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "漢字ペディア explicitly attests 亜細亜/アジア for Asia, matching V000611 アジア. 亜細亜には多くの国があります naturally states many countries exist in Asia; アジア is the authored reading. Many countries in Asia / 亞洲有許多國家 aligns; no current country count, disputed boundary or population statistic is inferred. Recommend against another ateji slot for the same geographic identity; standard katakana presentation and the retained written variant require editorial choice, not a new approved word."
  },
  {
    "selectionId": "V170S005D000047",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1039140",
      "sourceEntryId": "1039140",
      "japanese": "咖哩",
      "kana": "カレー",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000047",
      "sourceId": "N4-SRC-005",
      "entryId": "1039140",
      "japanese": "咖哩",
      "kana": "カレー",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000047",
      "romaji": "karee",
      "baseForm": "咖哩",
      "canonicalHeadword": "咖哩",
      "meanings": {
        "en": "curry",
        "zh-TW": "咖哩"
      },
      "reviewNote": "Historical or rare kanji spelling: check modern orthography, duplicate Master equivalents, kana fidelity, and curriculum suitability before approval.",
      "coreExampleJapanese": "今夜は咖哩を食べます。",
      "coreExampleKana": "こんやは カレーを たべます。",
      "coreExampleTranslations": {
        "en": "I will eat curry tonight.",
        "zh-TW": "今晚我要吃咖哩。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "咖哩",
      "kana": "カレー",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000543"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000543",
        "japanese": "カレー",
        "kana": "カレー",
        "pos": "N",
        "meanings": {
          "zh-TW": "咖哩",
          "en": "curry"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000543"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The inspected カレー entry supports curry sauce/powder or curry rice. The source exact 咖哩 spelling is retained but not independently certified by that kana-only entry. V000543 covers the selected food identity. Recommend against another selected food-sense variant slot. Do not treat Traditional Chinese 咖哩 alone as independent Japanese spelling evidence; exact source orthography remains a presentation-evidence limitation.",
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
        "rationale": "The inspected カレー entry supports curry sauce/powder or curry rice. The source exact 咖哩 spelling is retained but not independently certified by that kana-only entry. V000543 covers the selected food identity."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "karee matches source カレー in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected カレー entry supports curry sauce/powder or curry rice. The source exact 咖哩 spelling is retained but not independently certified by that kana-only entry. V000543 covers the selected food identity. Original raw n is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "The inspected カレー entry supports curry sauce/powder or curry rice. The source exact 咖哩 spelling is retained but not independently certified by that kana-only entry. V000543 covers the selected food identity. Eat curry tonight / 今晚吃咖哩 selects the food, not the homophonous French city Calais also found on the page; I/我 and intention are contextual."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "今夜は咖哩を食べます naturally refers to eating curry tonight under the source カレー reading."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: こんやは カレーを たべます。 今夜は咖哩を食べます naturally refers to eating curry tonight under the source カレー reading. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Eat curry tonight / 今晚吃咖哩 selects the food, not the homophonous French city Calais also found on the page; I/我 and intention are contextual."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Eat curry tonight / 今晚吃咖哩 selects the food, not the homophonous French city Calais also found on the page; I/我 and intention are contextual."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another selected food-sense variant slot. Do not treat Traditional Chinese 咖哩 alone as independent Japanese spelling evidence; exact source orthography remains a presentation-evidence limitation.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E3%81%8B%E3%82%8C%E3%83%BC-1519816",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected カレー entry supports curry sauce/powder or curry rice. The source exact 咖哩 spelling is retained but not independently certified by that kana-only entry. V000543 covers the selected food identity."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1039140",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000543 and assess any distinct replacement before reallocating the slot.",
      "Exact 咖哩 spelling remains source-only in this assessment; the inspected カレー entry verifies the food sense, not that written form."
    ],
    "rationale": "The inspected カレー entry supports curry sauce/powder or curry rice. The source exact 咖哩 spelling is retained but not independently certified by that kana-only entry. V000543 covers the selected food identity. 今夜は咖哩を食べます naturally refers to eating curry tonight under the source カレー reading. Eat curry tonight / 今晚吃咖哩 selects the food, not the homophonous French city Calais also found on the page; I/我 and intention are contextual. Recommend against another selected food-sense variant slot. Do not treat Traditional Chinese 咖哩 alone as independent Japanese spelling evidence; exact source orthography remains a presentation-evidence limitation."
  },
  {
    "selectionId": "V170S005D000048",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1040060",
      "sourceEntryId": "1040060",
      "japanese": "瓦斯",
      "kana": "ガス",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000048",
      "sourceId": "N4-SRC-005",
      "entryId": "1040060",
      "japanese": "瓦斯",
      "kana": "ガス",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000048",
      "romaji": "gasu",
      "baseForm": "瓦斯",
      "canonicalHeadword": "瓦斯",
      "meanings": {
        "en": "gas",
        "zh-TW": "瓦斯；氣體"
      },
      "reviewNote": "Historical or rare kanji spelling: check modern orthography, duplicate Master equivalents, kana fidelity, and curriculum suitability before approval.",
      "coreExampleJapanese": "瓦斯の元栓を閉めました。",
      "coreExampleKana": "ガスの もとせんを しめました。",
      "coreExampleTranslations": {
        "en": "I shut off the gas valve.",
        "zh-TW": "我關上了瓦斯總開關。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "瓦斯",
      "kana": "ガス",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000715"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000715",
        "japanese": "ガス",
        "kana": "ガス",
        "pos": "N",
        "meanings": {
          "zh-TW": "瓦斯；氣體",
          "en": "gas"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000715"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "瓦斯/ガス is explicitly attested for gas, including fuel gas; V000715 covers that selected identity. Recommend against another full-kanji slot for the selected fuel-gas sense; do not import every dictionary fog/gasoline extension into this example.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "瓦斯/ガス is explicitly attested for gas, including fuel gas; V000715 covers that selected identity."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "gasu matches source ガス in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "瓦斯/ガス is explicitly attested for gas, including fuel gas; V000715 covers that selected identity. Original raw n is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "瓦斯/ガス is explicitly attested for gas, including fuel gas; V000715 covers that selected identity. Shut off the gas valve / 關上瓦斯總開關 agrees; this sentence reports an action, not a complete gas-safety procedure."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "瓦斯の元栓を閉めました naturally describes closing the main gas valve."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: ガスの もとせんを しめました。 瓦斯の元栓を閉めました naturally describes closing the main gas valve. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Shut off the gas valve / 關上瓦斯總開關 agrees; this sentence reports an action, not a complete gas-safety procedure."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Shut off the gas valve / 關上瓦斯總開關 agrees; this sentence reports an action, not a complete gas-safety procedure."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another full-kanji slot for the selected fuel-gas sense; do not import every dictionary fog/gasoline extension into this example.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%93%A6%E6%96%AF-462501",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "瓦斯/ガス is explicitly attested for gas, including fuel gas; V000715 covers that selected identity."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1040060",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000715 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "瓦斯/ガス is explicitly attested for gas, including fuel gas; V000715 covers that selected identity. 瓦斯の元栓を閉めました naturally describes closing the main gas valve. Shut off the gas valve / 關上瓦斯總開關 agrees; this sentence reports an action, not a complete gas-safety procedure. Recommend against another full-kanji slot for the selected fuel-gas sense; do not import every dictionary fog/gasoline extension into this example."
  },
  {
    "selectionId": "V170S005D000049",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1040380",
      "sourceEntryId": "1040380",
      "japanese": "硝子",
      "kana": "ガラス",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000049",
      "sourceId": "N4-SRC-005",
      "entryId": "1040380",
      "japanese": "硝子",
      "kana": "ガラス",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000049",
      "romaji": "garasu",
      "baseForm": "硝子",
      "canonicalHeadword": "硝子",
      "meanings": {
        "en": "glass (material)",
        "zh-TW": "玻璃"
      },
      "reviewNote": "Historical or rare kanji spelling: check modern orthography, duplicate Master equivalents, kana fidelity, and curriculum suitability before approval.",
      "coreExampleJapanese": "窓の硝子が割れました。",
      "coreExampleKana": "まどの ガラスが われました。",
      "coreExampleTranslations": {
        "en": "The window glass broke.",
        "zh-TW": "窗戶玻璃破了。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "硝子",
      "kana": "ガラス",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000733"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000733",
        "japanese": "ガラス",
        "kana": "ガラス",
        "pos": "N",
        "meanings": {
          "zh-TW": "玻璃",
          "en": "glass pane"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000733"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "硝子/ガラス is explicitly attested for glass material, including architectural glass; V000733 glass pane covers the selected window example. Recommend against another material/window-glass selected-sense slot. Attested kanji remains in modern contexts and is not automatically invalid or exclusively historical.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "硝子/ガラス is explicitly attested for glass material, including architectural glass; V000733 glass pane covers the selected window example."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "garasu matches source ガラス in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "硝子/ガラス is explicitly attested for glass material, including architectural glass; V000733 glass pane covers the selected window example. Original raw n is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "硝子/ガラス is explicitly attested for glass material, including architectural glass; V000733 glass pane covers the selected window example. The window glass broke / 窗戶玻璃破了 agrees and does not introduce a drinking vessel or responsible agent."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "窓の硝子が割れました naturally describes window glass breaking, with intransitive 割れる."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: まどの ガラスが われました。 窓の硝子が割れました naturally describes window glass breaking, with intransitive 割れる. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The window glass broke / 窗戶玻璃破了 agrees and does not introduce a drinking vessel or responsible agent."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "The window glass broke / 窗戶玻璃破了 agrees and does not introduce a drinking vessel or responsible agent."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another material/window-glass selected-sense slot. Attested kanji remains in modern contexts and is not automatically invalid or exclusively historical.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%A1%9D%E5%AD%90-467413",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "硝子/ガラス is explicitly attested for glass material, including architectural glass; V000733 glass pane covers the selected window example."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1040380",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000733 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "硝子/ガラス is explicitly attested for glass material, including architectural glass; V000733 glass pane covers the selected window example. 窓の硝子が割れました naturally describes window glass breaking, with intransitive 割れる. The window glass broke / 窗戶玻璃破了 agrees and does not introduce a drinking vessel or responsible agent. Recommend against another material/window-glass selected-sense slot. Attested kanji remains in modern contexts and is not automatically invalid or exclusively historical."
  },
  {
    "selectionId": "V170S005D000050",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1042620",
      "sourceEntryId": "1042620",
      "japanese": "瓩",
      "kana": "キログラム",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000050",
      "sourceId": "N4-SRC-005",
      "entryId": "1042620",
      "japanese": "瓩",
      "kana": "キログラム",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000050",
      "romaji": "kiroguramu",
      "baseForm": "瓩",
      "canonicalHeadword": "瓩",
      "meanings": {
        "en": "kilogram",
        "zh-TW": "公斤"
      },
      "reviewNote": "Historical or rare kanji spelling: check modern orthography, duplicate Master equivalents, kana fidelity, and curriculum suitability before approval.",
      "coreExampleJapanese": "この荷物は五瓩あります。",
      "coreExampleKana": "この にもつは ごキログラム あります。",
      "coreExampleTranslations": {
        "en": "This luggage weighs five kilograms.",
        "zh-TW": "這件行李重五公斤。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "瓩",
      "kana": "キログラム",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000546"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000546",
        "japanese": "キログラム",
        "kana": "キログラム",
        "pos": "N",
        "meanings": {
          "zh-TW": "公斤",
          "en": "kilogram"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000546"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "瓩/キログラム is explicitly attested for kilogram, a mass unit, matching V000546. It is not a numerical thousand by itself. Recommend against another written-unit variant slot; a numeral plus unit is target-unit evidence, distinct from an unrelated compound merely containing the character. No numerical value is normalized away.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "瓩/キログラム is explicitly attested for kilogram, a mass unit, matching V000546. It is not a numerical thousand by itself."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kiroguramu matches source キログラム in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "瓩/キログラム is explicitly attested for kilogram, a mass unit, matching V000546. It is not a numerical thousand by itself. Original raw n is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "瓩/キログラム is explicitly attested for kilogram, a mass unit, matching V000546. It is not a numerical thousand by itself. Luggage weighs five kilograms / 行李重五公斤 agrees at five kg. The everyday weighs rendering is not a claim that mass and force are the same physical quantity."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "この荷物は五瓩あります is understandable for luggage of five kilograms; complete reading ごキログラム preserves five and the unit."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: この にもつは ごキログラム あります。 この荷物は五瓩あります is understandable for luggage of five kilograms; complete reading ごキログラム preserves five and the unit. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Luggage weighs five kilograms / 行李重五公斤 agrees at five kg. The everyday weighs rendering is not a claim that mass and force are the same physical quantity."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Luggage weighs five kilograms / 行李重五公斤 agrees at five kg. The everyday weighs rendering is not a claim that mass and force are the same physical quantity."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another written-unit variant slot; a numeral plus unit is target-unit evidence, distinct from an unrelated compound merely containing the character. No numerical value is normalized away.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%93%A9-480617",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "瓩/キログラム is explicitly attested for kilogram, a mass unit, matching V000546. It is not a numerical thousand by itself."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1042620",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000546 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "瓩/キログラム is explicitly attested for kilogram, a mass unit, matching V000546. It is not a numerical thousand by itself. この荷物は五瓩あります is understandable for luggage of five kilograms; complete reading ごキログラム preserves five and the unit. Luggage weighs five kilograms / 行李重五公斤 agrees at five kg. The everyday weighs rendering is not a claim that mass and force are the same physical quantity. Recommend against another written-unit variant slot; a numeral plus unit is target-unit evidence, distinct from an unrelated compound merely containing the character. No numerical value is normalized away."
  },
  {
    "selectionId": "V170S005D000051",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1042650",
      "sourceEntryId": "1042650",
      "japanese": "粁",
      "kana": "キロメートル",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000051",
      "sourceId": "N4-SRC-005",
      "entryId": "1042650",
      "japanese": "粁",
      "kana": "キロメートル",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000051",
      "romaji": "kiromeetoru",
      "baseForm": "粁",
      "canonicalHeadword": "粁",
      "meanings": {
        "en": "kilometer",
        "zh-TW": "公里"
      },
      "reviewNote": "Historical or rare kanji spelling: check modern orthography, duplicate Master equivalents, kana fidelity, and curriculum suitability before approval.",
      "coreExampleJapanese": "駅まで三粁あります。",
      "coreExampleKana": "えきまで さんキロメートル あります。",
      "coreExampleTranslations": {
        "en": "It is three kilometers to the station.",
        "zh-TW": "到車站有三公里。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "粁",
      "kana": "キロメートル",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000547"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000547",
        "japanese": "キロメートル",
        "kana": "キロメートル",
        "pos": "N",
        "meanings": {
          "zh-TW": "公里",
          "en": "kilometer"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000547"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "粁/キロメートル is explicitly attested for kilometer, a length unit of 1000 meters, matching V000547. Recommend against another written-unit slot. Distinguish 粁 from 瓩 and preserve long vowels in kiromeetoru, not a guessed mixed metric reading.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "粁/キロメートル is explicitly attested for kilometer, a length unit of 1000 meters, matching V000547."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "kiromeetoru matches source キロメートル in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "粁/キロメートル is explicitly attested for kilometer, a length unit of 1000 meters, matching V000547. Original raw n is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "粁/キロメートル is explicitly attested for kilometer, a length unit of 1000 meters, matching V000547. Three kilometers to the station / 到車站三公里 agrees in unit and value; it does not mean three kilograms."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "駅まで三粁あります naturally states three kilometers to the station; さんキロメートル retains three and the complete unit."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: えきまで さんキロメートル あります。 駅まで三粁あります naturally states three kilometers to the station; さんキロメートル retains three and the complete unit. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Three kilometers to the station / 到車站三公里 agrees in unit and value; it does not mean three kilograms."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Three kilometers to the station / 到車站三公里 agrees in unit and value; it does not mean three kilograms."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another written-unit slot. Distinguish 粁 from 瓩 and preserve long vowels in kiromeetoru, not a guessed mixed metric reading.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%B2%81-480634",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "粁/キロメートル is explicitly attested for kilometer, a length unit of 1000 meters, matching V000547."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1042650",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000547 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "粁/キロメートル is explicitly attested for kilometer, a length unit of 1000 meters, matching V000547. 駅まで三粁あります naturally states three kilometers to the station; さんキロメートル retains three and the complete unit. Three kilometers to the station / 到車站三公里 agrees in unit and value; it does not mean three kilograms. Recommend against another written-unit slot. Distinguish 粁 from 瓩 and preserve long vowels in kiromeetoru, not a guessed mixed metric reading."
  },
  {
    "selectionId": "V170S005D000052",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1046810",
      "sourceEntryId": "1046810",
      "japanese": "瓦",
      "kana": "グラム",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000052",
      "sourceId": "N4-SRC-005",
      "entryId": "1046810",
      "japanese": "瓦",
      "kana": "グラム",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000052",
      "romaji": "guramu",
      "baseForm": "瓦",
      "canonicalHeadword": "瓦",
      "meanings": {
        "en": "gram",
        "zh-TW": "公克"
      },
      "reviewNote": "Historical or rare kanji spelling: check modern orthography, duplicate Master equivalents, kana fidelity, and curriculum suitability before approval.",
      "coreExampleJapanese": "砂糖を百瓦量ります。",
      "coreExampleKana": "さとうを ひゃくグラム はかります。",
      "coreExampleTranslations": {
        "en": "I measure one hundred grams of sugar.",
        "zh-TW": "我量了一百公克砂糖。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "瓦",
      "kana": "グラム",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000477"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000477",
        "japanese": "グラム",
        "kana": "グラム",
        "pos": "N",
        "meanings": {
          "zh-TW": "公克",
          "en": "gram"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000477"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "The inspected 瓦 entry separately attests グラム as a mass unit, besides familiar かわら roof tile. V000477 covers selected gram. Recommend against another written-gram slot; preserve source 瓦/グラム rather than rewriting it as かわら. Review the Chinese completion context before any later example reuse; no exact correction is applied.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 瓦 entry separately attests グラム as a mass unit, besides familiar かわら roof tile. V000477 covers selected gram."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "guramu matches source グラム in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "The inspected 瓦 entry separately attests グラム as a mass unit, besides familiar かわら roof tile. V000477 covers selected gram. Original raw n is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "The inspected 瓦 entry separately attests グラム as a mass unit, besides familiar かわら roof tile. V000477 covers selected gram. Measure one hundred grams of sugar is the present/nonpast action. Chinese 我量了一百公克砂糖 introduces completed 了; retain this aspect/context difference for later review rather than presenting exact aspect equivalence. Quantity and unit agree."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "砂糖を百瓦量ります naturally measures one hundred grams of sugar under the supplied グラム reading."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: さとうを ひゃくグラム はかります。 砂糖を百瓦量ります naturally measures one hundred grams of sugar under the supplied グラム reading. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Measure one hundred grams of sugar is the present/nonpast action. Chinese 我量了一百公克砂糖 introduces completed 了; retain this aspect/context difference for later review rather than presenting exact aspect equivalence. Quantity and unit agree."
      },
      "traditionalChinese": {
        "finding": "ASPECT_CONTEXT_REVIEW_REQUIRED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Measure one hundred grams of sugar is the present/nonpast action. Chinese 我量了一百公克砂糖 introduces completed 了; retain this aspect/context difference for later review rather than presenting exact aspect equivalence. Quantity and unit agree."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another written-gram slot; preserve source 瓦/グラム rather than rewriting it as かわら. Review the Chinese completion context before any later example reuse; no exact correction is applied.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%93%A6-48375",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The inspected 瓦 entry separately attests グラム as a mass unit, besides familiar かわら roof tile. V000477 covers selected gram."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1046810",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000477 and assess any distinct replacement before reallocating the slot.",
      "Review Chinese completed 了 against the Japanese nonpast measurement context before later example reuse; no exact change is proposed or applied."
    ],
    "rationale": "The inspected 瓦 entry separately attests グラム as a mass unit, besides familiar かわら roof tile. V000477 covers selected gram. 砂糖を百瓦量ります naturally measures one hundred grams of sugar under the supplied グラム reading. Measure one hundred grams of sugar is the present/nonpast action. Chinese 我量了一百公克砂糖 introduces completed 了; retain this aspect/context difference for later review rather than presenting exact aspect equivalence. Quantity and unit agree. Recommend against another written-gram slot; preserve source 瓦/グラム rather than rewriting it as かわら. Review the Chinese completion context before any later example reuse; no exact correction is applied."
  },
  {
    "selectionId": "V170S005D000053",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1049180",
      "sourceEntryId": "1049180",
      "japanese": "珈琲",
      "kana": "コーヒー",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000053",
      "sourceId": "N4-SRC-005",
      "entryId": "1049180",
      "japanese": "珈琲",
      "kana": "コーヒー",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000053",
      "romaji": "koohii",
      "baseForm": "珈琲",
      "canonicalHeadword": "珈琲",
      "meanings": {
        "en": "coffee",
        "zh-TW": "咖啡"
      },
      "reviewNote": "Historical or rare kanji spelling: check modern orthography, duplicate Master equivalents, kana fidelity, and curriculum suitability before approval.",
      "coreExampleJapanese": "朝に珈琲を飲みます。",
      "coreExampleKana": "あさに コーヒーを のみます。",
      "coreExampleTranslations": {
        "en": "I drink coffee in the morning.",
        "zh-TW": "我早上喝咖啡。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "珈琲",
      "kana": "コーヒー",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000481"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000481",
        "japanese": "コーヒー",
        "kana": "コーヒー",
        "pos": "N",
        "meanings": {
          "zh-TW": "咖啡",
          "en": "coffee"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000481"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "珈琲/コーヒー is explicitly attested for coffee, matching V000481. The written form is still encountered and is not intrinsically an invalid historical spelling. Recommend against another written-variant slot for the selected beverage identity; retain koohii as the current plain Latin long-vowel convention.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "珈琲/コーヒー is explicitly attested for coffee, matching V000481. The written form is still encountered and is not intrinsically an invalid historical spelling."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "koohii matches source コーヒー in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "珈琲/コーヒー is explicitly attested for coffee, matching V000481. The written form is still encountered and is not intrinsically an invalid historical spelling. Original raw n is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "珈琲/コーヒー is explicitly attested for coffee, matching V000481. The written form is still encountered and is not intrinsically an invalid historical spelling. Drink coffee in the morning / 早上喝咖啡 agrees; I/我 is contextual, and no serving size or medical effect is asserted."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "朝に珈琲を飲みます naturally describes drinking coffee in the morning; the source long-vowel reading remains コーヒー."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: あさに コーヒーを のみます。 朝に珈琲を飲みます naturally describes drinking coffee in the morning; the source long-vowel reading remains コーヒー. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Drink coffee in the morning / 早上喝咖啡 agrees; I/我 is contextual, and no serving size or medical effect is asserted."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Drink coffee in the morning / 早上喝咖啡 agrees; I/我 is contextual, and no serving size or medical effect is asserted."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another written-variant slot for the selected beverage identity; retain koohii as the current plain Latin long-vowel convention.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E7%8F%88%E7%90%B2-498320",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "珈琲/コーヒー is explicitly attested for coffee, matching V000481. The written form is still encountered and is not intrinsically an invalid historical spelling."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1049180",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000481 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "珈琲/コーヒー is explicitly attested for coffee, matching V000481. The written form is still encountered and is not intrinsically an invalid historical spelling. 朝に珈琲を飲みます naturally describes drinking coffee in the morning; the source long-vowel reading remains コーヒー. Drink coffee in the morning / 早上喝咖啡 agrees; I/我 is contextual, and no serving size or medical effect is asserted. Recommend against another written-variant slot for the selected beverage identity; retain koohii as the current plain Latin long-vowel convention."
  },
  {
    "selectionId": "V170S005D000054",
    "selectionSourcePath": "./v170-review-packets.js",
    "expectedSource": {
      "sourceRef": "Source005:1050390",
      "sourceEntryId": "1050390",
      "japanese": "洋杯",
      "kana": "コップ",
      "sourcePosEvidence": [
        "n"
      ],
      "sourceOrigin": "SOURCE005_DISCOVERY"
    },
    "expectedSelection": {
      "selectionId": "V170S005D000054",
      "sourceId": "N4-SRC-005",
      "entryId": "1050390",
      "japanese": "洋杯",
      "kana": "コップ",
      "sourceCategory": "same-kana-master-review",
      "posEvidence": [
        "n"
      ]
    },
    "expectedDraft": {
      "selectionId": "V170S005D000054",
      "romaji": "koppu",
      "baseForm": "洋杯",
      "canonicalHeadword": "洋杯",
      "meanings": {
        "en": "cup; drinking glass",
        "zh-TW": "杯子"
      },
      "reviewNote": "Historical or rare kanji spelling: check modern orthography, duplicate Master equivalents, kana fidelity, and curriculum suitability before approval.",
      "coreExampleJapanese": "洋杯に水を入れます。",
      "coreExampleKana": "コップに みずを いれます。",
      "coreExampleTranslations": {
        "en": "I pour water into a glass.",
        "zh-TW": "我把水倒進杯子裡。"
      },
      "status": "Draft",
      "eligibleForPromotion": false,
      "linguisticRisks": [],
      "correctedKana": ""
    },
    "expectedCollision": {
      "headword": "洋杯",
      "kana": "コップ",
      "exactMasterIds": [],
      "sameKanaMasterIds": [
        "V000483"
      ],
      "blockers": [
        "CANONICAL_SAME_KANA_REVIEW_REQUIRED"
      ],
      "promotionPerformed": false
    },
    "relatedMasterSnapshots": [
      {
        "id": "V000483",
        "japanese": "コップ",
        "kana": "コップ",
        "pos": "N",
        "meanings": {
          "zh-TW": "杯子",
          "en": "cup; glass"
        }
      }
    ],
    "masterComparison": {
      "relationship": "DUPLICATE_SELECTED_SENSE",
      "masterIds": [
        "V000483"
      ],
      "basis": "AI_SENSE_AND_POS_COMPARISON_WITH_DICTIONARY_AND_CURRENT_MASTER",
      "evidenceScope": "SELECTED_SENSE_IDENTITY_ONLY",
      "masterLocaleLimitations": [],
      "rationale": "漢字ペディア explicitly attests source 洋杯 read コップ as a drinking glass; 大辞泉 separately attests 洋盃, not a silent substitution of the source character. V000483 covers the selected vessel identity. Recommend against another written-variant slot. Preserve exact 杯 versus attested alternative 盃 evidence and the doubled consonant in koppu; no allocation or source normalization is performed.",
      "adjudicated": false
    },
    "recommendation": "REJECT_CANDIDATE",
    "issueCategory": "SAME_KANA_VARIANT_SENSE_DUPLICATE",
    "confidence": "MEDIUM",
    "proposedChanges": {},
    "dimensions": {
      "headwordKana": {
        "finding": "SUPPORTED_WITH_SCOPE_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "漢字ペディア explicitly attests source 洋杯 read コップ as a drinking glass; 大辞泉 separately attests 洋盃, not a silent substitution of the source character. V000483 covers the selected vessel identity."
      },
      "romaji": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_KANA_COMPARISON",
        "rationale": "koppu matches source コップ in the current plain Latin long-vowel/gemination convention. This comparison does not resolve a source written-reading evidence gap or replace it with a dictionary page-title reading."
      },
      "orthographyPos": {
        "finding": "SUPPORTED_WITH_PRESENTATION_NOTES",
        "basis": "SOURCE_AND_DICTIONARY_SCOPE_LIMITED",
        "rationale": "漢字ペディア explicitly attests source 洋杯 read コップ as a drinking glass; 大辞泉 separately attests 洋盃, not a silent substitution of the source character. V000483 covers the selected vessel identity. Original raw n is preserved; current controlled POS remains null/PENDING. Dictionary category labels and project buckets are not equated automatically."
      },
      "meanings": {
        "finding": "AI_SENSE_CONSIDERED",
        "basis": "DICTIONARY_AND_AI_SENSE_COMPARISON",
        "rationale": "漢字ペディア explicitly attests source 洋杯 read コップ as a drinking glass; 大辞泉 separately attests 洋盃, not a silent substitution of the source character. V000483 covers the selected vessel identity. Pour water into a glass / 把水倒進杯子 agrees; drinking glass differs from the glass material in 硝子."
      },
      "japaneseExample": {
        "finding": "AI_USAGE_CONSIDERED",
        "basis": "AI_USAGE_ASSESSMENT",
        "rationale": "洋杯に水を入れます naturally places/pours water into a drinking glass under supplied コップ."
      },
      "exampleKana": {
        "finding": "SUPPORTED_FOR_AUTHORED_READING",
        "basis": "AI_READING_ASSESSMENT",
        "rationale": "Complete reading considered: コップに みずを いれます。 洋杯に水を入れます naturally places/pours water into a drinking glass under supplied コップ. The source reading and original character identities remain unchanged."
      },
      "english": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Pour water into a glass / 把水倒進杯子 agrees; drinking glass differs from the glass material in 硝子."
      },
      "traditionalChinese": {
        "finding": "AI_TRANSLATION_CONSIDERED",
        "basis": "AI_TRANSLATION_ASSESSMENT",
        "rationale": "Pour water into a glass / 把水倒進杯子 agrees; drinking glass differs from the glass material in 硝子."
      },
      "curriculumRegister": {
        "finding": "REJECT_ADDITIONAL_VARIANT_SLOT",
        "basis": "AI_CURRICULUM_JUDGMENT",
        "rationale": "Recommend against another written-variant slot. Preserve exact 杯 versus attested alternative 盃 evidence and the doubled consonant in koppu; no allocation or source normalization is performed.",
        "jlptLevel": "UNVERIFIED",
        "scope": "GENERAL_VOCABULARY_EXPANSION_ONLY"
      }
    },
    "citations": [
      {
        "type": "DICTIONARY",
        "url": "https://www.kanjipedia.jp/kotoba/0006940200",
        "dictionary": "漢字ペディア（日本漢字能力検定協会）",
        "verifiedOn": "2026-10-23",
        "summary": "漢字ペディア explicitly attests source 洋杯 read コップ as a drinking glass; 大辞泉 separately attests 洋盃, not a silent substitution of the source character. V000483 covers the selected vessel identity."
      },
      {
        "type": "DICTIONARY",
        "url": "https://kotobank.jp/word/%E6%B4%8B%E7%9B%83-502655",
        "dictionary": "デジタル大辞泉（コトバンク）",
        "verifiedOn": "2026-10-23",
        "summary": "The alternative 洋盃 is attested for コップ; exact source 洋杯 is separately supported by 漢字ペディア."
      },
      {
        "type": "PROJECT_SOURCE",
        "path": "web/data/v170-review-packets.js",
        "entryId": "1050390",
        "evidenceUrl": "https://github.com/chenmarvin/japanese-engine/actions/runs/39956936695",
        "method": "Original identity/POS read from V170_DISCOVERY_FIRST_60 in successful full CI job 120424995697 at de33c07efe82920e828d1b400f5f905845b1169a. Packet fields derive from freshly inspected packet/staging/discovery/reconciliation code and bind to actual packets in integration CI; source reconciliation is not adjudication."
      }
    ],
    "remainingEvidence": [
      "Reconcile the selected-sense written variant with V000483 and assess any distinct replacement before reallocating the slot."
    ],
    "rationale": "漢字ペディア explicitly attests source 洋杯 read コップ as a drinking glass; 大辞泉 separately attests 洋盃, not a silent substitution of the source character. V000483 covers the selected vessel identity. 洋杯に水を入れます naturally places/pours water into a drinking glass under supplied コップ. Pour water into a glass / 把水倒進杯子 agrees; drinking glass differs from the glass material in 硝子. Recommend against another written-variant slot. Preserve exact 杯 versus attested alternative 盃 evidence and the doubled consonant in koppu; no allocation or source normalization is performed."
  }
];
