# Japanese Engine — Data Model Baseline

**Version:** v0.1

## Design principles

1. One canonical Japanese vocabulary entity.
2. Stable permanent IDs such as `V000001`; IDs do not encode JLPT level.
3. Separate lexical identity from meanings/senses and translations.
4. Generate inflected forms; do not store them as independent vocabulary.
5. Separate grammar, particle functions, examples, and learning records.
6. Preserve source/evidence and classification confidence.
7. Permit future locales beyond `en` and `zh-TW`.

## Proposed entities

### vocabulary_entries

- `id` — stable ID
- `japanese`
- `kana`
- `romaji`
- `pos`
- `jlpt_level`
- `base_form_id` — nullable self-reference where needed
- `content_status`
- `confidence`
- timestamps

### vocabulary_senses

- `id`
- `vocabulary_id`
- `sense_order`
- optional semantic metadata

### vocabulary_sense_translations

- `sense_id`
- `locale` (`en`, `zh-TW` initially)
- `meaning`
- `explanation`

### tags

- `id`
- `code`
- optional localized display metadata

### vocabulary_tags

- `vocabulary_id`
- `tag_id`

### sources

- `id`
- `source_type`
- `citation/reference`
- notes

### vocabulary_sources

- `vocabulary_id`
- `source_id`
- evidence purpose

### grammar_patterns

- `id`
- `pattern`
- `jlpt_level`
- formation/rule metadata

### grammar_pattern_translations

- `grammar_id`
- `locale`
- `meaning`
- `explanation`
- `usage_notes`

### particle_functions

Represents specific functions of a particle rather than a single translation.

- `id`
- `particle_vocabulary_id`
- `function_code`
- rule/constraint metadata

### particle_function_translations

- `particle_function_id`
- `locale`
- `name`
- `explanation`

### example_sentences

- `id`
- `japanese`
- optional reading/analysis metadata

### example_translations

- `example_id`
- `locale`
- `translation`

### vocabulary_grammar_links

Links vocabulary to applicable grammar patterns.

### example_vocabulary_links / example_grammar_links

Provide traceability from examples to demonstrated content.

### learning_progress

Per learner/content state, supporting at least New, Learning, Mastered.

### review_history

Practice/review events used for progress metrics.

## Flattened import/export view

For spreadsheet exchange and QA, expose a flattened vocabulary view containing:

`ID, JLPT, Japanese, Kana, Romaji, POS, Meaning_zh_TW, Meaning_EN, Base_Form, Tags, Status, Source, Confidence`

This flattened representation is an interchange/review view, not the normalized database authority.

## Generated forms

Generated conjugations should be represented by an engine result object rather than persisted as vocabulary, for example:

```json
{
  "vocabularyId": "V000001",
  "form": "te",
  "surface": "食べて",
  "rule": "V2_TE_FORM"
}
```

This preserves the distinction between vocabulary knowledge and rule application.