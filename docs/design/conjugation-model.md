# JE-CONJ-001 — Controlled Conjugation Form Model

Status: v0.3 release-candidate baseline  
Applies to: Japanese Engine Conjugation Engine  
Base release: v0.2.0

## 1. Purpose

This document defines the controlled representation of generated Japanese verb forms for v0.3. Master Vocabulary entries remain dictionary/base entries. Conjugated forms are generated outputs and MUST NOT become additional Master Vocabulary records.

## 2. Stable form identifiers

| ID | Key | Japanese label | Traditional Chinese | English |
|---|---|---|---|---|
| CF001 | dictionary | 辞書形 | 辭書形 | dictionary form |
| CF002 | politeNonPastAffirmative | ます形 | 禮貌非過去肯定 | polite non-past affirmative |
| CF003 | plainNonPastNegative | ない形 | 普通體非過去否定 | plain non-past negative |
| CF004 | politeNonPastNegative | ません形 | 禮貌非過去否定 | polite non-past negative |
| CF005 | plainPastAffirmative | た形 | 普通體過去肯定 | plain past affirmative |
| CF006 | politePastAffirmative | ました形 | 禮貌過去肯定 | polite past affirmative |
| CF007 | plainPastNegative | なかった形 | 普通體過去否定 | plain past negative |
| CF008 | politePastNegative | ませんでした形 | 禮貌過去否定 | polite past negative |
| CF009 | teForm | て形 | て形 | te-form |
| CF010 | potential | 可能形 | 可能形 | potential form |
| CF011 | passive | 受身形 | 被動形 | passive form |
| CF012 | causative | 使役形 | 使役形 | causative form |
| CF013 | causativePassive | 使役受身形 | 使役被動形 | causative-passive form |
| CF014 | volitional | 意向形 | 意向形 | volitional form |
| CF015 | imperative | 命令形 | 命令形 | imperative form |
| CF016 | provisionalConditional | ば形 | ば條件形 | provisional conditional (ba-form) |
| CF017 | prohibition | 禁止形 | 禁止形 | prohibitive form |

IDs are stable. Display wording may improve without changing IDs.

## 3. Generated-form object

The controlled form definition uses `id` as the stable identifier. A generated object carries that same `id` plus runtime derivation and teaching metadata:

```text
id
key
surface
labelJa
labelZhTW
labelEn
family
sourceVocabularyId
baseForm
pos
applicability
applicabilitySource
noteJa
noteZhTW
noteEn
```

`sourceVocabularyId` provides traceability to the Master Vocabulary entry. `surface` is mechanically generated at runtime. `applicability` determines whether that surface should be presented as an ordinary learning form.

## 4. Rule classes

### V1 — Godan
Generation is selected by final kana. Controlled ending classes are う, く, ぐ, す, つ, ぬ, ぶ, む, る. The engine uses controlled i/a/e/o-row maps as required by each form.

Important exceptions include 行く → 行って / 行った and ある → ない / なかった.

### V2 — Ichidan
Remove final る to obtain the working stem, then attach the controlled ending. Standard canonical forms retain ら where required, e.g. 食べられる. Spoken ら抜き variants are not canonical v0.3 outputs.

### V3 — Irregular
- する follows its controlled irregular paradigm.
- Xする compounds preserve X and follow the する paradigm.
- potential する is suppletive: できる; Xする → Xできる.
- 来る follows its controlled irregular paradigm, including 来られる, 来よう and 来い.

## 5. Mechanical generation versus teaching validity

A mechanically derivable string is not automatically an appropriate learner-facing form. v0.3 therefore separates two decisions:

1. **surface generation** — deterministic morphology;
2. **teaching applicability** — whether the generated form should be taught normally for the lexical verb.

Controlled applicability states are:
- `applicable` — normal canonical learning form;
- `restricted` — form may occur but has register, semantic or usage restrictions that require a learner note;
- `not-applicable` — must not be presented as an ordinary learning form.

Class defaults are `applicable`. Lexical overrides handle controlled exceptions. In v0.3, ある is the principal verified override case. For example, あれば remains applicable; あろう and あるな are restricted; mechanically generated advanced forms that are inappropriate as ordinary beginner forms are marked not-applicable.

The engine may retain a mechanical surface for diagnostics and regression traceability. Word Detail must not silently teach a `not-applicable` surface: it presents an em dash plus the bilingual explanation instead.

## 6. Separation of concerns

- `conjugation-forms.js` owns stable form definitions and bilingual labels.
- `conjugation-engine.js` owns morphological surface generation and attaches applicability metadata.
- `conjugation-applicability.js` owns class defaults and lexical teaching-validity overrides.
- vocabulary data owns lexical identity and POS classification.
- UI owns presentation, ordering and interaction, including restricted/not-applicable treatment.

Grammar constructions such as ～たい and ～ている remain outside the pure conjugation inventory and belong to the Grammar Engine layer.

## 7. Verification baseline

v0.3 acceptance requires:
1. stable CF001–CF017 definitions with JA/zh-TW/EN labels;
2. deterministic generation for supported V1, V2 and V3 verbs;
3. all V1 ending classes regression-tested;
4. V2, する, Xする and 来る paradigms regression-tested;
5. 行く and ある controlled behavior regression-tested;
6. 17-form matrix regression coverage;
7. applicability metadata tested independently from surface correctness;
8. Word Detail visually verified for normal, irregular and applicability-exception verbs;
9. non-verbs excluded from the verb conjugation table;
10. English, Traditional Chinese and bilingual UI modes verified;
11. generated forms remain separate from Master Vocabulary records;
12. unsupported input fails explicitly.

## 8. v0.3 user acceptance record

Representative manual UI verification completed for 書く, 行く, 食べる, 来る, する, 勉強する and ある. Locale switching and non-verb exclusion were also verified. The user reported all checks passed on 2026-09-17.

## 9. Deferred work

～たい, ～ている and other auxiliary/grammar constructions are deferred to the Grammar Engine. Additional lexical applicability overrides, usage variants and register-specific alternatives may be admitted through later controlled increments without changing existing CF identifiers.
