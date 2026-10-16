(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.JapaneseAdaptiveStudyPlan=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
function create(vocabulary,progress,mastery,goal,recommendations,options={}){if(!Array.isArray(vocabulary)||!vocabulary.length)throw new Error('vocabulary required');if(!mastery||typeof mastery.due!=='function')throw new Error('mastery engine required');const now=options.now||0,scheduleResolver=typeof options.scheduleResolver==='function'?options.scheduleResolver:undefined,target=Math.max(1,Math.min(Number(options.target)||20,vocabulary.length)),baseNewLimit=Math.max(0,Math.min(Number(options.newLimit)||5,target)),momentumFactor=options.momentum&&Number.isFinite(options.momentum.newLimitFactor)?Math.max(0,Math.min(options.momentum.newLimitFactor,1)):1,newLimit=Math.floor(baseNewLimit*momentumFactor),focus=recommendations&&Array.isArray(recommendations.focus)?recommendations.focus:[],focusIds=focus.map(x=>x.vocabularyId),due=mastery.due(vocabulary,progress,now,scheduleResolver),reviewItems=due.filter(x=>x.state!=='new'),reviewIds=reviewItems.map(x=>x.vocabularyId),newIds=due.filter(x=>x.state==='new').map(x=>x.vocabularyId),accuracyMode=!!goal&&goal.accuracy<goal.targetAccuracy&&!goal.complete,accuracyIds=accuracyMode?[...reviewItems].filter(x=>x.attempts>0).sort((a,b)=>a.correct/Math.max(1,a.attempts)-b.correct/Math.max(1,b.attempts)||b.attempts-a.attempts||a.dueDay-b.dueDay||a.vocabularyId.localeCompare(b.vocabularyId)).map(x=>x.vocabularyId):[],observed=options.observedReview,observedIds=[],observedSet=new Set();
if(observed&&Array.isArray(observed.reviewCandidates)&&Array.isArray(progress&&progress.attempts)){
 const counts=new Map();
 for(const a of progress.attempts){
  if(!a||typeof a.vocabularyId!=='string'||typeof a.correct!=='boolean')continue;
  const x=counts.get(a.vocabularyId)||{attempts:0,correct:0};
  x.attempts++;if(a.correct)x.correct++;counts.set(a.vocabularyId,x);
 }
 const eligible=new Set(reviewIds);
 for(const row of observed.reviewCandidates){
  if(!row||typeof row.vocabularyId!=='string'||observedSet.has(row.vocabularyId))continue;
  const x=counts.get(row.vocabularyId);
  if(!x||!eligible.has(row.vocabularyId)||x.correct===x.attempts||
     row.attempts!==x.attempts||row.correct!==x.correct||
     row.incorrect!==x.attempts-x.correct||row.accuracy!==x.correct/x.attempts)continue;
  observedIds.push(row.vocabularyId);observedSet.add(row.vocabularyId);
 }
}
const ordered=[];for(const id of [...observedIds,...accuracyIds,...focusIds,...reviewIds])if(!ordered.includes(id))ordered.push(id);const reviewSet=new Set(reviewIds),newSet=new Set(newIds),reviewPart=[];for(const id of ordered){if(reviewPart.length>=target)break;if(reviewSet.has(id)&&!reviewPart.includes(id))reviewPart.push(id);}const remaining=target-reviewPart.length;let freshAdded=0;for(const id of [...focusIds,...newIds]){if(remaining<=freshAdded||freshAdded>=newLimit)break;if(newSet.has(id)&&!reviewPart.includes(id)){reviewPart.push(id);freshAdded++;}}const selected=reviewPart.slice(0,target),reviewCount=selected.filter(id=>reviewIds.includes(id)).length,newCount=selected.filter(id=>newIds.includes(id)).length,mode=goal&&goal.complete?'maintenance':goal&&goal.accuracy<goal.targetAccuracy?'accuracy':'mastery',dueById=new Map(due.map(x=>[x.vocabularyId,x])),accuracySet=new Set(accuracyIds),selections=selected.map(id=>{const x=dueById.get(id),accuracy=x&&x.attempts?x.correct/x.attempts:null,reason=observedSet.has(id)?'observed-review':accuracyMode&&accuracySet.has(id)?'accuracy-weakness':newSet.has(id)?'new-material':'scheduled-review';return Object.freeze({vocabularyId:id,reason,accuracy,attempts:x?x.attempts:0});});return Object.freeze({target,planned:selected.length,remaining:Math.max(0,target-selected.length),reviewTarget:reviewCount,newTarget:newCount,focusTarget:selected.filter(id=>focusIds.includes(id)).length,mode,vocabularyIds:Object.freeze(selected),selections:Object.freeze(selections),mastery:mastery.summary(vocabulary,progress,now,scheduleResolver)});}
function status(plan){if(!plan||!plan.planned)return Object.freeze({ready:false,message:'All caught up'});const prefix=plan.mode==='accuracy'?'Accuracy focus':plan.mode==='maintenance'?'Maintenance':'Mastery focus';return Object.freeze({ready:true,message:prefix+' · '+plan.reviewTarget+' review · '+plan.newTarget+' new'});}
return Object.freeze({create,status});
});
