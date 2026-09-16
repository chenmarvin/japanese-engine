(function(root,factory){
  const registry=(typeof module==='object'&&module.exports)?require('./conjugation-forms.js'):root.JapaneseConjugationForms;
  const api=factory(registry);
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.JapaneseConjugationEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(registry){
  const GODAN_I={う:'い',く:'き',ぐ:'ぎ',す:'し',つ:'ち',ぬ:'に',ぶ:'び',む:'み',る:'り'};
  const GODAN_A={う:'わ',く:'か',ぐ:'が',す:'さ',つ:'た',ぬ:'な',ぶ:'ば',む:'ま',る:'ら'};
  const GODAN_E={う:'え',く:'け',ぐ:'げ',す:'せ',つ:'て',ぬ:'ね',ぶ:'べ',む:'め',る:'れ'};
  const GODAN_O={う:'お',く:'こ',ぐ:'ご',す:'そ',つ:'と',ぬ:'の',ぶ:'ぼ',む:'も',る:'ろ'};
  function assertVerb(v){if(!v||!v.id||!v.japanese||!['V1','V2','V3'].includes(v.pos))throw new Error('Unsupported verb input');}
  function replaceFinal(w,map){const e=w.slice(-1);if(!map[e])throw new Error('Unsupported V1 ending: '+w);return w.slice(0,-1)+map[e];}
  function v3Stem(w,suffix){if(w==='来る')return '来'+suffix;if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+suffix;throw new Error('Unsupported verb: '+w);}
  function politeStem(v){const w=v.japanese;if(v.pos==='V1')return replaceFinal(w,GODAN_I);if(v.pos==='V2')return w.slice(0,-1);if(w==='来る')return'来';if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+'し';throw new Error('Unsupported verb: '+w);}
  function negative(v){const w=v.japanese;if(v.pos==='V1'){if(w==='ある')return'ない';return replaceFinal(w,GODAN_A)+'ない';}if(v.pos==='V2')return w.slice(0,-1)+'ない';if(w==='来る')return'来ない';if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+'しない';throw new Error('Unsupported verb: '+w);}
  function teForm(v){const w=v.japanese;if(v.pos==='V2')return w.slice(0,-1)+'て';if(v.pos==='V3'){if(w==='来る')return'来て';if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+'して';}if(w==='行く')return'行って';const e=w.slice(-1);if('うつる'.includes(e))return w.slice(0,-1)+'って';if('むぶぬ'.includes(e))return w.slice(0,-1)+'んで';if(e==='く')return w.slice(0,-1)+'いて';if(e==='ぐ')return w.slice(0,-1)+'いで';if(e==='す')return w.slice(0,-1)+'して';throw new Error('Unsupported V1 ending: '+w);}
  function past(v){const t=teForm(v);return t.endsWith('て')?t.slice(0,-1)+'た':t.slice(0,-1)+'だ';}
  function potential(v){const w=v.japanese;if(v.pos==='V1')return replaceFinal(w,GODAN_E)+'る';if(v.pos==='V2')return w.slice(0,-1)+'られる';if(w==='来る')return'来られる';if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+'できる';throw new Error('Unsupported verb: '+w);}
  function passive(v){const w=v.japanese;if(v.pos==='V1')return replaceFinal(w,GODAN_A)+'れる';if(v.pos==='V2')return w.slice(0,-1)+'られる';return v3Stem(w,w==='来る'?'られる':'される');}
  function causative(v){const w=v.japanese;if(v.pos==='V1')return replaceFinal(w,GODAN_A)+'せる';if(v.pos==='V2')return w.slice(0,-1)+'させる';return v3Stem(w,w==='来る'?'させる':'させる');}
  function causativePassive(v){const w=v.japanese;if(v.pos==='V1')return replaceFinal(w,GODAN_A)+'せられる';if(v.pos==='V2')return w.slice(0,-1)+'させられる';return v3Stem(w,'させられる');}
  function volitional(v){const w=v.japanese;if(v.pos==='V1')return replaceFinal(w,GODAN_O)+'う';if(v.pos==='V2')return w.slice(0,-1)+'よう';if(w==='来る')return'来よう';if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+'しよう';throw new Error('Unsupported verb: '+w);}
  function imperative(v){const w=v.japanese;if(v.pos==='V1')return replaceFinal(w,GODAN_E);if(v.pos==='V2')return w.slice(0,-1)+'ろ';if(w==='来る')return'来い';if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+'しろ';throw new Error('Unsupported verb: '+w);}
  function provisionalConditional(v){const w=v.japanese;if(v.pos==='V1')return replaceFinal(w,GODAN_E)+'ば';if(v.pos==='V2')return w.slice(0,-1)+'れば';if(w==='来る')return'来れば';if(w==='する'||w.endsWith('する'))return w.slice(0,-2)+'すれば';throw new Error('Unsupported verb: '+w);}
  function prohibition(v){return v.japanese+'な';}
  function surfaces(v){assertVerb(v);const stem=politeStem(v),neg=negative(v);return{dictionary:v.japanese,politeNonPastAffirmative:stem+'ます',plainNonPastNegative:neg,politeNonPastNegative:stem+'ません',plainPastAffirmative:past(v),politePastAffirmative:stem+'ました',plainPastNegative:neg.slice(0,-2)+'なかった',politePastNegative:stem+'ませんでした',teForm:teForm(v),potential:potential(v),passive:passive(v),causative:causative(v),causativePassive:causativePassive(v),volitional:volitional(v),imperative:imperative(v),provisionalConditional:provisionalConditional(v),prohibition:prohibition(v)};}
  function generate(v){const generated=surfaces(v);return registry.FORM_DEFINITIONS.map(def=>Object.freeze({...def,surface:generated[def.key],sourceVocabularyId:v.id,baseForm:v.japanese,pos:v.pos}));}
  return {politeStem,negative,teForm,past,potential,passive,causative,causativePassive,volitional,imperative,provisionalConditional,prohibition,surfaces,generate};
});
