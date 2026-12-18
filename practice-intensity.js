(function(root,factory){
  const api=factory();

  if(typeof module==='object'&&module.exports){
    module.exports=api;
  }else{
    root.JapanesePracticeIntensity=api;
  }
})(
  typeof globalThis!=='undefined' ? globalThis : this,
  function(){
    'use strict';

    const levels=Object.freeze([
      'light',
      'standard',
      'reinforced'
    ]);

    const decisions=Object.freeze({
      declining:Object.freeze({
        level:'reinforced',
        reason:'declining-reinforcement'
      }),

      'stable-weak':Object.freeze({
        level:'reinforced',
        reason:'stable-weak-reinforcement'
      }),

      improving:Object.freeze({
        level:'light',
        reason:'improving-relief'
      }),

      'stable-strong':Object.freeze({
        level:'light',
        reason:'stable-strong-relief'
      }),

      insufficient:Object.freeze({
        level:'standard',
        reason:'insufficient-default'
      }),

      mixed:Object.freeze({
        level:'standard',
        reason:'mixed-default'
      })
    });

    const unknown=Object.freeze({
      level:'standard',
      reason:'unknown-default'
    });

    function decide(classification){
      return Object.prototype.hasOwnProperty.call(
        decisions,
        classification
      )
        ? decisions[classification]
        : unknown;
    }

    return Object.freeze({
      levels,
      decide
    });
  }
);
