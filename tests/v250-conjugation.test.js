'use strict';
// v2.60 F26-001: this check covers the pre-v2.60 outputs; ignoreKeigoDrill bypasses the accepted honorific drill table
// (v2.70 F27-001: ignoreBaseClass likewise bypasses the accepted verb-class table, AC-F27-001-03)
// (tests/v260-keigo.test.js pins the exclusions).
// v2.50 F25-001 and F25-002: honorific v5aru verb forms, and engine support for 行く／くる compounds and なさる.
// Deterministic engine behaviour, tested without the UI.
const assert=require('assert'),crypto=require('crypto');
const cj=require('../web/conjugation-engine.js'),g=require('../web/grammar-engine.js');
const master=require('../web/data/master-vocabulary.js').entries;
const byId=id=>master.find(e=>e.id===id);
const forms=v=>Object.fromEntries(cj.generate(v).map(f=>[f.id,f]));

// AC-F25-001-01/02: polite forms take い before ます, and the imperative ends in い; readings match; all applicable.
const HONORIFIC={V000644:'いらっしゃ',V000685:'おっしゃ',V000769:'くださ'};
const IMPERATIVE={V000644:'いらっしゃい',V000685:'おっしゃい',V000769:'ください'};
for(const [id,stem] of Object.entries(HONORIFIC)){
 const v=byId(id),f=forms(v);
 assert.strictEqual(v.japanese,stem+'る',id);
 assert(cj.isHonorificAru(v),id+' is in the honorific class');
 const expected={CF002:stem+'います',CF004:stem+'いません',CF006:stem+'いました',CF008:stem+'いませんでした',CF015:IMPERATIVE[id]};
 for(const [cf,s] of Object.entries(expected)){assert.strictEqual(f[cf].surface,s,id+' '+cf);assert.strictEqual(f[cf].reading,s,id+' '+cf+' reading');if(cf!=='CF015')assert.strictEqual(f[cf].applicability,'applicable');}
 // AC-F25-001-03: every other form stays regular godan.
 assert.strictEqual(f.CF003.surface,stem+'らない');assert.strictEqual(f.CF005.surface,stem+'った');assert.strictEqual(f.CF009.surface,stem+'って');
 assert.strictEqual(f.CF016.surface,stem+'れば');assert.strictEqual(f.CF017.surface,stem+'るな');
 assert.strictEqual(cj.politeStem(v),stem+'り','politeStem stays り');
 // Grammar: the ～たい stem stays り; polite ので／が use the corrected ます form.
 assert.strictEqual(g.apply(v,'GP000003',{polite:false,ignoreKeigoDrill:true,ignoreBaseClass:true}).surface,stem+'りたい'); // morphology only (v2.60 excludes it as a drill)
 assert.strictEqual(g.apply(v,'GP000024',{polite:true}).surface,stem+'いますので');
 assert.strictEqual(g.apply(v,'GP000035',{polite:true}).surface,stem+'いますが');
}

// AC-F25-001-04: the class is a closed list; no other Master verb is in it, or in the compound classes.
// Bound to V000001–V005250 (AC-F25-005-05); the v2.50 words promoted from V005251 are checked below.
const verbs=master.filter(e=>e.id<='V005250'&&['V1','V2','V3'].includes(e.pos));
assert.deepStrictEqual(verbs.filter(e=>cj.isHonorificAru(e)).map(e=>e.id),['V000644','V000685','V000769']);
assert.deepStrictEqual(verbs.filter(e=>/て(来る|くる|行く|いく)$/.test(e.japanese)).map(e=>e.id),[]);
{const later=master.filter(e=>e.id>'V005250'&&['V1','V2','V3'].includes(e.pos));
 if(later.length){assert.deepStrictEqual(later.filter(e=>cj.isHonorificAru(e)).map(e=>e.japanese),['なさる']);
  assert.deepStrictEqual(later.filter(e=>/て(来る|くる|行く|いく)$/.test(e.japanese)).map(e=>e.japanese),['連れて行く','連れてくる','やってくる',
   // v2.90 (owner-accepted, promoted 2026-12-17): conjugate like 来る／行く (tests/v290-promotion.test.js).
   ...(require('./helpers/current-corpus.js').promotedV290?['持ってくる','ついていく','ついてくる']:[])]);
  const kv=later.find(e=>e.japanese==='恋する');assert.strictEqual(cj.generate(kv).find(f=>f.id==='CF010').surface,'恋できる');}}
assert(!cj.isHonorificAru({id:'X',japanese:'めくる',kana:'めくる',pos:'V1'}),'ending ～る alone does not qualify');
assert(!cj.isHonorificAru({id:'X',japanese:'なさる',kana:'なさる',pos:'V3'}),'only V1 records qualify');

// AC-F25-002-05: every other Master verb's CF output (surface, reading, applicability) is unchanged.
// Hash taken with the v2.40 engine and the v2.50 engine over V000001–V005250 (821 verbs), leaving out the three above.
const rows=verbs.filter(e=>!HONORIFIC[e.id]).map(e=>[e.id,cj.generate(e).map(f=>[f.id,f.surface,f.reading,f.applicability])]);
assert.strictEqual(rows.length,821);
assert.strictEqual(crypto.createHash('sha256').update(JSON.stringify(rows)).digest('hex'),'4589015ea25fa545cce5cf8bd2ca18b9093a7112250e7ec162137deed293e8d9','other verbs unchanged');

