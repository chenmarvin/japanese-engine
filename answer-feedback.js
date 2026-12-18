(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.JapaneseAnswerFeedback=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
function fromCheck(result){
  if(!result||typeof result.correct!=='boolean'||typeof result.expected!=='string'||typeof result.response!=='string')throw new Error('invalid practice check result');
  return Object.freeze({
    correct:result.correct,
    expected:result.correct?null:result.expected,
    response:result.response,
    status:result.correct?'correct':'incorrect',
    explanation:result.correct?'Answer accepted.':'Expected answer: '+result.expected
  });
}
return Object.freeze({fromCheck});
});
