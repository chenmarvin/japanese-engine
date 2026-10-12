(function(root,factory){
const api=factory(
  typeof module==='object'&&module.exports
    ?require('./adaptive-review-timing.js')
    :root.AdaptiveReviewTiming
);
if(typeof module==='object'&&module.exports)module.exports=api;
else root.JapaneseMasteryEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(timing){
const intervals=Object.freeze([0,1,3,7,14,30]);

function day(n){
  return Math.floor(Number(n||0)/86400000);
}

function intervalIndex(level,schedule){
  const decision=
    timing&&typeof timing.decide==='function'
      ?timing.decide(schedule)
      :null;

  const offset=
    decision&&Number.isInteger(decision.offset)
      ?decision.offset
      :0;

  return Math.max(
    0,
    Math.min(intervals.length-1,level+offset)
  );
}

function item(progress,id,now=0,schedule){
  const a=(
    progress&&Array.isArray(progress.attempts)
      ?progress.attempts
      :[]
  ).filter(x=>x.vocabularyId===id);

  if(!a.length){
    return Object.freeze({
      vocabularyId:id,
      state:'new',
      level:0,
      dueDay:day(now),
      attempts:0,
      correct:0
    });
  }

  let level=0,streak=0;

  for(const x of a){
    if(x.correct){
      streak++;
      level=Math.min(5,level+1);
    }else{
      streak=0;
      level=Math.max(0,level-2);
    }
  }

  const last=a[a.length-1];
  const base=
    Number.isFinite(last.day)
      ?last.day
      :day(now);

  const effectiveIndex=intervalIndex(level,schedule);
  const dueDay=base+intervals[effectiveIndex];
  const correct=a.filter(x=>x.correct).length;
  const state=
    level>=5
      ?'mastered'
      :level>=2
        ?'review'
        :'learning';

  return Object.freeze({
    vocabularyId:id,
    state,
    level,
    dueDay,
    attempts:a.length,
    correct,
    streak
  });
}

function scheduleFor(source,id){
  if(typeof source!=='function')
    return source;

  try{
    const evidence=source(id);

    if(typeof evidence==='string')
      return evidence;

    if(evidence&&typeof evidence==='object')
      return evidence.schedule;

    return null;
  }catch(_){
    return null;
  }
}

function items(vocabulary,progress,now=0,schedule){
  if(!Array.isArray(vocabulary))
    return Object.freeze([]);

  return Object.freeze(
    vocabulary.map(
      v=>item(
        progress,
        v.id,
        now,
        scheduleFor(schedule,v.id)
      )
    )
  );
}

function due(vocabulary,progress,now=0,schedule){
  const d=day(now);

  return items(
    vocabulary,
    progress,
    now,
    schedule
  )
    .filter(x=>x.state==='new'||x.dueDay<=d)
    .sort((a,b)=>{
      const order={
        learning:0,
        review:1,
        new:2,
        mastered:3
      };

      return (
        order[a.state]-order[b.state] ||
        a.dueDay-b.dueDay ||
        a.vocabularyId.localeCompare(b.vocabularyId)
      );
    });
}

function summary(vocabulary,progress,now=0,schedule){
  const d=day(now);

  const xs=items(
    vocabulary,
    progress,
    now,
    schedule
  );

  const states={
    new:0,
    learning:0,
    review:0,
    mastered:0
  };

  xs.forEach(x=>states[x.state]++);

  return Object.freeze({
    ...states,
    due:xs.filter(
      x=>x.state==='new'||x.dueDay<=d
    ).length,
    total:xs.length
  });
}

function movement(
  vocabulary,
  beforeProgress,
  afterProgress,
  ids,
  now=0
){
  if(!Array.isArray(vocabulary))
    throw new Error('vocabulary required');

  if(!Array.isArray(ids))
    throw new Error('vocabulary ids required');

  const known=new Set(vocabulary.map(v=>v.id));
  const unique=[...new Set(ids)];
  const transitions={};
  let changed=0;

  for(const id of unique){
    if(!known.has(id))
      throw new Error('unknown vocabulary '+id);

    const before=item(beforeProgress,id,now).state;
    const after=item(afterProgress,id,now).state;

    if(before===after)continue;

    changed++;

    const key=before+'>'+after;
    transitions[key]=(transitions[key]||0)+1;
  }

  return Object.freeze({
    changed,
    unchanged:unique.length-changed,
    total:unique.length,
    transitions:Object.freeze(transitions)
  });
}

return Object.freeze({
  intervals,
  item,items,
  due,
  summary,
  movement
});
});
