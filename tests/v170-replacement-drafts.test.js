'use strict';
// Provisional replacement drafts: one per candidate (N4 core in set 001, N3 common in set 002), bilingual,
// example uses the headword, romaji matches the kana reading; no approval.
const assert=require('assert');
const sets=[require('../web/data/v170-replacement-drafts-001.js'),require('../web/data/v170-replacement-drafts-002.js')];
const candidates=require('../web/data/v170-replacement-candidates.js').prepare().records;
const tiers=['N4_CORE','N3_COMMON'];
const han=/\p{Script=Han}/u;
// Hepburn romaji (as used by the drafts: long vowels written out, ん before vowels not apostrophised).
const BASE={あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',
 さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',
 だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',
 ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po',ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',
 や:'ya',ゆ:'yu',よ:'yo',ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',を:'o',ん:'n'};
function romaji(kana){
 let out='';
 for(let i=0;i<kana.length;i++){
  const ch=kana[i],next=kana[i+1];
  if(ch==='っ'){const r=romaji(kana.slice(i+1,i+2));out+=r[0]==='c'?'t':r[0];continue;}
  if(ch==='ー'){out+=out.slice(-1);continue;}
  if('ゃゅょ'.includes(next)){const b=BASE[ch],v={ゃ:'a',ゅ:'u',ょ:'o'}[next];out+=/^(shi|chi|ji)$/.test(b)?b.slice(0,-1)+v:b.slice(0,-1)+'y'+v;i++;continue;}
  assert(ch in BASE,'unmapped kana '+ch+' in '+kana);out+=BASE[ch];
 }
 return out;
}
let total=0;
sets.forEach((drafts,i)=>{
 const tier=candidates.filter(c=>c.tier===tiers[i]);
 assert.strictEqual(drafts.records.length,tier.length,drafts.draftSetId+' covers its tier');
 assert.deepStrictEqual(drafts.records.map(r=>r.japanese).sort(),tier.map(c=>c.japanese).sort());
 for(const r of drafts.records){
  for(const v of [r.romaji,r.meanings.en,r.meanings['zh-TW'],r.coreExampleJapanese,r.coreExampleKana,r.coreExampleTranslations.en,r.coreExampleTranslations['zh-TW']])
   assert(typeof v==='string'&&v.trim()&&v===v.trim(),r.japanese+' field');
  assert(!han.test(r.coreExampleKana)&&!/[A-Za-z]/.test(r.coreExampleKana),r.japanese+' example kana must be kana only');
  assert(/^[a-z]+$/.test(r.romaji),r.japanese+' romaji');
  assert.strictEqual(r.romaji,romaji(r.kana),r.japanese+' romaji matches kana '+r.kana);
  const stem=han.test(r.japanese)&&/[うくぐすつぬぶむる]$|い$/.test(r.kana)?r.japanese.slice(0,-1):r.japanese;
  assert(r.coreExampleJapanese.includes(stem.replace(/[いしくる]$/,'')),r.japanese+' example uses headword');
  assert(/[。？]$/.test(r.coreExampleJapanese)&&/[。？]$/.test(r.coreExampleKana),r.japanese+' sentence end');
  assert.deepStrictEqual([r.status,r.aiAssessed,r.editorialDecision,r.eligibleForPromotion],['Draft',false,'PENDING',false]);
 }
 assert.strictEqual(drafts.promotedCount,0);
 total+=drafts.records.length;
});
assert.strictEqual(total,candidates.length,'every replacement candidate has a draft');
console.log('PASS: '+total+' provisional replacement drafts (N4 core + N3 common), bilingual, headword in example, romaji matches kana; none assessed or approved');
