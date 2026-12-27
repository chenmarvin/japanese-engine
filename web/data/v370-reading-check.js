'use strict';
// v3.70 AC-F37-002-04: checks a sentence's kana against Master Vocabulary. Kana must match itself; every run of kanji must be
// covered by written parts of Master words (their inflected endings removed) with the readings those words have there.
//   check(japanese, kana) → {ok, parts:[{text, reading, others}]}   others: different readings Master gives the same written part
const KANJI=/[\u3400-\u9fff々]/,kataToHira=s=>s.replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
let dict=null;
function build(){
 dict=new Map();const add=(w,k)=>{if(!KANJI.test(w)||!k)return;(dict.get(w)||dict.set(w,new Set()).get(w)).add(k);};
 for(const v of require('./master-vocabulary.js').entries){let w=v.japanese,k=kataToHira(v.kana);if(!KANJI.test(w))continue;
  while(w&&!KANJI.test(w[w.length-1])&&kataToHira(w[w.length-1])===k[k.length-1]){w=w.slice(0,-1);k=k.slice(0,-1);}
  if(!KANJI.test(w[w.length-1]))continue;add(w,k);
  if(v.japanese==='来る')for(const x of ['き','こ'])add('来',x);}
 return dict;
}
function check(japanese,kana){
 const D=dict||build(),J=kataToHira(japanese),K=kataToHira(kana.replace(/\s/g,'')),dead=new Set();
 const go=(i,j)=>{
  if(i===J.length)return j===K.length?[]:null;
  const at=i+','+j;if(dead.has(at))return null;
  if(!KANJI.test(J[i])&&J[i]===K[j]){const r=go(i+1,j+1);if(r)return r;}
  for(let n=Math.min(8,J.length-i);n>0;n--){const text=J.slice(i,i+n),R=KANJI.test(text)&&D.get(text);if(!R)continue;
   for(const reading of R)if(K.startsWith(reading,j)){const r=go(i+n,j+reading.length);if(r)return [{text,reading,others:[...R].filter(x=>x!==reading)},...r];}}
  dead.add(at);return null;};
 const parts=go(0,0);return {ok:!!parts,parts:parts||[]};
}
// Written forms that really can be read two ways in these sentences. Other shared stems (食べる / 食, 行く / 行う) are settled by the kana after them.
const AMBIGUOUS=Object.freeze({明日:['あす'],家:['うち'],一日:['ついたち'],何:['なに'],開:['ひら']});
// Words of these sentences that Master Vocabulary does not hold in this spelling; their readings are Claude's.
const OUTSIDE=Object.freeze(['東京','愛用品','萎れる']);
function describe(japanese,kana){const c=check(japanese,kana);
 if(!c.ok){const w=OUTSIDE.filter(x=>japanese.includes(x));return 'Not confirmed: '+(w.length?w.join('、')+' not in Master Vocabulary in this spelling':'please check');}
 const o=c.parts.filter(p=>AMBIGUOUS[p.text]).map(p=>p.text+'='+p.reading+' (also '+AMBIGUOUS[p.text].join('、')+')');
 return 'Confirmed'+(o.length?'; another reading exists: '+o.join('; '):'');}
module.exports=Object.freeze({check,describe,AMBIGUOUS,OUTSIDE});
