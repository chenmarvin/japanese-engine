(function(root,factory){
  const api=factory();

  if(typeof module==='object'&&module.exports){
    module.exports=api;
  }

  root.JapaneseSearchNormalization=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';

  function normalizeSearchText(value){
    return String(value??'')
      .normalize('NFKC')
      .toLowerCase()
      .replace(/[\u30A1-\u30F6]/g,
        c=>String.fromCharCode(c.charCodeAt(0)-0x60)
      );
  }

  function rankSearchResults(rows,query){
    const q=normalizeSearchText(query);
    if(!q) return rows.slice();

    function score(v){
      const primary=[
        v.id,v.japanese,v.kana
      ].map(normalizeSearchText);

      const secondary=[
        v.romaji,
        v.meanings?.['zh-TW'],
        v.meanings?.en
      ].map(normalizeSearchText);

      if(primary.some(x=>x===q)) return 0;
      if(secondary.some(x=>x===q)) return 1;

      const fields=primary.concat(secondary);

      if(fields.some(x=>x.startsWith(q))) return 2;
      if(fields.some(x=>x.includes(q))) return 3;

      return 4;
    }

    return rows
      .map((v,index)=>({v,index,rank:score(v)}))
      .sort((a,b)=>a.rank-b.rank||a.index-b.index)
      .map(x=>x.v);
  }

  return {normalizeSearchText,rankSearchResults};
});
