# Japanese Engine — Persistent Project Memory

**Purpose:** Short, current handoff context for humans and coding agents working across sessions.  
**Repository:** `chenmarvin/japanese-engine`  
**Current development branch:** `feature/v0.5-help-reference`  
**Last synchronized:** 2026-09-17

> This file is a current-state memory, not the full history. For chronology and engineering evidence, read `docs/development/implementation-log.md` and Git history.

## Session continuation rule

At the beginning of a new Japanese Engine development session:

1. Read this file first.
2. Read the most recent relevant portion of `docs/development/implementation-log.md`.
3. Inspect the current branch, recent commits, and affected source/tests before proposing or making changes.
4. Treat Git tags/commits and automated tests as stronger evidence than stale prose documentation.
5. Update this file when a material architecture decision, release state, invariant, or next-step plan changes.

Do not depend on chat history alone for project continuity.

## Product goal

Japanese Engine is a structured, rule-based Japanese learning system. Initial controlled curriculum scope is JLPT N5 → N4 → N3 → N2, with later Professional Japanese and N1 extension. Japanese is the learning target; learning explanations/UI support Traditional Chinese (`zh-TW`), English (`en`), and bilingual display.

The learning philosophy is **finite canonical content + reusable linguistic rules**. Learn a lexical item once, then derive or combine forms through controlled engines rather than treating every surface form as a new word.

## Core architecture and invariants

Conceptual learning pipeline:

```text
Master Vocabulary → Conjugation (CF) → Grammar (GP) → Examples → Help / Reference
```

The layers are distinct but traceable.

- Master Vocabulary owns canonical lexical identity and base/dictionary forms.
- Generated conjugations are derived outputs, never additional Master Vocabulary records.
- Grammar patterns are controlled learning objects, not vocabulary records and not duplicated conjugation morphology.
- Grammar Engine consumes Conjugation Engine outputs where appropriate.
- Core Examples are separate stable-ID sentence records linked to vocabulary.
- Help/Reference is a first-class learning layer that explains the controlled vocabulary, CF/GP rules, exceptions, terminology, usage, contrasts and common errors.
- Linguistic engine/data logic stays separate from UI presentation.
- Stable IDs do not encode mutable JLPT classification.
- Japanese Engine JLPT levels are project curriculum classifications, not an official JLPT-published fixed vocabulary list.

Current stable ID families:

- `V######` — Master Vocabulary
- `S######` — Core Example Sentence
- `CF###` — controlled conjugation form
- `GP######` — controlled grammar pattern
- planned v0.5: `HT######` — Help/Reference topic

Existing IDs are release invariants and must not be casually renumbered.

## Released baselines

### v0.1.0

First verified runnable prototype. Tagged at commit `c2c1539ac80f6767b6b787aa248ad446b17a0d60`.

### v0.2.0 — Master Vocabulary Foundation

Tagged at commit `99247a0b5f6d22fb2f44883ba05421d5b71e3e6f`.

Release baseline:

- exactly 200 Master Vocabulary records, stable IDs `V000001`–`V000200`;
- exactly 200 controlled Core Examples;
- exactly one primary Core Example per Master Vocabulary record;
- 200/200 primary coverage;
- bilingual meanings/translations and controlled POS/JLPT/source/confidence fields.

### v0.3.0 — Conjugation Engine

Merged to `main` at `3dc9f25fc3e339b876daf01649321ad2964c021a` and tagged `v0.3.0`.

Controlled forms are `CF001`–`CF017`: dictionary, polite non-past affirmative, plain non-past negative, polite non-past negative, plain past affirmative, polite past affirmative, plain past negative, polite past negative, て-form, potential, passive, causative, causative-passive, volitional, imperative, ば conditional, prohibitive.

Regression baseline includes 15 representative verb paradigms × 17 forms = 255 verified surfaces, plus the older 21-case engine guard suite. V1 ending classes, V2, V3, 行く and ある are covered.

Teaching applicability is separate from mechanical morphology using `applicable`, `restricted`, and `not-applicable`. `ある` is the principal verified lexical override case.

Important verified learning cases include:

- `行く → 行って / 行った` (exception; not 行いて/行いた).
- `ある → ない / なかった`; advanced forms may be restricted/not-applicable for learner presentation.
- `する → できる` for potential; Xする → Xできる.
- `来る` follows its irregular paradigm, including 来て, 来られる, 来よう, 来い.
- `帰る` is V1/Godan despite ending in る. Never infer V2 merely from final る.
- non-verbs must not be sent through the verb conjugation engine.

### v0.4.0 — Grammar Engine baseline

Merged to `main` and tagged `v0.4.0` at `d880a768c0ecf76f7e5001dfde02fbbe3c3a5560`.

Controlled patterns:

- `GP000001` ～てください
- `GP000002` ～ている／～ています
- `GP000003` ～たい／～たいです
- `GP000004` ～てもいいです
- `GP000005` ～てはいけません
- `GP000006` ～なければなりません

Grammar regression baseline: 6 patterns × 6 representative verb paradigms = 36 generated expressions, including plain/polite variants, traceability and non-verb guard. `GP000002` must not be reduced to only “正在”; it may express progressive action, continuing/repeated activity, or a resulting state depending on verb/context.

