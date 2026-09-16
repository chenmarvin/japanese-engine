# Japanese Engine — Step-by-Step Implementation Log

**Document ID:** JE-DEVLOG-001  
**Purpose:** Chronological engineering record of how the Japanese Engine application is designed, implemented, verified, and released.  
**Repository:** `chenmarvin/japanese-engine`  
**Started:** 2026-09-16

---

## How this log is maintained

This is a living development record, not merely a release-note summary. Each meaningful implementation step should record:

1. **Objective** — what we intended to accomplish.
2. **Inputs / requirements** — requirement IDs, design decisions, data, or earlier work used.
3. **Actions** — concrete engineering work performed.
4. **Files / components affected** — repository paths or logical components.
5. **Technical decisions** — why a particular approach was selected.
6. **Verification** — what was checked or tested and the result.
7. **Known limitations / open items** — unfinished or intentionally deferred work.
8. **Git evidence** — branch, commit, issue, or pull request where applicable.
9. **Result / next step** — resulting project state and what follows.

Entries are chronological and should not silently rewrite development history. If an earlier decision changes, a later entry records the change and rationale.

---

# Development History

## Step 001 — Establish project scope and learning architecture

**Date:** 2026-09-16  
**Status:** Completed

### Objective
Define a bounded Japanese-learning system before application implementation begins.

### Inputs / requirements
The learning objective is a structured path initially covering JLPT N5 through N2, with later extensibility to Professional Japanese and N1. The system must support English and Traditional Chinese.

### Actions
Defined the Japanese Engine as a rule-based system composed of:

- Master Vocabulary Set
- Conjugation Engine
- Grammar Pattern Set / Grammar Engine
- Particle Function Set
- Sentence Engine
- Practice Engine
- Learning Progress records
- bilingual web interface

Defined the initial phased learning sequence:

1. Phase 1 — Master Vocabulary
2. Phase 2 — Conjugation Engine
3. Phase 3 — Grammar Engine
4. Phase 4 — Vocabulary × Grammar / Sentence Engine
5. Phase 5 — Practice
6. Phase 6 — Learning Progress

### Technical decisions
A finite Master Vocabulary Set is preferred over an open-ended dictionary for curriculum control. Inflected forms are generated from canonical base entries instead of being counted as separate vocabulary.

### Verification
Architecture was reviewed against the intended learning workflow and subsequently captured in controlled requirements.

### Result / next step
Proceed to formal requirements and data-model definition.

---

## Step 002 — Define Master Vocabulary model and seed set

**Date:** 2026-09-16  
**Status:** Completed

### Objective
Define a stable vocabulary representation capable of supporting rule-based generation and multilingual presentation.

### Actions
Defined core vocabulary attributes including stable ID, JLPT classification, Japanese, kana, romaji, POS, English and Traditional Chinese meanings, base form, tags, learning status, source, and confidence.

Established controlled POS codes:

- `N` — noun
- `V1` — Group 1 / Godan verb
- `V2` — Group 2 / Ichidan verb
- `V3` — irregular verb
- `A-i` — い-adjective
- `A-na` — な-adjective
- `ADV` — adverb
- `PRT` — particle
- `CONJ` — conjunction
- `EXP` — fixed expression

Selected 20 N5 verbs as the initial engineering seed set to exercise V1, V2, V3, and important て-form branches.

### Technical decisions
Permanent IDs do **not** encode JLPT level. IDs such as `V000001` remain stable even if the project's JLPT classification changes later.

Multiple meanings must eventually be modeled as senses rather than forcing every entry into one translation string.

### Verification
The 20-word seed set covers V1 endings う・く・ぐ・す・つ・ぬ・ぶ・む・る, V2, irregular する/来る, compound する verbs, and the 行く て-form exception.

### Result / next step
Use the seed set as the first executable dataset and conjugation test fixture.

---

## Step 003 — Establish Design Baseline v0.1 in GitHub

**Date:** 2026-09-16  
**Status:** Completed

### Objective
Move the project from chat-based planning into a controlled, versioned engineering repository.

### Actions
Established `chenmarvin/japanese-engine` as the canonical repository and created the initial controlled baseline on `main`.

### Files established

- `README.md`
- `docs/requirements/JE-SRS-001-requirements.md`
- `docs/architecture/system-architecture.md`
- `docs/architecture/data-model.md`
- `docs/design/learning-model.md`
- `docs/design/i18n-design.md`
- `docs/roadmap.md`
- `data/seed/n5-verbs.json`
- `.gitignore`

### Technical decisions
GitHub Markdown is the controlled, diff-friendly requirements source. A Word document can remain a formal/export representation but is not the only requirements record.

