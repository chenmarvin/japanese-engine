# JE-GRAM-001 — Controlled Grammar Pattern Model

Status: v0.4 development baseline  
Applies to: Japanese Engine Grammar Engine  
Base release: v0.3.0

## 1. Purpose

This document defines how Japanese grammar patterns are represented, generated, explained and linked to vocabulary and conjugation. Grammar patterns are controlled learning objects; they are not Master Vocabulary entries and they do not duplicate Conjugation Engine morphology.

## 2. Stable grammar identifiers

Grammar patterns use permanent IDs `GP######`. IDs do not encode JLPT level because curriculum classification may change independently of identity.

Initial controlled inventory:

| ID | Key | Pattern | Traditional Chinese | English | Required input |
|---|---|---|---|---|---|
| GP000001 | teKudasai | ～てください | 請～ | please do ~ | CF009 て-form |
| GP000002 | teIru | ～ている／～ています | 正在～；持續處於～狀態 | be doing ~; be in a resulting/continuing state | CF009 て-form |
| GP000003 | tai | ～たい／～たいです | 想要～ | want to do ~ | verb ます-stem |
| GP000004 | teMoIi | ～てもいいです | 可以～ | may do ~; it is okay to do ~ | CF009 て-form |
| GP000005 | teWaIkemasen | ～てはいけません | 不可以～ | must not do ~ | CF009 て-form |
| GP000006 | nakerebaNarimasen | ～なければなりません | 必須～；不得不～ | must do ~; have to do ~ | CF003 ない-form transformation |

## 3. Pattern definition schema

A controlled pattern definition should expose at least:

```text
id
key
patternJa
labelZhTW
labelEn
jlpt
category
meaningZhTW
meaningEn
inputType
inputFormId
attachmentRule
politeness
notesJa
notesZhTW
notesEn
status
```

`inputFormId` references a stable Conjugation Engine form when the pattern consumes one directly. `attachmentRule` describes any additional transformation. Grammar IDs remain stable even if labels, explanations or curriculum level are refined.

## 4. Separation from conjugation

The Grammar Engine MUST consume conjugation results rather than reproduce morphology. Examples:

- 食べる → CF009 食べて → GP000001 食べてください
- 書く → CF009 書いて → GP000004 書いてもいいです
- 行く → CF009 行って → GP000005 行ってはいけません

GP000003 requires the controlled ます-stem. GP000006 begins from CF003 and transforms final `ない` to `なければ` before adding `なりません`. These attachment transformations belong to the Grammar Engine; base verb morphology remains owned by the Conjugation Engine.

## 5. Grammar meaning is not always one-to-one

A grammar pattern may have multiple controlled functions. GP000002 ～ている is the first important case. Depending on the verb and context it may describe:

1. progressive action: 食べています — is eating;
2. continuing/repeated activity: 日本語を勉強しています — studies/is studying Japanese;
3. resulting state: 結婚しています — is married.

The Engine must not reduce ～ている to only “正在”. Sense/function modeling may be expanded as controlled subfunctions without changing GP000002.

## 6. Applicability

Grammar application must validate:
- compatible POS;
- required conjugation input availability;
- lexical applicability where known;
- attachment-rule preconditions.

A generated grammar expression retains traceability to both `sourceVocabularyId` and `grammarPatternId`.

## 7. Generated grammar expression

```text
grammarPatternId
sourceVocabularyId
inputFormId
inputSurface
surface
patternKey
applicability
meaningZhTW
meaningEn
```

Generated expressions are derived learning records and MUST NOT be inserted into Master Vocabulary.

## 8. Bilingual learning requirement

Every release-ready grammar pattern must provide Traditional Chinese and English labels/explanations. Japanese remains the learning target. UI modes are Traditional Chinese, English and bilingual.

## 9. Initial verification examples

The first implementation should systematically verify representative V1/V2/V3 verbs and irregulars, including 書く, 行く, 食べる, する, 勉強する and 来る. It must also reject incompatible non-verbs.

## 10. Controlled grammar examples

Six controlled grammar examples live in `web/data/grammar-examples.js` as sentences S000201–S000206. Each has one `grammarLinks` target with a GP ID, Master Vocabulary ID, exact generated surface and variant. They are distinct from the 200 primary Core Examples; adding them does not change the v0.2 one-primary-example-per-vocabulary invariant. Automated checks resolve every link against the registries and compare its surface with the Grammar Engine output.

## 11. Grammar Explorer integration

The v0.4 development UI exposes a Grammar Explorer with one controlled sentence per pattern. Each card displays the GP ID, Japanese expression, localized meaning, sentence and translation, sentence ID, and a link to the source verb's Word Detail. Generated patterns in a verb's Word Detail link back to their matching explorer cards. The explorer consumes the controlled registry and example dataset; it does not create new Master Vocabulary entries or replace primary Core Examples. Locale changes rerender the example translations.

## 12. Architecture boundary

Particles with multiple semantic functions (for example で as action location, means/instrument, language or transportation) belong to a separate Particle Function Set rather than being flattened into simple translations. Grammar patterns may reference particle functions later.

## 13. v0.4 acceptance direction

Release readiness requires a stable controlled pattern registry, deterministic attachment logic, bilingual metadata, automated regression tests, controlled examples, UI integration and user acceptance. Merge/tag actions require explicit user authorization.