## Current development state — v0.5

Current branch: `feature/v0.5-help-reference`, created directly from the `v0.4.0`/`main` release commit `d880a76`.

Primary v0.5 objective: build **Japanese Learning Help/Reference** as a controlled, expandable learning system rather than static UI help text.

Standing Help requirement:

> All useful Japanese-language concepts, rules, exceptions, terminology, usage notes, contrasts, common errors and learning points arising from Vocabulary, Conjugation, Grammar, examples or JLPT content should be considered for Help/Reference. Help uses the same controlled terminology/IDs as the Engine and should support direct links from CF/GP entries to their explanations.

Proposed requirement identifier: `HELP-REQ-001` — maintain an expandable Japanese Learning Help/Reference containing material necessary or useful for understanding the vocabulary, conjugation forms, grammar patterns, examples and JLPT learning content provided by the system.

### v0.5 Step 1 — Help/Reference foundation

Implement a structured Help topic registry and retrieval/traceability engine before UI work. Current intended direction:

- stable `HT######` topic IDs;
- structured JA / zh-TW / EN learning metadata;
- controlled categories;
- links such as CF → HT and GP → HT rather than duplicating CF/GP definitions;
- initial topics covering current CF001–CF017, GP000001–GP000006, V1/V2/V3, て/た rules, plain/polite, positive/negative, non-past/past, important exceptions and Engine concepts;
- automated integrity tests for unique IDs, required labels, valid categories, valid CF/GP references, duplicate references, examples and controlled JLPT values;
- Help Engine retrieval tests such as CF009 → て-form help and GP000001 → ～てください help.

Potential implementation names should follow the repository's current flat `web/` module convention unless inspection justifies a different structure. Do not create a parallel architecture merely because an earlier chat suggested `src/`; the current repository uses `web/` plus `web/data/`.

### v0.5 Step 2 — generated readings

Generated forms should eventually expose orthographic `surface` and structured `reading`, not only UI text. This is particularly important for irregular kanji readings such as:

- 来る【くる】
- 来ます【きます】
- 来ない【こない】
- 来て【きて】
- 来られる【こられる】
- 来よう【こよう】
- 来い【こい】
- 来れば【くれば】

Grammar-generated expressions should also carry readings, e.g. 来てください【きてください】. Add automated reading tests before treating this increment as complete.

## Help/Reference content direction

Help is a Japanese-learning reference manual, not merely instructions for operating the app. It should grow through N5 → N4 → N3 → N2 and eventually cover:

- kana/kanji/readings, pronunciation and orthographic basics;
- parts of speech;
- V1/Godan, V2/Ichidan, V3/irregular classification and exceptions;
- CF001–CF017 formation, meaning and usage;
- て-form rules: う・つ・る→って; む・ぶ・ぬ→んで; く→いて; ぐ→いで; す→して; 行く→行って;
- adjective transformations, including irregular いい behavior;
- noun + だ/です system;
- particles and important contrasts such as は/が, に/で, に/へ;
- every controlled GP pattern with attachment, meaning, usage and examples;
- confusing contrasts such as potential/passive, たい/ほしい, ないで/なくて, から/ので;
- polite vs plain forms and sentence structure;
- counters/numbers/dates and sound changes;
- common errors especially useful to Traditional-Chinese-speaking learners;
- JLPT learning notes with appropriate classification caveats;
- explanation of how the Engine's controlled layers relate.

## Verification baseline before v0.5 changes

The merged v0.4 baseline was locally run by the user with `npm test` and all eight suites passed:

- engine: 21 conjugation cases + unsupported-input guard;
- conjugation forms: 17 stable CF definitions;
- conjugation engine: 15 × 17 = 255 surfaces;
- conjugation applicability: class defaults + ある overrides;
- vocabulary: 200 records V000001–V000200;
- examples: 200/200 primary Core Examples;
- grammar patterns: 6 stable GP definitions;
- grammar engine: 6 × 6 = 36 generated expressions.

When adding v0.5 tests, preserve all prior regression suites. Do not declare success solely from code inspection; run the applicable test suite locally or through CI and record evidence.

## Development and release workflow

Preferred flow remains:

```text
Requirement → Issue/decision → implementation branch → tests → review → PR/merge → release verification → tag
```

Working rules:

- Make v0.5 changes only on `feature/v0.5-help-reference` until release authorization.
- Do not modify frozen release tags.
- Avoid broad `git add .` when local utility scripts/backups are present; add intended project files explicitly.
- Keep deterministic linguistic behavior covered by tests independently of UI.
- Material implementation steps must be recorded in `docs/development/implementation-log.md` with objective, decisions/actions, verification, limitations/Git evidence, and next step.
- Final merge/tag actions require explicit user authorization.

## Known documentation drift to clean up during v0.5

Several older documents/UI strings still describe earlier milestones as future or development work. In particular, the roadmap, root/web README and Project Status UI have stale v0.1/v0.3/v0.4 wording. Do not use those stale status sentences to override Git tags/tests/current memory. Synchronize them deliberately in a controlled documentation/UI update rather than silently rewriting unrelated files.

`package.json` also still reports `0.4.0-dev` on the new v0.5 branch; change it to `0.5.0-dev` with the first v0.5 implementation increment.
