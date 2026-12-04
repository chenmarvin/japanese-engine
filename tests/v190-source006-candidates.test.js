'use strict';
// v1.90 F9-001 — Source006 snapshot (JMdict with priority markers) and ranked N3 candidate evidence.
const assert=require('assert'),crypto=require('crypto');
const s6=require('../web/data/v190-source-snapshot-006.js');
const {extract}=require('../scripts/v190-source006-extract.js');
const cand=require('../web/data/v190-n3-candidates.js');
// AC-F9-001-01: provenance, licence and determinism.
assert.strictEqual(s6.sourceId,'SRC-006');assert.strictEqual(s6.jmdictIsJlptList,false);assert.strictEqual(s6.priorityIsLevel,false);
assert(/Creative Commons Attribution-ShareAlike 4\.0/.test(s6.licence));
assert.strictEqual(s6.jmdictCreated,'2026-12-03');assert.strictEqual(s6.capturedOn,'2026-12-04');
assert.strictEqual(s6.sourceFileSha256,'7e9ece4593e068bc36de444210e1574235df740857b793ac37068706b997b88f');
assert.strictEqual(s6.recordCount,32979);assert.strictEqual(s6.rows.length,32979);
assert.strictEqual(crypto.createHash('sha256').update(JSON.stringify(s6.rows)).digest('hex'),s6.recordsSha256,'rows match their recorded hash');
// AC-F9-001-02: every record keeps ID, surface, kana, POS, misc and priority markers.
for(const r of s6.records())assert(/^\d+$/.test(r.entryId)&&r.japanese&&r.kana&&Array.isArray(r.pos)&&Array.isArray(r.misc)&&Array.isArray(r.kanjiPriority)&&Array.isArray(r.readingPriority));
// Pair rules (same as Source005): re_restr and re_nokanji are honoured; one side must be common.
const xml=`<!-- JMdict created: 2026-01-01 --><entry><ent_seq>1</ent_seq><k_ele><keb>甲</keb><ke_pri>news1</ke_pri><ke_pri>nf05</ke_pri></k_ele><k_ele><keb>乙</keb></k_ele>
<r_ele><reb>こう</reb><re_restr>甲</re_restr></r_ele><r_ele><reb>おつ</reb></r_ele><r_ele><reb>コウ</reb><re_nokanji/><re_pri>spec1</re_pri></r_ele><sense><pos>&n;</pos><misc>&uk;</misc></sense></entry>
<entry><ent_seq>2</ent_seq><r_ele><reb>まれ</reb></r_ele><sense><pos>&n;</pos></sense></entry>`;
const t=extract(xml);
assert.strictEqual(t.created,'2026-01-01');
// 乙|こう is blocked by re_restr; 乙|おつ has no common marker; コウ (re_nokanji) is not paired with a spelling;
// entry 2 has no common marker.
assert.deepStrictEqual(t.records.map(r=>r[1]+'|'+r[2]),['甲|こう','甲|おつ']);
assert.deepStrictEqual(t.records[0].slice(3,7),[['news1','nf05'],[],['n'],['uk']]);
// AC-F9-001-03/04: candidates exclude Master (incl. alternate spellings and する-verb stems), v1.70 drops, register
// exclusions, search-only forms and digit spellings; the 20 v1.70 reserve words are listed separately.
const c=cand.prepare();
assert.deepStrictEqual(c.counts,{sourcePairs:32979,masterEntry:1895,numeral:2,v170Dropped:7,registerExcluded:393,searchOnlyForm:30,v170Reserve:20,ranked:20270});
const norm=s=>s.normalize('NFKC').trim(),key=(j,k)=>norm(j)+'|'+norm(k);
// Candidates are frozen against Master as released at v1.80.0 (V000001–V002000, original headwords).
const identity=require('../web/data/v190-zh-tw-corrections.js').identityById||{};
const master=require('../web/data/master-vocabulary.js').entries.filter(e=>Number(e.id.slice(1))<=2000).map(e=>identity[e.id]?{...e,japanese:identity[e.id].from}:e);
const masterKeys=new Set(master.map(e=>key(e.japanese,e.kana)));
assert(c.ranked.every(r=>!masterKeys.has(key(r.japanese,r.kana))),'no Master word is a candidate');
assert(!c.ranked.some(r=>r.japanese==='勉強'),'勉強 is Master 勉強する');
assert(c.ranked.every(r=>!r.misc.some(m=>cand.EXCLUDED_MISC.includes(m))));
assert(c.ranked.every(r=>!/[0-9０-９]/.test(r.japanese)));
assert.strictEqual(new Set(c.ranked.map(r=>r.entryId)).size,c.ranked.length,'one candidate per JMdict entry');
for(let i=1;i<c.ranked.length;i++)assert(c.ranked[i-1].band<=c.ranked[i].band,'ranked by frequency band');
assert.strictEqual(c.reserve.length,20);assert(c.reserve.every(r=>r.inSource006));
assert(!c.ranked.some(r=>c.reserve.some(x=>x.entryId===r.entryId)),'reserve words are not ranked twice');
// A later correction (e.g. V001094 真中 → 真ん中) never shifts the frozen ranking, and no selected word is in the v1.80 Master.
const live=new Set(require('../web/data/v180-master-baseline.js').entries.map(e=>key(e.japanese,e.kana)));
assert(require('../web/data/v190-selection.js').prepare().selected.every(x=>!live.has(key(x.headword,x.kana))));
assert.strictEqual(c.selectionPerformed,false);assert.strictEqual(c.promotionAllowed,false);
console.log('PASS: v1.90 Source006 — 32,979 JMdict pairs (CC BY-SA 4.0, 2026-12-03); 20 reserve + 20,270 ranked candidates; no Master overlap');
