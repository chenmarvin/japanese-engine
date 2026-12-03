(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.JapaneseUsageNoteSearch=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  // v1.80 F8-002 AC-06: search owner-accepted usage notes from Help. Matches the headword, the linked words
  // and the note text in either language; results are ordered by note ID.
  function normalize(v){return String(v||'').trim().toLowerCase();}
  function search(data,query,headwordOf){
    const q=normalize(query);
    if(!q||!data||!data.notes)return [];
    const name=typeof headwordOf==='function'?headwordOf:()=>'';
    return Object.values(data.notes).filter(n=>[n.usageId,n.headword,n.zhTW,n.en,...(n.linkedMasterIds||[]).map(name)]
      .some(v=>normalize(v).includes(q))).sort((a,b)=>a.usageId<b.usageId?-1:1);
  }
  return Object.freeze({search});
});
