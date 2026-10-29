'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const governanceFile = path.join(__dirname, '..', 'docs/v170-ai-linguistic-editorial-governance.md');
const governance = fs.readFileSync(governanceFile, 'utf8');
assert.match(governance, /For every new assessment, record the actual serving-model identifier/);
assert.match(governance, /Do not label an assessment or its recommendation as GPT-6 unless GPT-6 was the model that performed that assessment/);
assert.match(governance, /legacy reviewer designation, an agent name, or a prior assessment/);
assert.match(governance, /`reviewerId: GPT-6` and `modelProvenance.family: GPT-6` fields are retained as historical designation metadata, not verified serving-model provenance/);
const reviewDirectory = path.join(__dirname, '..', 'docs/reviews');
const policyEffectiveDate = '2026-10-29';
const assessments = fs.readdirSync(reviewDirectory)
  .filter(name => name.endsWith('.md'))
  .map(name => ({name, content: fs.readFileSync(path.join(reviewDirectory, name), 'utf8')}))
  .filter(({content}) => {
    const match = content.match(/^Assessment date: (\d{4}-\d{2}-\d{2})\./m);
    return match && match[1] >= policyEffectiveDate && /^Assessment date: .*Reviewer type: AI\b/m.test(content);
  });
assert.ok(assessments.length > 0, 'at least one post-policy assessment is present for provenance checks');
for (const {name, content} of assessments) {
  const model = content.match(/^Assessment date: \d{4}-\d{2}-\d{2}\. Reviewer type: AI\. Actual model: `([^`]+)`\./m);
  assert.ok(model, `${name} records an actual model identifier or NOT_EXPOSED`);
  if (model[1] !== 'GPT-6') assert.doesNotMatch(content, /GPT-6 AI (?:assessment|recommendation)/, `${name} must not mislabel another model as GPT-6`);
}
const file = path.join(__dirname, '..', 'docs/reviews/v170-kotoba-luna-candidate-reassessment-2026-10-29.md');
const review = fs.readFileSync(file, 'utf8');
assert.match(review, /^Assessment date: 2026-10-29\. Reviewer type: AI\. Actual model: `gpt-6-luna`\./m);
assert.match(review, /Scope: one existing candidate version \/ eleven scoped judgments/);
assert.match(review, /Recommendation: `DEFER_FOR_EVIDENCE`, MEDIUM confidence\. Editorial decision: PENDING\./);
assert.match(review, /V170S005D000286`, Source005:1264540/);
assert.match(review, /Both `SOURCE_READING_CONFLICT` and `HEADWORD_SURFACE_REQUIRES_INSPECTION` remain/);
assert.match(review, /No new distinct-entry coverage, content proposal, source mutation, risk closure, editorial decision, human review, or promotion/);
assert.match(review, /https:\/\/kotobank\.jp\/word\/%E8%A9%9E-71670/);
assert.match(review, /https:\/\/haiku\.jp\/tsukuru\/2430/);
assert.doesNotMatch(review, /GPT-6 AI (?:assessment|recommendation)/);
console.log('PASS: scoped 詞 reassessment records actual gpt-6-luna model and preserves its deferred, source-bound, unapplied scope');
const itsuFile = path.join(__dirname, '..', 'docs/reviews/v170-itsu-luna-candidate-reassessment-2026-10-29.md');
const itsu = fs.readFileSync(itsuFile, 'utf8');
assert.match(itsu, /^Assessment date: 2026-10-29\. Reviewer type: AI\. Actual model: `gpt-6-luna`\./m);
assert.match(itsu, /Scope: one existing candidate version \/ eleven scoped judgments/);
assert.match(itsu, /V170S005D000291`, Source005:1268060/);
assert.match(itsu, /Recommendation: `DEFER_FOR_EVIDENCE`, MEDIUM confidence\. Editorial decision: PENDING\./);
assert.match(itsu, /https:\/\/kotobank\.jp\/word\/%E4%BA%94-429841/);
assert.match(itsu, /https:\/\/kotobank\.jp\/word\/%E4%BA%94%E3%81%A4-434405/);
assert.match(itsu, /https:\/\/www\.samidori\.k\.kyoto-u\.ac\.jp\/study\/exam\?id=253/);
assert.match(itsu, /https:\/\/mmsrv\.ninjal\.ac\.jp\/kamus\/data\/item1171\.html/);
assert.match(itsu, /adds zero full-entry or distinct-entry coverage/);
assert.match(itsu, /does not change the existing proposal-bearing union, source records, current draft, risk status or editorial decisions/);
assert.doesNotMatch(itsu, /GPT-6 AI (?:assessment|recommendation)/);
console.log('PASS: scoped 五 reassessment records actual gpt-6-luna model and preserves its deferred, source-bound, unapplied scope');
