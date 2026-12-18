(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.JapaneseNounCopulaEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  function assertNoun(entry){
    if(!entry||entry.pos!=='N') throw new Error('Noun/Copula Engine supports N only');
    if(!entry.baseForm) throw new Error('Noun entry requires baseForm');
  }
  function generate(entry){
    assertNoun(entry);
    const base=entry.baseForm;
    return [
      {key:'plainPresentAffirmative',surface:base+'だ'},
      {key:'politePresentAffirmative',surface:base+'です'},
      {key:'plainPresentNegative',surface:base+'ではない'},
      {key:'politePresentNegative',surface:base+'ではありません'},
      {key:'plainPastAffirmative',surface:base+'だった'},
      {key:'politePastAffirmative',surface:base+'でした'},
      {key:'plainPastNegative',surface:base+'ではなかった'},
      {key:'politePastNegative',surface:base+'ではありませんでした'}
    ].map(x=>Object.freeze({...x,pos:entry.pos,baseForm:entry.baseForm}));
  }
  return Object.freeze({generate});
});
