# JE-SRS-001 — Japanese Engine Product & System Requirements

**Version:** 1.1-dev  
**Baseline:** v0.2 evolving requirements  
**Date:** 2026-09-16  
**Repository:** `chenmarvin/japanese-engine`

## 1. Product vision and scope

Japanese Engine is a structured, rule-based Japanese learning system and bilingual web application. Its initial curriculum scope is JLPT N5 through N2. The architecture shall allow later extension to Professional Japanese and N1.

- **REQ-SCOPE-001** — Support a structured N5, N4, N3, N2 learning path.
- **REQ-SCOPE-002** — Permit later Professional Japanese and N1 extension without redesigning the core model.
- **REQ-SCOPE-003** — Teach reusable linguistic rules rather than memorizing every inflected form independently.
- **REQ-SCOPE-004** — Maintain a controlled Master Vocabulary Set; working target approximately 6,000–8,000 unique base entries after deduplication.
- **REQ-SCOPE-005** — Treat JLPT levels as Japanese Engine classifications; never represent the set as an official fixed JLPT vocabulary list.

## 2. Learning model

- **REQ-LEARN-001** — Store and learn vocabulary primarily in dictionary/basic form. Generated inflections are not separate vocabulary.
- **REQ-LEARN-002** — Model vocabulary, grammar patterns, particle functions, fixed expressions, conjugation rules, and examples as distinct but linkable entities.
- **REQ-LEARN-003** — Treat forms such as ～たい, ～ています, ～てもいいです, ～てはいけません, ～なければなりません, and ～てください as grammar patterns.
- **REQ-LEARN-004** — Model particles by functions/usages rather than one-to-one translation. Example: で may express location of action, means/language, transportation, etc.
- **REQ-LEARN-005** — Link vocabulary to applicable conjugations, grammar, particle usage, and examples.

## 3. Master Vocabulary

### 3.1 Baseline flattened fields

| Field | Purpose |
|---|---|
| ID | Permanent unique identifier, e.g. `V000001` |
| JLPT | Earliest Engine level: N5/N4/N3/N2 |
| Japanese | Standard written form |
| Kana | Reading |
| Romaji | Romanization |
| POS | Controlled POS code |
| Meaning zh-TW | Traditional Chinese core meaning |
| Meaning EN | English core meaning |
| Base Form | Canonical dictionary/basic form |
| Tags | Semantic/category tags |
| Status | New / Learning / Mastered |
| Source | Inclusion/classification evidence |
| Confidence | High / Medium / Low |

### 3.2 POS codes

`N`, `V1`, `V2`, `V3`, `A-i`, `A-na`, `ADV`, `PRT`, `CONJ`, `EXP`.

Avoid unnecessary POS over-subdivision initially. Use tags unless engine behavior requires a subtype.

- **REQ-VOC-001** — IDs are permanent and independent of JLPT level.
- **REQ-VOC-002** — Each lexical entry occurs once in the N5–N2 universe and receives its earliest intended Engine level.
- **REQ-VOC-003** — Support multiple senses for words such as 聞く.
- **REQ-VOC-004** — Build Phase 1 by N5 verbs, nouns, い-adjectives, な-adjectives, adverbs, conjunctions, particles, fixed expressions, deduplication/QA; then N4, N3, N2.

## 4. Conjugation Engine

- **REQ-CONJ-001** — Generate forms dynamically from base form, conjugation class, and rules.
- **REQ-CONJ-002** — Support V1/Godan, V2/Ichidan, and V3/irregular verbs.
- **REQ-CONJ-003** — Support core て-form rules: う・つ・る→って; む・ぶ・ぬ→んで; く→いて; ぐ→いで; す→して; exception 行く→行って; V2 stem+て; する→して; 来る→来て.
- **REQ-CONJ-004** — Support major い-adjective and な-adjective transformations.
- **REQ-CONJ-005** — Support noun/copula forms such as 学生だ, 学生です, 学生ではありません, 学生だった.
- **REQ-CONJ-006** — Form inventory shall be extensible through N2, including polite, negative, past, て, potential, passive, causative, volitional, conditional, imperative, etc.

## 5. Grammar, particles, and sentences

- **REQ-GRAM-001** — Maintain grammar patterns separately with level, pattern, meanings, explanations, usage notes, formation rules, and examples.
- **REQ-GRAM-002** — Support English and Traditional Chinese grammar content.
- **REQ-GRAM-003** — Maintain multiple named particle functions with explanations, constraints, and examples.
- **REQ-SENT-001** — Sentence Engine shall integrate vocabulary, conjugation, grammar, and particles into pedagogically valid sentences/examples.
- **REQ-SENT-002** — Examples support English and Traditional Chinese translations.
- **REQ-SENT-003** — Examples should trace to demonstrated vocabulary and grammar.
- **REQ-SENT-004** — Each release-ready Master Vocabulary entry shall be linked to at least one controlled, level-appropriate core example sentence demonstrating natural and typical use. Core examples shall be separate stable-ID entities and provide Japanese text, reading, English and Traditional Chinese translations, target-expression identification, the target surface form where applicable, and extensible grammar linkage. Vocabulary-to-sentence relationships shall support multiple vocabulary links per sentence and distinguish a primary teaching target from supporting vocabulary.

## 6. Internationalization

