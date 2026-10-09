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


  function escapeSearchHtml(value){
    return String(value??'').replace(/[&<>"']/g,c=>({
      '&':'&amp;',
      '<':'&lt;',
      '>':'&gt;',
      '"':'&quot;',
      "'":'&#39;'
    })[c]);
  }

  function highlightSearchMatch(value,query){
    const text=String(value??'');
    const q=normalizeSearchText(query);

    if(!q) return escapeSearchHtml(text);

    let normalized='';
    const positions=[];

    let offset=0;
    let segmentStart=0;
    let segment='';

    function appendSegment(segmentEnd){
      if(!segment) return;

      const part=normalizeSearchText(segment);

      for(let i=0;i<part.length;i++){
        positions.push({
          start:segmentStart,
          end:segmentEnd
        });
      }

      normalized+=part;
    }

    for(const char of text){
      const start=offset;
      offset+=char.length;

      const code=char.codePointAt(0);
      const combiningMark=/\p{M}/u.test(char);
      const halfwidthVoicing=
        code===0xFF9E||code===0xFF9F;

      if(segment&&(combiningMark||halfwidthVoicing)){
        segment+=char;
        continue;
      }

      appendSegment(start);
      segmentStart=start;
      segment=char;
    }

    appendSegment(offset);

    const index=normalized.indexOf(q);

    if(index<0){
      return escapeSearchHtml(text);
    }

    const first=positions[index];
    const last=positions[index+q.length-1];

    if(!first||!last){
      return escapeSearchHtml(text);
    }

    const start=first.start;
    const end=last.end;

    return (
      escapeSearchHtml(text.slice(0,start))+
      '<mark>'+
      escapeSearchHtml(text.slice(start,end))+
      '</mark>'+
      escapeSearchHtml(text.slice(end))
    );
  }

  return {normalizeSearchText,rankSearchResults,highlightSearchMatch};
});
