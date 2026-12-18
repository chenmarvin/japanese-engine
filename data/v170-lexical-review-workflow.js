'use strict';

// Deterministic review-workflow summary. It does not promote vocabulary.
const queue = require('./v170-source005-review-queue.js');
const gate = require('./v170-lexical-quality-gate.js');
const canonical = require('./v170-canonical-collision-gate.js');
const key = r => JSON.stringify([r.japanese.normalize('NFKC').trim(),r.kana.normalize('NFKC').trim()]);
const queueById = new Map(queue.records.map(r => [r.selectionId,r]));

function assess(proposals) {
  if(!Array.isArray(proposals)) throw new TypeError('Review proposals must be an array');
  const duplicateCanonical = new Set(canonical.duplicateIndices(proposals));
  const idCounts = new Map();
  const surfaceCounts = new Map();
  const entryCounts = new Map();
  for(const proposal of proposals) {
    const id = proposal && proposal.selectionId;
    if(typeof id !== 'string' || !id) continue;
    idCounts.set(id,(idCounts.get(id)||0)+1);
    const source=queueById.get(id);
    if(source) {
      const surface=key(source);
      surfaceCounts.set(surface,(surfaceCounts.get(surface)||0)+1);
      const entry=String(source.sourceEntryId);
      entryCounts.set(entry,(entryCounts.get(entry)||0)+1);
    }
  }
  const results = proposals.map((proposal,index) => {
    const id = proposal && proposal.selectionId;
    const source = queueById.get(id);
    const blockers = [...gate.evaluate(proposal).blockers];
    if(duplicateCanonical.has(index)) blockers.push('DUPLICATE_CANONICAL_PROPOSAL');
    if(idCounts.get(id)>1) blockers.push('DUPLICATE_SELECTION_REVIEW');
    if(source) {
      if(surfaceCounts.get(key(source))>1) blockers.push('DUPLICATE_REVIEW_SURFACE');
      if(entryCounts.get(String(source.sourceEntryId))>1) blockers.push('DUPLICATE_SOURCE_ENTRY_REVIEW');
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
