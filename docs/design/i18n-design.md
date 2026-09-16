# Japanese Engine — Internationalization Design

## Required locales

- `zh-TW` — Traditional Chinese
- `en` — English
- bilingual display — Traditional Chinese and English together

Japanese remains the learning target in all modes.

## Scope of localization

Localization applies to:

- application navigation, buttons, labels, and help;
- vocabulary meanings and explanations;
- grammar meanings, explanations, and usage notes;
- conjugation explanations;
- particle-function explanations;
- example translations;
- exercise instructions;
- answer feedback/explanations;
- learning-progress terminology.

## Canonical-data rule

Do not create separate Japanese vocabulary records for English and Traditional Chinese. One Japanese linguistic entity owns localized content through translation records.

Example conceptual display:

```text
食べる【たべる】
V2 · N5
中文：吃
English: eat

食べてください。
請吃。
Please eat.
```

## Data direction

Prefer locale-keyed translation entities for learning content, e.g.:

- `vocabulary_sense_translations`
- `grammar_pattern_translations`
- `particle_function_translations`
- `example_translations`

UI-only strings may live in application localization resources because they are code-controlled rather than curriculum content.

## Locale behavior

The user shall be able to switch between:

1. 繁體中文
2. English
3. 中英對照

Switching locale must not alter the underlying Japanese item, learning identity, or progress record.

## Future extensibility

Locale identifiers and translation structures must allow later addition of other languages without changing canonical Japanese IDs.