The planned workflow is:

`Requirement → Issue → branch → implementation → tests → Pull Request → review → merge → completeness update`

### Git evidence
Design-baseline commits were made to `main` on 2026-09-16.

### Verification
Repository accessibility and write permission were confirmed through the connected GitHub account.

### Result / next step
Begin an executable Web App v0.1 rather than continuing design-only work.

---

## Step 004 — Create Web App v0.1 implementation branch

**Date:** 2026-09-16  
**Status:** Completed

### Objective
Isolate the first runnable application implementation from the controlled design baseline.

### Actions
Created branch:

`feature/web-app-v0.1`

An initial attempt to open a Pull Request correctly failed because the branch had no commits different from `main`.

### Technical decisions
The failed PR attempt was not treated as application progress. A PR should represent actual changed content.

### Verification
GitHub returned `No commits between main and feature/web-app-v0.1`, confirming branch state.

### Result / next step
Implement executable files on the feature branch before opening a PR.

---

## Step 005 — Implement runnable Web App v0.1 shell

**Date:** 2026-09-16  
**Status:** Implemented; verification/deployment still in progress

### Objective
Create the first application that a user can actually run and inspect rather than evaluating the project only through design documents.

### Actions
Created:

- `web/index.html`
- `web/styles.css`
- `web/app.js`
- `web/README.md`

Implemented:

- mobile-responsive application layout
- Vocabulary Browser
- 20 N5 seed verbs with stable IDs
- Japanese, kana, romaji, English, and Traditional Chinese search
- JLPT filtering
- POS filtering
- Word Detail view
- Traditional Chinese display
- English display
- bilingual Chinese/English display
- initial V1/V2/V3 rule-based core conjugation display
- Project Status view
- local execution instructions

### Technical decisions
For this first executable milestone, the UI is deliberately implemented as a dependency-free static web application. This minimizes infrastructure work and allows the learning/data behavior and mobile layout to be validated quickly.

This is **not** a reversal of the longer-term architecture. The normalized relational data layer and fuller application framework remain planned. Seed data is temporarily embedded in the client for the executable prototype.

### Conjugation behavior implemented
Initial generated views include:

- dictionary form
- polite / ます form
- negative / ない form
- て-form
- past / た form

The implementation includes the primary V1 て-form ending groups and the special `行く → 行って` case, plus V2 and V3 handling needed by the seed set.

### Verification performed so far
Repository-level confirmation shows the implementation files were successfully committed to the feature branch and differ from `main`.

Full browser behavior testing and automated tests are still required before the milestone is declared complete.

### Known limitations / open items

- automated tests not yet established
- hosted/mobile deployment not yet established
- seed data is temporarily embedded in the client
- grammar engine not yet implemented
- sentence engine not yet implemented
- practice engine not yet implemented
- persistent learner progress not yet implemented
- conjugation inventory is intentionally incomplete beyond the first core forms

### Git evidence
Branch: `feature/web-app-v0.1`

Implementation commits include:

- `d84edaba...` — runnable app shell
- `1aaf8b86...` — responsive styling
- `ce530e8b...` — vocabulary, i18n, conjugation, and status UI
- `1d8aa7af...` — run instructions

Pull Request: **#1 — feat: implement runnable Web App v0.1**

### Result / next step
Add automated verification, perform browser/mobile validation, establish hosted deployment, correct defects found during testing, and only then consider Web App v0.1 ready to merge/release.

---

## Step 006 — Establish this implementation log

**Date:** 2026-09-16  
**Status:** Completed

### Objective
Create a durable engineering narrative detailed enough to reconstruct how and why the application developed.

### Actions
Created this document at:

`docs/development/implementation-log.md`

The log is now part of the project itself and will be updated as meaningful development work occurs.

### Technical decisions
This log complements Git history rather than replacing it:

- Git commits show exactly **what changed**.
- requirements show **what must be achieved**.
- architecture/design documents show **how the system is intended to work**.
- this implementation log explains **what was done, in what order, why, how it was verified, and what remained afterward**.

### Result / next step
Continue Web App v0.1 verification and deployment, recording those actions as subsequent numbered steps.

---

# Current Development State

As of 2026-09-16:

**Design Baseline v0.1:** established on `main`.  
**Web App v0.1:** runnable implementation exists on `feature/web-app-v0.1`; PR #1 is open.  
**Remaining before v0.1 completion:** automated verification and hosted/mobile-accessible deployment, plus correction of any defects discovered during those activities.

---

# Logging rule for future work

From this point forward, every material implementation activity should add or update a chronological step in this document in the same development change whenever practical. Release notes may summarize outcomes, but this document should preserve the detailed implementation narrative.