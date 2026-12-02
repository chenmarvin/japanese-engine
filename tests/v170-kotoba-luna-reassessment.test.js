'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const governanceFile = path.join(__dirname, '..', 'docs/v170-ai-linguistic-editorial-governance.md');
const governance = fs.readFileSync(governanceFile, 'utf8');
assert.match(governance, /record the actual model identity exposed by the active runtime/);
assert.match(governance, /Do not label an assessment or its recommendation as GPT-6 unless GPT-6 was the model that performed that assessment/);
assert.match(governance, /identifies the GPT-6 model family but does not expose its exact serving variant/);
assert.match(governance, /If no actual model identity is exposed, use `NOT_EXPOSED`/);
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

const guUsageFile = path.join(reviewDirectory, 'v170-gu-usage-scope-reassessment-2026-10-30.md');
const guUsage = fs.readFileSync(guUsageFile, 'utf8');
assert.match(guUsage, /^Assessment date: 2026-10-30\. Reviewer type: AI\. Actual model: `GPT-6`\. Exact serving-model variant: `NOT_EXPOSED`\./m);
assert.match(guUsage, /Scope: one existing priority entry \/ eleven scoped judgments/);
assert.match(guUsage, /V170S005D000347`, Source005:1294330/);
assert.match(guUsage, /Recommendation: `DEFER_FOR_EVIDENCE`, MEDIUM confidence\. Editorial decision: PENDING\./);
assert.match(guUsage, /https:\/\/kotobank\.jp\/word\/%E5%85%B7-482058/);
assert.match(guUsage, /https:\/\/www\.betterhome\.jp\/jiten\/tsuma\/tsuma\.php/);
assert.match(guUsage, /does not map either meaning to the selected reading つま/);
assert.match(guUsage, /Source payload availability diagnostic/);
assert(guUsage.includes('`re_restr`')&&guUsage.includes('`stagk` / `stagr`'));
assert.match(guUsage, /DTD is not the missing entry body/);
assert.match(guUsage, /Original Source005 restrictions remain `NOT_RECONSTRUCTED`/);
assert.match(guUsage, /no proposal, no risk closure, no editorial decision and no promotion/);
assert.doesNotMatch(guUsage, /GPT-6 AI (?:assessment|recommendation)/);
assert.match(guUsage, /no human review or editorial ACCEPT/i);
console.log('PASS: scoped 具 usage report records GPT-6 family with unavailable exact variant, retains Source005 uncertainty and remains DEFER/PENDING');
