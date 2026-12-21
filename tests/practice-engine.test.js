const assert=require('assert'),practice=require('../web/practice-engine.js'),morphology=require('../web/morphology-engine.js'),grammar=require('../web/grammar-engine.js'),patterns=require('../web/grammar-patterns.js');
const v={id:'V000001',japanese:'食べる',kana:'たべる',meanings:{'zh-TW':'吃',en:'eat'}};
const s={id:'S000001',japanese:'パンを食べます。'};
const l={sentenceId:'S000001',vocabularyId:'V000001',role:'primary',surfaceForm:'食べます'};
const q=practice.createVocabularyRecall(v,s,l);
assert.strictEqual(q.type,'vocabulary-recall');assert.strictEqual(q.vocabularyId,'V000001');assert.strictEqual(q.sentenceId,'S000001');assert.strictEqual(q.prompt,'吃');assert.strictEqual(q.answer,'食べる');assert.deepStrictEqual(q.acceptedAnswers,['食べる','たべる']);assert.strictEqual(q.example,'パンを食べます。');
assert.strictEqual(practice.createVocabularyRecall(v,s,l,'en').prompt,'eat');
assert.strictEqual(practice.check(q,' 食べる。 ').correct,true);assert.strictEqual(practice.check(q,'たべる').correct,true);assert.strictEqual(practice.check(q,'飲む').correct,false);assert.strictEqual(practice.check(q,'飲む').expected,'食べる');
const verb={id:'VTEST01',japanese:'食べる',kana:'たべる',pos:'V2',baseForm:'食べる'};
const mq=practice.createMorphologyRecall(verb,morphology,'CF009');assert.strictEqual(mq.type,'morphology-recall');assert.strictEqual(mq.morphologyType,'verb');assert.strictEqual(mq.formId,'CF009');assert.strictEqual(mq.answer,'食べて');assert(practice.check(mq,'食べて').correct);
const adjective={id:'VTEST02',japanese:'高い',kana:'たかい',pos:'A-i',baseForm:'高い'};const aq=practice.createMorphologyRecall(adjective,morphology,'plainPresentNegative');assert.strictEqual(aq.answer,'高くない');assert(practice.check(aq,'高くない').correct);
const noun={id:'VTEST03',japanese:'学生',kana:'がくせい',pos:'N',baseForm:'学生'};const nq=practice.createMorphologyRecall(noun,morphology,'politePastAffirmative');assert.strictEqual(nq.answer,'学生でした');
const gq=practice.createGrammarRecall(verb,grammar,patterns,'GP000001');assert.strictEqual(gq.type,'grammar-recall');assert.strictEqual(gq.grammarPatternId,'GP000001');assert.strictEqual(gq.inputFormId,'CF009');assert.strictEqual(gq.answer,'食べてください');assert(practice.check(gq,'食べてください').correct);
// v3.10: GP000013 is generated from accepted context items only; a word without one is refused.
assert.throws(()=>practice.createGrammarRecall(verb,grammar,patterns,'GP000013'),/no accepted context item/);
assert.throws(()=>practice.createMorphologyRecall({id:'X',japanese:'でも',pos:'CONJ'},morphology,'CF009'),/not available/);
assert.throws(()=>practice.createVocabularyRecall(v,s,{...l,sentenceId:'S000002'}),/traceability/);
console.log('PASS: Practice Engine vocabulary, morphology, and grammar recall are deterministic, answer-checkable, and traceable to controlled Engine records');
