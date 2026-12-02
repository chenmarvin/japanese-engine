'use strict';
// Controlled promotion package (owner authorization 2026-12-02): 500 planned words with deterministic IDs
// V001501..V002000 / S001501..S002000, every gate evaluated, and the would-be 2,000-word corpus satisfying
// the Master invariants (unique headword+reading, controlled POS, one primary example per word).
const assert=require('assert');
const promotion=require('../web/data/v170-promotion.js');
const pos=require('../web/data/v170-promotion-pos.js');
const conj=require('../web/conjugation-engine.js');
const master=require('../web/data/v170-master-baseline.js').entries;
const p=promotion.prepare();
assert.strictEqual(p.planned,500);
assert.strictEqual(p.firstId,'V001501');assert.strictEqual(p.lastId,'V002000');
p.records.forEach((r,i)=>{
 assert.strictEqual(r.entry.id,'V'+String(1501+i).padStart(6,'0'));
 assert.strictEqual(r.sentence.id,'S'+String(1501+i).padStart(6,'0'));
 assert.deepStrictEqual(r.link,{sentenceId:r.sentence.id,vocabularyId:r.entry.id,role:'primary',surfaceForm:r.entry.japanese});
});
// Only known gates block, and today only open linguistic risks (owner risk sheet) do.
const allowed=new Set(['NO_OWNER_ACCEPT','OWNER_DECISION_STALE','OWNER_NOTE_PENDING','LINGUISTIC_RISK_OPEN','DUPLICATES_MASTER','POS_INCONSISTENT']);
assert(p.records.every(r=>r.blockers.every(b=>allowed.has(b))));
assert.deepStrictEqual(Object.keys(p.blockerCounts).filter(k=>k!=='LINGUISTIC_RISK_OPEN'),[]);
assert.strictEqual(p.ready+p.blocked,500);
// Would-be corpus invariants over all planned records.
const keys=new Set(master.map(e=>e.japanese+'|'+e.kana));
for(const r of p.records){
 const e=r.entry,k=e.japanese+'|'+e.kana;
 assert(!keys.has(k),'unique headword+reading: '+k);keys.add(k);
 assert(pos.CONTROLLED.includes(e.pos),e.japanese+' POS');
 assert(/^[぀-ヿー]+$/.test(e.kana)&&/^[a-z]+$/.test(e.romaji),e.japanese+' kana/romaji');
 assert(e.meanings.en&&e.meanings['zh-TW']&&r.sentence.translations.en&&r.sentence.translations['zh-TW'],e.japanese+' bilingual');
 assert(!/\p{Script=Han}|[A-Za-z]/u.test(r.sentence.kana),e.japanese+' example kana');
 assert.strictEqual(e.status,'Reviewed');assert.strictEqual(e.jlpt,'N4');
 assert(e.candidateRef&&/^V170-(OWNER|REPLACEMENT)-SHEET-\d{3}#\d+$/.test(e.reviewRef),e.japanese+' traceability');
 if(['V1','V2','V3'].includes(e.pos))assert.doesNotThrow(()=>conj.surfaces(e),e.japanese+' conjugates');
}
// Replacement words take their POS from the identity change, not from the replaced source entry.
assert.strictEqual(p.records.find(r=>r.entry.japanese==='もたれる').entry.pos,'V2');
assert.strictEqual(conj.teForm(p.records.find(r=>r.entry.japanese==='もたれる').entry),'もたれて');
assert.strictEqual(p.records.find(r=>r.entry.japanese==='愛用').entry.pos,'N');
// Kana-first words keep their kanji spellings as also-written.
assert.deepStrictEqual(p.records.find(r=>r.entry.japanese==='しおれる').entry.alsoWritten,['萎れる']);
assert.strictEqual(p.promotionPerformed,false);
console.log('PASS: promotion package '+p.planned+' words '+p.firstId+'–'+p.lastId+'; ready '+p.ready+', blocked '+p.blocked+' '+JSON.stringify(p.blockerCounts)+'; would-be 2,000 corpus invariants hold');
