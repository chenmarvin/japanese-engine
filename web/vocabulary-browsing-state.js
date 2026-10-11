'use strict';

(function(root){
  const STORAGE_KEY='japanese-engine-vocabulary-browsing-v1';
  const VERSION=1;

  const DEFAULT_STATE=Object.freeze({
    version:VERSION,
    page:1,
    pageSize:50,
    search:'',
    pos:'all',
    jlpt:'all'
  });

  function normalize(value){
    if(!value||typeof value!=='object'||Array.isArray(value)){
      return {...DEFAULT_STATE};
    }

    if(value.version!==VERSION){
      return {...DEFAULT_STATE};
    }

    const page=Number.isSafeInteger(value.page)&&value.page>=1
      ? value.page
      : 1;

    const pageSize=[25,50,100].includes(value.pageSize)
      ? value.pageSize
      : 50;

    const search=typeof value.search==='string'
      ? value.search.slice(0,200)
      : '';

    const pos=typeof value.pos==='string'
      ? value.pos
      : 'all';

    const jlpt=typeof value.jlpt==='string'
      ? value.jlpt
      : 'all';

    return {
      version:VERSION,
      page,
      pageSize,
      search,
      pos,
      jlpt
    };
  }

  function load(storage){
    try{
      if(!storage||typeof storage.getItem!=='function'){
        return normalize(null);
      }

      const raw=storage.getItem(STORAGE_KEY);

      return raw
        ? normalize(JSON.parse(raw))
        : normalize(null);
    }catch(_){
      return normalize(null);
    }
  }

  function save(storage,state){
    try{
      if(!storage||typeof storage.setItem!=='function'){
        return false;
      }

      storage.setItem(
        STORAGE_KEY,
        JSON.stringify(normalize(state))
      );

      return true;
    }catch(_){
      return false;
    }
  }

  const api=Object.freeze({
    STORAGE_KEY,
    VERSION,
    DEFAULT_STATE,
    normalize,
    load,
    save
  });

  root.JapaneseVocabularyBrowsingState=api;

  if(typeof module!=='undefined'&&module.exports){
    module.exports=api;
  }
})(globalThis);
