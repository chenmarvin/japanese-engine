# Japanese Engine — Agent / Session Instructions

Before making project changes, read `PROJECT_MEMORY.md` and the most recent relevant section of `docs/development/implementation-log.md`.

Then inspect the current branch, affected source files and tests. Git tags/commits and passing tests are authoritative when older prose documentation is stale.

Preserve these invariants:

- canonical Master Vocabulary and generated forms are separate;
- CF, GP, sentence and Help entities retain stable IDs and traceability;
- Grammar Engine consumes controlled conjugation outputs rather than duplicating morphology;
- Help/Reference is structured Japanese-learning content, not merely UI instructions;
- Traditional Chinese and English learning content remain aligned to the same Japanese entity;
- deterministic linguistic behavior is tested independently of UI;
- final merge/tag actions require explicit user authorization.

For material implementation work, update `docs/development/implementation-log.md` and, when current-state architecture/release/next-step information changes, update `PROJECT_MEMORY.md`.
