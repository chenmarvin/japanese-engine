(function(root,factory){
  const registry=(typeof module==='object'&&module.exports)?require('./conjugation-forms.js'):root.JapaneseConjugationForms;
  const api=factory(registry);
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.JapaneseConjugationEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(registry){
  const GODAN_I={う:'い',く:'き',ぐ:'ぎ',す:'し',つ:'ち',ぬ:'に',ぶ:'び',む:'み',る:'り'};
  const GODAN_A={う:'わ',く:'か',ぐ:'が',す:'さ',つ:'た',ぬ:'な',ぶ:'ば',む:'ま',る:'ら'};

  function assertVerb(v){
    if(!v||!v.id||!v.japanese||!['V1','V2','V3'].includes(v.pos)) throw new Error('Unsupported verb input');
  }
  function replaceFinal(w,map){
    const e=w.slice(-1);
    if(!map[e]) throw new Error('Unsupported V1 ending: '+w);
    return w.slice(0,-1)+map[e];
  }
  function politeStem(v){
    const w=v.japanese;
    if(v.pos==='V1') return replaceFinal(w,GODAN_I);
    if(v.pos==='V2') return w.slice(0,-1);
    if(w==='来る') return '来';
    if(w==='する'||w.endsWith('する')) return w.slice(0,-2)+'し';
    throw new Error('Unsupported verb: '+w);
  }
  function negative(v){
    const w=v.japanese;
    if(v.pos==='V1'){
      if(w==='ある') return 'ない';
      return replaceFinal(w,GODAN_A)+'ない';
    }
    if(v.pos==='V2') return w.slice(0,-1)+'ない';
    if(w==='来る') return '来ない';
    if(w==='する'||w.endsWith('する')) return w.slice(0,-2)+'しない';
    throw new Error('Unsupported verb: '+w);
  }
  function teForm(v){
    const w=v.japanese;
    if(v.pos==='V2') return w.slice(0,-1)+'て';
    if(v.pos==='V3'){
      if(w==='来る') return '来て';
      if(w==='する'||w.endsWith('する')) return w.slice(0,-2)+'して';
    }
    if(w==='行く') return '行って';
    const e=w.slice(-1);
    if('うつる'.includes(e)) return w.slice(0,-1)+'って';
    if('むぶぬ'.includes(e)) return w.slice(0,-1)+'んで';
    if(e==='く') return w.slice(0,-1)+'いて';
    if(e==='ぐ') return w.slice(0,-1)+'いで';
    if(e==='す') return w.slice(0,-1)+'して';
    throw new Error('Unsupported V1 ending: '+w);
  }
  function past(v){
    const t=teForm(v);
    return t.endsWith('て')?t.slice(0,-1)+'た':t.slice(0,-1)+'だ';
  }
  function surfaces(v){
    assertVerb(v);
    const stem=politeStem(v),neg=negative(v);
    return {
      dictionary:v.japanese,
      politeNonPastAffirmative:stem+'ます',
      plainNonPastNegative:neg,
      politeNonPastNegative:stem+'ません',
      plainPastAffirmative:past(v),
      politePastAffirmative:stem+'ました',
      plainPastNegative:neg.slice(0,-2)+'なかった',
      politePastNegative:stem+'ませんでした',
      teForm:teForm(v)
    };
  }
  function generate(v){
    const generated=surfaces(v);
    return registry.FORM_DEFINITIONS.map(def=>Object.freeze({
      ...def,
      surface:generated[def.key],
      sourceVocabularyId:v.id,
      baseForm:v.japanese,
      pos:v.pos
    }));
  }
  return {politeStem,negative,teForm,past,surfaces,generate};
});
