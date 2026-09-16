const assert=require('assert');
const base=require('../web/data/vocabulary.js');
const b2=require('../web/data/n5-adjectives.js');
const b3=require('../web/data/n5-lexical.js');
const examples=require('../web/data/example-sentences.js');
const engine=require('../web/engine.js');
const vocab=[...base.entries,...b2.entries,...b3.entries];
const vocabIds=new Set(vocab.map(v=>v.id));
const sentenceIds=new Set();

assert.strictEqual(examples.schemaVersion,'0.1');
assert.ok(examples.sentences.length>=10&&examples.sentences.length<=20,'initial example foundation should contain 10–20 sentences');
for(const s of examples.sentences){
  assert.match(s.id,/^S\d{6}$/);
  assert.ok(!sentenceIds.has(s.id),`duplicate sentence ID ${s.id}`); sentenceIds.add(s.id);
  assert.ok(s.japanese&&s.kana&&s.translations?.['zh-TW']&&s.translations?.en,`${s.id} missing bilingual sentence content`);
  assert.ok(Array.isArray(s.grammarLinks),`${s.id} grammarLinks must be reserved as an array`);
  assert.ok(s.source&&s.confidence&&s.status,`${s.id} missing governance fields`);
}
function surfaceBelongsToVocabulary(v,surface){
  if(surface===v.japanese||surface===v.baseForm) return true;
  if(['V1','V2','V3'].includes(v.pos)){
    try{return engine.forms(v).includes(surface)}catch(_){return false}
  }
  return false;
}
const primaryBySentence=new Map();
for(const l of examples.links){
  assert.ok(sentenceIds.has(l.sentenceId),`link references missing sentence ${l.sentenceId}`);
  assert.ok(vocabIds.has(l.vocabularyId),`link references missing vocabulary ${l.vocabularyId}`);
  assert.ok(['primary','support'].includes(l.role),`invalid role on ${l.sentenceId}/${l.vocabularyId}`);
  assert.ok(l.surfaceForm,`missing surface form on ${l.sentenceId}/${l.vocabularyId}`);
  const sentence=examples.sentences.find(s=>s.id===l.sentenceId);
  const entry=vocab.find(v=>v.id===l.vocabularyId);
  assert.ok(sentence.japanese.includes(l.surfaceForm),`${l.surfaceForm} not found in ${l.sentenceId}`);
  assert.ok(surfaceBelongsToVocabulary(entry,l.surfaceForm),`${l.sentenceId}: surface ${l.surfaceForm} does not belong to ${l.vocabularyId} ${entry.japanese}`);
  if(l.role==='primary') primaryBySentence.set(l.sentenceId,(primaryBySentence.get(l.sentenceId)||0)+1);
}
for(const s of examples.sentences) assert.strictEqual(primaryBySentence.get(s.id),1,`${s.id} must have exactly one primary vocabulary target`);
const primaryPos=new Set(examples.links.filter(l=>l.role==='primary').map(l=>vocab.find(v=>v.id===l.vocabularyId).pos));
for(const pos of ['V1','V2','V3','N','A-i','A-na','ADV','CONJ','EXP']) assert.ok(primaryPos.has(pos),`initial examples missing primary ${pos} coverage`);
const father=examples.links.find(l=>l.sentenceId==='S000006'&&l.role==='primary');
assert.strictEqual(father.vocabularyId,'V000023','父 core example must link to V000023');
assert.strictEqual(father.surfaceForm,'父');
console.log(`PASS: ${examples.sentences.length} core example sentences; ${examples.links.length} vocabulary links; semantic surface-link validation complete`);
