(function(root,factory){
  const api=factory();

  if(
    typeof module==='object' &&
    module.exports
  ){
    module.exports=api;
  }

  if(root){
    root.AdaptiveReviewTiming=api;
  }
})(
  typeof globalThis!=='undefined'
    ? globalThis
    : this,
  function(){
    'use strict';

    const schedules=Object.freeze([
      'soon',
      'normal',
      'later'
    ]);

    const decisions=Object.freeze({
      soon:Object.freeze({
        schedule:'soon',
        offset:-1,
        reason:'soon-one-level-earlier'
      }),

      normal:Object.freeze({
        schedule:'normal',
        offset:0,
        reason:'normal-unchanged'
      }),

      later:Object.freeze({
        schedule:'later',
        offset:1,
        reason:'later-one-level-later'
      })
    });

    const fallback=Object.freeze({
      schedule:null,
      offset:0,
      reason:'invalid-unchanged'
    });

    function decide(schedule){
      if(
        typeof schedule!=='string' ||
        !Object.prototype.hasOwnProperty.call(
          decisions,
          schedule
        )
      ){
        return fallback;
      }

      return decisions[schedule];
    }

    return Object.freeze({
      schedules,
      decide
    });
  }
);
