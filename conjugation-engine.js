(function(root,factory){
  const registry=(typeof module==='object'&&module.exports)?require('./conjugation-forms.js'):root.JapaneseConjugationForms;
  const applicability=(typeof module==='object'&&module.exports)?require('./conjugation-applicability.js'):root.JapaneseConjugationApplicability;
  const api=factory(registry,applicability);if(typeof module==='object'&&module.exports)module.exports=api;else root.JapaneseConjugationEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(registry,applicability){
  const GODAN_I={う:'い',く:'き',ぐ:'ぎ',す:'し',つ:'ち',ぬ:'に',ぶ:'び',む:'み',る:'り'},GODAN_A={う:'わ',く:'か',ぐ:'が',す:'さ',つ:'た',ぬ:'な',ぶ:'ば',む:'ま',る:'ら'},GODAN_E={う:'え',く:'け',ぐ:'げ',す:'せ',つ:'て',ぬ:'ね',ぶ:'べ',む:'め',る:'れ'},GODAN_O={う:'お',く:'こ',ぐ:'ご',す:'そ',つ:'と',ぬ:'の',ぶ:'ぼ',む:'も',る:'ろ'};
  const defaultApplicability=Object.freeze({state:'applicable',noteJa:'',noteZhTW:'',noteEn:'',source:'fallback-default'});
  function teachingApplicability(v,id){return applicability&&typeof applicability.evaluate==='function'?applicability.evaluate(v,id):defaultApplicability;}
  function assertVerb(v){if(!v||!v.id||!v.japanese||!['V1','V2','V3'].includes(v.pos))throw new Error('Unsupported verb input');}
  function replaceFinal(w,map){const e=w.slice(-1);if(!map[e])throw new Error('Unsupported V1 ending: '+w);return w.slice(0,-1)+map[e];}
  // v2.50 F25-002: くる compounds (連れてくる, やってくる) conjugate like 来る after their て; the kanji or kana of 来
  // follows the headword. Only V3 verbs reach these checks, and no Master verb before v2.50 ends in て来る／てくる.
  function isKuru(w){return w==='来る'||w==='くる'||/て(来る|くる)$/.test(w);}
  // v2.50 F25-002: 行く compounds (連れて行く) take 行って／行った like 行く. v2.90 F29-004: so does うまくいく (うまくいった).
  function isIku(w){return w==='行く'||w==='いく'||/(て|うまく)(行く|いく)$/.test(w);}
  // v2.50 F25-001: honorific v5aru verbs take い before ます and in the imperative (いらっしゃいます, ください); every
  // other form, including the ～たい／～ながら stem (politeStem: おっしゃり), is regular godan. A closed list, as
  // U_SPECIAL is; reading surfaces carry the flag.
  const HONORIFIC_ARU=Object.freeze(['いらっしゃる','おっしゃる','くださる','なさる','仰る','下さる','為さる']);
  function isHonorificAru(v){return v.honorificAru!==undefined?v.honorificAru:v.pos==='V1'&&HONORIFIC_ARU.includes(v.japanese);}
  function masuStem(v){return isHonorificAru(v)?v.japanese.slice(0,-1)+'い':politeStem(v);}
  // One-kanji サ変 verbs (愛する, 決する, 達する…) do not take 〜できる: potential is 〜せられる, and 愛する uses 愛せる.
  // Detected from the written headword; reading surfaces carry the flag because their japanese field is kana.
  // v2.50 (owner, V250-CONJUGATION-SHEET-001 rows 8/34): 恋する is an ordinary サ変 verb on the native noun 恋（こい）, not a
  // one-kanji Sino-Japanese stem, so its potential is 恋できる. A closed list; no Master verb before v2.50 is in it.
  const NATIVE_NOUN_SURU=Object.freeze(['恋する']);
  // v2.60 F26-005 (AC-F26-005-02): 損する and 得する are one-kanji Sino-Japanese する verbs, but in modern use they behave as
  // noun + する (損をする, 得をする): the potential is 損できる／得できる, not 損せられる／得せられる. A closed list; neither is a
  // Master word before v2.60, so no existing output changes. Their limits go on V260-CONJUGATION-SHEET-001.
  const NOUN_SURU_SINO=Object.freeze(['損する','得する']);
  function isSinoSingle(v){return v.sinoSingle!==undefined?v.sinoSingle:!NATIVE_NOUN_SURU.includes(v.japanese)&&!NOUN_SURU_SINO.includes(v.japanese)&&/^\p{Script=Han}する$/u.test(v.japanese);}
  const SINO_POTENTIAL=Object.freeze({'愛する':'愛せる','あいする':'あいせる'});
  // v1.90: JMdict v5u-s verbs keep う before て/た (問うて, 問うた), unlike other う-verbs (買って). Detected from the
  // written headword; reading surfaces carry the flag because their japanese field is kana. No Master verb before
  // v1.90 is in this class, so existing outputs are unchanged.
  const U_SPECIAL=Object.freeze(['問う','乞う','請う']);
  function kuru(w,kanji,kana){const prefix=w.slice(0,-2);return prefix+(w.endsWith('来る')?kanji:kana);}
  function v3Stem(w,s){if(isKuru(w))return kuru(w,'来'+s,'こ'+s);if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+s;throw new Error('Unsupported verb: '+w);}
  function politeStem(v){const w=v.japanese;if(v.pos==='V1')return replaceFinal(w,GODAN_I);if(v.pos==='V2')return w.slice(0,-1);if(isKuru(w))return kuru(w,'来','き');if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+'し';throw new Error('Unsupported verb: '+w);}
  function negative(v){const w=v.japanese;if(v.pos==='V1'){if(w==='ある')return'ない';return replaceFinal(w,GODAN_A)+'ない';}if(v.pos==='V2')return w.slice(0,-1)+'ない';if(isKuru(w))return kuru(w,'来ない','こない');if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+'しない';throw new Error('Unsupported verb: '+w);}
  function teForm(v){const w=v.japanese;if(v.pos==='V2')return w.slice(0,-1)+'て';if(v.pos==='V3'){if(isKuru(w))return kuru(w,'来て','きて');if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+'して';}if(isIku(w))return w.slice(0,-1)+'って';if(v.pos==='V1'&&(v.uSpecial||U_SPECIAL.includes(w)))return w+'て';const e=w.slice(-1);if('うつる'.includes(e))return w.slice(0,-1)+'って';if('むぶぬ'.includes(e))return w.slice(0,-1)+'んで';if(e==='く')return w.slice(0,-1)+'いて';if(e==='ぐ')return w.slice(0,-1)+'いで';if(e==='す')return w.slice(0,-1)+'して';throw new Error('Unsupported V1 ending: '+w);}
  function past(v){const t=teForm(v);return t.endsWith('て')?t.slice(0,-1)+'た':t.slice(0,-1)+'だ';}
  function potential(v){const w=v.japanese;if(v.pos==='V1')return replaceFinal(w,GODAN_E)+'る';if(v.pos==='V2')return w.slice(0,-1)+'られる';if(isKuru(w))return kuru(w,'来られる','こられる');if(isSinoSingle(v)&&w.endsWith('する'))return SINO_POTENTIAL[w]||w.slice(0,-2)+'せられる';if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+'できる';throw new Error('Unsupported verb: '+w);}
  function passive(v){const w=v.japanese;if(v.pos==='V1')return replaceFinal(w,GODAN_A)+'れる';if(v.pos==='V2')return w.slice(0,-1)+'られる';if(isKuru(w))return kuru(w,'来られる','こられる');return v3Stem(w,'される');}
  function causative(v){const w=v.japanese;if(v.pos==='V1')return replaceFinal(w,GODAN_A)+'せる';if(v.pos==='V2')return w.slice(0,-1)+'させる';if(isKuru(w))return kuru(w,'来させる','こさせる');return v3Stem(w,'させる');}
  function causativePassive(v){const w=v.japanese;if(v.pos==='V1')return replaceFinal(w,GODAN_A)+'せられる';if(v.pos==='V2')return w.slice(0,-1)+'させられる';if(isKuru(w))return kuru(w,'来させられる','こさせられる');return v3Stem(w,'させられる');}
  function volitional(v){const w=v.japanese;if(v.pos==='V1')return replaceFinal(w,GODAN_O)+'う';if(v.pos==='V2')return w.slice(0,-1)+'よう';if(isKuru(w))return kuru(w,'来よう','こよう');if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+'しよう';throw new Error('Unsupported verb: '+w);}
  function imperative(v){const w=v.japanese;if(isHonorificAru(v))return w.slice(0,-1)+'い';if(v.pos==='V1')return replaceFinal(w,GODAN_E);if(v.pos==='V2')return w.slice(0,-1)+'ろ';if(isKuru(w))return kuru(w,'来い','こい');if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+'しろ';throw new Error('Unsupported verb: '+w);}
  function provisionalConditional(v){const w=v.japanese;if(v.pos==='V1')return replaceFinal(w,GODAN_E)+'ば';if(v.pos==='V2')return w.slice(0,-1)+'れば';if(isKuru(w))return kuru(w,'来れば','くれば');if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+'すれば';throw new Error('Unsupported verb: '+w);}
  function prohibition(v){return v.japanese+'な';}
  function surfaces(v){assertVerb(v);const stem=masuStem(v),neg=negative(v);return{dictionary:v.japanese,politeNonPastAffirmative:stem+'ます',plainNonPastNegative:neg,politeNonPastNegative:stem+'ません',plainPastAffirmative:past(v),politePastAffirmative:stem+'ました',plainPastNegative:neg.slice(0,-2)+'なかった',politePastNegative:stem+'ませんでした',teForm:teForm(v),potential:potential(v),passive:passive(v),causative:causative(v),causativePassive:causativePassive(v),volitional:volitional(v),imperative:imperative(v),provisionalConditional:provisionalConditional(v),prohibition:prohibition(v)};}
  function readingSurfaces(v){if(!v.kana)return null;return surfaces({...v,japanese:v.kana,sinoSingle:isSinoSingle(v),uSpecial:U_SPECIAL.includes(v.japanese),honorificAru:isHonorificAru(v)});}
  function generate(v){const generated=surfaces(v),readings=readingSurfaces(v);return registry.FORM_DEFINITIONS.map(def=>{const a=teachingApplicability(v,def.id);return Object.freeze({...def,surface:generated[def.key],reading:readings?readings[def.key]:null,sourceVocabularyId:v.id,baseForm:v.japanese,baseReading:v.kana||null,pos:v.pos,applicability:a.state,applicabilitySource:a.source,noteJa:a.noteJa||'',noteZhTW:a.noteZhTW||'',noteEn:a.noteEn||''});});}
  return{isHonorificAru,politeStem,negative,teForm,past,potential,passive,causative,causativePassive,volitional,imperative,provisionalConditional,prohibition,surfaces,generate};
});