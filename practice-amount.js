(function(root,factory){
  const api=factory();

  if(typeof module==='object'&&module.exports){
    module.exports=api;
  }else{
    root.JapanesePracticeAmount=api;
  }
})(
  typeof globalThis!=='undefined' ? globalThis : this,
  function(){
    'use strict';

    /*
     * Practice amount means exercise opportunities for one already-selected
     * vocabulary item.
     *
     * It does NOT:
     * - select vocabulary
     * - select practice mode
     * - alter applicability
     * - alter coverage
     * - alter trend classification
     * - duplicate planned vocabulary items
     */

    const amounts=Object.freeze({
      light:1,
      standard:2,
      reinforced:3
    });

    /*
     * Legacy restored v0.75 sessions receive
     * standard / unknown-default in v0.80.
     *
     * They must preserve the historical one-opportunity execution behavior
     * rather than silently acquiring additional practice load.
     */
    function opportunities(intensity,reason=null){
      if(reason==='unknown-default'){
        return 1;
      }

      return Object.prototype.hasOwnProperty.call(
        amounts,
        intensity
      )
        ? amounts[intensity]
        : 1;
    }

    return Object.freeze({
      amounts,
      opportunities
    });
  }
);
