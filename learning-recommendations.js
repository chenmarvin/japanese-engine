(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.JapaneseLearningRecommendations=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
function create(vocabulary,progress,mastery,goal,options={}){if(!Array.isArray(vocabulary)||!vocabulary.length)throw new Error('vocabulary required');if(!mastery||typeof mastery.item!=='function'||typeof mastery.items!=='function')throw new Error('mastery engine required');const now=options.now||0,limit=Math.max(1,Math.min(Number(options.limit)||5,vocabulary.length)),scheduleResolver=typeof options.scheduleResolver==='function'?options.scheduleResolver:undefined,items=[...mastery.items(vocabulary,progress,now,scheduleResolver)],order={learning:0,review:1,new:2,mastered:3};items.sort((a,b)=>order[a.state]-order[b.state]||a.dueDay-b.dueDay||a.correct/Math.max(1,a.attempts)-b.correct/Math.max(1,b.attempts)||a.vocabularyId.localeCompare(b.vocabularyId));const focus=items.filter(x=>x.state!=='mastered').slice(0,limit).map(x=>Object.freeze({vocabularyId:x.vocabularyId,state:x.state,level:x.level,dueDay:x.dueDay,reason:x.state==='new'?'new material':x.state==='learning'?'needs reinforcement':'scheduled review'})),readiness=goal&&goal.complete?'maintain':goal&&goal.accuracy<goal.targetAccuracy?'accuracy':'mastery';return Object.freeze({focus:Object.freeze(focus),readiness,message:readiness==='maintain'?'Maintain mastered material':readiness==='accuracy'?'Improve answer accuracy':'Build vocabulary mastery'});}
function path(goal,recommendation,plan,feedback=null,previousPath=null){
  if(!goal)throw new Error('goal required');
  if(!recommendation)throw new Error('recommendation required');
  if(!plan)throw new Error('plan required');

  const stage=goal.complete
    ?'ready'
    :goal.masteryProgress>=.75
      ?'near'
      :goal.masteryProgress>=.4
        ?'building'
        :'starting';

  const focus=recommendation.readiness;

  const objective=focus==='maintain'
    ?'Maintain mastered material'
    :focus==='accuracy'
      ?'Improve answer accuracy'
      :'Build vocabulary mastery';

  const reason=focus==='maintain'
    ?'learning goal reached'
    :focus==='accuracy'
      ?'accuracy below target'
      :goal.remainingMastered+' mastery items remaining';

  const trend=feedback&&feedback.direction
    ?feedback.direction
    :'none';

  const objectiveProgress=focus==='maintain'
    ?1
    :focus==='accuracy'
      ?goal.accuracyProgress
      :goal.masteryProgress;

  const previousFocus=previousPath&&previousPath.focus;
  const transition=!previousFocus
    ?'initial'
    :previousFocus===focus
      ?'continue'
      :focus==='maintain'||(previousFocus==='accuracy'&&focus==='mastery')
        ?'advance'
        :'redirect';

  return Object.freeze({
    stage,
    focus,
    objective,
    reason,
    trend,
    transition,
    objectiveProgress,
    masteryProgress:goal.masteryProgress,
    planned:plan.planned,
    review:plan.reviewTarget,
    new:plan.newTarget
  });
}

return Object.freeze({create,path});
});