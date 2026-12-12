'use strict';
// v1.80 F8-001 — Adjective conjugation acceptance (AC-F8-001-01 .. 06).
const assert=require('assert'),crypto=require('crypto'),fs=require('fs'),path=require('path');
const adj=require('../web/adjective-engine.js');
const forms=require('../web/adjective-forms.js');
const applicability=require('../web/adjective-applicability.js');
const verbs=require('../web/conjugation-engine.js');
const morphology=require('../web/morphology-engine.js');
const practice=require('../web/practice-engine.js');
const help=require('../web/help-engine.js');
const master=require('../web/data/master-vocabulary.js').entries;
const KANA=/^[぀-ヿー]+$/;
// Registry: AF001–AF012, released keys unchanged, two v1.80 keys appended (owner decision OD-5).
assert.deepStrictEqual(forms.FORM_DEFINITIONS.map(f=>f.id),Array.from({length:12},(_,i)=>'AF'+String(i+1).padStart(3,'0')));
assert.deepStrictEqual(forms.FORM_DEFINITIONS.slice(10).map(f=>f.key),['teForm','conditional']);
assert(forms.FORM_DEFINITIONS.every(f=>f.labelJa&&f.labelZhTW&&f.labelEn));
// AC-F8-001-01: every Master adjective generates every form, with readings when the record has kana.
const adjectives=master.filter(e=>e.pos==='A-i'||e.pos==='A-na');
// 255 adjectives in the v1.80 Master; v1.90 promotion adds its owner-accepted adjectives.
assert.strictEqual(adjectives.length,255+(require('./helpers/current-corpus.js').promotedV190?master.filter(e=>Number(e.id.slice(1))>2000&&(e.pos==='A-i'||e.pos==='A-na')).length:0));
for(const e of adjectives){
 const f=adj.generate(e);
 assert.deepStrictEqual(f.map(x=>x.formDefinitionId),forms.FORM_DEFINITIONS.map(d=>d.id),e.id);
 for(const x of f){
  assert(x.surface&&x.surface.trim(),e.id+' '+x.key+' surface');
  assert(x.reading&&KANA.test(x.reading),e.id+' '+x.key+' reading '+x.reading);
  assert(['applicable','restricted','not-applicable'].includes(x.applicability));
 }
 if(e.pos==='A-na')assert.strictEqual(f.find(x=>x.key==='teForm').surface,e.baseForm+'で');
}
// AC-F8-001-02: いい-type adjectives use よ; other words ending in いい sounds stay regular.
const by=w=>adj.generate(master.find(e=>e.japanese===w));
const s=(w,k)=>by(w).find(x=>x.key===k);
assert.deepStrictEqual(['plainPresentNegative','plainPastAffirmative','teForm','conditional'].map(k=>s('いい',k).surface),['よくない','よかった','よくて','よければ']);
assert.strictEqual(s('かっこいい','plainPresentNegative').surface,'かっこよくない');
assert.strictEqual(s('可愛い','plainPresentNegative').surface,'可愛くない');
assert.strictEqual(s('可愛い','plainPresentNegative').reading,'かわいくない','かわいい must not be treated as いい');
for(const e of adjectives.filter(e=>e.pos==='A-i'&&/いい$/.test(e.kana))){
 const yoi=adj.YOI.includes(e.japanese);
 assert.strictEqual(adj.generate(e).find(x=>x.key==='plainPresentNegative').reading.endsWith(yoi?'よくない':'いくない'),true,e.japanese);
}
assert.strictEqual(s('同じ','attributive').surface,'同じ','同じ takes no な before a noun');
// AC-F8-001-03: verb outputs (CF001–CF017, readings, applicability) are unchanged for every conjugable Master verb.
// Corrected to N by owner ratification (V180-CORRECTION-SHEET-001, 2026-12-03); no Master verb fails any more.
const KNOWN_V3_NOUN_HEADWORDS=[];
const verbRows=[],failing=[];
// Pinned over the v1.80 Master verbs (V000001–V002000): existing conjugation outputs never change (RG-03).
for(const e of master.filter(e=>['V1','V2','V3'].includes(e.pos)&&Number(e.id.slice(1))<=2000)){
 try{verbRows.push([e.id,verbs.generate(e).map(f=>[f.id,f.surface,f.reading,f.applicability])]);}catch(_){failing.push(e.id);}
}
assert.deepStrictEqual(failing,KNOWN_V3_NOUN_HEADWORDS,'only the documented V3 noun-headword records fail to conjugate');
// Re-pinned for v2.50 F25-001 (2026-12-12): the ます forms (CF002/004/006/008) and imperative (CF015) of いらっしゃる, おっしゃる and くださる (V000644/V000685/V000769) were corrected. Verified: with those three verbs left out, the old and new engines give the same hash (cb30c093…), so nothing else changed. Previous hash 7d814b48…. Re-pinned again 2026-12-12 after V250-CONJUGATION-SHEET-001 (owner-confirmed applicability of the same three verbs' other forms; GP000048's potential variant is now refused for them); the same exclusion check holds.
assert.strictEqual(crypto.createHash('sha256').update(JSON.stringify(verbRows)).digest('hex'),'332a03cbf8548da82e2fa981cc66250a78c49d045b6692f3816ef1b9c8f8f356','verb conjugation output changed');
// AC-F8-001-04: restricted and not-applicable forms carry aligned ja / zh-TW / en notes.
let restricted=0;
for(const e of adjectives)for(const x of adj.generate(e))if(x.applicability!=='applicable'){restricted++;assert(x.noteJa&&x.noteZhTW&&x.noteEn,e.japanese+' '+x.key+' note');}
assert(restricted>0);
assert.strictEqual(s('最高','attributive').applicability,'restricted');
assert.strictEqual(s('静か','conditional').applicability,'restricted','N5 conditional is restricted (OD-5)');
assert.strictEqual(s('かっこいい','conditional').applicability,'applicable','N4 conditional is taught');
assert.strictEqual(applicability.evaluate({japanese:'静か',baseForm:'静か',pos:'A-na',jlpt:'N4'},'AF012').state,'applicable');
// AC-F8-001-05: Practice uses the controlled engine; progress keys stay stable; kana answers are accepted.
const takai=master.find(e=>e.japanese==='高い');
const ex=practice.createMorphologyRecall(takai,morphology,'plainPresentNegative','en');
assert.strictEqual(ex.formId,'plainPresentNegative','adjective progress stays keyed by form key');
assert.strictEqual(ex.answer,'高くない');
assert(practice.check(ex,'たかくない').correct,'kana reading accepted');
assert.strictEqual(morphology.generate(takai).forms.length,12);
// AC-F8-001-06: Help topics for adjective conjugation, linked by AF IDs, and shown on the detail page.
assert.strictEqual(help.getTopicsForAdjectiveForm('AF003')[0].key,'adjectiveConjugation');
assert.strictEqual(help.getTopicsForAdjectiveForm('AF012')[0].key,'adjectiveTeConditional');
for(const d of forms.FORM_DEFINITIONS)assert(help.getTopicsForAdjectiveForm(d.id).length,d.id+' has a Help topic');
const app=fs.readFileSync(path.join(__dirname,'..','web','app.js'),'utf8'),html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
assert(app.includes('getTopicsForAdjectiveForm(f.formDefinitionId)'),'detail page links adjective Help topics');
assert(app.includes('data-form-id="${f.formDefinitionId'),'detail page shows AF IDs');
const at=x=>html.indexOf(x);
assert(at('adjective-forms.js')>0&&at('adjective-forms.js')<at('adjective-engine.js')&&at('adjective-applicability.js')<at('adjective-engine.js'),'registry and applicability load before the engine');
// Detail page survives records the engine cannot inflect.
assert(app.includes("catch(_){/* a record the engine cannot inflect"),'detail page guards engine errors');
console.log('PASS: v1.80 adjective conjugation — 255 adjectives × 12 forms with readings, いい/かっこいい よ-stem, 可愛い regular, 同じ, notes, practice, Help; verb outputs unchanged');
