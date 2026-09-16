# Japanese Engine — Learning Model

## Learning philosophy

Japanese Engine uses a finite curriculum plus reusable rules.

The learner should learn a canonical item once and then learn how Japanese rules transform or combine it. For example, `食べる` is vocabulary; `食べます`, `食べて`, and `食べない` are generated forms. They are not three additional vocabulary items.

## Curriculum path

```text
N5 → N4 → N3 → N2 → Professional Japanese → N1 (future)
```

Initial controlled scope is N5 through N2.

## Phase model

### Phase 1 — Master Vocabulary Set

Build a deduplicated finite vocabulary universe. N5 is populated first by category, followed by N4, N3, N2.

### Phase 2 — Conjugation Engine

Apply reusable transformation rules to dictionary/base forms. Cover verbs, adjectives, noun/copula behavior, and required exceptions.

### Phase 3 — Grammar Set / Grammar Engine

Represent grammar patterns independently and define how they attach to vocabulary/forms.

Examples include:

- ～たい
- ～ています
- ～てください
- ～てもいいです
- ～てはいけません
- ～なければなりません

### Phase 4 — Vocabulary × Grammar / Sentence Engine

Integrate vocabulary, generated forms, grammar patterns, and particle functions in sentences and examples.

### Phase 5 — Practice

Provide exercises within the learner's curriculum scope, with localized feedback and explanations.

### Phase 6 — Progress

Track New / Learning / Mastered status and review history and expose meaningful progress metrics.

## Particle model

Particles are learned as function systems rather than dictionary translations. For example, で may be learned through separate functions such as:

- location where an action occurs;
- means/instrument;
- language/medium;
- transportation.

Each function should have its own explanation and examples while remaining linked to the canonical particle entry.

## Content governance

Japanese Engine's JLPT classification is a project curriculum classification. Because the current JLPT does not publish a fixed official vocabulary list, the Engine's finite set must maintain consistent sourcing and confidence rather than claiming official completeness.