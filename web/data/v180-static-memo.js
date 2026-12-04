'use strict';
// v1.80 F8-005: cache for pure review-pipeline functions whose inputs are static module data and whose results are
// deeply frozen. Keyed by the single primitive argument (undefined → the function's default). A call that throws is
// not cached, so argument validation still runs on every invalid call.
function memoStatic(fn){
 const cache=new Map();
 return function(arg){
  if(arguments.length>1||(arg!==undefined&&(typeof arg==='object'||typeof arg==='function')))return fn.apply(this,arguments);
  if(cache.has(arg))return cache.get(arg);
  const value=fn(arg);cache.set(arg,value);return value;
 };
}
module.exports=Object.freeze({memoStatic});
