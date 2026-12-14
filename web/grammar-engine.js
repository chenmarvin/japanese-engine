(function(root,factory){
  const api=factory(
    typeof module==='object'&&module.exports?require('./grammar-patterns.js'):root.JapaneseGrammarPatterns,
    typeof module==='object'&&module.exports?require('./conjugation-engine.js'):root.JapaneseConjugationEngine,
    typeof module==='object'&&module.exports?require('./adjective-engine.js'):root.JapaneseAdjectiveEngine
  );
  if(typeof module==='object'&&module.exports) module.exports=api;
  root.JapaneseGrammarEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(patternRegistry,conjugationEngine,adjectiveEngine){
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
        if(isI||isNa){f=adjForm(v,'attributive');return out(f.formDefinitionId,f.surface,f.reading,f.surface+'とき',cat(f.reading,'とき'));}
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
  // repeat (開く あく／ひらく). Empty until the owner's sheets are accepted; then filled from web/data/v270-base-patterns.js
  // effective() and checked by tests/v270-base-patterns.test.js. A drill safeguard, not a claim that the forms are wrong.
  // ignoreBaseClass reads the pre-v2.70 outputs (AC-F27-001-03). Numbers are GP IDs (GP000003 → 3).
  const BASE_CLASS_EXCLUDE=Object.freeze(Object.fromEntries(Object.entries({
  }).map(([id,ns])=>[id,Object.freeze(new Set(ns.map(n=>'GP'+String(n).padStart(6,'0'))))])));
  function apply(v,patternId,options){
    const p0=patternRegistry.getById(patternId);
    if(p0&&v&&!(options&&options.ignoreBaseClass)&&BASE_CLASS_EXCLUDE[v.id]&&BASE_CLASS_EXCLUDE[v.id].has(p0.id))throw Object.assign(new Error(p0.id+' is not a default drill for the verb '+v.japanese+' (verb class)'),{baseClassDrill:true});
    if(p0&&v&&!(options&&options.ignoreKeigoDrill)&&KEIGO_DRILL_EXCLUDE[v.japanese]&&KEIGO_DRILL_EXCLUDE[v.japanese].has(p0.id))throw Object.assign(new Error(p0.id+' is not a default drill for the honorific or humble verb '+v.japanese),{keigoDrill:true});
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
    return patternRegistry.patterns.filter(p=>ids.has(p.id)).map(p=>{try{return apply(v,p.id,options);}catch(e){if(e.keigoDrill||V180_IDS.has(p.id)||V210_IDS.has(p.id)||V220_IDS.has(p.id)||V230_IDS.has(p.id)||V250_IDS.has(p.id))return null;throw e;}}).filter(Boolean);
  }
  return Object.freeze({BASE_CLASS_EXCLUDE:Object.freeze(Object.fromEntries(Object.entries(BASE_CLASS_EXCLUDE).map(([id,s])=>[id,Object.freeze([...s].sort())]))),KEIGO_DRILL_EXCLUDE:Object.freeze(Object.fromEntries(Object.entries(KEIGO_DRILL_EXCLUDE).map(([w,s])=>[w,Object.freeze([...s].sort())]))),V250_IDS:Object.freeze([...V250_IDS]),V250_VARIANTS,V250_BA_HODO:Object.freeze([...V250_BA_HODO]),V230_IDS:Object.freeze([...V230_IDS]),V230_VARIANTS,V230_INSTANT:Object.freeze([...V230_INSTANT]),apply,applyAll,GENERATIVE_IDS:Object.freeze([...GENERATIVE_IDS]),V180_IDS:Object.freeze([...V180_IDS]),V210_IDS:Object.freeze([...V210_IDS]),V210_DETECTION_ONLY:Object.freeze([...V210_DETECTION_ONLY]),V210_VARIANTS,V220_IDS:Object.freeze([...V220_IDS]),V220_VARIANTS,V220_STATIVE_SKIP:Object.freeze([...STATIVE_SKIP]),V220_NONCONTROL:Object.freeze([...NONCONTROL]),V220_HARMFUL:Object.freeze([...HARMFUL]),V220_TRIAL_SKIP:Object.freeze([...TRIAL_SKIP]),V220_KEIGO_SKIP:Object.freeze([...KEIGO_SKIP])});
});
