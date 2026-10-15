(function(root,factory){
  const api=factory(
    typeof module==='object'&&module.exports?require('./rule-explanation.js'):root.JapaneseRuleExplanation
  );
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.JapanesePracticeRuleExplanationUI=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(resolver){
  function render(root,exercise,vocabulary,locale='zh-TW',documentRef){
    if(!root||!documentRef||typeof documentRef.createElement!=='function')return false;
    root.replaceChildren();
    root.hidden=true;
    if(!resolver||typeof resolver.resolve!=='function')return false;
    const result=resolver.resolve(exercise,vocabulary);
    if(!result||result.status!=='applicable')return false;
    const heading=documentRef.createElement('strong');
    heading.textContent=locale==='en'?'Rule explanation':locale==='bi'?'規則說明 / Rule explanation':'規則說明';
    root.appendChild(heading);
    const groups=[['CF',result.references.cfIds],['GP',result.references.gpIds],['SP',result.references.spIds],['EP',result.references.epIds],['Help',result.references.htIds]];
    for(const [name,ids] of groups){
      if(!ids.length)continue;
      const line=documentRef.createElement('p');
      line.textContent=name+': '+ids.join(', ');
      root.appendChild(line);
    }
    const explanation=documentRef.createElement('p');
    explanation.textContent=locale==='en'?result.explanation.en:locale==='bi'?result.explanation.zhTW+' / '+result.explanation.en:result.explanation.zhTW;
    root.appendChild(explanation);
    root.hidden=false;
    return true;
  }
  return Object.freeze({render});
});
