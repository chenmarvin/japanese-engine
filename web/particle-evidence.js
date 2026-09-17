(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.JapaneseParticleEvidence=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  function normalize(japanese){return typeof japanese==='string'?japanese.trim().replace(/[。！？!?]$/,''):'';}
  function freezeEvidence(particle,role,matched){return Object.freeze({particle,role,matched});}
  function clauses(s){return s.split(/[。！？!?]+/).map(x=>x.trim()).filter(Boolean);}
  const controlledMeans=['電車','自転車','飛行機','バス','地下鉄'];
  function analyze(japanese){
    const s=normalize(japanese);if(!s)return Object.freeze([]);
    const out=[];const add=(particle,role,matched)=>{if(!out.some(x=>x.particle===particle&&x.role===role&&x.matched===matched))out.push(freezeEvidence(particle,role,matched));};
    for(const segment of clauses(s)){
      // Controlled N5 evidence: known transport nouns are means; other verified XでV evidence remains action location.
      // This is deliberately corpus-controlled rather than a claim of general-purpose Japanese tokenization.
      const de=segment.match(/([^、。「」！？!?]+)で(?!も|す$)(?=[^。！？!?]*(?:ます|ません|ました|ませんでした|ています|っていません|る|う|く|ぐ|す|つ|ぬ|ぶ|む)$)/);
      if(de){
        const before=de[1];
        const means=controlledMeans.find(noun=>before.endsWith(noun));
        add('で',means?'means-instrument':'action-location',de[0]);
      }
      const quote=segment.match(/」と(?=言(?:います|う)$)/);if(quote)add('と','quotation',quote[0]);
      const masked=segment.replace(/「[^」]*」と(?=言(?:います|う)$)/g,'').replace(/とても/g,'').replace(/ありがとうございます/g,'');
      const companion=masked.match(/([^、。「」！？!?]+)と(?=[^。！？!?]*(?:ます|ません|ました|ませんでした|る|う|く|ぐ|す|つ|ぬ|ぶ|む)$)/);
      if(companion)add('と','companion',companion[0]);
    }
    return Object.freeze(out);
  }
  function hasRole(japanese,particle,role){return analyze(japanese).some(x=>x.particle===particle&&x.role===role);}
  return Object.freeze({analyze,hasRole});
});
