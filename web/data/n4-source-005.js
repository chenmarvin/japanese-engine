'use strict';

/*
 * Source005 is additional lexical evidence for the controlled
 * Japanese Engine N4 expansion.
 *
 * JMdict is a general Japanese dictionary. It is NOT an official
 * JLPT vocabulary list and dictionary membership does not establish
 * N4 curriculum membership.
 *
 * No snapshot, candidate acceptance, promotion, or Master Vocabulary
 * mutation occurs in this source-policy artifact.
 */

module.exports = Object.freeze({
  sourceId: 'N4-SRC-005',

  name: 'JMdict common lexical evidence',

  official: false,

  cumulative: false,

  role: 'additional-candidate-evidence',

  note:
    'JMdict is a third-party general Japanese dictionary and is not an official JLPT vocabulary list. ' +
    'Japanese Engine uses its common lexical records only as additional candidate evidence. Every item ' +
    'still requires frozen evidence, Master and existing-reservoir reconciliation, controlled curriculum ' +
    'filtering, lexical review, and explicit acceptance before any future N4 promotion.',

  provenance: Object.freeze({
    provider:
      'Electronic Dictionary Research and Development Group (EDRDG)',

    url:
      'https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project',

    official: false,

    dictionary:
      'JMdict',

    distribution:
      'jmdict-eng-common',

    license:
      'Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)',

    licenseUrl:
      'https://creativecommons.org/licenses/by-sa/4.0/',

    attributionRequired: true,

    commercialUsePermitted: true
  }),

  selection: Object.freeze({
    strategy:
      'independent-source-reconcile',

    masterBoundary:
      'V001170',

    existingReviewableCount:
      113,

    targetAcceptedCount:
      330,

    currentEvidenceDeficit:
      217,

    minimumAdditionalReviewable:
      300,

    minimumCombinedReviewable:
      413,

    minimumReserveAboveTarget:
      83,

    requireFrozenEvidenceSnapshot:
      true,

    requireMasterReconciliation:
      true,

    requireExistingReservoirReconciliation:
      true,

    requireSameKanaReview:
      true,

    requireLexicalReview:
      true,

    allowAutomaticPromotion:
      false,

    allowMasterMutationAtSourceStage:
      false,

    policy:
      'Freeze a traceable JMdict common evidence snapshot before candidate selection, then reconcile it ' +
      'against the immutable Master Vocabulary through V001170 and against the existing 113-record ' +
      'Source004/historical reviewable reservoir. Preserve dictionary entry traceability, explicitly review ' +
      'same-kana homophones and orthographic variants, and perform controlled lexical and curriculum review. ' +
      'Source membership or common metadata never automatically establishes N4 membership or promotion.'
  }),

  normalization: Object.freeze({
    orthography:
      'Preserve source orthography as evidence; canonical Japanese headword selection and variant handling occur during explicit lexical review.',

    reading:
      'Use only an applicable JMdict reading associated with the selected spelling; do not synthesize readings from romanization.',

    duplicates:
      'Reconcile normalized Japanese-plus-reading lexical keys against the immutable Master Vocabulary through V001170 and against the existing Source004/historical 113-record reviewable reservoir before selection.',

    sameKana:
      'A reading already present in Master is not automatically rejected: defer the record for explicit same-kana homophone, orthographic-variant, or lexical-distinction review.',

    partOfSpeech:
      'JMdict part-of-speech metadata is evidence only and must be explicitly mapped into the controlled Japanese Engine POS registry before lexical acceptance.'
  })
});
