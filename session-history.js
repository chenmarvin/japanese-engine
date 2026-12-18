(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.JapaneseSessionHistory=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
function empty(){return Object.freeze({sessions:Object.freeze([])});}
function record(state,summary,day){if(!summary||!summary.complete)throw new Error('completed session summary required');const sessions=state&&Array.isArray(state.sessions)?state.sessions:[],validScheduling=Array.isArray(summary.scheduling)&&summary.scheduling.every(x=>x&&typeof x.vocabularyId==='string'&&['soon','normal','later'].includes(x.schedule)&&typeof x.scheduleReason==='string'&&x.scheduleReason.length>0),scheduling=validScheduling?Object.freeze(summary.scheduling.map(x=>Object.freeze({vocabularyId:x.vocabularyId,schedule:x.schedule,scheduleReason:x.scheduleReason}))):null;const entry=Object.freeze({sequence:sessions.length+1,day:Number.isFinite(day)?day:null,planMode:summary.planMode||null,size:summary.size,completed:summary.completed,correct:summary.correct,accuracy:summary.accuracy,completedIds:Object.freeze([...(summary.completedIds||[])]),scheduling});return Object.freeze({sessions:Object.freeze([...sessions,entry])});}
function summary(state){const sessions=state&&Array.isArray(state.sessions)?state.sessions:[],completed=sessions.length,items=sessions.reduce((n,x)=>n+x.completed,0),correct=sessions.reduce((n,x)=>n+x.correct,0);return Object.freeze({sessions:completed,items,correct,accuracy:items?correct/items:0,last:completed?sessions[completed-1]:null});}
function recent(state,limit=3){const sessions=state&&Array.isArray(state.sessions)?state.sessions:[],n=Math.max(1,Number(limit)||3),xs=sessions.slice(-n),items=xs.reduce((a,x)=>a+x.completed,0),correct=xs.reduce((a,x)=>a+x.correct,0);return Object.freeze({sessions:xs.length,items,correct,accuracy:items?correct/items:0,entries:Object.freeze([...xs])});}
function momentum(state,limit=3){const r=recent(state,limit);if(!r.sessions)return Object.freeze({level:'none',accuracy:0,sessions:0,newLimitFactor:1});const level=r.accuracy<.6?'struggling':r.accuracy<.8?'steady':'strong',factor=level==='struggling'?.4:level==='steady'?.7:1;return Object.freeze({level,accuracy:r.accuracy,sessions:r.sessions,newLimitFactor:factor});}
function feedback(state,limit=3){const sessions=state&&Array.isArray(state.sessions)?state.sessions:[],current=sessions.length?sessions[sessions.length-1]:null,previous=sessions.length>1?sessions[sessions.length-2]:null,m=momentum(state,limit);if(!current)return Object.freeze({direction:'none',accuracy:0,previousAccuracy:null,delta:null,momentum:m});if(!previous)return Object.freeze({direction:'first',accuracy:current.accuracy,previousAccuracy:null,delta:null,momentum:m});const delta=current.accuracy-previous.accuracy,direction=delta>0?'improved':delta<0?'declined':'steady';return Object.freeze({direction,accuracy:current.accuracy,previousAccuracy:previous.accuracy,delta,momentum:m});}
function latestScheduling(state,vocabularyId){
if(
  !state||
  !Array.isArray(state.sessions)||
  typeof vocabularyId!=='string'||
  !vocabularyId
)return null;

for(let i=state.sessions.length-1;i>=0;i--){
  const session=state.sessions[i];

  if(
    !session||
    !Array.isArray(session.completedIds)||
    !session.completedIds.includes(vocabularyId)
  )continue;

  if(!Array.isArray(session.scheduling))
    return null;

  const evidence=session.scheduling.find(
    x=>x&&x.vocabularyId===vocabularyId
  );

  if(!evidence)
    return null;

  return Object.freeze({
    vocabularyId:evidence.vocabularyId,
    schedule:evidence.schedule,
    scheduleReason:evidence.scheduleReason
  });
}

return null;
}

return Object.freeze({empty,record,summary,recent,momentum,feedback,latestScheduling});
});
