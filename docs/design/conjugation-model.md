# JE-CONJ-001 — Controlled Conjugation Form Model

Status: v0.3 development baseline  
Applies to: Japanese Engine Conjugation Engine  
Base release: v0.2.0

## 1. Purpose

This document defines the controlled representation of generated Japanese verb forms for v0.3. Master Vocabulary entries remain dictionary/base entries. Conjugated forms are generated outputs and MUST NOT become additional Master Vocabulary records.

## 2. Stable form identifiers

| ID | Key | Japanese label | Traditional Chinese | English | Family |
|---|---|---|---|---|---|
| CF001 | dictionary | 辞書形 | 辭書形 | dictionary form | plain/non-past/affirmative |
| CF002 | politeNonPastAffirmative | ます形 | 禮貌非過去肯定 | polite non-past affirmative | polite/non-past/affirmative |
| CF003 | plainNonPastNegative | ない形 | 普通體非過去否定 | plain non-past negative | plain/non-past/negative |
| CF004 | politeNonPastNegative | ません形 | 禮貌非過去否定 | polite non-past negative | polite/non-past/negative |
| CF005 | plainPastAffirmative | た形 | 普通體過去肯定 | plain past affirmative | plain/past/affirmative |
| CF006 | politePastAffirmative | ました形 | 禮貌過去肯定 | polite past affirmative | polite/past/affirmative |
| CF007 | plainPastNegative | なかった形 | 普通體過去否定 | plain past negative | plain/past/negative |
| CF008 | politePastNegative | ませんでした形 | 禮貌過去否定 | polite past negative | polite/past/negative |
| CF009 | teForm | て形 | て形 | te-form | connective |

The IDs are stable. Display labels may be improved without changing the IDs.

## 3. Generated-form object

A generated form should expose at least:

```text
formId
key
surface
labelJa
labelZhTW
labelEn
family
sourceVocabularyId
baseForm
pos
```

`sourceVocabularyId` provides traceability to the Master Vocabulary entry. `surface` is generated at runtime.

## 4. Rule classes

### V1 — Godan
Generation is selected by final kana. Controlled ending classes are う, く, ぐ, す, つ, ぬ, ぶ, む, る.

Important controlled exceptions include:
- 行く → 行って / 行った
- ある → ない / なかった

### V2 — Ichidan
Remove final る to obtain the working stem, then attach the controlled ending. Example: 食べる → 食べます / 食べない / 食べて / 食べた.

### V3 — Irregular
At minimum:
- する → します / しない / して / した
- Xする compounds follow the する paradigm.
- 来る → 来ます / 来ない / 来て / 来た

## 5. Derivation policy

Where practical, related forms should be derived from a smaller set of controlled stems/forms rather than implemented as unrelated string substitutions. For example:
- polite negative derives from the polite stem + ません;
- polite past affirmative derives from the polite stem + ました;
- plain past negative derives from the negative base by replacing final ない with なかった;
- polite past negative derives from the polite stem + ませんでした;
- plain past affirmative is paired with the same phonological class used for て-form.

## 6. Separation of concerns

The linguistic engine owns rule selection and surface generation. UI code owns display, ordering and interaction. Vocabulary data owns lexical identity and POS classification. Bilingual form labels/explanations are controlled metadata and are not hard-coded independently in each UI component.

## 7. v0.3 initial acceptance rules

For the nine CF001–CF009 forms:
1. every supported verb produces a deterministic generated-form object;
2. generated forms reference their source vocabulary ID;
3. V1 ending classes are regression-tested;
4. V2 and V3 paradigms are regression-tested;
5. 行く and ある exceptions are regression-tested;
6. unsupported POS/input fails explicitly rather than silently generating a form;
7. English and Traditional Chinese labels are available for every form;
8. generated forms remain separate from Master Vocabulary records.

## 8. Deferred controlled extensions

Potential, passive, causative, causative-passive, volitional, imperative, conditional, provisional, たい and other forms are outside this initial inventory. They will receive new stable form IDs only when admitted through a later v0.3 increment.
