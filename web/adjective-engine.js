(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.JapaneseAdjectiveEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  function assertAdjective(entry){
    if(!entry||!['A-i','A-na'].includes(entry.pos)) throw new Error('Adjective Engine supports A-i and A-na only');
    if(!entry.baseForm) throw new Error('Adjective entry requires baseForm');
  }
  function iForms(base){
    if(!base.endsWith('い')) throw new Error('A-i baseForm must end in い');
    const stem=(base==='いい'||base.endsWith('いい'))?base.slice(0,-2)+'よ':base.slice(0,-1);
    return [
      {key:'plainPresentAffirmative',surface:base},
      {key:'politePresentAffirmative',surface:base+'です'},
      {key:'plainPresentNegative',surface:stem+'くない'},
      {key:'politePresentNegative',surface:stem+'くないです'},
      {key:'plainPastAffirmative',surface:stem+'かった'},
      {key:'politePastAffirmative',surface:stem+'かったです'},
      {key:'plainPastNegative',surface:stem+'くなかった'},
      {key:'politePastNegative',surface:stem+'くなかったです'},
      {key:'attributive',surface:base},
      {key:'adverbial',surface:stem+'く'}
    ];
  }
  function naForms(base){
    return [
      {key:'plainPresentAffirmative',surface:base+'だ'},
      {key:'politePresentAffirmative',surface:base+'です'},
      {key:'plainPresentNegative',surface:base+'ではない'},
      {key:'politePresentNegative',surface:base+'ではありません'},
      {key:'plainPastAffirmative',surface:base+'だった'},
      {key:'politePastAffirmative',surface:base+'でした'},
      {key:'plainPastNegative',surface:base+'ではなかった'},
      {key:'politePastNegative',surface:base+'ではありませんでした'},
      {key:'attributive',surface:base+'な'},
      {key:'adverbial',surface:base+'に'}
    ];
  }
  function generate(entry){assertAdjective(entry);return (entry.pos==='A-i'?iForms(entry.baseForm):naForms(entry.baseForm)).map(x=>Object.freeze({...x,pos:entry.pos,baseForm:entry.baseForm}));}
  return Object.freeze({generate});
});
