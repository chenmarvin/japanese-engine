(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.JapaneseParticleEvidence=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  function normalize(japanese){
    return typeof japanese==='string'
      ? japanese.trim().replace(/[。！？!?]$/,'')
      : '';
  }

  function freezeEvidence(particle,role,matched){
    return Object.freeze({particle,role,matched});
  }

  function clauses(s){
    return s.split(/[。！？!?]+/).map(x=>x.trim()).filter(Boolean);
  }

  /*
   * Particle Evidence is intentionally conservative.
   *
   * Controlled structural evidence:
   *
   *   SP000005  action-location で
   *   SP000006  companion と
   *   SP000012  means/instrument で
   *   SP000013  quotation と
   *
   * Additional semantic evidence:
   *
   *   PE-001    additive も
   *
   * PE-001 does not imply a structural SP match.
   * Surface particles alone are insufficient evidence.
   * Recognition is conservative, not full morphological analysis.
   */

  const meansHeads=[
    '電車','自転車','飛行機','バス','地下鉄','自動車','車','新幹線',
    '舟',
    '箸','ナイフ','字引','辞書','辞典','鉛筆','日本語','石鹸','石けん',
    'フォーク','カメラ','コップ','ペン','スプーン','タクシー',
    'テープレコーダー','カップ','テレビ','電報','ワープロ',
    'パソコン','電話','ステレオ','スクリーン','新聞'
  ];

  const locationHeads=[
    '学校','図書館','駅','会社','病院','公園','教室','スーパー',
    'レストラン','庭','大学','美術館','新聞社','川','神社',
    '店','家','部屋','カラオケ',
    'プール','事務所','工場','銀行','道','空港','交番','台所',
    '郵便局','食堂','デパート','喫茶店',
    '更衣室','地域',
    '日本','京都','新宿','台湾',
    'ここ','外'
  ];

  const locationSuffixes=[
    'の中','の入口','の近く','の前','の食堂','の下'
  ];

  const companionHeads=[
    '人','友達','家族','先生','子供','子ども',
    '母','父','兄','姉','弟','妹','同僚',
    'お父さん','お母さん','お兄さん','お姉さん',
    'おじいさん','おばあさん',
    '田中さん','犬','猫'
  ];

  function endsWithAny(text,values){
    /*
     * Controlled heads may overlap (for example 店 / 喫茶店).
     * Prefer the most specific, longest matching head rather than
     * depending on registry order.
     */
    return values
      .filter(x=>text.endsWith(x))
      .sort((a,b)=>b.length-a.length)[0] || null;
  }

  /*
   * Return a conservative local nominal candidate immediately before a
   * particle.  This is not a general Japanese tokenizer.
   *
   * We deliberately use clause/topic/object boundaries only when they form
   * recognizable structural material.  Semantic allow-lists below make the
   * final decision.
   */
  function localBefore(text,index){
    const left=text.slice(0,index);

    const separators=['、','「','」'];
    let boundary=-1;

    for(const x of separators)
      boundary=Math.max(boundary,left.lastIndexOf(x));

    /*
     * These grammatical markers are useful boundaries when they occur before
     * a controlled head.  Because classification subsequently requires a
     * controlled semantic head, lexical occurrences cannot by themselves
     * create evidence.
     */
    for(const x of ['は','が','を','に','へ','も'])
      boundary=Math.max(boundary,left.lastIndexOf(x));

    return left.slice(boundary+1).trim();
  }

  function isVerbConjunctiveDe(text,index){
    const left=text.slice(0,index);
    const after=text.slice(index+1);

    /*
     * Godan -ぶ/-む/-ぬ → んで and other common conjunctive/progressive
     * surfaces represented in the controlled corpus.
     */
    if(
      /(?:ん)$/.test(left) &&
      /^(?:、|いる|います|いました|いません|いて|くれ|$)/.test(after)
    ) return true;

    /*
     * Lexical verb surfaces containing で, e.g. できる / できます.
     */
    if(
      /(?:^|[^一-龯ぁ-んァ-ン])?でき/.test(text.slice(Math.max(0,index-1))) ||
      /^き(?:る|ます|ました|ません)/.test(after)
    ){
      const before=text.slice(Math.max(0,index-1),index);
      if(before==='')return true;
    }

    return false;
  }

  function classifyDe(segment,add){
    for(let i=0;i<segment.length;i++){
      if(segment[i]!=='で')continue;

      const left=segment.slice(0,i);
      const after=segment.slice(i+1);

      // です / でした / でしょう...
      if(/^す/.test(after))continue;

      // ので conjunction.
      if(left.endsWith('の'))continue;

      // まで is a separate particle.
      if(left.endsWith('ま'))continue;

      // lexical でも / だれでも etc.
      if(after.startsWith('も'))continue;

      // temporal 後で.
      if(left.endsWith('後') || left.endsWith('あと'))continue;

      // lexical おいで.
      if(left.endsWith('おい'))continue;

      // verb conjunctive/progressive forms.
      if(isVerbConjunctiveDe(segment,i))continue;

      const before=localBefore(segment,i);
      if(!before)continue;

      const means=endsWithAny(before,meansHeads);
      if(means){
        add('で','means-instrument',`${means}で`);
        continue;
      }

      /*
       * Recover a controlled atomic location at the end of the local phrase.
       *
       * This allows:
       *   友達とカラオケで...
       *   母とデパートで...
       *
       * while requiring a grammatical boundary before a suffix-matched head,
       * so lexical collisions such as 家庭 -> 庭 are not accepted.
       */
      const locationCandidate=endsWithAny(before,locationHeads);

      const locationPrefix=
        locationCandidate
          ? before.slice(0,-locationCandidate.length)
          : '';

      /*
       * Controlled location heads may be:
       *
       *   - atomic: 学校で
       *   - 同じ + head: 同じ会社で
       *   - preceded by a real grammatical boundary
       *   - modified by an i-adjective: 涼しい地域で
       *
       * Do not treat the final の inside demonstratives such as この as
       * a genitive boundary.
       */
      const grammaticalLocationBoundary=
        locationPrefix &&
        !/(?:この|その|あの|どの)$/.test(locationPrefix) &&
        /[のと、。「」！？!?はがをにへも]$/.test(locationPrefix);

      const iAdjectiveModifiedLocation=
        locationPrefix &&
        /い$/.test(locationPrefix);

      const locationHead=
        locationCandidate &&
        (
          before===locationCandidate ||
          before===`同じ${locationCandidate}` ||
          grammaticalLocationBoundary ||
          iAdjectiveModifiedLocation
        )
          ? locationCandidate
          : null;

      const locationSuffix=endsWithAny(before,locationSuffixes);

      if(!locationHead && !locationSuffix)continue;

      const location=locationSuffix ? before : locationHead;

      /*
       * Japanese clause-local predicate governance:
       *
       * Location で belongs to the verbal event in the clause it modifies.
       * A later matrix adjective/copula does not cancel that relation:
       *
       *   学校で間違えて恥ずかしかったです
       *   日本で働くのが夢です
       *
       * Conversely, when the material immediately governed by で is itself
       * stative/copular, it is not SP000005.
       */
      const predicate=after.startsWith('は') ? after.slice(1) : after;

      /*
       * The governing predicate must be resolved inside the local clause.
       *
       * A comma may merely mark a pause:
       *
       *   学校で、本を読みます
       *
       * but an overt topic/subject immediately after that comma starts a
       * new clause whose predicate must not be attached back to the earlier
       * location:
       *
       *   果物の中で、りんごが一番好きです
       *   学校で、友達は本を読みます
       *
       * We therefore reject only an explicit comma + topic/subject reset,
       * rather than treating every comma as a clause boundary.
       */
      const commaTail=
        predicate.startsWith('、')
          ? predicate.slice(1)
          : null;

      const clauseResetAfterComma=
        commaTail!==null &&
        /^[^、。！？!?]+(?:は|が)/.test(commaTail);

      if(clauseResetAfterComma)
        continue;

      /*
       * A comma without a clause reset remains inside the governing clause.
       */
      const governedPredicate=
        commaTail!==null
          ? commaTail
          : predicate;

      /*
       * First recognize an overt embedded/local verbal event.
       *
       * - ～て conjunctive event followed by another predicate
       * - dictionary-form event nominalized by の／こと
       *
       * Sentence-final adjective/copula does not cancel an already
       * established local verbal event.
       */
      /*
       * Strong te-form surface families can be recognized directly, except
       * that ～いで must not consume adjective + copular です:
       *
       *   寒いです  !=  寒 + いで
       *
       * Residual regular ～て requires following predicate material.  This
       * preserves forms such as 食べて／見て／起きて／間違えて without
       * treating an arbitrary character sequence ending in て as a complete
       * verbal event.
       */
      const strongTeEvent=
        /^(?:[^、。！？!?]*?(?:って|いて|して|んで))/.test(governedPredicate) ||
        /^(?:[^、。！？!?]*?いで)(?!す)/.test(governedPredicate);

      const residualTeEvent=
        /^(?:[^、。！？!?]+て)(?=[^、。！？!?]+(?:ます|ました|ません|ない|なかった|い|かった|る|う|く|ぐ|す|つ|ぬ|ぶ|む))/.test(governedPredicate);

      const nominalizedVerbalEvent=
        /^(?:[^、。！？!?]*?(?:る|う|く|ぐ|す|つ|ぬ|ぶ|む))(?:の|こと)(?:が|は|を|に)/.test(governedPredicate);

      const localVerbalEvent=
        strongTeEvent ||
        residualTeEvent ||
        nominalizedVerbalEvent;

      if(localVerbalEvent){
        add('で','action-location',`${location}で`);
        continue;
      }

      /*
       * Direct stative/copular predicates remain outside SP000005.
       */
      if(
        /(?:ありません|有名です|好きです|嫌いです|上手です|下手です|便利です|大切です)$/.test(governedPredicate)
      ) continue;

      /*
       * Never allow copular ～です to satisfy the godan final-す branch.
       */
      if(/です$/.test(governedPredicate))
        continue;

      /*
       * Otherwise SP000005 requires a directly governed verbal event.
       */
      if(
        !/(?:ます|ません|ました|ませんでした|ています|っていません|る|う|く|ぐ|す|つ|ぬ|ぶ|む)$/.test(governedPredicate)
      ) continue;

      add('で','action-location',`${location}で`);
    }
  }

  function isLexicalTo(text,index){
    const left=text.slice(0,index);
    const right=text.slice(index);

    if(right.startsWith('とても'))return true;
    if(right.startsWith('とき'))return true;

    if(/きっ$/.test(left))return true;
    if(/ほ$/.test(left) && right.startsWith('とんど'))return true;
    if(/やっ$/.test(left) && right.startsWith('と'))return true;
    if(/ちっ$/.test(left) && right.startsWith('と'))return true;
    if(/とう$/.test(left) && right.startsWith('とう'))return true;
    if(/すっ$/.test(left) && right.startsWith('と'))return true;

    // nominalizer こと.
    if(/こ$/.test(left) && right.startsWith('と'))return true;

    return false;
  }

  function isConditionalTo(text,index){
    const left=text.slice(0,index);
    const after=text.slice(index+1);

    /*
     * Controlled boundary recognition for ～と conditionals.
     * A following comma is strong evidence in the current corpus.
     */
    if(
      after.startsWith('、') &&
      /(?:ない|る|う|く|ぐ|す|つ|ぬ|ぶ|む|い)$/.test(left)
    ) return true;

    /*
     * ～とき is lexicalized as とき rather than companion と.
     */
    if(after.startsWith('き'))return true;

    return false;
  }

  function isQuotationOrContentTo(text,index){
    const after=text.slice(index+1);

    // Thought/content quotation.
    if(/^(?:思います|思う|申します|申す)/.test(after))return true;

    // Naming/calling quotation/content relation.
    if(/^(?:呼んで|呼びます|呼ぶ)/.test(after))return true;

    return false;
  }

  function classifyTo(segment,add){
    /*
     * Controlled explicit quotation SP000013.
     */
    for(const m of segment.matchAll(/」と(?=言(?:います|う)$)/g))
      add('と','quotation',m[0]);

    /*
     * Remove quoted strings from companion consideration.
     */
    const masked=segment.replace(
      /「[^」]*」と(?=言(?:います|う)$)/g,
      '「」'
    );

    for(let i=0;i<masked.length;i++){
      if(masked[i]!=='と')continue;

      if(isLexicalTo(masked,i))continue;
      if(isConditionalTo(masked,i))continue;
      if(isQuotationOrContentTo(masked,i))continue;

      const before=localBefore(masked,i);
      if(!before)continue;

      const companion=endsWithAny(before,companionHeads);
      if(!companion)continue;

      const after=masked.slice(i+1);

      /*
       * Explicit three-or-more-member NとNとN... enumeration is not
       * companion evidence.
       *
       * Reject both と occurrences in:
       *   父と母と子どもが三人います
       *
       * Preserve ordinary two-participant constructions:
       *   友達と映画を見ます
       *   田中さんと奥さんは一緒に旅行します
       *   兄と私は同じ会社で働いています
       */
      const nextCoordination=
        /^[^、。「」！？!?]+と/.test(after);

      const previousTo=masked.lastIndexOf('と',i-1);
      const previousCoordination=
        previousTo>=0 &&
        !/[、。「」！？!?はがをにへも]/.test(
          masked.slice(previousTo+1,i)
        );

      if(nextCoordination || previousCoordination)
        continue;

      /*
       * Exclude copular relations such as 母と一緒です.
       */
      if(/です$/.test(after) && !/(?:ます|ました|ています)$/.test(after))
        continue;

      /*
       * Require a verbal event.  Unlike the previous implementation, do not
       * maintain a small approved verb list: SP000006 describes the semantic
       * co-participant relation, not a fixed verb vocabulary.
       */
      if(
        !/(?:ます|ません|ました|ませんでした|ています|る|う|く|ぐ|す|つ|ぬ|ぶ|む)$/.test(after)
      ) continue;

      add('と','companion',`${companion}と`);
    }
  }

  /*
   * PE-001: conservative additive particle も evidence.
   * Exclude negative-polarity expressions and bound grammar.
   */
  function classifyMo(segment,add){
    // Mask controlled non-additive grammar without changing offsets.
    const masked=segment.replace(
      /けれども|かもしれ(?:ません|ない)/g,
      m=>'¤'.repeat(m.length)
    );
    // Controlled additive も after the compound particle について.
    const aboutPattern=/([^、。！？!?\\s]+?)についても/g;
    for(const match of segment.matchAll(aboutPattern)){
      const phrase=match[1].split(/[はがをにへでと]/).pop();
      if(phrase){
        add('も','additive',`${phrase}についても`);
      }
    }

    const pattern=/((?:子ども|子供|こども)|[^、\sはがをにへでとも。！？!?¤]+)も/g;
    let match;

    while((match=pattern.exec(masked))!==null){
      const before=match[1];
      const after=masked.slice(match.index+match[0].length);

      // Lexical 子ども / 子供 is accepted only when
      // followed by a separate additive も.
      if(/(?:子ど|こど)$/.test(before))
        continue;

      if(/(?:いつ)$/.test(before))
        continue;

      if(/(?:何|なに|誰|だれ|一度|少し|全然)$/.test(before))
        continue;

      if(/^(?:ない|ありません|いません|できません)/.test(after))
        continue;

      if(/^(?:いい|よい|構わない|かまわない)/.test(after))
        continue;

      // Exclude lexical もの, but retain additive ものも.
      if(after.startsWith('の')){
        if(after.startsWith('のも')){
          add('も','additive',`${before}ものも`);
          pattern.lastIndex+=2;
        }
        continue;
      }

      // Permit controlled compound particle についても.
      if(/(?:て|で)$/.test(before) &&
         !before.endsWith('について'))
        continue;

      add('も','additive',`${before}も`);
    }
  }

  function analyze(japanese){
    const s=normalize(japanese);
    if(!s)return Object.freeze([]);

    const out=[];

    const add=(particle,role,matched)=>{
      if(!out.some(
        x=>x.particle===particle &&
           x.role===role &&
           x.matched===matched
      )){
        out.push(freezeEvidence(particle,role,matched));
      }
    };

    for(const segment of clauses(s)){
      classifyDe(segment,add);
      classifyTo(segment,add);
      classifyMo(segment,add);
    }

    return Object.freeze(out);
  }

  function hasRole(japanese,particle,role){
    return analyze(japanese).some(
      x=>x.particle===particle && x.role===role
    );
  }

  return Object.freeze({analyze,hasRole});
});