// AC-F25-002-01 to 04: the five verbs v2.40 skipped (not Master words yet; records as F25-005 will draft them).
const all=v=>cj.generate(v).map(f=>[f.surface,f.reading]);
const check=(v,expected)=>{const got=all(v);assert.deepStrictEqual(got.map(x=>x[0]),expected[0],v.japanese);assert.deepStrictEqual(got.map(x=>x[1]),expected[1],v.japanese+' readings');};
check({id:'X1',japanese:'連れて行く',kana:'つれていく',pos:'V1'},[
 ['連れて行く','連れて行きます','連れて行かない','連れて行きません','連れて行った','連れて行きました','連れて行かなかった','連れて行きませんでした','連れて行って','連れて行ける','連れて行かれる','連れて行かせる','連れて行かせられる','連れて行こう','連れて行け','連れて行けば','連れて行くな'],
 ['つれていく','つれていきます','つれていかない','つれていきません','つれていった','つれていきました','つれていかなかった','つれていきませんでした','つれていって','つれていける','つれていかれる','つれていかせる','つれていかせられる','つれていこう','つれていけ','つれていけば','つれていくな']]);
const kuruForms=p=>[p+'くる',p+'きます',p+'こない',p+'きません',p+'きた',p+'きました',p+'こなかった',p+'きませんでした',p+'きて',p+'こられる',p+'こられる',p+'こさせる',p+'こさせられる',p+'こよう',p+'こい',p+'くれば',p+'くるな'];
check({id:'X2',japanese:'連れてくる',kana:'つれてくる',pos:'V3'},[kuruForms('連れて'),kuruForms('つれて')]);
check({id:'X3',japanese:'やってくる',kana:'やってくる',pos:'V3'},[kuruForms('やって'),kuruForms('やって')]);
// A kanji 来 headword keeps the kanji; the reading follows 来る (来ない／こない).
const k=forms({id:'X6',japanese:'連れて来る',kana:'つれてくる',pos:'V3'});
assert.strictEqual(k.CF003.surface,'連れて来ない');assert.strictEqual(k.CF003.reading,'つれてこない');assert.strictEqual(k.CF015.reading,'つれてこい');
const n=forms({id:'X4',japanese:'なさる',kana:'なさる',pos:'V1'});
assert.deepStrictEqual(['CF002','CF004','CF006','CF008','CF015','CF005','CF003'].map(id=>n[id].surface),['なさいます','なさいません','なさいました','なさいませんでした','なさい','なさった','なさらない']);
// 恋する conjugates as a する verb. Owner correction (V250-CONJUGATION-SHEET-001 rows 8/34): an ordinary サ変 verb on the
// native noun 恋, so its potential is 恋できる, applicable, with the owner's note (AC-F25-002-04).
const ko=forms({id:'X5',japanese:'恋する',kana:'こいする',pos:'V3'});
assert.deepStrictEqual(['CF002','CF003','CF009','CF010','CF011'].map(id=>ko[id].surface),['恋します','恋しない','恋して','恋できる','恋される']);
assert.strictEqual(ko.CF010.reading,'こいできる');assert.strictEqual(ko.CF010.applicability,'applicable');assert(/恋できる/.test(ko.CF010.noteZhTW));
// Other one-kanji サ変 verbs keep their rule.
assert.strictEqual(forms(master.find(e=>e.japanese==='決する')).CF010.surface,'決せられる');
// OD-9 (owner-confirmed): applicability of the honorific verbs' other forms, with aligned ja / zh-TW / en notes.
const STATES={V000644:{CF010:'restricted',CF011:'not-applicable',CF012:'not-applicable',CF013:'not-applicable',CF014:'restricted',CF015:'applicable',CF017:'not-applicable'},
 V000685:{CF010:'restricted',CF011:'restricted',CF012:'not-applicable',CF013:'not-applicable',CF014:'restricted',CF015:'restricted',CF017:'not-applicable'},
 V000769:{CF010:'not-applicable',CF011:'not-applicable',CF012:'not-applicable',CF013:'not-applicable',CF014:'restricted',CF015:'applicable',CF017:'not-applicable'}};
for(const [id,m] of Object.entries(STATES)){const f=forms(byId(id));for(const [cf,st] of Object.entries(m)){assert.strictEqual(f[cf].applicability,st,id+' '+cf);
 if(st!=='applicable'){assert(f[cf].noteJa&&f[cf].noteZhTW&&f[cf].noteEn,id+' '+cf+' notes');assert.notStrictEqual(f[cf].noteJa,f[cf].noteZhTW);assert.strictEqual(f[cf].applicabilitySource,'owner-v250');}}}
const nf=forms({id:'X4',japanese:'なさる',kana:'なさる',pos:'V1'});assert.deepStrictEqual(['CF010','CF011','CF014','CF017'].map(c=>nf[c].applicability),['restricted','not-applicable','restricted','restricted']);
// Bare 来る and 行く are unchanged.
assert.strictEqual(forms(byId('V000019')).CF003.surface,'来ない');assert.strictEqual(forms(byId('V000016')).CF005.surface,'行った');

console.log('PASS: v2.50 honorific forms corrected for 3 verbs (15 forms); 821 other verbs unchanged; 行く／くる compounds, なさる and 恋する conjugate');
