(function(root,factory){
  const data=factory(
    typeof module==='object' && module.exports
      ? require('./n4-review-001.js')
      : root.JapaneseN4Review001,
    typeof module==='object' && module.exports
      ? require('./n4-batch001.js')
      : root.JapaneseN4Batch001
  );

  if(typeof module==='object' && module.exports){
    module.exports=data;
  }else{
    root.JapaneseN4LexicalReview001=data;
  }
})(
  typeof globalThis!=='undefined' ? globalThis : this,
  function(review,batch){
    if(!review || !Array.isArray(review.accepted)){
      throw new Error(
        'N4-LEXICAL-REVIEW-001 requires N4-REVIEW-001 accepted candidates'
      );
    }

    if(!batch || !Array.isArray(batch.entries)){
      throw new Error(
        'N4-LEXICAL-REVIEW-001 requires N4-B001 vocabulary entries'
      );
    }

    if(review.accepted.length!==200){
      throw new Error(
        'N4-LEXICAL-REVIEW-001 requires exactly 200 accepted candidates'
      );
    }

    if(batch.entries.length!==200){
      throw new Error(
        'N4-LEXICAL-REVIEW-001 requires exactly 200 promoted vocabulary entries'
      );
    }

    const candidateById=new Map(
      review.accepted.map(candidate=>[
        candidate.id,
        candidate
      ])
    );

    if(candidateById.size!==200){
      throw new Error(
        'N4-LEXICAL-REVIEW-001 candidate IDs must be unique'
      );
    }

    const entries=batch.entries.map(vocabulary=>{
      const candidate=candidateById.get(
        vocabulary.candidateRef
      );

      if(!candidate){
        throw new Error(
          vocabulary.id+
          ': candidateRef does not resolve in N4-REVIEW-001'
        );
      }

      if(
        vocabulary.japanese!==candidate.japanese ||
        vocabulary.kana!==candidate.kana ||
        vocabulary.pos!==candidate.pos
      ){
        throw new Error(
          vocabulary.id+
          ': promoted lexical identity differs from N4-REVIEW-001'
        );
      }

      const sourceEvidence=Array.isArray(
        candidate.evidenceRefs
      )
        ? candidate.evidenceRefs
        : [];

      if(!sourceEvidence.includes('N4-SRC-001')){
        throw new Error(
          vocabulary.id+
          ': N4-SRC-001 provenance missing'
        );
      }

      return Object.freeze({
        ...vocabulary,
        status:'Reviewed',
        confidence:'High',
        evidenceRefs:Object.freeze([
          ...sourceEvidence,
          'N4-LEXICAL-REVIEW-001'
        ])
      });
    });

    return Object.freeze({
      reviewId:'N4-LEXICAL-REVIEW-001',
      sourceReviewId:review.reviewId,
      sourceBatchId:batch.batchId,
      entries:Object.freeze(entries)
    });
  }
);
