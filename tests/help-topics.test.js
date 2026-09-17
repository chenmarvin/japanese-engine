const assert=require('assert');
const help=require('../web/help-topics.js');
const cf=require('../web/conjugation-forms.js');
const gp=require('../web/grammar-patterns.js');

assert(help.topics.length>=16,'expected initial Help baseline');
const ids=help.topics.map(t=>t.id);
assert.strictEqual(new Set(ids).size,ids.length,'Help IDs must be unique');
const keys=help.topics.map(t=>t.key);
assert.strictEqual(new Set(keys).size,keys.length,'Help keys must be unique');
const allowedCategories=new Set(['verb-system','conjugation','register','tense-aspect','contrast','exception','reading','grammar','engine-concept']);
const allowedJlpt=new Set(['N5','N4','N3','N2']);
for(const t of help.topics){
  assert(/^HT\d{6}$/.test(t.id),`invalid Help ID ${t.id}`);
  assert(t.key&&t.titleJa&&t.titleZhTW&&t.titleEn,`${t.id}: required labels missing`);
  assert(t.summaryZhTW&&t.summaryEn,`${t.id}: bilingual summary missing`);
  assert(allowedCategories.has(t.category),`${t.id}: invalid category ${t.category}`);
  assert(allowedJlpt.has(t.jlpt),`${t.id}: invalid JLPT ${t.jlpt}`);
  assert(Array.isArray(t.cfRefs)&&Array.isArray(t.gpRefs)&&Array.isArray(t.examples),`${t.id}: reference arrays required`);
  assert.strictEqual(new Set(t.cfRefs).size,t.cfRefs.length,`${t.id}: duplicate CF reference`);
  assert.strictEqual(new Set(t.gpRefs).size,t.gpRefs.length,`${t.id}: duplicate GP reference`);
  for(const id of t.cfRefs) assert(cf.getById(id),`${t.id}: unknown CF reference ${id}`);
  for(const id of t.gpRefs) assert(gp.getById(id),`${t.id}: unknown GP reference ${id}`);
}
assert.strictEqual(help.getById('HT000002').key,'teForm');
assert.strictEqual(help.getByKey('teKudasai').id,'HT000010');
console.log(`PASS: ${help.topics.length} controlled Help topics; stable IDs, bilingual content, categories and CF/GP references verified`);
