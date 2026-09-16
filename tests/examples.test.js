const assert=require('assert');
const engine=require('../web/engine.js');
const base=require('../web/data/vocabulary.js');
const vocabBatches=[require('../web/data/n5-adjectives.js'),require('../web/data/n5-lexical.js'),require('../web/data/n5-batch004.js'),require('../web/data/n5-batch005.js'),require('../web/data/n5-batch006.js')];
const exampleBatches=[require('../web/data/core-examples-coverage.js'),require('../web/data/n5-batch004-examples.js'),require('../web/data/n5-batch005-examples.js'),require('../web/data/n5-batch006-examples.js')];
const vocab=[...base.entries,...vocabBatches.flatMap(b=>b.entries)];
const sentences=exampleBatches.flatMap(b=>b.sentences),links=exampleBatches.flatMap(b=>b.links);
const vocabIds=new Set(vocab.map(v=>v.id)),sentenceIds=new Set();
assert.strictEqual(vocab.length,175,'test aggregation must load the complete v0.2 vocabulary checkpoint');
assert.strictEqual(sentences.length,175,'test aggregation must load 175 controlled Core Examples');
for(const s of sentences){assert.match(s.id,/^S\d{6}$/);assert.ok(!sentenceIds.has(s.id),`duplicate ${s.id}`);sentenceIds.add(s.id);assert.ok(s.japanese&&s.kana&&s.translations?.['zh-TW']&&s.translations?.en,`${s.id} missing bilingual content`);assert.ok(Array.isArray(s.grammarLinks));assert.ok(s.source&&s.confidence&&s.status)}
function belongs(v,s){if(s===v.japanese||s===v.baseForm)return true;if(['V1','V2','V3'].includes(v.pos)){try{if(engine.forms(v).includes(s))return true}catch(_){}const stems=[v.japanese.slice(0,-1),v.kana.slice(0,-1)].filter(Boolean);return stems.some(stem=>s.startsWith(stem))}return false}
const primaryByVocab=new Map(),primaryBySentence=new Map();
for(const l of links){assert.ok(sentenceIds.has(l.sentenceId),`unknown sentence ${l.sentenceId}`);assert.ok(vocabIds.has(l.vocabularyId),`unknown vocabulary ${l.vocabularyId}`);assert.strictEqual(l.role,'primary');assert.ok(l.surfaceForm);const s=sentences.find(x=>x.id===l.sentenceId),v=vocab.find(x=>x.id===l.vocabularyId);assert.ok(s.japanese.includes(l.surfaceForm),`${l.surfaceForm} absent from ${l.sentenceId}`);assert.ok(belongs(v,l.surfaceForm),`${l.sentenceId}: ${l.surfaceForm} does not belong to ${v.id} ${v.japanese}`);primaryByVocab.set(v.id,(primaryByVocab.get(v.id)||0)+1);primaryBySentence.set(s.id,(primaryBySentence.get(s.id)||0)+1)}
for(const v of vocab)assert.ok((primaryByVocab.get(v.id)||0)>=1,`${v.id} ${v.japanese} lacks a primary Core Example`);
for(const s of sentences)assert.strictEqual(primaryBySentence.get(s.id),1,`${s.id} must have exactly one primary target`);
const coverage=[...vocabIds].filter(id=>(primaryByVocab.get(id)||0)>=1).length;assert.strictEqual(coverage,vocab.length);
assert.strictEqual(links.length,175,'v0.2 checkpoint requires exactly one primary link per controlled Core Example');
console.log(`PASS: Core example coverage ${coverage}/${vocab.length} (100%); all Batch 001-006 vocabulary is included`);
