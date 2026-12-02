const assert=require('assert');
const help=require('../web/help-topics.js');
const cf=require('../web/conjugation-forms.js');
const gp=require('../web/grammar-patterns.js');
const sp=require('../web/sentence-patterns.js');
const ep=require('../web/expression-patterns.js');

assert.strictEqual(help.topics.length,63,'38 prior Help topics plus twenty-five append-only v1.70 bilingual reference topics');
assert.deepStrictEqual(help.topics.slice(0,29).map(t=>t.id),Array.from({length:29},(_,i)=>`HT${String(i+1).padStart(6,'0')}`),'released Help IDs retain their order');
assert.deepStrictEqual(help.topics.slice(0,30).map(t=>t.id),Array.from({length:30},(_,i)=>`HT${String(i+1).padStart(6,'0')}`),'v0.8.1 Help IDs retain their order');
const ids=help.topics.map(t=>t.id);
assert.strictEqual(new Set(ids).size,ids.length,'Help IDs must be unique');
const keys=help.topics.map(t=>t.key);
assert.strictEqual(new Set(keys).size,keys.length,'Help keys must be unique');
const allowedCategories=new Set(['verb-system','conjugation','register','tense-aspect','contrast','exception','reading','grammar','sentence-pattern','expression','discourse','engine-concept']);
const allowedJlpt=new Set(['N5','N4','N3','N2']);
for(const t of help.topics){
  assert(/^HT\d{6}$/.test(t.id),`invalid Help ID ${t.id}`);
  assert(t.key&&t.titleJa&&t.titleZhTW&&t.titleEn,`${t.id}: required labels missing`);
  assert(t.summaryZhTW&&t.summaryEn,`${t.id}: bilingual summary missing`);
  assert(allowedCategories.has(t.category),`${t.id}: invalid category ${t.category}`);
  assert(allowedJlpt.has(t.jlpt),`${t.id}: invalid JLPT ${t.jlpt}`);
  for(const field of ['cfRefs','gpRefs','spRefs','epRefs','examples']) assert(Array.isArray(t[field]),`${t.id}: ${field} array required`);
  for(const field of ['cfRefs','gpRefs','spRefs','epRefs']) assert.strictEqual(new Set(t[field]).size,t[field].length,`${t.id}: duplicate ${field} reference`);
  for(const id of t.cfRefs) assert(cf.getById(id),`${t.id}: unknown CF reference ${id}`);
  for(const id of t.gpRefs) assert(gp.getById(id),`${t.id}: unknown GP reference ${id}`);
  for(const id of t.spRefs) assert(sp.getById(id),`${t.id}: unknown SP reference ${id}`);
  for(const id of t.epRefs) assert(ep.getById(id),`${t.id}: unknown EP reference ${id}`);
}
assert.strictEqual(help.getById('HT000002').key,'teForm');
assert.strictEqual(help.getByKey('teKudasai').id,'HT000010');
assert.strictEqual(help.getByKey('taAtoDe').id,'HT000028');
assert.strictEqual(help.getByKey('nominalQuestion').id,'HT000029');
const destination=help.getByKey('destinationMotion');
assert.strictEqual(destination.id,'HT000030');
assert.deepStrictEqual(destination.cfRefs,['CF002','CF006']);
assert.deepStrictEqual(destination.spRefs,['SP000004','SP000015']);
assert(destination.summaryZhTW.includes('行きました')&&destination.summaryEn.includes('行きました'));
const target=help.getByKey('niTargetVsStay');assert.strictEqual(target.id,'HT000031');assert.deepStrictEqual(target.spRefs,['SP000011','SP000015','SP000004']);assert(target.summaryZhTW.includes('泊まります')&&target.summaryEn.includes('泊まります'));
const conditionals=help.getByKey('baTaraConditionals');assert.strictEqual(conditionals.id,'HT000032');assert.deepStrictEqual(conditionals.cfRefs,['CF005','CF016']);assert.deepStrictEqual(conditionals.gpRefs,['GP000022','GP000023']);assert(conditionals.summaryZhTW.includes('急げば')&&conditionals.summaryZhTW.includes('止んだら'));
for(const id of ['GP000007','GP000008','GP000009','GP000010','GP000011','GP000022','GP000023']) assert(help.topics.some(t=>t.gpRefs.includes(id)),`${id} must have Help coverage`);
for(const id of ['SP000014','SP000015','SP000016','SP000017']) assert(help.topics.some(t=>t.spRefs.includes(id)),`${id} must have Help coverage`);
for(const id of ['EP000001','EP000002','EP000003','EP000004','EP000005','EP000006','EP000007']) assert(help.topics.some(t=>t.epRefs.includes(id)),`${id} must have Help coverage`);
console.log('PASS: 38 controlled Help topics; released IDs stable; GP000022/GP000023 linked to bilingual ～ば／～たら Help');

assert.deepStrictEqual(help.topics.slice(38).map(t=>t.id),Array.from({length:25},(_,i)=>'HT'+String(i+39).padStart(6,'0')),'v1.70 Help topics are append-only and sequential');
