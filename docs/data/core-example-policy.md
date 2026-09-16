# JE-DATA-002 — Core Example Sentence Policy

## Release rule
Every release-ready Master Vocabulary entry shall have at least one approved Core Example Sentence in which that vocabulary entry is the **primary** teaching target.

A supporting-vocabulary occurrence does not satisfy this requirement.

## Required example fields
- stable sentence ID (`S000001...`)
- JLPT Engine curriculum level
- Japanese sentence/utterance
- kana reading
- English translation
- Traditional Chinese translation
- tags
- content status
- source/provenance
- confidence
- reserved grammar linkage

## Vocabulary–sentence link
Each core example must include a link containing:
- sentence ID
- vocabulary ID
- role (`primary` or `support`)
- surface form actually used in the Japanese example

Each controlled core sentence has exactly one primary vocabulary target. A sentence may contain any number of supporting vocabulary links.

## Coverage gate
Automated QA shall calculate primary Core Example coverage against the complete Master Vocabulary dataset. Release readiness requires **100% primary coverage**. Missing primary examples fail the release-readiness test.

## Expansion rule
Beginning with the next vocabulary expansion, vocabulary entries and their primary Core Example Sentences should be authored and reviewed together so that example debt does not accumulate.
