# Japanese Engine Web App v0.1

This is the first runnable UI milestone for JE-SRS-001.

## Run locally

No build step or dependencies are required for v0.1.

1. Clone the repository.
2. Open `web/index.html` in a modern browser.

For a local HTTP server, from the repository root:

```bash
python -m http.server 8000 --directory web
```

Then open `http://localhost:8000`.

## Included

- mobile-responsive vocabulary browser
- 20 N5 seed verbs with stable IDs
- Japanese/kana/romaji/English/Traditional Chinese search
- JLPT and POS filtering
- Word Detail
- English, Traditional Chinese, and bilingual display
- initial rule-based V1/V2/V3 core conjugation forms
- Project Status view

## v0.1 limitations

- Seed data is embedded in the client for this first executable milestone; migration to the normalized data layer remains planned.
- Only the core verb forms needed to demonstrate the conjugation architecture are implemented.
- Grammar, sentence, practice, and learner-progress engines are future phases.
- Automated tests and hosted mobile deployment remain acceptance items before the Web App v0.1 milestone is considered fully complete.

## Android testing

After hosted deployment, the app can be opened directly in Chrome on Android and optionally added to the home screen. The UI is designed to work at phone widths.