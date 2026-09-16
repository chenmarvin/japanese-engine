# Japanese Engine — Data Model Baseline

**Version:** v0.2 release candidate

## Design principles
1. One canonical Japanese vocabulary entity with a stable permanent ID such as `V000001`; IDs do not encode JLPT level.
2. Dictionary/base forms are canonical. Inflected forms are generated learning views, not independent Master Vocabulary records.
3. Meanings and learning explanations support `zh-TW` and `en`, with room for future locales.
4. Grammar patterns and particle functions remain separate from lexical identity.
5. Core Example Sentences are first-class reusable records linked to vocabulary rather than embedded in vocabulary records.
6. Source/evidence, confidence and content status are retained for controlled curriculum data.

## v0.2 implemented interchange model
The browser prototype currently uses controlled JS data modules while the schema stabilizes. Each flattened Master Vocabulary record contains:

`ID, JLPT, Japanese, Kana, Romaji, POS, Meaning_zh_TW, Meaning_EN, Base_Form, Tags, Status, Source, Confidence`

The v0.2 release checkpoint contains **200 records (V000001–V000200)**. This flattened representation is an interchange/review model; a future relational database becomes authoritative after schema stabilization.

## Normalized target entities
### vocabulary_entries
Stable lexical identity, Japanese orthography/reading, POS, curriculum JLPT classification, status and confidence.

### vocabulary_senses / vocabulary_sense_translations
Separate senses and locale-keyed meanings/explanations.

### tags / vocabulary_tags
Reusable semantic/category tagging.

### sources / vocabulary_sources
Traceable evidence and provenance. JLPT labels are Japanese Engine curriculum classifications and must not be represented as an official JLPT vocabulary list.

### grammar_patterns / grammar_pattern_translations
Pattern, level, formation/rule metadata, bilingual meaning/explanation and usage notes.

### particle_functions / particle_function_translations
Represents functions such as location-of-action or means rather than reducing a particle to a single translation.

## Core Example Sentence model
### example_sentences
- stable `S000001...` ID
- JLPT curriculum level
- Japanese sentence
- kana/reading
- locale-keyed translations (`zh-TW`, `en`)
- tags, status, source, confidence
- grammar links reserved for Grammar Engine integration

### example_vocabulary_links
Many-to-many link between examples and Master Vocabulary:
- `sentence_id`
- `vocabulary_id`
- `role`: `primary` or `support`
- `surface_form`: actual form occurring in the sentence

Release-ready vocabulary must have **at least one primary Core Example**. The controlled v0.2 checkpoint uses exactly one primary target per Core Example and has **200/200 primary coverage**. A support link does not satisfy primary coverage.

### example_grammar_links
Reserved for traceability between controlled examples and grammar patterns as the Grammar Engine develops.

### vocabulary_grammar_links
Links vocabulary to applicable grammar patterns/rules where needed.

### learning_progress / review_history
Future learner state (`New`, `Learning`, `Mastered`) and practice/review event history.

## Generated forms
Generated conjugations are engine results rather than persisted vocabulary. Example:
```json
{"vocabularyId":"V000001","form":"te","surface":"食べて","rule":"V2_TE_FORM"}
```
This distinction is a release invariant: vocabulary records represent lexical knowledge; generated forms represent rule application.

## v0.2 integrity controls
Automated tests verify the **200-record aggregation**, contiguous stable IDs through **V000200**, controlled field values, bilingual meanings, duplicate prevention, **200 controlled examples**, exactly one primary target per controlled Core Example, **200/200 primary coverage**, and semantic compatibility between linked vocabulary and the example surface form. Conjugation regression coverage includes representative V1/V2/V3 verbs plus irregular `行く` and the irregular negative `ある → ない`.