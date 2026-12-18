(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.JapaneseEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  function godanStem(w){
    const m={'う':'い','く':'き','ぐ':'ぎ','す':'し','つ':'ち','ぬ':'に','ぶ':'び','む':'み','る':'り'};
    return w.slice(0,-1)+m[w.slice(-1)];
  }
  function nai(w){
    if(w==='ある') return 'ない';
    const e=w.slice(-1),m={'う':'わ','く':'か','ぐ':'が','す':'さ','つ':'た','ぬ':'な','ぶ':'ば','む':'ま','る':'ら'};
    return w.slice(0,-1)+m[e]+'ない';
  }
  function te(w){
    if(w==='行く') return '行って';
    if(w==='する'||w.endsWith('する')) return w.slice(0,-2)+'して';
    if(w==='来る') return '来て';
    const e=w.slice(-1);
    if('うつる'.includes(e)) return w.slice(0,-1)+'って';
    if('むぶぬ'.includes(e)) return w.slice(0,-1)+'んで';
    if(e==='く') return w.slice(0,-1)+'いて';
    if(e==='ぐ') return w.slice(0,-1)+'いで';
    if(e==='す') return w.slice(0,-1)+'して';
    throw new Error('Unsupported V1 ending: '+w);
  }
  function forms(v){
    const d=v.japanese;
    if(v.pos==='V2'){
      const s=d.slice(0,-1);
      return [d,s+'ます',s+'ない',s+'て',s+'た'];
    }
    if(v.pos==='V1'){
      const t=te(d);
      return [d,godanStem(d)+'ます',nai(d),t,t.endsWith('て')?t.slice(0,-1)+'た':t.slice(0,-1)+'だ'];
    }
    if(v.pos==='V3'){
      if(d==='来る') return [d,'来ます','来ない','来て','来た'];
      if(d==='する'||d.endsWith('する')){
        const s=d.slice(0,-2);
        return [d,s+'します',s+'しない',s+'して',s+'した'];
      }
    }
    throw new Error('Unsupported verb: '+d+' ('+v.pos+')');
  }
  return {godanStem,nai,te,forms};
});
