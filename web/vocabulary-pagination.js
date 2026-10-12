'use strict';

(function(root){
  const PAGE_SIZES=Object.freeze([25,50,100]);
  const DEFAULT_PAGE_SIZE=50;

  function normalizePageSize(value){
    const size=Number(value);
    return PAGE_SIZES.includes(size)
      ? size
      : DEFAULT_PAGE_SIZE;
  }

  function paginate(rows,requestedPage,pageSize){
    if(!Array.isArray(rows)){
      throw new TypeError('rows must be an array');
    }

    const size=normalizePageSize(pageSize);
    const total=rows.length;
    const pageCount=Math.max(1,Math.ceil(total/size));

    const requested=Number(requestedPage);
    const page=Number.isInteger(requested)
      ? Math.min(Math.max(requested,1),pageCount)
      : 1;

    const start=(page-1)*size;
    const end=Math.min(start+size,total);

    return {
      rows:rows.slice(start,end),
      page,
      pageSize:size,
      pageCount,
      total,
      start:total===0?0:start+1,
      end,
      hasPrevious:page>1,
      hasNext:page<pageCount
    };
  }

  const api=Object.freeze({
    PAGE_SIZES,
    DEFAULT_PAGE_SIZE,
    normalizePageSize,
    paginate
  });

  root.JapaneseVocabularyPagination=api;

  if(typeof module!=='undefined'&&module.exports){
    module.exports=api;
  }
})(globalThis);
