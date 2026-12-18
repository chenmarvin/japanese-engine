(function(root,factory){
  const api=factory();

  if(typeof module==='object'&&module.exports){
    module.exports=api;
  }else{
    root.JapanesePracticeScheduling=api;
  }
})(
  typeof globalThis!=='undefined'?globalThis:this,
  function(){
    'use strict';

    const levels=Object.freeze([
      'soon',
      'normal',
      'later'
    ]);

    const trends=new Set([
      'declining',
      'stable-weak',
      'improving',
      'stable-strong',
      'insufficient',
      'mixed'
    ]);

    const intensities=new Set([
      'light',
      'standard',
      'reinforced'
    ]);

    const mapping=Object.freeze({
      declining:Object.freeze({
        level:'soon',
        reason:'declining-review'
      }),
      'stable-weak':Object.freeze({
        level:'soon',
        reason:'stable-weak-review'
      }),
      improving:Object.freeze({
        level:'later',
        reason:'improving-spacing'
      }),
      'stable-strong':Object.freeze({
        level:'later',
        reason:'stable-strong-spacing'
      }),
      insufficient:Object.freeze({
        level:'normal',
        reason:'insufficient-default'
      }),
      mixed:Object.freeze({
        level:'normal',
        reason:'mixed-default'
      })
    });

    function fallback(){
      return Object.freeze({
        level:'normal',
        reason:'unknown-default',
        trend:null,
        intensity:null
      });
    }

    function decide(evidence){
      if(
        !evidence ||
        typeof evidence!=='object' ||
        !trends.has(evidence.trend) ||
        !intensities.has(evidence.intensity)
      ){
        return fallback();
      }

      const policy=mapping[evidence.trend];

      return Object.freeze({
        level:policy.level,
        reason:policy.reason,
        trend:evidence.trend,
        intensity:evidence.intensity
      });
    }

    return Object.freeze({
      levels,
      decide
    });
  }
);
