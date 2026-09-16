const assert=require('assert');
const base=require('../web/data/vocabulary.js'),b2=require('../web/data/n5-adjectives.js'),b3=require('../web/data/n5-lexical.js');
const examples=require('../web/data/core-examples-coverage.js'),engine=require('../web/engine.js');
const vocab=[...base.entries,...b2.entries,...b3.entries],vocabIds=new Set(vocab.map(v=>v.id)),sentenceIds=new Set();
assert.strictEqual(examples.schemaVersion,'0.2');
assert.strictEqual(examples.sentences.length,vocab.length,'core example count must match Master Vocabulary count');
for(const s of examples.sentences){assert.match(s.id,/^S\d{6}$/);assert.ok(!sentenceIds.has(s.id),`duplicate ${s.id}`);sentenceIds.add(s.id);assert.ok(s.japanese&&s.kana&&s.translations?.['zh-TW']&&s.translations?.en,`${s.id} missing bilingual content`);assert.ok(Array.isArray(s.grammarLinks));assert.ok(s.source&&s.confidence&&s.status)}
function belongs(v,s){if(s===v.japanese||s===v.baseForm)return true;if(['V1','V2','V3'].includes(v.pos)){try{return engine.forms(v).includes(s)||s.startsWith(v.japanese.slice(0,-1))}catch(_){return false}}return false}
const primaryByVocab=new Map(),primaryBySentence=new Map();
for(const l of examples.links){assert.ok(sentenceIds.has(l.sentenceId));assert.ok(vocabIds.has(l.vocabularyId));assert.strictEqual(l.role,'primary');assert.ok(l.surfaceForm);const s=examples.sentences.find(x=>x.id===l.sentenceId),v=vocab.find(x=>x.id===l.vocabularyId);assert.ok(s.japanese.includes(l.surfaceForm),`${l.surfaceForm} absent from ${l.sentenceId}`);assert.ok(belongs(v,l.surfaceForm),`${l.sentenceId}: ${l.surfaceForm} does not belong to ${v.id} ${v.japanese}`);primaryByVocab.set(v.id,(primaryByVocab.get(v.id)||0)+1);primaryBySentence.set(s.id,(primaryBySentence.get(s.id)||0)+1)}
for(const v of vocab)assert.ok((primaryByVocab.get(v.id)||0)>=1,`${v.id} ${v.japanese} lacks a primary Core Example`);
for(const s of examples.sentences)assert.strictEqual(primaryBySentence.get(s.id),1,`${s.id} must have exactly one primary target`);
const coverage=[...vocabIds].filter(id=>(primaryByVocab.get(id)||0)>=1).length;
assert.strictEqual(coverage,vocab.length);
console.log(`PASS: Core example coverage ${coverage}/${vocab.length} (100%); every Master Vocabulary entry has a primary example`);
