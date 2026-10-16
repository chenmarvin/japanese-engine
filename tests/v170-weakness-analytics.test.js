'use strict';
const assert=require('assert');
const fs=require('fs');
const analytics=require('../web/learning-weakness-analytics.js');
const progress=require('../web/progress-engine.js');
const original=progress.empty();
const a=progress.record(original,{type:'vocabulary-recall',vocabularyId:'V000001',sentenceId:'S000001'},{correct:false,day:10});
const b=progress.record(a,{type:'vocabulary-recall',vocabularyId:'V000001',sentenceId:'S000001'},{correct:true,day:11});
const c=progress.record(b,{type:'grammar-recall',vocabularyId:'V000002',grammarPatternId:'GP000001'},{correct:false,day:12});
const before=JSON.stringify(c);
const result=analytics.summarize(c);
assert.strictEqual(result.attempts,3);
assert.strictEqual(result.correct,1);
assert.strictEqual(result.incorrect,2);
assert.strictEqual(result.accuracy,1/3);
assert.strictEqual(result.uniqueVocabulary,2);
assert.strictEqual(result.repeatAttempts,1);
assert.deepStrictEqual(result.byVocabulary,[
 {vocabularyId:'V000001',attempts:2,correct:1,incorrect:1,accuracy:.5},
 {vocabularyId:'V000002',attempts:1,correct:0,incorrect:1,accuracy:0}
]);
assert.deepStrictEqual(result.reviewCandidates,[
 {vocabularyId:'V000002',attempts:1,correct:0,incorrect:1,accuracy:0},
 {vocabularyId:'V000001',attempts:2,correct:1,incorrect:1,accuracy:.5}
]);
assert(Object.isFrozen(result.byVocabulary)&&Object.isFrozen(result.reviewCandidates));
assert.deepStrictEqual(analytics.summarize(progress.empty()).reviewCandidates,[]);

assert.strictEqual(result.sentenceContextAvailable,2);
assert.strictEqual(result.sentenceContextMissing,1);
assert.strictEqual(result.diagnosedAttempts,0);
assert.strictEqual(result.diagnosisCoverage,'not-recorded');
assert.deepStrictEqual(result.inferredWeaknesses,[]);
assert.deepStrictEqual(result.byMode['vocabulary-recall'],{attempts:2,correct:1,incorrect:1,uniqueVocabulary:1,accuracy:.5});
assert.deepStrictEqual(result.byMode['grammar-recall'],{attempts:1,correct:0,incorrect:1,uniqueVocabulary:1,accuracy:0});
assert.strictEqual(result.byMode['morphology-recall'].attempts,0);
assert.strictEqual(JSON.stringify(c),before);
assert(Object.isFrozen(result)&&Object.isFrozen(result.byMode));
const restored=JSON.parse(JSON.stringify(c));
assert.deepStrictEqual(analytics.summarize(restored),result);
const legacy={attempts:restored.attempts.map(({sequence,...rest})=>rest)};
assert.strictEqual(analytics.summarize(legacy).legacySequences,3);
assert.strictEqual(analytics.summarize(progress.empty()).attempts,0);
for(const invalid of [
 {attempts:[{...restored.attempts[0],sequence:2}]},
 {attempts:[{...restored.attempts[0],correct:'false'}]},
 {attempts:[{...restored.attempts[0],type:'unsupported-mode'}]},
 {attempts:[null]},
 {}
])assert.throws(()=>analytics.summarize(invalid),/progress attempts required|invalid progress attempt history/);
const html=fs.readFileSync('web/index.html','utf8');
const app=fs.readFileSync('web/app.js','utf8');
assert(html.indexOf('learning-weakness-analytics.js')>=0);
assert(html.indexOf('learning-weakness-analytics.js')<html.indexOf('app.js'));
assert(app.includes('JapaneseLearningWeaknessAnalytics.summarize(progressState)'));
assert(app.includes('observed.sentenceContextAvailable'));
assert(app.includes('observed.repeatAttempts'));
const adaptiveCalls=[...app.matchAll(/JapaneseAdaptiveStudyPlan\\.create\\(/g)].length;
assert.strictEqual(adaptiveCalls,3,'all browser planning entry points must use observed evidence');
assert.strictEqual((app.match(/observedReview:/g)||[]).length,3);
assert(app.includes('observedReview:observed'));
assert.strictEqual((app.match(/observedReview:JapaneseLearningWeaknessAnalytics\\.summarize\\(progressState\\)/g)||[]).length,2);

console.log('PASS: v1.70 observed outcomes, denominators, repetition, restore, missing evidence and Progress wiring');
