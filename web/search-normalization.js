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

  return {normalizeSearchText};
});
