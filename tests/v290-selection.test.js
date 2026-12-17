'use strict';
// v2.90 F29-004: the rest of spec1 ∪ gai1: every remaining candidate judged, every S5/S4/S3 selected (AC-F29-004-01..02).
const assert=require('assert'),fs=require('fs'),path=require('path');
const s=require('../web/data/v290-selection.js'),sel=s.prepare();
const M=require('../web/data/master-vocabulary.js').entries.filter(e=>e.id<='V006144');
// AC-01: the 1,340 candidates after the last v2.80 judged position, none spelled like Master V000001–V006144.
const c=s.candidates();assert.strictEqual(c.candidates.length,1340);assert.strictEqual(c.removed.length,0);
assert.strictEqual(require('../web/data/v280-selection.js').prepare().lastJudged,s.AFTER);
const spell=new Set(M.flatMap(e=>[e.japanese,...(e.alsoWritten||[]),...(e.searchSpellings||[])]));
assert.ok(c.candidates.every(x=>!spell.has(x.japanese)));
// No earlier owner decision names a pick.
const stores=fs.readdirSync(path.join(__dirname,'..','web','data')).filter(f=>/owner.*decisions\.json$/.test(f)&&!/^v290-/.test(f))
 .map(f=>fs.readFileSync(path.join(__dirname,'..','web','data',f),'utf8')).join('\n');
