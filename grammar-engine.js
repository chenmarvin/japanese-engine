(function(root,factory){
  const api=factory(
    typeof module==='object'&&module.exports?require('./grammar-patterns.js'):root.JapaneseGrammarPatterns,
    typeof module==='object'&&module.exports?require('./conjugation-engine.js'):root.JapaneseConjugationEngine,
    typeof module==='object'&&module.exports?require('./adjective-engine.js'):root.JapaneseAdjectiveEngine,
    typeof module==='object'&&module.exports?require('./data/v280-noun-patterns-browser.js'):root.JapaneseV280NounPatterns,
    typeof module==='object'&&module.exports?require('./data/v290-noun-patterns-browser.js'):root.JapaneseV290NounPatterns,
    typeof module==='object'&&module.exports?require('./data/v300-clause-patterns-browser.js'):root.JapaneseV300ClausePatterns,
    typeof module==='object'&&module.exports?require('./data/v310-generators-browser.js'):root.JapaneseV310Generators,
    typeof module==='object'&&module.exports?require('./data/v320-generators-browser.js'):root.JapaneseV320Generators,
    typeof module==='object'&&module.exports?require('./data/v330-generators-browser.js'):root.JapaneseV330Generators
  );
  if(typeof module==='object'&&module.exports) module.exports=api;
  root.JapaneseGrammarEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(patternRegistry,conjugationEngine,adjectiveEngine,v280Tables,v290Tables,v300Tables,v310Tables,v320Tables,v330Tables){
  if(!patternRegistry||!conjugationEngine) throw new Error('Grammar Engine requires grammar patterns and Conjugation Engine');
  const VERB_POS=new Set(['V1','V2','V3']);
  const GENERATIVE_IDS=new Set(['GP000001','GP000002','GP000003','GP000004','GP000005','GP000006']);
  // v1.80 F8-004: six more generative patterns, chosen by Master example usage (owner decision OD-2). They take
  // controlled verb, adjective or noun inputs. applyAll keeps the original six unless asked (Practice allocation).
  const V180_IDS=new Set(['GP000014','GP000021','GP000024','GP000025','GP000035','GP000036']);
  function adjForm(v,key){if(!adjectiveEngine)throw new Error('Adjective Engine required');const f=adjectiveEngine.generate(v).find(x=>x.key===key);if(!f)throw new Error('Required adjective form unavailable: '+key);return f;}
  function cat(a,b){return a==null?null:a+b;}
  function applyV180(v,p,polite){
    const isVerb=VERB_POS.has(v.pos),isI=v.pos==='A-i',isNa=v.pos==='A-na',isN=v.pos==='N';
    if(!isVerb&&!isI&&!isNa&&!isN)throw new Error('Pattern requires a verb, adjective or noun: '+p.id);
    const r=v.kana||null,w=v.japanese;let f;
    const out=(inputId,inS,inR,surf,read,variant)=>generated(v,p,inputId,inS,inR,surf,read,variant);
    switch(p.id){
      case 'GP000014':
        if(!isVerb)throw new Error('〜ないでください requires a verb');
        f=formById(v,'CF003');if(!f.surface.endsWith('ない'))throw new Error('CF003 must end in ない');
        return out('CF003',f.surface,f.reading,f.surface+'でください',cat(f.reading,'でください'));
      case 'GP000036':
        if(isVerb){f=formById(v,'CF009');return out('CF009',f.surface,f.reading,f.surface,f.reading,'connective');}
        if(isI||isNa){f=adjForm(v,'teForm');return out(f.formDefinitionId,f.surface,f.reading,f.surface,f.reading,'connective');}
        return out(null,w,r,w+'で',cat(r,'で'),'connective');
      case 'GP000024':
        if(isVerb){f=polite?formById(v,'CF002'):formById(v,'CF001');return out(f.id,f.surface,f.reading,f.surface+'ので',cat(f.reading,'ので'),polite?'polite':'plain');}
        if(isI){f=adjForm(v,polite?'politePresentAffirmative':'plainPresentAffirmative');return out(f.formDefinitionId,f.surface,f.reading,f.surface+'ので',cat(f.reading,'ので'),polite?'polite':'plain');}
        return out(null,w,r,w+(polite?'ですので':'なので'),cat(r,polite?'ですので':'なので'),polite?'polite':'plain');
      case 'GP000035':
        if(isVerb){f=polite?formById(v,'CF002'):formById(v,'CF001');return out(f.id,f.surface,f.reading,f.surface+'が',cat(f.reading,'が'),polite?'polite':'plain');}
        if(isI||isNa){f=adjForm(v,polite?'politePresentAffirmative':'plainPresentAffirmative');return out(f.formDefinitionId,f.surface,f.reading,f.surface+'が',cat(f.reading,'が'),polite?'polite':'plain');}
        return out(null,w,r,w+(polite?'ですが':'だが'),cat(r,polite?'ですが':'だが'),polite?'polite':'plain');
      case 'GP000025':
        if(isVerb){f=formById(v,'CF001');return out('CF001',f.surface,f.reading,f.surface+'とき',cat(f.reading,'とき'));}
        if(isI||isNa){if(isNa&&NO_NA_TOKI.includes(v.japanese))throw new Error('～とき is not drilled for '+v.japanese+': before a noun it usually takes の, not な');
          f=adjForm(v,'attributive');return out(f.formDefinitionId,f.surface,f.reading,f.surface+'とき',cat(f.reading,'とき'));}
        return out(null,w,r,w+'のとき',cat(r,'のとき'));
      case 'GP000021':{
        if(isVerb)throw new Error('〜になる／〜くなる takes a noun or adjective (verbs use 〜ようになる)');
        const end=polite?'なります':'なる';
        if(isI||isNa){f=adjForm(v,'adverbial');return out(f.formDefinitionId,f.surface,f.reading,f.surface+end,cat(f.reading,end),polite?'polite':'plain');}
        return out(null,w,r,w+'に'+end,cat(r,'に'+end),polite?'polite':'plain');}
    }
    throw new Error('Unsupported v1.80 pattern '+p.id);
  }
  // v2.10 F21-002: N3 (provisional) patterns GP000037–GP000048 (owner selection 2026-12-07). Generative ones consume
  // controlled CF/AF output only; GP000041–043 are detection-only. ために, ようにする and the passive need the owner-confirmed
  // verb-limit table (web/data/v210-verb-limits.js effective(), passed as options.limits): without it they are closed.
  const V210_IDS=new Set(['GP000037','GP000038','GP000039','GP000040','GP000044','GP000045','GP000046','GP000047','GP000048']);
  const V210_DETECTION_ONLY=new Set(['GP000041','GP000042','GP000043']);
  const V210_LIMITED={GP000037:'tameNi',GP000038:'passive',GP000045:'youNiSuru'};
  // v2.10 F21-004: the variants Practice and Planned Sessions rotate through (null = the pattern's default input form).
  const V210_VARIANTS=Object.freeze(Object.fromEntries(Object.entries({GP000037:[null],GP000038:[null],GP000039:[null,'negative'],GP000040:[null],
   GP000044:[null],GP000045:[null,'negative'],GP000046:[null,'negative'],GP000047:[null],GP000048:['potential',null,'negative']}).map(([k,v])=>[k,Object.freeze(v)])));
  // そうだ (appearance) is not generated for these adjectives: かわいそう is a different word (pitiful); colour adjectives
  // are judged by sight, so 〜そう is unnatural. Flagged for the owner on the grammar review sheet.
  const SOU_SKIP=new Set(['かわいい','可愛い','赤い','青い','白い','黒い','黄色い','茶色い']);
  const POLITE_END=[['しまう','しまいます'],['おく','おきます'],['ある','あります'],['する','します'],['なる','なります'],['そうだ','そうです']];
  function politeOf(x){if(x==null)return null;for(const [a,b] of POLITE_END)if(x.endsWith(a))return x.slice(0,-a.length)+b;throw new Error('No polite ending for '+x);}
  const V210_LIMITS_LAST='V003750',laterVerb=v=>/^V\d{6}$/.test(v.id||'')&&v.id>V210_LIMITS_LAST;
  function v210Limit(v,p,key,options){
    const t=options&&options.limits;
    if(!t)throw new Error(p.id+' is closed until the owner confirms the verb limits (V210-VERB-LIMITS-SHEET)');
    // Only ALLOW generates; EXCLUDE and CONTEXT (owner-reviewed examples only) do not.
    const row=t[v.id];
    // Owner instruction (V230-GRAMMAR-SHEET-003, 2026-12-11): verbs added after the v2.10 review (V003751+) are not assumed
    // eligible; they need a row from the v2.30 targeted review (V230-VERB-LIMITS-SHEET, merged into the limits table).
    if(!row&&laterVerb(v))throw new Error(p.id+' is not generated for '+v.japanese+' (no owner verb-limit review yet)');
    if(row&&row[key]!=='ALLOW')throw new Error(p.id+' is not generated for '+v.japanese+' (owner-confirmed verb limit)');
  }
  function applyV210(v,p,options){
    const polite=!!(options&&options.polite),variant=(options&&options.variant)||null;
    const isVerb=VERB_POS.has(v.pos),isI=v.pos==='A-i',isNa=v.pos==='A-na';
    const end=(x)=>polite?politeOf(x):x;
    const out=(inputId,inS,inR,surf,read,vr)=>generated(v,p,inputId,inS,inR,surf,read,(vr||'default')+(polite?'-polite':''));
    const tail=(f,id,suffix,vr)=>out(id,f.surface,f.reading,end(f.surface+suffix),f.reading==null?null:end(f.reading+suffix),vr);
    if(p.id==='GP000047'){
      if(isVerb){const st=masuStem(v),rs=masuStemReading(v);return out('CF002',st,rs,end(st+'そうだ'),rs==null?null:end(rs+'そうだ'),'verb');}
      if(!isI&&!isNa)throw new Error('〜そうだ (appearance) takes a verb or adjective');
      if(SOU_SKIP.has(v.japanese))throw new Error('〜そうだ (appearance) is not generated for '+v.japanese);
      const f=adjForm(v,'adverbial'),cut=isI?'く':'に';
      if(!f.surface.endsWith(cut))throw new Error('Unexpected adverbial form '+f.surface);
      // いい／よい → よさそう (and かっこいい → かっこよさそう): the stem よ takes さ.
      const ext=isI&&/(いい|よい)$/.test(v.japanese)?'さ':'';
      const st=f.surface.slice(0,-1)+ext,rs=f.reading==null?null:f.reading.slice(0,-1)+ext;
      return out(f.formDefinitionId,f.surface,f.reading,end(st+'そうだ'),rs==null?null:end(rs+'そうだ'),isI?'i-adjective':'na-adjective');
    }
    if(!isVerb)throw new Error(p.id+' requires a verb');
    const neg=variant==='negative';
    if(V210_LIMITED[p.id])v210Limit(v,p,p.id==='GP000045'&&neg?'youNiSuruNegative':V210_LIMITED[p.id],options);
    const dict=()=>formById(v,'CF001'),nai=()=>{const f=formById(v,'CF003');if(!f.surface.endsWith('ない'))throw new Error('CF003 must end in ない');return f;};
    switch(p.id){
      case 'GP000037':if(neg)throw new Error('〜ために (purpose) takes the dictionary form');return out('CF001',dict().surface,dict().reading,dict().surface+'ために',cat(dict().reading,'ために'),'verb');
      case 'GP000038':{const f=formById(v,'CF011');if(!f.surface.endsWith('れる'))throw new Error('CF011 must end in れる');
        const ps=polite?f.surface.slice(0,-1)+'ます':f.surface,pr=f.reading==null?null:(polite?f.reading.slice(0,-1)+'ます':f.reading);
        return out('CF011',f.surface,f.reading,ps,pr,'passive');}
      case 'GP000039':return neg?tail(nai(),'CF003','ことがある','negative'):tail(dict(),'CF001','ことがある','affirmative');
      case 'GP000040':{const f=formById(v,'CF009');return tail(f,'CF009','しまう');}
      case 'GP000044':{const f=formById(v,'CF009');return tail(f,'CF009','おく');}
      case 'GP000045':return neg?tail(nai(),'CF003','ようにする','negative'):tail(dict(),'CF001','ようにする','affirmative');
      case 'GP000046':return neg?tail(nai(),'CF003','ことになる','negative'):tail(dict(),'CF001','ことになる','affirmative');
      case 'GP000048':
        if(neg)return tail(nai(),'CF003','ようになる','negative');
        if(variant==='potential'){const f=formById(v,'CF010');if(f.applicability==='restricted')throw new Error('Potential form is restricted for '+v.japanese);return tail(f,'CF010','ようになる','potential');}
        return tail(dict(),'CF001','ようになる','affirmative');
    }
    throw new Error('Unsupported v2.10 pattern '+p.id);
  }
  // v2.20 F22-006 (OD-5): the ten N5/N4 patterns that can be built from controlled conjugation and adjective forms.
  // The other fourteen patterns explained in v2.20 (adverb + negative frames, connectors, clause patterns) stay
  // detection-only. Variants as in v2.10 (null = the pattern's default input form).
  const V220_IDS=new Set(['GP000011','GP000015','GP000016','GP000017','GP000022','GP000023','GP000026','GP000029','GP000030','GP000031']);
  const V220_VARIANTS=Object.freeze(Object.fromEntries(Object.entries({GP000011:[null],GP000015:[null,'negative'],GP000016:[null],GP000017:[null],
   GP000022:[null],GP000023:[null],GP000026:[null],GP000029:[null,'negative'],GP000030:[null],GP000031:[null]}).map(([k,v])=>[k,Object.freeze(v)])));
  // つもり, てみる and ことにする need a deliberate action: they use the owner-confirmed ようにする verb limits
  // (V210-VERB-LIMITS-SHEET-001; ようにしない for the negative variants). Claude's decision, put to the owner as a
  // generation decision on a V220 grammar sheet.
  const V220_VOLITIONAL={GP000015:true,GP000016:true,GP000029:true};
  // Owner correction (V220-GRAMMAR-SHEET-002, GP000015-volitionalLimits): the ようにする limits are only a first, conservative
  // filter. Intention, decision and trial require a contextually controllable or adoptable action or state for the intended
  // sense. NONCONTROL holds the default context-free exclusions (non-volitional, context-sensitive or otherwise unsuitable
  // for the available templates; several are controllable in some senses), approved on V220-GRAMMAR-CONFIRM-SHEET-002
  // (2026-12-10). A negative variant needs both the ようにする and the ようにしない limit to allow the verb: a deliberately
  // stricter v2.20 filter, not a grammatical requirement. Exclusions are generation safeguards, not grammatical prohibitions.
  const NONCONTROL=new Set(['分かる','できる','いる','思う','知る','死ぬ','始まる','終わる','忘れる','止まる','遅れる','変わる','聞こえる','見える',
   '心配する','承知する','滑る','ぬれる','びっくりする','負ける','間違える','間に合う','喜ぶ','ぶつかる','落とす','なくす','憧れる','安らぐ','悔やむ',
   '懐かしむ','恐れる','群れる','経る','しくじる','哀れむ','感じる','察する','落ち着く','広がる','捕まる','悲しむ','嫌う','通じる','含む','苦しむ','焦る',
   '勝る','合う','望む','嫌がる','愛する','怒る','泣く','構う','傷める','汚す','意気込む','ひっくり返る','めぐり合う','引き起こす','はみ出す','行き過ぎる','詰まらせる']);
  // Harmful acts are not put in intention, decision or trial items (殺すつもりです).
  const HARMFUL=new Set(['殺す','盗む','殴る','襲う','奪う','虐げる','いじめる','裏切る']);
  // ～てみる also needs an action one can try out and see.
  const TRIAL_SKIP=new Set(['退院する','諦める','遠慮する','別れる']);
  // Generation decisions (also put to the owner): stative verbs, where the pattern makes an unnatural practice item
  // (あってから, あった後で, あってくれる, あり始める), are not generated for Vた後で, ～てくれる, ～てから or ～始める;
  // ～ば, ～たら and ～ても stay open (あれば, あったら, あっても). Honorific and humble verbs are not generated for
  // ～てくれる, whose respectful form is ～てくださる.
  // Owner correction (GP000030-stativeSkip): pattern-specific default exclusions where a context-free item would be
  // unnatural, not a claim that the verbs are incompatible (理由が分かってから, 意味が分かり始める are natural in context);
  // a combination is whitelisted only with a validated, sense-appropriate template, which v2.20 does not have.
  const STATIVE_SKIP=new Set(['ある','いる','要る','できる','分かる','違う','異なる','関する','対する','属する','反する']);
  // v3.00 owner note (V300-REVIEW-SHEET, 2026-12-18): drills must not force 色とりどりな; before a noun 色とりどりの is the
  // usual form, so ～とき (GP000025) is not generated for it. Earlier の-preferring words keep their v1.80 behaviour.
  const NO_NA_TOKI=Object.freeze(['色とりどり']);
  const STATIVE_SKIP_BY_PATTERN=Object.freeze({GP000011:STATIVE_SKIP,GP000017:STATIVE_SKIP,GP000026:STATIVE_SKIP,GP000030:STATIVE_SKIP});
  const KEIGO_SKIP=new Set(['いただく','いらっしゃる','伺う','おいでになる','おっしゃる','くださる','差し上げる','参る','召し上がる','申し上げる','申す','致す','拝見する','なさる','承る']); // v2.60 F26-001 (AC-F26-001-02): なさる and 承る, added in v2.50, join the list.
  function applyV220(v,p,options){
    const variant=(options&&options.variant)||null,neg=variant==='negative';
    const isVerb=VERB_POS.has(v.pos),isI=v.pos==='A-i',isNa=v.pos==='A-na';
    if(variant&&!(V220_VARIANTS[p.id]||[]).includes(variant))throw new Error('Unsupported variant '+variant+' for '+p.id);
    const out=(inputId,inS,inR,surf,read,vr)=>generated(v,p,inputId,inS,inR,surf,read,vr||'default');
    const tail=(f,id,suffix,rsuffix,vr)=>out(id,f.surface,f.reading,f.surface+suffix,f.reading==null?null:f.reading+(rsuffix==null?suffix:rsuffix),vr);
    const adjTail=(key,suffix,vr)=>{const f=adjForm(v,key);return out(f.formDefinitionId,f.surface,f.reading,f.surface+suffix,f.reading==null?null:f.reading+suffix,vr);};
    // Adjectives: ～たら and ～ても take い- and な-adjectives; ～ば takes い-adjectives (～ければ). Other patterns need a verb.
    if(!isVerb){
     if(p.id==='GP000023'&&(isI||isNa))return adjTail('plainPastAffirmative','ら',isI?'i-adjective':'na-adjective');
     if(p.id==='GP000031'&&(isI||isNa))return adjTail('teForm','も',isI?'i-adjective':'na-adjective');
     if(p.id==='GP000022'&&isI){const f=adjForm(v,'conditional');if(!f.surface.endsWith('ければ'))throw new Error('Unexpected conditional form '+f.surface);return out(f.formDefinitionId,f.surface,f.reading,f.surface,f.reading,'i-adjective');}
     throw new Error(p.id+' requires a verb');
    }
    if(V220_VOLITIONAL[p.id]){
     v210Limit(v,p,'youNiSuru',options);if(neg)v210Limit(v,p,'youNiSuruNegative',options);
     if(laterVerb(v))v210Limit(v,p,'deliberate',options);
     if(NONCONTROL.has(v.japanese))throw new Error(p.id+': default context-free exclusion; not generated for '+v.japanese);
     if(HARMFUL.has(v.japanese))throw new Error(p.id+' is not generated for the harmful act '+v.japanese);
     if(p.id==='GP000016'&&TRIAL_SKIP.has(v.japanese))throw new Error('～てみる needs an action one can try; not generated for '+v.japanese);
    }
    if(STATIVE_SKIP_BY_PATTERN[p.id]&&STATIVE_SKIP_BY_PATTERN[p.id].has(v.japanese))throw new Error(p.id+' is not generated for the stative verb '+v.japanese);
    if(p.id==='GP000017'&&KEIGO_SKIP.has(v.japanese))throw new Error('～てくれる is not generated for the honorific or humble verb '+v.japanese);
    const dict=()=>formById(v,'CF001'),nai=()=>{const f=formById(v,'CF003');if(!f.surface.endsWith('ない'))throw new Error('CF003 must end in ない');return f;};
    switch(p.id){
      case 'GP000011':return tail(formById(v,'CF005'),'CF005','後で','あとで');
      case 'GP000015':return neg?tail(nai(),'CF003','つもりです',null,'negative'):tail(dict(),'CF001','つもりです',null,'affirmative');
      case 'GP000016':{const polite=!(options&&options.polite===false);return tail(formById(v,'CF009'),'CF009',polite?'みます':'みる',null,polite?'polite':'plain');}
      case 'GP000017':{const polite=!!(options&&options.polite);return tail(formById(v,'CF009'),'CF009',polite?'くれます':'くれる',null,polite?'polite':'plain');}
      case 'GP000022':{const f=formById(v,'CF016');return out('CF016',f.surface,f.reading,f.surface,f.reading,'verb');}
      case 'GP000023':return tail(formById(v,'CF005'),'CF005','ら',null,'verb');
      case 'GP000026':return tail(formById(v,'CF009'),'CF009','から');
      case 'GP000029':return neg?tail(nai(),'CF003','ことにする',null,'negative'):tail(dict(),'CF001','ことにする',null,'affirmative');
      case 'GP000030':{const st=masuStem(v),rs=masuStemReading(v);return out('CF002',st,rs,st+'始める',rs==null?null:rs+'はじめる');}
      case 'GP000031':return tail(formById(v,'CF009'),'CF009','も',null,'verb');
    }
    throw new Error('Unsupported v2.20 pattern '+p.id);
  }
  // v2.30 F23-003 (OD-3 b): five of the 20 v2.30 N3 patterns are generated from controlled conjugation forms; the other 15
  // (and ～はずだ, ～ば～ほど, which need a meaning check Master cannot supply) stay detection-only. Nothing here reaches
  // Practice or Planned Sessions until the owner accepts the generation decisions on V230-GRAMMAR-SHEET-003; they are
  // generation safeguards (context-free defaults), not grammatical prohibitions.
  const V230_IDS=new Set(['GP000049','GP000052','GP000061','GP000063','GP000064']);
  const V230_VARIANTS=Object.freeze(Object.fromEntries(Object.entries({GP000049:[null],GP000052:[null],GP000061:[null],GP000063:[null,'negative'],
   GP000064:[null,'progressive','completed']}).map(([k,v])=>[k,Object.freeze(v)])));
  // ～ているところだ needs an action that takes time: with these change-of-state verbs ～ている means the resulting state
  // (着いている "has arrived"), so ～ているところだ would be unnatural as a context-free item.
  const V230_INSTANT=new Set(['着く','届く','到着する','出発する','死ぬ','結婚する','離婚する','卒業する','入学する','入院する','退院する','入る','出る',
   '決める','決まる','見つける','見つかる','落ちる','消える','始まる','終わる','止まる','忘れる','知る','気付く','やめる','止める','乗る','降りる',
   '行く','来る','帰る','戻る','出かける','着る','座る','立つ']);
  function applyV230(v,p,options){
    const variant=(options&&options.variant)||null,polite=!(options&&options.polite===false);
    if(variant&&!(V230_VARIANTS[p.id]||[]).includes(variant))throw new Error('Unsupported variant '+variant+' for '+p.id);
    if(!VERB_POS.has(v.pos))throw new Error(p.id+' requires a verb');
    const out=(inputId,inS,inR,surf,read,vr)=>generated(v,p,inputId,inS,inR,surf,read,(vr||'default')+(p.id==='GP000052'||p.id==='GP000049'?'':polite?'-polite':'-plain'));
    const tail=(f,id,suffix,vr)=>out(id,f.surface,f.reading,f.surface+suffix,f.reading==null?null:f.reading+suffix,vr);
    const da=polite?'です':'',cop=polite?'です':'だ';
    // A request for permission and a stage of a deliberate action use the owner-confirmed ようにする limits as a first
    // filter, then the v2.20 default context-free exclusions (owner rule, V220-GRAMMAR-SHEET-002).
    // Verbs added in v2.20 need their v2.30 review row (deliberate flag) as well.
    const deliberate=()=>{v210Limit(v,p,'youNiSuru',options);if(v.id>V210_LIMITS_LAST)v210Limit(v,p,'deliberate',options);
     if(NONCONTROL.has(v.japanese))throw new Error(p.id+': default context-free exclusion; not generated for '+v.japanese);};
    // Harmful acts are not put in request, wish or stage items; ～ずに (殺さずに "without killing") is not such an item.
    if(p.id!=='GP000052'&&HARMFUL.has(v.japanese))throw new Error(p.id+' is not generated for the harmful act '+v.japanese);
    switch(p.id){
      case 'GP000049':{deliberate();if(laterVerb(v))v210Limit(v,p,'causativeRequest',options);if(KEIGO_SKIP.has(v.japanese))throw new Error('使役Vてください is not generated for the honorific or humble verb '+v.japanese);
        const f=formById(v,'CF012');if(f.applicability==='restricted')throw new Error('Causative form is restricted for '+v.japanese);
        if(!f.surface.endsWith('せる')||(f.reading!=null&&!f.reading.endsWith('せる')))throw new Error('CF012 must end in せる');
        // ～合う → ～合わせる is also a lexical verb (付き合わせる, 話し合わせる), so the item would be ambiguous.
        if(f.surface.endsWith('合わせる'))throw new Error('使役Vてください is not generated for '+v.japanese+': the causative is homographic with a lexical verb');
        const st=f.surface.slice(0,-1),rs=f.reading==null?null:f.reading.slice(0,-1);
        return out('CF012',f.surface,f.reading,st+'てください',rs==null?null:rs+'てください','causative');}
      case 'GP000052':{if(v.japanese==='ある')throw new Error('～ずに is not generated for ある (あらずに is archaic)');
        const f=formById(v,'CF003');if(!f.surface.endsWith('ない')||(f.reading!=null&&!f.reading.endsWith('ない')))throw new Error('CF003 must end in ない');
        // する → せずに (勉強する → 勉強せずに); 来る → 来ずに follows from こない.
        const suru=formById(v,'CF001').surface.endsWith('する')&&f.surface.endsWith('しない');
        const cut=x=>x==null?null:suru?x.slice(0,-3)+'せず':x.slice(0,-2)+'ず';
        return out('CF003',f.surface,f.reading,cut(f.surface)+'に',f.reading==null?null:cut(f.reading)+'に',suru?'suru':'verb');}
      case 'GP000061':if(STATIVE_SKIP.has(v.japanese))throw new Error('～たばかり needs a completed event; not generated for the stative verb '+v.japanese);
        return tail(formById(v,'CF005'),'CF005','ばかり'+da);
      case 'GP000063':if(KEIGO_SKIP.has(v.japanese))throw new Error('～てほしい is not generated for the honorific or humble verb '+v.japanese);
        if(variant==='negative'){const f=formById(v,'CF003');if(!f.surface.endsWith('ない'))throw new Error('CF003 must end in ない');return tail(f,'CF003','でほしい'+da,'negative');}
        return tail(formById(v,'CF009'),'CF009','ほしい'+da,'affirmative');
      case 'GP000064':{deliberate();if(STATIVE_SKIP.has(v.japanese))throw new Error('～ところだ is not generated for the stative verb '+v.japanese);
        if(variant==='progressive'){if(V230_INSTANT.has(v.japanese))throw new Error('～ているところだ needs an action that takes time; not generated for '+v.japanese);
          const f=formById(v,'CF009');return out('CF009',f.surface,f.reading,f.surface+'いるところ'+cop,f.reading==null?null:f.reading+'いるところ'+cop,'progressive');}
        if(variant==='completed')return tail(formById(v,'CF005'),'CF005','ところ'+cop,'completed');
        return tail(formById(v,'CF001'),'CF001','ところ'+cop,'about-to');}
    }
    throw new Error('Unsupported v2.30 pattern '+p.id);
  }
  // v2.50 F25-003: four more verb-attached N3 patterns, generated as V250-GRAMMAR-SHEET-001 decided (owner ACCEPT,
  // 2026-12-12): ～たびに (Vるたびに), ～最中に (Vている最中に), ～うちに (Vているうちに only) and ～ば～ほど (VばVるほど for a
  // closed list of 30 verbs). They consume controlled CF001, CF009 and CF016 output and are offered only in Practice, Rule
  // Explanations and the learner's N3 grammar option. The exclusions are default safeguards for standalone practice, not
  // grammatical prohibitions (owner notes). Verbs added after V005250 wait for their F25-006 verb-limit review.
  const V250_IDS=new Set(['GP000058','GP000062','GP000067','GP000068']);
  const V250_VARIANTS=Object.freeze(Object.fromEntries([...V250_IDS].map(id=>[id,Object.freeze([null])])));
  const V250_LIMITS_LAST='V005250';
  const V250_COLUMN=Object.freeze({GP000067:'tabiNi',GP000068:'saichuuNi',GP000058:'uchiNi'});
  const V250_ONCE=new Set(['死ぬ','生まれる']);
  const V250_BA_HODO=new Set(['読む','食べる','飲む','話す','聞く','考える','勉強する','知る','使う','見る','書く','歩く','働く','習う',
   '調べる','覚える','会う','歌う','走る','続ける','待つ','遊ぶ','泳ぐ','学ぶ','育てる','作る','話し合う','眺める','比べる','探す']);
  function applyV250(v,p,options){
    const variant=(options&&options.variant)||null;
    if(variant!==null)throw new Error('Unsupported variant '+variant+' for '+p.id);
    if(!VERB_POS.has(v.pos))throw new Error(p.id+' requires a verb');
    const t=options&&options.limits;
    if(!t)throw new Error(p.id+' needs the owner-confirmed verb limits');
    // F25-006: a verb after V005250 needs its accepted V250-VERB-LIMITS-SHEET row, whose column for the pattern must allow it.
    if(/^V\d{6}$/.test(v.id||'')&&v.id>V250_LIMITS_LAST){const row=t[v.id],col=V250_COLUMN[p.id];
      if(!row)throw new Error(p.id+' is not generated for '+v.japanese+' (no owner verb-limit review yet)');
      if(col&&row[col]!=='ALLOW')throw new Error(p.id+' is not generated for '+v.japanese+' (owner verb limit)');}
    const w=v.japanese;
    if(STATIVE_SKIP.has(w))throw new Error(p.id+' is not generated for the stative verb '+w);
    if(HARMFUL.has(w))throw new Error(p.id+' is not generated for the harmful act '+w);
    const out=(f,id,surf,read)=>generated(v,p,id,f.surface,f.reading,surf,read,'default');
    const add=(f,id,suffix)=>out(f,id,f.surface+suffix,f.reading==null?null:f.reading+suffix);
    // Vている最中に and Vているうちに need an action or process that is going on (the v2.30 ～ているところだ filter).
    const ongoing=()=>{if(V230_INSTANT.has(w))throw new Error(p.id+' needs an ongoing action; not generated for '+w);
      if(NONCONTROL.has(w))throw new Error(p.id+': default context-free exclusion; not generated for '+w);
      if(KEIGO_SKIP.has(w))throw new Error(p.id+' is not generated for the honorific or humble verb '+w);};
    switch(p.id){
      case 'GP000067':if(V250_ONCE.has(w))throw new Error('～たびに needs a repeatable event; not generated for '+w);
        return add(formById(v,'CF001'),'CF001','たびに');
      case 'GP000068':{ongoing();const f=formById(v,'CF009');return out(f,'CF009',f.surface+'いる最中に',f.reading==null?null:f.reading+'いるさいちゅうに');}
      case 'GP000058':ongoing();return add(formById(v,'CF009'),'CF009','いるうちに');
      case 'GP000062':{if(!V250_BA_HODO.has(w))throw new Error('～ば～ほど is generated only for the 30 listed verbs; not for '+w);
        const b=formById(v,'CF016'),d=formById(v,'CF001');
        if(!b.surface.endsWith('ば')||(b.reading!=null&&!b.reading.endsWith('ば')))throw new Error('CF016 must end in ば');
        // A する verb repeats only する (勉強すればするほど).
        const suru=d.surface.endsWith('する')&&b.surface.endsWith('すれば');
        const second=x=>suru?'する':x;
        return out(b,'CF016',b.surface+second(d.surface)+'ほど',b.reading==null?null:b.reading+second(d.reading==null?d.surface:d.reading)+'ほど');}
    }
    throw new Error('Unsupported v2.50 pattern '+p.id);
  }
  // v2.80 F28-004: six N3 patterns generated from fixed frames (V280-GRAMMAR-SHEET-001) with the accepted noun classes
  // (V280-NOUN-CLASS-SHEET-001 to 004), てある rows (V280-TEARU-SHEET-001) and renderings (V280-CONFIRM-SHEET-001/002), all
  // owner-decided 2026-12-15 and bundled in web/data/v280-noun-patterns-browser.js. A variant is a frame ID. A word without an
  // accepted row is refused (AC-F28-004-02). てある builds on the controlled CF009 output; an accepted spelling change (付ける →
  // つけて) must keep CF009's reading, and a spelling variant (付ける of つける) is not drilled twice. Not generated for
  // default Planned Sessions: Practice, Rule Explanations and the N3 option only (OD-3 (a)).
  const V280=v280Tables&&v280Tables.accepted?v280Tables:null;
  const V280_IDS=new Set(['GP000041','GP000042','GP000053','GP000054','GP000059','GP000060']);
  const V280_VARIANTS=Object.freeze(Object.fromEntries([...V280_IDS].map(id=>[id,Object.freeze(V280?Object.keys(V280.frames).filter(f=>V280.frames[f].patternId===id):[])])));
  const V280_HELP=Object.freeze(V280?{...V280.help}:{});
  // v2.90 F29-002/003: GP000043 (Nの間に／Nの間), GP000055 (Nのおかげで), GP000066 (Nのせいで) and hearsay そうだ (GP000051)
  // in the accepted Nによると frames, from the accepted V290 frame, noun-class and renderings sheets (owner 2026-12-17) and the
  // accepted v2.80 INFO_SOURCE rows (web/data/v290-noun-patterns-browser.js). Same frame mechanism as v2.80; a noun without
  // an accepted row is refused. Practice, Rule Explanations and the N3 option only: default Planned Sessions are unchanged.
  const V290=v290Tables&&v290Tables.accepted?v290Tables:null;
  const V290_IDS=new Set(['GP000043','GP000051','GP000055','GP000066']);
  const V290_VARIANTS=Object.freeze(Object.fromEntries([...V290_IDS].map(id=>[id,Object.freeze(V290?Object.keys(V290.frames).filter(f=>V290.frames[f].patternId===id):[])])));
  const V290_HELP=Object.freeze(V290?{...V290.help}:{});
  // v3.00 F30-002/003: GP000050 ようだ／みたいだ, GP000056 はずだ, GP000057 らしい and GP000065 わけではない, from the accepted
  // context items (V300-CONTEXT-SHEET-001 to 004, owner 2026-12-18; web/data/v300-clause-patterns-browser.js). An item is one
  // Master word in one plain form inside a short situation. The clause is built here from controlled output only (CF forms,
  // CF009 + いる for ている, Adjective Engine forms, or the noun with its particle) and must equal the accepted sentence, or the
  // drill is refused. A word without an accepted item is refused. The variant is the item ID. Practice, Rule Explanations and
  // the N3 option only: default Planned Sessions are unchanged (OD-4 a).
  const V300=v300Tables&&v300Tables.accepted?v300Tables:null;
  const V300_IDS=new Set(['GP000050','GP000056','GP000057','GP000065']);
  const V300_VARIANTS=Object.freeze(Object.fromEntries([...V300_IDS].map(id=>[id,Object.freeze(V300?Object.keys(V300.items).filter(k=>V300.items[k].patternId===id):[])])));
  const V300_HELP=Object.freeze(V300?{...V300.help}:{});
  const V300_VERB_FORM=Object.freeze({NONPAST:'CF001',PAST:'CF005',NEGATIVE:'CF003',PAST_NEGATIVE:'CF007',TE_IRU:'CF009'});
  const V300_ADJ_FORM=Object.freeze({NONPAST:'plainPresentAffirmative',PAST:'plainPastAffirmative',NEGATIVE:'plainPresentNegative',PAST_NEGATIVE:'plainPastNegative'});
  function v300Clause(v,patternId,form,t){
    if(VERB_POS.has(v.pos)){const id=V300_VERB_FORM[form];if(!id)throw new Error('Unknown form '+form);const f=formById(v,id),r=f.reading==null?f.surface:f.reading;
      return form==='TE_IRU'?{inputFormId:'CF009',inputSurface:f.surface,inputReading:f.reading,surface:f.surface+'いる',reading:r+'いる'}:{inputFormId:id,inputSurface:f.surface,inputReading:f.reading,surface:f.surface,reading:r};}
    if(v.pos==='A-i'||v.pos==='A-na'){
      if(v.pos==='A-na'&&form==='NONPAST'){if(patternId==='GP000057')return {inputFormId:null,inputSurface:v.japanese,inputReading:v.kana||null,surface:v.japanese,reading:v.kana};
        const f=adjForm(v,'attributive');return {inputFormId:f.formDefinitionId,inputSurface:f.surface,inputReading:f.reading,surface:f.surface,reading:f.reading};}
      const key=V300_ADJ_FORM[form];if(!key)throw new Error(patternId+': '+form+' is not an adjective form');const f=adjForm(v,key);
      return {inputFormId:f.formDefinitionId,inputSurface:f.surface,inputReading:f.reading,surface:f.surface,reading:f.reading};}
    if(v.pos==='N'&&form==='NONPAST'){const link=t.nounLink[patternId];return {inputFormId:null,inputSurface:v.japanese,inputReading:v.kana||null,surface:v.japanese+link,reading:v.kana+link};}
    throw new Error(patternId+' is not generated for '+v.japanese+' in the form '+form);
  }
  function applyV300(v,p,options,tables){
    const t=tables||V300;if(!t||!t.accepted)throw new Error(p.id+' needs the owner-accepted v3.00 context items');
    if(!v||!v.id)throw new Error('Grammar pattern requires vocabulary');
    const ids=Object.keys(t.items).filter(k=>t.items[k].patternId===p.id),variant=(options&&options.variant)||null;
    if(variant!==null&&!ids.includes(variant))throw new Error('Unsupported variant '+variant+' for '+p.id);
    const id=variant===null?ids.find(k=>t.items[k].masterId===v.id):variant,it=id&&t.items[id];
    if(!it||it.masterId!==v.id)throw new Error(p.id+' is not generated for '+v.japanese+(variant?' with item '+variant:'')+' (no accepted context item)');
    const c=v300Clause(v,p.id,it.form,t),[end,endKana]=t.endings[p.id],japanese=it.preJa+c.surface+end,reading=it.preKana+c.reading+endKana;
    if(japanese!==it.japanese||reading!==it.reading)throw new Error(p.id+': accepted context item '+id+' does not match the generated sentence for '+v.japanese);
    const alternates=it.alt?[it.alt.japanese,it.alt.reading]:[];
    return Object.freeze({...generated(v,p,c.inputFormId,c.inputSurface,c.inputReading,japanese,reading,id),frameId:id,contextItem:true,
      contextJa:it.ctxJa,contextEn:it.ctxEn,contextZhTW:it.ctxZh,hintJa:it.preJa+'～'+end,translationEn:it.en,translationZhTW:it.zh,
      promptPattern:(t.promptPattern&&t.promptPattern[p.id])||null,alternates:Object.freeze(alternates)});
  }
  // v3.10 F31-001/002/003 (V310 sheets, owner ACCEPT 2026-12-21; web/data/v310-generators-browser.js): the 14 early N5/N4
  // patterns that had no generator.
  //   Engine-built (GP000007 あまり～ません, 008 もう～ました, 009 まだ～ていません, 018 そんなに～ない, 019 なかなか～ない,
  //   028 ～と思います): prefix + a Conjugation or Adjective Engine form + suffix, for the words the accepted rule table allows
  //   (the accepted N5/N4 limit, class rules and exceptions; listed per pattern in the data). Other words are refused: these
  //   are generator policies, not grammar bans (owner notes). できる is drilled only through the confirmed curated pair
  //   (晩ご飯はもうできました／まだできていません, variants V310F001/V310F002).
  //   Noun lists (GP000012 Nをください, 020 Nについて, 027 Nとして): the accepted frame around one listed noun; the variant is
  //   the noun item.
  //   Context items (GP000010 けれども, 013 どうして～んですか, 032 からといって, 033 のか, 034 もう少しで～ところでした): as
  //   v3.00, one Master word in one plain form inside its situation, with the pattern's link (だ／な forms after a non-past
  //   な-adjective or noun); the variant is the item.
  // Every sentence is rebuilt from controlled output and must equal the accepted one, or the drill is refused. These join
  // default Planned Sessions (OD-3 a).
  const V310=v310Tables&&v310Tables.accepted?v310Tables:null;
  const V310_RULE_IDS=new Set(['GP000007','GP000008','GP000009','GP000018','GP000019','GP000028']);
  const V310_NOUN_IDS=new Set(['GP000012','GP000020','GP000027']);
  const V310_CONTEXT_IDS=new Set(['GP000010','GP000013','GP000032','GP000033','GP000034']);
  const V310_IDS=new Set([...V310_RULE_IDS,...V310_NOUN_IDS,...V310_CONTEXT_IDS]);
  const v310Keys=(t,id)=>V310_RULE_IDS.has(id)?[null,...Object.keys(t.curated).filter(k=>t.curated[k].patternId===id)]:Object.keys(V310_NOUN_IDS.has(id)?t.nouns:t.contexts).filter(k=>(V310_NOUN_IDS.has(id)?t.nouns:t.contexts)[k].patternId===id);
  const V310_VARIANTS=Object.freeze(Object.fromEntries([...V310_IDS].map(id=>[id,Object.freeze(V310?v310Keys(V310,id):[])])));
  const V310_HELP=Object.freeze(V310?{...V310.help}:{});
  const V310_PREFIX_KANA=Object.freeze({'あまり':'あまり','もう':'もう','まだ':'まだ','そんなに':'そんなに','なかなか':'なかなか'});
  const V310_SUFFIX_KANA=Object.freeze({'':'','いません':'いません','と思います':'とおもいます','だと思います':'だとおもいます'});
  const v310Kana=x=>{if(!(x in V310_SUFFIX_KANA))throw new Error('No reading for suffix '+x);return V310_SUFFIX_KANA[x];};
  function v310RuleForm(v,s){
    if(VERB_POS.has(v.pos)){const f=formById(v,s.verb[0]);if(f.applicability==='restricted')throw new Error(s.verb[0]+' is restricted for '+v.japanese);return {f,id:f.id,suffix:s.verb[1]};}
    if(v.pos==='N'){if(!s.noun)throw new Error('takes no noun');return {f:{surface:v.japanese,reading:v.kana},id:null,suffix:s.noun};}
    if(!s.adj)throw new Error('takes no adjective');const f=adjForm(v,s.adj[0]);return {f,id:f.formDefinitionId,suffix:s.adj[1]};
  }
  function applyV310(v,p,options,tables){
    const t=tables||V310;if(!t||!t.accepted)throw new Error(p.id+' needs the owner-accepted v3.10 generator data');
    if(!v||!v.id)throw new Error('Grammar pattern requires vocabulary');
    const variant=(options&&options.variant)||null,keys=v310Keys(t,p.id);
    if(variant!==null&&!keys.includes(variant))throw new Error('Unsupported variant '+variant+' for '+p.id);
    if(V310_RULE_IDS.has(p.id)){
      const s=t.rules.shape[p.id];
      if(variant!==null){const c=t.curated[variant];if(c.masterId!==v.id)throw new Error(p.id+' item '+variant+' is not for '+v.japanese);
        const f=formById(v,s.verb[0]),japanese=c.preJa+s.prefix+f.surface+s.verb[1],reading=c.preKana+V310_PREFIX_KANA[s.prefix]+(f.reading==null?f.surface:f.reading)+v310Kana(s.verb[1]);
        if(japanese!==c.japanese||reading!==c.reading)throw new Error(p.id+': curated item '+variant+' does not match the generated sentence');
        return Object.freeze({...generated(v,p,f.id,f.surface,f.reading,japanese,reading,variant),frameId:variant,hintJa:c.preJa+s.prefix+'～'+s.verb[1],translationEn:c.en,translationZhTW:c.zh});}
      if(!t.rules.allow[p.id].includes(v.id))throw new Error(p.id+' is not generated for '+v.japanese+' (not allowed by the accepted v3.10 rule table)');
      const {f,id,suffix}=v310RuleForm(v,s),r=f.reading==null?f.surface:f.reading;
      return generated(v,p,id,f.surface,f.reading,s.prefix+f.surface+suffix,(s.prefix?V310_PREFIX_KANA[s.prefix]:'')+r+v310Kana(suffix));
    }
    if(V310_NOUN_IDS.has(p.id)){
      const id=variant===null?keys.find(k=>t.nouns[k].masterId===v.id):variant,n=id&&t.nouns[id];
      if(!n||n.masterId!==v.id||v.pos!=='N')throw new Error(p.id+' is not generated for '+v.japanese+(variant?' with item '+variant:'')+' (not on the accepted noun list)');
      const japanese=n.preJa+v.japanese+n.postJa,reading=n.preKana+v.kana+n.postKana;
      if(japanese!==n.japanese||reading!==n.reading)throw new Error(p.id+': accepted noun item '+id+' does not match the generated sentence');
      return Object.freeze({...generated(v,p,null,v.japanese,v.kana||null,japanese,reading,id),frameId:id,hintJa:n.preJa+'～'+n.postJa,translationEn:n.en,translationZhTW:n.zh});
    }
    const id=variant===null?keys.find(k=>t.contexts[k].masterId===v.id):variant,it=id&&t.contexts[id];
    if(!it||it.masterId!==v.id)throw new Error(p.id+' is not generated for '+v.japanese+(variant?' with item '+variant:'')+' (no accepted context item)');
    const bare=(v.pos==='A-na'||v.pos==='N')&&it.form==='NONPAST',[link,bareLink]=t.links[p.id];let c;
    if(bare)c={inputFormId:null,inputSurface:v.japanese,inputReading:v.kana||null,surface:v.japanese,reading:v.kana};
    else if(v.pos==='N'){const NF={PAST:'plainPastAffirmative',NEGATIVE:'plainPresentNegative',PAST_NEGATIVE:'plainPastNegative'}[it.form];throw new Error(p.id+': noun form '+(NF||it.form)+' is not drilled');}
    else c=v300Clause(v,p.id,it.form,null);
    const l=bare?bareLink:link,japanese=it.preJa+c.surface+l+it.postJa,reading=it.preKana+c.reading+l+it.postKana;
    if(japanese!==it.japanese||reading!==it.reading)throw new Error(p.id+': accepted context item '+id+' does not match the generated sentence for '+v.japanese);
    const instr=t.instruction&&t.instruction[p.id];
    return Object.freeze({...generated(v,p,c.inputFormId,c.inputSurface,c.inputReading,japanese,reading,id),frameId:id,contextItem:true,
      contextJa:it.ctxJa,contextEn:it.ctxEn,contextZhTW:it.ctxZh,hintJa:it.preJa+'～'+l+it.postJa,translationEn:it.en,translationZhTW:it.zh,
      promptPattern:(t.promptPattern&&t.promptPattern[p.id])||null,instructionEn:instr?instr.en:null,instructionZhTW:instr?instr.zh:null,alternates:Object.freeze([])});
  }
  // v3.20 F32-001/002 (V320 sheets, owner ACCEPT 2026-12-22; web/data/v320-generators-browser.js): owner-accepted items, each
  // drilled only through its own variant ID (V320Cnnn clause items for GP000043, 055 and 066; V320Pnnn items for the CONTEXT
  // verb-pattern pairs). Every other path is unchanged: a CONTEXT cell is still refused from the bare verb, and the generic
  // filters do not apply to a curated item. The sentence is rebuilt from the engines and must equal the accepted item.
  // Items whose owner-requested label is not yet accepted (V320-CONFIRM-SHEET) are held back.
  // v3.30 F33-001 (V330-PAIR-SHEET-001 to 004, owner decisions 2026-12-24; web/data/v330-generators-browser.js): the accepted
  // items for the older CONTEXT cells join the same path as V330Pnnn variants. The V320_* exports list both releases' items.
  const V330=v330Tables&&v330Tables.accepted?v330Tables:null;
  const V320=v320Tables&&v320Tables.accepted?(V330?{...v320Tables,pairs:{...v320Tables.pairs,...V330.pairs},help:{...V330.help,...v320Tables.help}}:v320Tables):null;
  const v320Item=(t,id)=>(t.clauses&&t.clauses[id])||(t.pairs&&t.pairs[id])||null;
  const V320_ITEM_IDS=Object.freeze(V320?[...Object.keys(V320.clauses),...Object.keys(V320.pairs)].filter(k=>!(V320.held||[]).includes(k)):[]);
  const V320_IDS=Object.freeze([...new Set(V320_ITEM_IDS.map(k=>v320Item(V320,k).patternId))].sort());
  const V320_VARIANTS=Object.freeze(Object.fromEntries(V320_IDS.map(id=>[id,Object.freeze(V320_ITEM_IDS.filter(k=>v320Item(V320,k).patternId===id))])));
  const V320_WORDS=Object.freeze(Object.fromEntries(V320_IDS.map(id=>[id,Object.freeze([...new Set(V320_VARIANTS[id].map(k=>v320Item(V320,k).masterId))].sort())])));
  const V320_HELP=Object.freeze(V320?Object.fromEntries(V320_IDS.map(id=>[id,V320.help[id]])):{});
  const isV320Variant=options=>!!(options&&typeof options.variant==='string'&&/^V3(20[CP]|30P)\d{3}$/.test(options.variant));
  function applyV320(v,p,options,tables){
    const t=tables||V320;if(!t||!t.accepted)throw new Error(p.id+' needs the owner-accepted v3.20 items');
    if(!v||!v.id)throw new Error('Grammar pattern requires vocabulary');
    const id=options.variant,it=v320Item(t,id);
    if(!it||it.patternId!==p.id||(t.held||[]).includes(id))throw new Error('Unsupported variant '+id+' for '+p.id);
    if(it.masterId!==v.id)throw new Error(p.id+': item '+id+' is not for '+v.japanese);
    let c;
    if(t.clauses[id])c=v300Clause(v,p.id,it.form,null);
    else{const f=formById(v,it.cf),fr=f.reading==null?f.surface:f.reading,end=x=>{if(!it.dropRu)return x+it.tail;if(!x.endsWith('る'))throw new Error(it.cf+' must end in る');return x.slice(0,-1)+it.tail;};
      c={inputFormId:it.cf,inputSurface:f.surface,inputReading:f.reading,surface:end(f.surface),reading:end(fr)};}
    const japanese=it.preJa+c.surface+it.link+it.postJa,reading=it.preKana+c.reading+it.linkKana+it.postKana;
    if(japanese!==it.japanese||reading!==it.reading)throw new Error(p.id+': accepted item '+id+' does not match the generated sentence for '+v.japanese);
    const label=t.labels&&t.labels[id];
    return Object.freeze({...generated(v,p,c.inputFormId,c.inputSurface,c.inputReading,japanese,reading,id),frameId:id,contextItem:true,
      contextJa:it.ctxJa,contextEn:it.ctxEn,contextZhTW:it.ctxZh,hintJa:it.preJa+'～'+it.link+it.postJa,translationEn:it.en,translationZhTW:it.zh,
      promptPattern:null,instructionEn:label?label.en:null,instructionZhTW:label?label.zh:null,alternates:Object.freeze([])});
  }
  function applyV280(v,p,options,tables,label){
    const t=tables||(options&&options.v280Tables)||V280;
    if(!t||!t.accepted)throw new Error(p.id+' needs the owner-accepted '+(label||'v2.80')+' tables');
    if(!v||!v.id)throw new Error('Grammar pattern requires vocabulary');
    const variant=(options&&options.variant)||null,frames=Object.keys(t.frames).filter(f=>t.frames[f].patternId===p.id);
    if(variant!==null&&!frames.includes(variant))throw new Error('Unsupported variant '+variant+' for '+p.id);
    const out=(frameId,inputFormId,inputSurface,inputReading,s,japanese,reading,hintJa)=>{
      if(!s||s.japanese!==japanese||s.reading!==reading)throw new Error(p.id+': accepted rendering does not match the generated sentence for '+v.japanese);
      const fr=t.frames[frameId];
      return Object.freeze({...generated(v,p,inputFormId,inputSurface,inputReading,japanese,reading,frameId),frameId,
        frameJa:fr.ja,hintJa,translationEn:s.en,translationZhTW:s.zh});};
    if(p.id==='GP000042'){
      if(!VERB_POS.has(v.pos))throw new Error(p.id+' requires a verb');
      const r=t.verbs[v.id];if(!r)throw new Error(p.id+' is not generated for '+v.japanese+' (no accepted てある row)');
      if(r.variantOf)throw new Error(p.id+': '+v.japanese+' is a spelling variant of '+r.variantOf+' and is drilled there');
      const f=formById(v,'CF009');
      if(r.teKana!==(f.reading==null?f.surface:f.reading))throw new Error(p.id+': accepted te-form does not match CF009 for '+v.japanese);
      const id=frames[0];if(variant!==null&&variant!==id)throw new Error('Unsupported variant '+variant+' for '+p.id);
      return out(id,'CF009',f.surface,f.reading,r.sentences[id],r.pre+r.object+'が'+r.mid+r.te+'あります',r.preKana+r.objectKana+'が'+r.midKana+r.teKana+'あります',r.pre+r.object+'が'+r.mid+'Vてあります');
    }
    const classes=t.nouns[v.id];if(!classes)throw new Error(p.id+' is not generated for '+v.japanese+' (no accepted noun-class row)');
    const options_=Object.entries(classes).filter(([cls])=>t.classPattern[cls]===p.id).flatMap(([cls,r])=>r.frames.map(f=>[f,cls,r]));
    const hit=variant===null?options_[0]:options_.find(x=>x[0]===variant);
    if(!hit)throw new Error(p.id+' is not generated for '+v.japanese+(variant?' with frame '+variant:'')+' (noun class)');
    const [frameId,,r]=hit,fr=t.frames[frameId],ja=r.slotJa||v.japanese,kana=r.slotKana||v.kana;
    return out(frameId,null,v.japanese,v.kana||null,r.sentences[frameId],fr.ja.split('{N}').join(ja),fr.kana.split('{K}').join(kana),fr.ja.split('{N}').join(r.slotJa||'N'));
  }
  function assertVerb(v){if(!v||!VERB_POS.has(v.pos)) throw new Error('Grammar pattern requires a supported verb');}
  function formsFor(v){assertVerb(v);return conjugationEngine.generate(v);}
  function formById(v,id){const f=formsFor(v).find(x=>x.id===id);if(!f) throw new Error('Required conjugation form unavailable: '+id);if(f.applicability==='not-applicable') throw new Error('Required conjugation form is not applicable: '+id);return f;}
  function stripMasu(value){if(value==null)return null;if(!value.endsWith('ます')) throw new Error('Cannot derive ます-stem');return value.slice(0,-2);}
  // v2.50 F25-001: honorific v5aru verbs take い only before ます (いらっしゃいます); their ～たい／～ながら stem stays り.
  const honorificStem=(v,x)=>x!=null&&conjugationEngine.isHonorificAru&&conjugationEngine.isHonorificAru(v)&&x.endsWith('い')?x.slice(0,-1)+'り':x;
  function masuStem(v){return honorificStem(v,stripMasu(formById(v,'CF002').surface));}
  function masuStemReading(v){return honorificStem(v,stripMasu(formById(v,'CF002').reading));}
  function generated(v,p,inputFormId,inputSurface,inputReading,surface,reading,variant){return Object.freeze({grammarPatternId:p.id,sourceVocabularyId:v.id||null,inputFormId:inputFormId||null,inputSurface:inputSurface||null,inputReading:inputReading||null,surface,reading:reading||null,patternKey:p.key,variant:variant||'default',applicability:'applicable',meaningZhTW:p.labelZhTW,meaningEn:p.labelEn});}
  // v2.60 F26-001: honorific and humble verbs excluded as default context-free drills, by pattern (V260-KEIGO-SHEET-001, 56 ACCEPT,
  // 2026-12-12; web/data/v260-keigo.js effective(), checked by tests/v260-keigo.test.js). A drill safeguard, not a claim that the
  // forms are ungrammatical. Numbers are GP IDs (GP000003 → 3).
  const KEIGO_DRILL_EXCLUDE=Object.freeze(Object.fromEntries(Object.entries({
    'いらっしゃる':[3,4,5,6,30,40,44,48],
    // v2.90: ご覧になる (honorific 見る), accepted on V290-VERB-LIMITS-SHEET-001 2026-12-17, as いらっしゃる.
    'ご覧になる':[3,4,5,6,30,40,44,48],
    'おいでになる':[1,3,4,5,6,30,40,44,48],
    'おっしゃる':[3,4,5,6,30,40,44,48],
    'くださる':[1,3,4,5,6,14,30,40,44,48],
    '召し上がる':[3,4,5,6,40,44,48],
    'なさる':[3,4,5,6,30,40,44,48],
    '致す':[1,4,5,14,30,40,47,48],
    'いただく':[1,4,5,14,30,40,47,48],
    '伺う':[1,4,5,14,30,40,47,48],
    '差し上げる':[1,4,5,14,30,40,47,48],
    '拝見する':[1,4,5,14,30,40,47,48],
    '参る':[1,4,5,14,30,40,47,48],
    '申し上げる':[1,4,5,14,30,40,47,48],
    '申す':[1,4,5,14,30,40,47,48],
    '承る':[1,4,5,14,30,40,47,48]
  }).map(([w,ns])=>[w,Object.freeze(new Set(ns.map(n=>'GP'+String(n).padStart(6,'0'))))])));
  // v2.70 F27-001 (OD-1 (a), AC-F27-001-02): base patterns GP000001–GP000006 that are not default drills for a verb, by its
  // verb class (V270-BASE-SHEET-001) and accepted class (V270-CLASS-SHEET-001/002), keyed by Master ID because headwords
  // repeat (開く あく／ひらく). Filled 2026-12-14 from web/data/v270-base-patterns.js effective() after V270-BASE-SHEET-001 and
  // V270-CLASS-SHEET-001/002 were accepted (341 verbs), and updated 2026-12-15 with the 18 accepted V270-BASE-SHEET-002 additions (10 KEEP) and お世話になる (V270-VERB-LIMITS-SHEET-001, NONVOL with the owner ～たい KEEP); checked by tests/v270-base-patterns.test.js. A drill safeguard, not a claim that the forms are wrong.
  // ignoreBaseClass reads the pre-v2.70 outputs (AC-F27-001-03). Numbers are GP IDs (GP000003 → 3).
  const BASE_CLASS_EXCLUDE=Object.freeze(Object.fromEntries(Object.entries({
    'V000014':[1,3,4,6], // 死ぬ
    'V000133':[4,5], // 分かる
    'V000151':[1,2,3,4,5], // ある
    'V000155':[1,4,5], // 知る
    'V000159':[1,3,4,5], // 終わる
    'V000226':[1,3,4,5,6], // 始まる
    'V000246':[1,3,4,5,6], // 晴れる
    'V000273':[1,2,3,4,5,6], // 要る
    'V000292':[1,3,4,5,6], // 消える
    'V000296':[1,3,4,5,6], // 咲く
    'V000326':[1,3,4,5,6], // 降る
    'V000350':[1,3,4,5,6], // 困る
    'V000406':[1,3,4,5,6], // 閉まる
    'V000439':[1,3,4,5,6], // 疲れる
    'V000447':[1,3,4,5,6], // 生まれる
    'V000509':[1,3,4,5,6], // 開く
    'V000536':[1,3,4,5,6], // かかる
    'V000552':[1,3,4,5,6], // 曇る
    'V000587':[1,3,4,5,6], // 違う
    'V000593':[1,3,4,5], // できる
    'V000632':[1,3,4,6], // いじめる
    'V000677':[1,3,4,6], // 遅れる
    'V000680':[1,3,4,6], // 怒る
    'V000684':[1,3,4,5,6], // 落ちる
    'V000692':[1,3,4,5,6], // 驚く
    'V000702':[1,3,4,5,6], // 折れる
    'V000736':[1,3,4,5,6], // 乾く
    'V000738':[1,4,5,6], // 変わる
    'V000745':[1,3,4,5,6], // 聞こえる
    'V000753':[1,3,4,5,6], // 決まる
    'V000773':[1,3,4,5,6], // くれる
    'V000774':[1,3,4,5,6], // 暮れる
    'V000782':[1,3,4,6], // けがする
    'V000870':[1,3,4,5,6], // 心配する
    'V000878':[1,3,4,5,6], // 過ぎる
    'V000879':[1,3,4,5,6], // 空く
    'V000890':[1,4,5,6], // 滑る
    'V000927':[1,3,4,5,6], // 倒れる
    'V000943':[1,3,4,5,6], // 足りる
    'V000960':[1,3,4,5,6], // 続く
    'V000997':[1,3,4,5,6], // 直る
    'V000998':[1,4,5,6], // 治る
    'V001002':[1,3,4,6], // 盗む
    'V001004':[1,3,5,6], // ぬれる
    'V001035':[1,3,4,5,6], // 冷える
    'V001037':[1,3,4,5,6], // 光る
    'V001045':[1,3,4,5,6], // びっくりする
    'V001055':[1,3,4,5,6], // 増える
    'V001062':[1,3,4,5,6], // 太る
    'V001067':[1,3,4,5,6], // 降り出す
    'V001085':[1,3,6], // 負ける
    'V001089':[1,3,6], // 間違える
    'V001090':[1,4,5], // 間に合う
    'V001095':[1,3,4,5,6], // 見える
    'V001098':[1,3,4,5,6], // 見つかる
    'V001123':[1,4,5], // 役に立つ
    'V001124':[1,3,4,5,6], // 焼ける
    'V001126':[1,4,5,6], // 痩せる
    'V001129':[1,3,4,5,6], // 止む
    'V001138':[1,3,4,5,6], // 揺れる
    'V001142':[1,3,5,6], // 汚れる
    'V001146':[3,4,5,6], // 喜ぶ
    'V001161':[1,3,4,5,6], // 沸く
    'V001166':[1,3,4,5,6], // 割れる
    'V001172':[1,3,4,5,6], // ぶつかる
    'V001223':[1,3,4,5,6], // 相次ぐ
    'V001227':[1,3,4,5,6], // 温まる
    'V001234':[1,3,4,5,6], // 生き返る
    'V001235':[1,3,4,5,6], // 傷む
    'V001236':[1,3,4,6], // 偽る
    'V001239':[1,3,4,5,6], // 嫌がる
    'V001243':[1,3,4,5,6], // 浮かび上がる
    'V001244':[1,3,4,5,6], // 青ざめる
    'V001246':[1,3,4,5,6], // 憧れる
    'V001252':[1,3,4,5,6], // 荒れる
    'V001255':[1,3,4,5,6], // 行き過ぎる
    'V001256':[1,3,4,5,6], // 傷める
    'V001327':[1,4,5,6], // たどり着く
    'V001328':[1,3,4,6], // はみ出す
    'V001329':[1,3,4,5,6], // ひっくり返る
    'V001330':[1,4,5,6], // めぐり合う
    'V001333':[1,3,4,5,6], // 安らぐ
    'V001336':[1,3,4,5,6], // 異なる
    'V001337':[1,4,5,6], // 育つ
    'V001340':[1,3,4,5,6], // 引きつる
    'V001342':[1,3,4,5,6], // 引き起こす
    'V001345':[1,3,4,5,6], // 引き締まる
    'V001352':[1,3,4,5,6], // 引っかかる
    'V001358':[1,3,4,5,6], // 煙る
    'V001359':[1,3,4,5,6], // 遠ざかる
    'V001365':[1,3,4,6], // 殴る
    'V001368':[1,3,4,5,6], // 悔やむ
    'V001369':[1,3,4,5,6], // 懐かしむ
    'V001370':[1,3,4,5,6], // 改まる
    'V001374':[1,3,4,5,6], // 隔たる
    'V001380':[1,3,4,5,6], // 叶う
    'V001381':[1,3,4,6], // 噛み付く
    'V001386':[1,3,4,6], // 巻き込む
    'V001391':[1,3,4,5,6], // 緩む
    'V001394':[1,3,4,5,6], // 陥る
    'V001395':[1,3,4,5,6], // かけ離れる
    'V001399':[1,3,4,5,6], // 引かれる
    'V001404':[1,3,4,5,6], // 映える
    'V001405':[1,3,4,5,6], // 栄える
    'V001407':[1,3,4,5,6], // 延びる
    'V001411':[1,3,4,5,6], // 化ける
    'V001413':[1,3,4,5,6], // 悔いる
    'V001415':[1,3,4,5,6], // 開ける
    'V001416':[1,3,4,5,6], // 外れる
    'V001419':[1,3,4,5,6], // 覚める
    'V001420':[1,3,4,5,6], // 隔てる
    'V001426':[1,3,4,5,6], // 詰まらせる
    'V001427':[1,3,4,6], // 虐げる
    'V001429':[1,3,4,5,6], // 救われる
    'V001433':[1,3,4,5,6], // 怯える
    'V001434':[1,3,4,6], // 恐れる
    'V001441':[1,3,4,6], // 苦しめる
    'V001445':[1,3,4,5,6], // 群れる
    'V001447':[1,3,4,5,6], // 恵まれる
    'V001449':[1,3,4,5,6], // 経る
    'V001451':[1,2,3,4,5,6], // 関する
    'V001452':[1,2,3,4,5,6], // 対する
    'V001541':[1,3,4,6], // しくじる
    'V001546':[1,3,4,5,6], // 哀れむ
    'V001550':[1,3,4,5,6], // ずれる
    'V001551':[1,3,4,5,6], // ばてる
    'V001552':[1,3,4,5,6], // ばれる
    'V001553':[1,3,4,5,6], // ぼやける
    'V001554':[1,3,4,5,6], // 萎える
    'V001555':[1,3,4,5,6], // しおれる
    'V001556':[1,3,4,5,6], // 溢れる
    'V001560':[1,3,4,5,6], // 果てる
    'V001562':[1,2,3,4,5,6], // 決する
    'V001563':[4,5,6], // 接する
    'V001564':[1,3,4,5,6], // 属する
    'V001565':[1,4,5], // 達する
    'V001566':[1,3,4,5,6], // 適する
    'V001567':[1,3,4,5,6], // 発する
    'V001568':[1,3,4,6], // 反する
    'V001617':[1,3,4,5,6], // よる
    'V001622':[1,3,4,5,6], // 映る
    'V001626':[1,3,4,5,6], // 沿う
    'V001663':[1,3,4,5,6], // 破れる
    'V001664':[1,3,4,5,6], // 渇く
    'V001684':[1,3,4,5,6], // 起こる
    'V001686':[1,3,4,5,6], // 飢える
    'V001717':[1,3,4,5,6], // 経つ
    'V001719':[1,3,4,6], // 撃つ
    'V001721':[1,3,4,5,6], // 欠く
    'V001722':[1,3,4,5,6], // 欠ける
    'V001733':[1,3,4,5,6], // 誤る
    'V001748':[1,3,4,6], // 絞める
    'V001761':[1,3,4,5,6], // 済む
    'V001775':[1,3,4,6], // 斬る
    'V001777':[1,3,4,6], // 刺す
    'V001803':[1,3,4,5,6], // 届く
    'V001809':[3,4,5,6], // 気づく
    'V001812':[1,3,4,5,6], // 広がる
    'V001824':[1,3,4,6], // 慌てる
    'V001825':[1,3,4,5,6], // 焦げる
    'V001827':[1,3,4,5,6], // 伝わる
    'V001829':[1,3,4,5,6], // 転がる
    'V001830':[1,3,4,5,6], // 浮かぶ
    'V001831':[1,4,6], // なくす
    'V001832':[1,3,5,6], // 間違う
    'V001834':[1,3,4,6], // 失う
    'V001888':[1,4,5,6], // 出会う
    'V001889':[1,3,4,5,6], // 見かける
    'V001890':[1,3,4,5,6], // 思いつく
    'V001897':[1,3,4,5,6], // 片付く
    'V001898':[1,3,4,5,6], // 売れる
    'V001900':[1,3,4,5,6], // 悲しむ
    'V001903':[1,3,4,5,6], // 嫌う
    'V001910':[1,3,4,5,6], // 震える
    'V001912':[1,3,4,5,6], // 通じる
    'V001920':[1,3,4,5,6], // 輝く
    'V001921':[1,3,4,5,6], // 響く
    'V001922':[1,3,4,5,6], // 含む
    'V001924':[1,3,4,5,6], // 苦しむ
    'V001932':[1,3,4,5,6], // 好む
    'V001933':[1,3,4,5,6], // 広まる
    'V001935':[1,3,4,5,6], // 高まる
    'V001941':[1,3,4,5,6], // 散る
    'V001943':[1,3,4,5,6], // 弱る
    'V001945':[1,3,4,5,6], // 取れる
    'V001946':[1,3,4,5,6], // 重なる
    'V001949':[1,3,4,6], // 焦る
    'V001952':[1,4,5,6], // 知り合う
    'V001953':[1,3,4,5,6], // 浮く
    'V001956':[1,4,5,6], // 役立つ
    'V001958':[1,3,4,5,6], // 落ち込む
    'V001959':[1,3,4,6], // 裏切る
    'V001961':[1,3,4,5,6], // 傷つく
    'V001965':[1,3,4,5,6], // 傾く
    'V001968':[1,3,4,5,6], // 静まる
    'V002554':[1,3,4,5,6], // 迫る
    'V002589':[1,3,4,5,6], // 勝る
    'V002873':[1,2,3,4,5,6], // 限る
    'V002941':[1,3,4,6], // 奪う
    'V003083':[1,3,4,6], // 殺す
    'V003181':[1,3,4,6], // 襲う
    'V003273':[1,3,4,5,6], // 合う
    'V003314':[1,3,4,5,6], // 崩れる
    'V003795':[1,3,4,5,6], // 深まる
    'V003815':[1,3,4,5,6], // 燃える
    'V003849':[1,3,4,5,6], // 余る
    'V003913':[1,3,4,5,6], // 写る
    'V004004':[1,3,4,5,6], // 建つ
    'V004025':[1,3,4,5,6], // 詰まる
    'V004074':[1,3,4,5,6], // 悩む
    'V004084':[1,3,4,5,6], // 膨らむ
    'V004094':[1,3,4,5,6], // 乱れる
    'V004254':[1,3,4,5,6], // 減る
    'V004355':[1,3,4,5,6], // 欲しがる
    'V004363':[1,3,4,5,6], // 壊れる
    'V004373':[1,3,4,6], // 脅す
    'V004561':[1,3,4,5,6], // 枯れる
    'V004580':[1,3,4,5,6], // つながる
    'V004603':[1,3,4,5,6], // 占める
    'V004628':[1,3,4,5,6], // 現れる
    'V004632':[1,3,4,5,6], // 刺さる
    'V004680':[1,3,4,5,6], // 吹き出す
    'V004700':[1,3,4,5,6], // 似合う
    'V004701':[1,3,4,5,6], // 弱まる
    'V004718':[1,3,4,5,6], // 弾む
    'V004726':[1,3,4,5,6], // くたびれる
    'V004729':[1,3,4,5,6], // くっつく
    'V004747':[1,3,4,5,6], // 迷う
    'V004748':[3,4,5,6], // こだわる
    'V004819':[1,3,4,5,6], // 飽きる
    'V004918':[1,3,4,5,6], // 濁る
    'V004920':[1,3,4,6], // 怒鳴る
    'V004939':[1,3,4,5,6], // 埋まる
    'V004943':[1,3,4,5,6], // 整う
    'V004944':[1,3,4,6], // 飛び降りる
    'V004959':[1,3,4,5,6], // 狂う
    'V004963':[1,3,4,5,6], // 似る
    'V004973':[1,4,5,6], // 盛り上がる
    'V004993':[1,3,4,5,6], // 冷める
    'V005031':[1,3,4,5,6], // 飛び上がる
    'V005039':[1,3,4,5,6], // 閉じこもる
    'V005048':[1,3,4,5,6], // 凹む
    'V005050':[1,3,4,5,6], // 生む
    'V005052':[1,3,4,5,6], // 替わる
    'V005058':[1,3,4,5,6], // 願う
    'V005063':[1,3,4,5,6], // 縮む
    'V005066':[1,3,4,5,6], // 照る
    'V005085':[1,3,4,5,6], // 解ける
    'V005086':[1,3,4,5,6], // ほどける
    'V005128':[1,3,4,5,6], // 凍る
    'V005130':[1,3,4,5,6], // 長引く
    'V005133':[1,3,4,6], // 傷つける
    'V005137':[1,3,4,5,6], // 凝る
    'V005164':[1,3,4,5,6], // 怖がる
    'V005167':[1,3,4,5,6], // 目覚める
    'V005177':[1,3,4,5,6], // 香る
    'V005182':[1,3,4,5,6], // 基づく
    'V005196':[1,3,4,6], // 見捨てる
    'V005205':[1,3,4,5,6], // 実る
    'V005208':[1,3,4,5,6], // 酔っ払う
    'V005209':[1,3,4,5,6], // なる
    'V005220':[1,3,4,6], // 犯す
    'V005229':[1,3,4,5,6], // 話し込む
    'V005233':[1,3,4,5,6], // 偏る
    'V005235':[1,3,4,5,6], // 混じる
    'V005247':[1,3,4,6], // ごまかす
    'V005253':[1,3,4,5,6], // やってくる
    'V005255':[1,4,5,6], // 恋する
    'V005262':[1,3,4,5,6], // 積もる
    'V005274':[1,3,4,5,6], // 当たる
    'V005276':[1,4,5,6], // 立ち直る
    'V005286':[1,3,4,5,6], // 砕ける
    'V005288':[1,3,4,5,6], // 助かる
    'V005292':[1,3,4,5,6], // 染まる
    'V005295':[1,3,4,5,6], // 錆びる
    'V005312':[1,3,4,5,6], // 薄まる
    'V005313':[1,4,5,6], // もてる
    'V005329':[1,3,4,5,6], // 煮える
    'V005341':[1,3,4,5,6], // 透き通る
    'V005346':[1,3,4,5,6], // 冷え込む
    'V005349':[1,3,4,5,6], // 腫れる
    'V005372':[1,4,5,6], // 目立つ
    'V005391':[1,3,4,5,6], // 照れる
    'V005396':[1,3,4,5,6], // 酔う
    'V005397':[1,3,4,5,6], // 澄む
    'V005401':[1,3,4,5,6], // 突き当たる
    'V005417':[1,3,4,6], // 見落とす
    'V005418':[1,3,4,5,6], // 固まる
    'V005422':[1,3,4,5,6], // しみる
    'V005430':[1,3,4,5,6], // 混ざる
    'V005435':[1,3,4,5,6], // 出来上がる
    'V005436':[1,3,4,5,6], // 沈む
    'V005441':[1,3,4,5,6], // 生える
    'V005445':[1,3,4,5,6], // 鳴る
    'V005450':[1,3,4,5,6], // 切れる
    'V005451':[1,3,4,5,6], // 気に入る
    'V005463':[1,3,4,5,6], // 返る
    'V005474':[1,4,5], // 受かる
    'V005478':[1,3,4,5,6], // 憎む
    'V005488':[1,3,4,5,6], // 揃う
    'V005494':[1,3,4,6], // 怠ける
    'V005502':[3,4,6], // 見逃す
    'V005529':[1,3,4,5,6], // 見失う
    'V005530':[1,3,4,5,6], // 散らかる
    'V005542':[1,3,4,5,6], // 潰れる
    'V005549':[1,3,4,5,6], // 思い込む
    'V005551':[1,3,4,6], // 乗り遅れる
    'V005552':[1,3,4,5,6], // 溺れる
    'V005556':[1,3,4,5,6], // 点く
    'V005557':[1,3,4,5,6], // 流れる
    'V005559':[1,3,4,5,6], // あてはまる
    'V005569':[1,3,4,5,6], // 売り切れる
    'V005572':[1,3,4,5,6], // 抜ける
    'V005595':[1,3,4,5,6], // 呆れる
    'V005598':[1,3,4,5,6], // 亡くなる
    'V005604':[1,3,4,5,6], // なくなる
    'V005605':[1,3,4,5,6], // 鳴く
    'V005609':[1,4,5,6], // 儲かる
    'V005612':[1,3,4,5,6], // 優れる
    'V005616':[1,3,4,5,6], // 溶ける
    'V005621':[1,3,4,5,6], // 流行る
    'V005624':[1,3,4,5,6], // たまる
    'V005627':[1,3,4,6], // こぼす
    'V005628':[1,3,4,5,6], // こぼれる
    'V005637':[1,3,4,6], // からかう
    'V005640':[1,3,4,5,6], // しびれる
    'V005648':[1,3,4,5,6], // つまずく
    'V005653':[1,3,4,6], // 騙す
    'V005682':[1,3,4,5,6], // 効く
    'V005695':[1,3,4,5,6], // におう
    'V005700':[1,3,4,5,6], // 吠える
    'V005704':[1,3,4,5,6], // 漏れる
    'V005716':[1,3,4,6], // 寝過ごす
    'V005721':[1,3,4,5,6], // まとまる
    'V005724':[1,3,4,5,6], // 寝ぼける
    'V005733':[1,3,4,5,6], // 吐く
    'V005734':[1,3,4,5,6], // 載る
    'V005736':[1,3,4,5,6], // 亡くす
    'V005738':[1,3,4,5,6], // 混む
    'V005743':[1,3,4,5,6], // 損する
    'V005744':[1,4,5,6], // 得する
    'V005788':[1,4,5,6], // お世話になる
    // v2.90 (V290-VERB-LIMITS-SHEET-001, accepted 2026-12-17): the accepted NONVOL/HARMFUL class rules for the v2.90 verbs, and かむ.
    'V006233':[1,3,4,5,6], // うまくいく
    'V006239':[1,3,4,5,6], // 手に入る
    'V006267':[1,3,4,5,6], // なじむ
    'V006271':[1,3,4,5,6], // 年をとる
    'V006273':[1,3,4,5,6], // はがれる
    'V006275':[1,3,4,5,6], // 付く
    'V006277':[1,3,4,6], // 閉じ込める
    'V006289':[1,3,4,5,6], // 気がつく
    'V006305':[1,2,3,4,5,6], // かむ (鼻をかむ; base drills cannot supply 鼻を: BASE_EXCLUDE)
    'V006376':[1,3,4,5,6], // 目が覚める
    // v3.00 (V300-VERB-LIMITS-SHEET-001, accepted 2026-12-18): the accepted NONVOL class rule for the v3.00 NONVOL verbs.
    'V006424':[1,3,4,5,6], // 見慣れる
    'V006468':[1,3,4,5,6], // 逃す
    'V006482':[1,3,4,5,6], // 吹き飛ぶ
    'V006488':[1,3,4,5,6], // 挟まる
    'V006510':[1,3,4,5,6], // 上回る
    'V006527':[1,3,4,5,6], // 焦がす
    // Owner decision 2026-12-18: 澄ます and とかす get no base drills (the drills cannot supply 耳を／髪を), as かむ.
    'V006511':[1,2,3,4,5,6], // 澄ます
    'V006540':[1,2,3,4,5,6], // とかす
    'V006645':[1,3,4,5,6], // 薄れる (NONVOL, V310-VERB-LIMITS-SHEET-001)
    'V006688':[1,3,4,5,6], // 休まる (NONVOL, V310-VERB-LIMITS-SHEET-001)
    'V006695':[1,3,4,5,6], // 出遅れる (NONVOL, V310-VERB-LIMITS-SHEET-001)
    'V006714':[1,3,4,5,6], // 報われる (NONVOL, V310-VERB-LIMITS-SHEET-001)
    'V006780':[1,3,4,5,6], // 結びつく (NONVOL, V310-VERB-LIMITS-SHEET-001)
    'V006797':[1,3,4,5,6], // 飛び交う (NONVOL, V310-VERB-LIMITS-SHEET-001)
  }).map(([id,ns])=>[id,Object.freeze(new Set(ns.map(n=>'GP'+String(n).padStart(6,'0'))))])));
  function apply(v,patternId,options){
    const p0=patternRegistry.getById(patternId);
    if(p0&&isV320Variant(options)&&(V320||options.v320Tables))return applyV320(v,p0,options,options.v320Tables||V320);
    if(p0&&v&&!(options&&options.ignoreBaseClass)&&BASE_CLASS_EXCLUDE[v.id]&&BASE_CLASS_EXCLUDE[v.id].has(p0.id))throw Object.assign(new Error(p0.id+' is not a default drill for the verb '+v.japanese+' (verb class)'),{baseClassDrill:true});
    if(p0&&v&&!(options&&options.ignoreKeigoDrill)&&KEIGO_DRILL_EXCLUDE[v.japanese]&&KEIGO_DRILL_EXCLUDE[v.japanese].has(p0.id))throw Object.assign(new Error(p0.id+' is not a default drill for the honorific or humble verb '+v.japanese),{keigoDrill:true});
    if(p0&&V280_IDS.has(p0.id)&&(V280||(options&&options.v280Tables)))return applyV280(v,p0,options);
    if(p0&&V290_IDS.has(p0.id)&&(V290||(options&&options.v290Tables)))return applyV280(v,p0,options,(options&&options.v290Tables)||V290,'v2.90');
    if(p0&&V300_IDS.has(p0.id)&&(V300||(options&&options.v300Tables)))return applyV300(v,p0,options,(options&&options.v300Tables)||V300);
    if(p0&&V310_IDS.has(p0.id)&&(V310||(options&&options.v310Tables)))return applyV310(v,p0,options,(options&&options.v310Tables)||V310);
    if(p0&&V210_DETECTION_ONLY.has(p0.id))throw new Error('Pattern is detection-only and cannot be generated: '+p0.id);
    if(p0&&V210_IDS.has(p0.id)){if(!v)throw new Error('Grammar pattern requires vocabulary');return applyV210(v,p0,options);}
    if(p0&&V220_IDS.has(p0.id)){if(!v)throw new Error('Grammar pattern requires vocabulary');return applyV220(v,p0,options);}
    if(p0&&V230_IDS.has(p0.id)){if(!v)throw new Error('Grammar pattern requires vocabulary');return applyV230(v,p0,options);}
    if(p0&&V250_IDS.has(p0.id)){if(!v)throw new Error('Grammar pattern requires vocabulary');return applyV250(v,p0,options);}
    if(p0&&V180_IDS.has(p0.id)){if(!v)throw new Error('Grammar pattern requires vocabulary');
      // 〜が (but) defaults to the polite form (食べますが, 高いですが), as in the Core Examples; others default to plain.
      const polite=p0.id==='GP000035'?!(options&&options.polite===false):!!(options&&options.polite);
      return applyV180(v,p0,polite);}
    assertVerb(v);const p=patternRegistry.getById(patternId);if(!p) throw new Error('Unknown grammar pattern: '+patternId);if(!GENERATIVE_IDS.has(p.id))throw new Error('Pattern is detection-only and cannot be generated from a bare verb: '+p.id);const polite=!(options&&options.polite===false);let f,stem,rstem,suffix;
    switch(p.id){
      case 'GP000001':f=formById(v,'CF009');suffix='ください';return generated(v,p,'CF009',f.surface,f.reading,f.surface+suffix,f.reading?f.reading+suffix:null);
      case 'GP000002':f=formById(v,'CF009');suffix=polite?'います':'いる';return generated(v,p,'CF009',f.surface,f.reading,f.surface+suffix,f.reading?f.reading+suffix:null,polite?'polite':'plain');
      case 'GP000003':stem=masuStem(v);rstem=masuStemReading(v);suffix=polite?'たいです':'たい';return generated(v,p,'CF002',stem,rstem,stem+suffix,rstem?rstem+suffix:null,polite?'polite':'plain');
      case 'GP000004':f=formById(v,'CF009');suffix='もいいです';return generated(v,p,'CF009',f.surface,f.reading,f.surface+suffix,f.reading?f.reading+suffix:null);
      case 'GP000005':f=formById(v,'CF009');suffix='はいけません';return generated(v,p,'CF009',f.surface,f.reading,f.surface+suffix,f.reading?f.reading+suffix:null);
      case 'GP000006':
        f=formById(v,'CF003');if(!f.surface.endsWith('ない')) throw new Error('CF003 must end in ない for this pattern');stem=f.surface.slice(0,-2)+'なければ';
        if(f.reading&&!f.reading.endsWith('ない')) throw new Error('CF003 reading must end in ない for this pattern');rstem=f.reading?f.reading.slice(0,-2)+'なければ':null;
        return generated(v,p,'CF003',f.surface,f.reading,stem+'なりません',rstem?rstem+'なりません':null);
    }
  }
  function applyAll(v,options){
    const ids=new Set([...GENERATIVE_IDS,...(options&&options.includeV180?V180_IDS:[]),...(options&&options.includeV210?V210_IDS:[]),...(options&&options.includeV220?V220_IDS:[]),...(options&&options.includeV230?V230_IDS:[]),...(options&&options.includeV250?V250_IDS:[])]);
    return patternRegistry.patterns.filter(p=>ids.has(p.id)).map(p=>{try{return apply(v,p.id,options);}catch(e){if(e.keigoDrill||e.baseClassDrill||V180_IDS.has(p.id)||V210_IDS.has(p.id)||V220_IDS.has(p.id)||V230_IDS.has(p.id)||V250_IDS.has(p.id))return null;throw e;}}).filter(Boolean);
  }
  const V330_ITEM_IDS=Object.freeze(V330?Object.keys(V330.pairs):[]);
  // v3.50 F35-001: the 390 accepted context items (v3.00, v3.20, v3.30) with their pattern and word, for Context drills.
  const CONTEXT_ITEMS=Object.freeze([...(V300?Object.keys(V300.items).map(id=>[id,V300.items[id]]):[]),...V320_ITEM_IDS.map(id=>[id,v320Item(V320,id)])]
    .map(([id,it])=>Object.freeze({id,patternId:it.patternId,masterId:it.masterId})));
  return Object.freeze({CONTEXT_ITEMS,V330_ITEM_IDS,V320_IDS,V320_VARIANTS,V320_WORDS,V320_HELP,V310_IDS:Object.freeze(V310?[...V310_IDS]:[]),V310_VARIANTS,V310_HELP,V280_IDS:Object.freeze(V280?[...V280_IDS]:[]),V280_VARIANTS,V280_HELP,V290_IDS:Object.freeze(V290?[...V290_IDS]:[]),V290_VARIANTS,V290_HELP,V300_IDS:Object.freeze(V300?[...V300_IDS]:[]),V300_VARIANTS,V300_HELP,NO_NA_TOKI,BASE_CLASS_EXCLUDE:Object.freeze(Object.fromEntries(Object.entries(BASE_CLASS_EXCLUDE).map(([id,s])=>[id,Object.freeze([...s].sort())]))),KEIGO_DRILL_EXCLUDE:Object.freeze(Object.fromEntries(Object.entries(KEIGO_DRILL_EXCLUDE).map(([w,s])=>[w,Object.freeze([...s].sort())]))),V250_IDS:Object.freeze([...V250_IDS]),V250_VARIANTS,V250_BA_HODO:Object.freeze([...V250_BA_HODO]),V230_IDS:Object.freeze([...V230_IDS]),V230_VARIANTS,V230_INSTANT:Object.freeze([...V230_INSTANT]),apply,applyAll,GENERATIVE_IDS:Object.freeze([...GENERATIVE_IDS]),V180_IDS:Object.freeze([...V180_IDS]),V210_IDS:Object.freeze([...V210_IDS]),V210_DETECTION_ONLY:Object.freeze([...V210_DETECTION_ONLY]),V210_VARIANTS,V220_IDS:Object.freeze([...V220_IDS]),V220_VARIANTS,V220_STATIVE_SKIP:Object.freeze([...STATIVE_SKIP]),V220_NONCONTROL:Object.freeze([...NONCONTROL]),V220_HARMFUL:Object.freeze([...HARMFUL]),V220_TRIAL_SKIP:Object.freeze([...TRIAL_SKIP]),V220_KEIGO_SKIP:Object.freeze([...KEIGO_SKIP])});
});
