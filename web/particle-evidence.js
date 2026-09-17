(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.JapaneseParticleEvidence=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  function normalize(japanese){return typeof japanese==='string'?japanese.trim().replace(/[。！？!?]$/,''):'';}
  function freezeEvidence(particle,role,matched){return Object.freeze({particle,role,matched});}
  function analyze(japanese){
    const s=normalize(japanese);if(!s)return Object.freeze([]);
    const out=[];const add=(particle,role,matched)=>{if(!out.some(x=>x.particle===particle&&x.role===role&&x.matched===matched))out.push(freezeEvidence(particle,role,matched));};
    // Controlled v0.6 evidence only. These rules distinguish known structural uses from lexical/discourse lookalikes.
    // で: action location/means before a verbal predicate; exclude discourse でも.
    const de=s.match(/([^、。「」！？!?]+)で(?!も)(?=[^。！？!?]*(?:ます|ません|ました|ませんでした|ています|っていません|る|う|く|ぐ|す|つ|ぬ|ぶ|む)$)/);
    if(de)add('で','action-location-or-means',de[0]);
    // と: quotation before 言う is not companion; lexical とても and words such as ありがとうございます are not particle evidence.
    const quote=s.match(/」と(?=言(?:います|う)$)/);if(quote)add('と','quotation',quote[0]);
    const masked=s.replace(/「[^」]*」と(?=言(?:います|う)$)/g,'').replace(/とても/g,'').replace(/ありがとうございます/g,'');
    const companion=masked.match(/([^、。「」！？!?]+)と(?=[^。！？!?]*(?:ます|ません|ました|ませんでした|る|う|く|ぐ|す|つ|ぬ|ぶ|む)$)/);
    if(companion)add('と','companion',companion[0]);
    return Object.freeze(out);
  }
  function hasRole(japanese,particle,role){return analyze(japanese).some(x=>x.particle===particle&&x.role===role);}
  return Object.freeze({analyze,hasRole});
});