// (A store may hold the pick's kana as another word's reading, e.g. 柿 かき; only a headword counts.)
const named=new Set([...stores.matchAll(/"headword":\s*"([^"]+)"/g)].map(m=>m[1]));
for(const p of sel.selected)assert.ok(!named.has(p.headword)&&!named.has(p.sourceSpelling),p.headword);
// AC-02: every candidate judged (OD-5 a, no cap); 268 selected, a 20.0% yield.
assert.strictEqual(sel.judgedCount,1340);assert.strictEqual(sel.lastJudged,c.candidates.at(-1).order);assert.strictEqual(sel.target,null);
assert.strictEqual(sel.selectedCount,268);assert.strictEqual(sel.yield,20);assert.strictEqual(sel.selected.length+sel.skipped.length,1340);
assert.deepStrictEqual(sel.levels,{N3:245,N4:17,N5:6});
assert.deepStrictEqual(sel.skipCounts,{H:574,P:78,D:9,X:163,C:186,N:10,J:31,M:21});
assert.deepStrictEqual(sel.headwordRules,{SOURCE006:217,KANA_HEADWORD_OD3:51});
assert.ok(sel.selected.every(p=>!spell.has(p.headword)&&!spell.has(p.sourceSpelling)));
const pick=h=>sel.selected.find(p=>p.headword===h);
for(const h of ['女の人','男の人','はじめまして','行ってきます','いってらっしゃい','よろしくお願いします'])assert.strictEqual(pick(h).proposedLevel,'N5',h);
assert.strictEqual(pick('あんた').searchSpelling,'貴方');assert.strictEqual(pick('あんた').alternateSpelling,null);
assert.strictEqual(pick('いるか').alternateSpelling,'海豚');assert.strictEqual(pick('チャーハン').sourceSpelling,'炒飯');
// v2.70 precedent: language names and cuisine compounds are C; existing Master words are M; grammar phrases are X.
const code=h=>sel.skipped.find(x=>x.headword===h).code;
for(const h of ['中国語','韓国語','中華料理','音楽家'])assert.strictEqual(code(h),'C',h);
for(const h of ['お店','お客','その内に','あっという間','仕方ない','お互いに','お手数'])assert.strictEqual(code(h),'M',h);
for(const h of ['為に','なければならない','事にする'])assert.strictEqual(code(h),'X',h);
assert.strictEqual(code('大阪'),'P');
assert.ok(!sel.promotionAllowed&&!sel.learnerFacing&&!sel.reviewPerformed);
// AC-03: one AI draft per pick, none blocked; each issued sheet matches a fresh build except the owner's columns.
const R=require('../web/data/v170-owner-ratification.js');
const drafts=require('../web/data/v290-drafts.js'),sheets=require('../web/data/v290-review-sheets.js');
assert.strictEqual(drafts.prepare().draftedCount,268);assert.strictEqual(drafts.checks().blocked,0);
assert.deepStrictEqual(drafts.checks().counts,{SAME_KANA_MASTER:4,BASIC_LEVEL_GAP:23});
assert.ok(drafts.prepare().drafts.every(d=>d.aiDrafted&&d.drafter.model==='claude-opus-5-5'&&d.drafter.date==='2026-12-17'));
assert.strictEqual(sheets.MAX_SHEETS,7);
const strip=t=>{const rows=R.parseCsv(t).filter(r=>r.length>1);assert.deepStrictEqual(rows[0].slice(-2),['owner_decision','owner_note']);return rows.slice(1).map(r=>r.slice(0,-2));};
let rows=0;
for(let n=1;n<=7;n++){const sh=sheets.buildSheet(n),file=path.join(__dirname,'..','docs','reviews','owner-sheets',sh.sheetId+'.csv');
 const issued=strip(fs.readFileSync(file,'utf8'));assert.deepStrictEqual(issued,strip(sheets.toCsv(sh)),sh.sheetId+' matches the drafts');rows+=issued.length;}
assert.strictEqual(rows,268);
// Irregular verbs are conjugated by the engine: うまくいく like 行く, the て-compounds of 行く and 来る.
const morph=require('../web/morphology-engine.js'),te=(j,k,p)=>morph.generate({id:'t',japanese:j,kana:k,baseForm:j,pos:p}).forms.find(f=>f.key==='teForm').surface;
assert.strictEqual(te('うまくいく','うまくいく','V1'),'うまくいって');assert.strictEqual(te('ついていく','ついていく','V1'),'ついていって');
assert.strictEqual(te('持ってくる','もってくる','V3'),'持ってきて');
// AC-04: the 24 new verbs get verb-limit rows after promotion (rows are keyed by Master ID, as in v2.70); until then the
// Grammar Engine generates none of them.
assert.strictEqual(drafts.prepare().drafts.filter(d=>/^V[123]$/.test(d.pos)).length,24);
// Nothing is effective before the owner's decisions.
const eff=require('../web/data/v290-effective-entries.js').prepare();
// V290-REVIEW-SHEET-001–007 returned 2026-12-17: all 268 ACCEPT with notes; 54 corrections applied as given; 38 changes
// (headword, reading, display, POS, level, waivers) wait on V290-VOCAB-CONFIRM-SHEET-001 and apply only once confirmed.
assert.strictEqual(sheets.readStore().decisions.length,268);assert.strictEqual(eff.accepted,268);assert.strictEqual(eff.revisedByNote,54);
assert.strictEqual(eff.checks.blocked,0);
const notes=require('../web/data/v290-owner-note-revisions.js'),vc=require('../web/data/v290-confirm-sheets.js');
assert.strictEqual(notes.CONFIRM.length,38);
const byH=h=>eff.entries.find(x=>x.headword===h);
assert.strictEqual(byH('機内').example.japanese,'機内で飲み物をもらいました。');
// V290-VOCAB-CONFIRM-SHEET-001 returned 2026-12-17: all 38 ACCEPT; every change applies.
assert.strictEqual(vc.readStore().decisions.length,38);assert.ok(eff.entries.every(x=>!x.pendingConfirmation.length));
const t=R.parseCsv(fs.readFileSync(path.join(__dirname,'..','docs','reviews','owner-sheets','V290-VOCAB-CONFIRM-SHEET-001.csv'),'utf8')).filter(r=>r.length>1);
assert.deepStrictEqual(t.slice(1).map(r=>r[2]),notes.CONFIRM.map(c=>c.ref));
const field=(h,...k)=>{const x=byH(h);assert.ok(x,h);return k.map(f=>x[f]);};
assert.deepStrictEqual(field('イルカ','kana','alternateSpelling','searchSpelling'),['イルカ','いるか','海豚']);
assert.deepStrictEqual(field('並べ替える','kana','romaji','alternateSpelling'),['ならべかえる','narabekaeru',null]);
assert.deepStrictEqual(field('BGM','alternateSpelling'),['ＢＧＭ']);assert.deepStrictEqual(field('ATM','alternateSpelling'),['ＡＴＭ']);
assert.deepStrictEqual(field('など','pos'),['EXP']);assert.deepStrictEqual(field('ずつ','pos'),['EXP']);
assert.deepStrictEqual(field('会社員','proposedLevel'),['N5']);assert.deepStrictEqual(field('あんた','searchSpelling'),[null]);
assert.deepStrictEqual(field('かき','alternateSpelling','searchSpelling'),[null,'牡蠣']);
assert.ok(['なじむ','はがれる'].every(h=>byH(h)));
console.log('PASS: v2.90 selection: all 1,340 remaining spec1 ∪ gai1 candidates judged; 268 selected (20.0%); 268 drafts, 0 blocked, 7 review sheets issued; nothing learner-facing');