- **REQ-I18N-001** — Support English and Traditional Chinese (`zh-TW`) for UI, vocabulary meanings, grammar/conjugation/particle explanations, examples, exercises, feedback, and progress, with optional bilingual display.
- **REQ-I18N-002** — Provide 繁體中文, English, and 中英對照 display modes.
- **REQ-I18N-003** — Do not duplicate Japanese records by locale; attach localized content to one canonical entity.
- **REQ-I18N-004** — Localize meanings, explanations, examples, instructions, feedback, and progress terminology.
- **REQ-I18N-005** — Permit future locales without duplicating Japanese linguistic entities.

## 7. Web application

- **REQ-APP-001** — Implement Japanese Engine as an integrated web application.
- **REQ-APP-002** — Vocabulary Browser supports browse/search and JLPT/POS filters.
- **REQ-APP-003** — Word Detail shows Japanese, kana, romaji, POS, level, EN/zh-TW meanings, generated forms, related grammar, and examples.
- **REQ-APP-004** — Conjugation UI exposes generated forms and transformations.
- **REQ-APP-005** — Grammar Explorer exposes patterns, bilingual explanations, formation, and examples.
- **REQ-APP-006** — Sentence Engine UI presents vocabulary/grammar integration.
- **REQ-APP-007** — Provide controlled practice/exercise functionality.
- **REQ-APP-008** — Track learning status/review history and display progress.
- **REQ-APP-009** — Project Status view should show implementation completeness based on objective acceptance criteria.

## 8. Architecture and data

- **REQ-ARCH-001** — Relational database becomes source of truth; spreadsheets are import/export/QA tools.
- **REQ-ARCH-002** — Separate linguistic engine logic from presentation/UI.
- **REQ-ARCH-003** — Normalize entries, senses/translations, tags, grammar/translations, particle functions, examples/translations, progress, review history, and sources as appropriate.
- **REQ-ARCH-004** — Related records reference stable IDs rather than mutable display values.
- **REQ-ARCH-005** — Support local Windows development and later deployment for desktop/mobile browsers.

Current implementation direction, not yet a locked technology requirement: Next.js/React; relational DB; SQLite acceptable for prototype; PostgreSQL/Supabase suitable for deployment; Next.js full-stack preferred for simplicity, with FastAPI remaining an option.

## 9. Practice and progress

- **REQ-PROG-001** — Support at least New, Learning, Mastered learner states.
- **REQ-PROG-002** — Retain review/practice history sufficient for meaningful progress metrics.
- **REQ-PROG-003** — Exercises preferentially use content within the learner's selected curriculum scope.
- **REQ-PROG-004** — Practice feedback explains answers in selected locale/bilingual mode.

## 10. Development and progressive completeness

- **REQ-DEV-001** — Prefer progressively usable releases rather than waiting for the entire N5–N2 dataset.
- **REQ-DEV-002** — First usable Web App v0.1: running app, EN/zh-TW/bilingual selection, initial vocabulary browse/search/filter, seed Word Detail, and Project Status.
- **REQ-DEV-003** — Completeness percentages derive from explicit acceptance criteria and implementation evidence.

## 11. GitHub project management

- **REQ-GH-001** — `chenmarvin/japanese-engine` is the official project repository.
- **REQ-GH-002** — Version-control requirements, architecture, roadmap, policies, code, tests, and seed data.
- **REQ-GH-003** — Decompose implementation into traceable issue families such as VOC, I18N, APP, CONJ, GRAM, SENT, PROG.
- **REQ-GH-004** — Preferred flow: Requirement → Issue → branch → tests → PR → review → merge → completeness update.
- **REQ-GH-005** — Count an item complete only after acceptance criteria and applicable tests/review are complete.

## 12. Quality and governance

- **REQ-QA-001** — Track source/evidence for externally classified learning content where practical.
- **REQ-QA-002** — Classification confidence supports High/Medium/Low.
- **REQ-QA-003** — QA each curriculum level for deduplication, reading, POS, meanings, level, and linguistic correctness.
- **REQ-QA-004** — Automated tests cover deterministic linguistic rules, representative classes, boundaries, and exceptions.
- **REQ-QA-005** — English and Traditional Chinese content remains semantically aligned to the same Japanese entity.
- **REQ-QA-006** — Do not imply the finite vocabulary set is an official JLPT-published list.

## 13. Web App v0.1 acceptance criteria

- **AC-01** Application starts successfully in the supported local development environment.
- **AC-02** User can select Traditional Chinese, English, or bilingual display.
- **AC-03** Initial seed vocabulary uses stable IDs.
- **AC-04** User can search 食べる and open Word Detail.
- **AC-05** Word Detail shows 食べる【たべる】, romaji, V2, N5, Traditional Chinese meaning, and English meaning.
- **AC-06** Vocabulary Browser supports at least JLPT and POS filters.
- **AC-07** Generated forms are clearly distinguished from master vocabulary records.
- **AC-08** Project Status displays major phases and derives status from defined acceptance criteria/work.
- **AC-09** Core linguistic/data logic is separated from UI sufficiently for future reuse.
- **AC-10** Requirements/design/implementation are traceable through GitHub.

## 14. Baseline status

This document began as the v0.1 controlled baseline and is evolving through version-controlled v0.2 changes. REQ-SENT-004 was introduced during v0.2 before large-scale vocabulary expansion to prevent later sentence/grammar data-model rework.