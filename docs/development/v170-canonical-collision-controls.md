# v1.70 — Canonical identity collision controls

Source identity and proposed canonical identity serve different purposes. The
original Japanese/kana pair must remain unchanged for traceability. A proposed
orthographic or reading correction must also be checked against the Master using
its proposed canonical headword and effective reading.

For example, source `勘える / かんがえる` does not have the same written identity
as existing Master entry `考える / かんがえる` (V000739). A correction to the latter
must not become an additional vocabulary entry merely because the source form was
absent. The same issue applies to proposed modern spellings such as 高い,
始まる, 始める, 止む, 止める, 事務所, and 時計; the regression checks their exact
headword/reading identities against the live Master. This is collision evidence,
not authorization to replace or approve any source form.

`v170-canonical-collision-gate.js` performs read-only NFKC and whitespace
normalization. The effective reading is `correctedKana` when supplied, otherwise
the original `kana`. It does not guess readings, fold hiragana into katakana,
infer semantic distinctness, or make editorial decisions.

| Blocker | Trigger |
| --- | --- |
| `CANONICAL_IDENTITY_REQUIRED` | Proposed canonical headword or effective reading is missing or malformed. |
| `CANONICAL_MASTER_COLLISION` | The normalized proposed headword/reading pair already exists in Master Vocabulary. A review declaration cannot override this blocker. |
| `CANONICAL_SAME_KANA_REVIEW_REQUIRED` | The proposed reading matches existing Master entries without the review path's explicit distinct-lexeme declaration. `NOT_APPLICABLE` does not satisfy this case. |
| `DUPLICATE_CANONICAL_PROPOSAL` | Multiple proposals normalize to the same proposed headword/reading pair. Every affected proposal is blocked, including mixed reserve/discovery batches. |

Reserve proposals retain their `DISTINCT_LEXEME_REVIEWED` declaration contract;
staged proposals retain `REVIEWED_DISTINCT`. These are declared decisions whose
independent provenance and linguistic justification still need review. Passing
the collision check alone never establishes eligibility: source identity,
editorial acceptance, linguistic risk resolution, lexical quality, bilingual
example review, and controlled promotion gates remain authoritative.

`tests/v170-canonical-collision-gate.test.js` checks all 1,500 protected Master
identities, eight concrete normalization targets, width/whitespace normalization,
corrected readings, same-kana decisions, invalid inputs, and batch duplicates. It
executes the actual reserve, staged, and controlled-promotion implementations
against small process-local source fixtures and the real Master. Fixture review
declarations are not production approvals. Existing full-suite tests additionally
exercise live source queues and workbook integration.

No Master entries, source records, provisional content, review signatures, risk
resolutions, or persistent learner progress are modified by these controls.
