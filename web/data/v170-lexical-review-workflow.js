'use strict';

// Deterministic review-workflow summary. It does not promote vocabulary.
const queue = require('./v170-source005-review-queue.js');
const gate = require('./v170-lexical-quality-gate.js');
const key = r => JSON.stringify([r.japanese.normalize('NFKC').trim(),r.kana.normalize('NFKC').trim()]);
const queueById = new Map(queue.records.map(r => [r.selectionId,r]));

function assess(proposals) {
  if(!Array.isArray(proposals)) throw new TypeError('Review proposals must be an array');
  const seenIds = new Set(), seenSurfaces = new Set();
  const results = proposals.map((proposal,index) => {
    const id = proposal && proposal.selectionId;
    const source = queueById.get(id);
    const blockers = [...gate.evaluate(proposal).blockers];
    if(id && seenIds.has(id)) blockers.push('DUPLICATE_SELECTION_REVIEW');
    if(id) seenIds.add(id);
    if(source) {
      const surface = key(source);
      if(seenSurfaces.has(surface)) blockers.push('DUPLICATE_REVIEW_SURFACE');
      seenSurfaces.add(surface);
      if(proposal.sourceBatch !== source.sourceBatch) blockers.push('SOURCE_BATCH_MISMATCH');
    }
    return Object.freeze({
      index,
      selectionId: typeof id === 'string' ? id : null,
      eligible: blockers.length===0,
      blockers: Object.freeze([...new Set(blockers)])
    });
  });
  const eligibleCount=results.filter(r=>r.eligible).length;
  const blockerCounts={};
  for(const r of results) for(const code of r.blockers) blockerCounts[code]=(blockerCounts[code]||0)+1;
  return Object.freeze({
    total:results.length,
    eligibleCount,
    blockedCount:results.length-eligibleCount,
    blockerCounts:Object.freeze(blockerCounts),
    results:Object.freeze(results),
    // A quality-gate pass is not a promotion authorization.
    promotionPerformed:false
  });
}
module.exports=Object.freeze({assess});
