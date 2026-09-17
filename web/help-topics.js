(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  root.JapaneseHelpTopics=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const topics=require('./help-topics-v07-base.js');
  return topics;
});