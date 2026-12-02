'use strict';
// Recheck the proposed canonical identity, not just the immutable source form.
// No collision result creates a review decision or mutates the Master.
const master = require('./v170-master-baseline.js');
const normalize = value => typeof value === 'string' ? value.normalize('NFKC').trim() : '';
const key = (headword, kana) => JSON.stringify([headword, kana]);
const exact = new Map(), readings = new Map();
for (const row of master.entries) {
  const headword = normalize(row.japanese), kana = normalize(row.kana);
  const identity = key(headword, kana);
  if (!exact.has(identity)) exact.set(identity, []);
  if (!readings.has(kana)) readings.set(kana, []);
  exact.get(identity).push(row.id);
  readings.get(kana).push(row.id);
}
function identity(record) {
  if (!record) return null;
  const headword = normalize(record.canonicalHeadword);
  const supplied = record.correctedKana;
  const kana = supplied == null || (typeof supplied === 'string' && !supplied.trim())
    ? normalize(record.kana) : normalize(supplied);
  return headword && kana ? {headword, kana, key: key(headword, kana)} : null;
}
function inspect(record, distinctDecision = 'DISTINCT_LEXEME_REVIEWED') {
  const proposed = identity(record);
  const exactMasterIds = proposed ? [...(exact.get(proposed.key) || [])] : [];
  const sameKanaMasterIds = proposed ? [...(readings.get(proposed.kana) || [])] : [];
  const blockers = [];
  if (!proposed) blockers.push('CANONICAL_IDENTITY_REQUIRED');
  if (exactMasterIds.length) blockers.push('CANONICAL_MASTER_COLLISION');
  if (sameKanaMasterIds.length && record.sameKanaDecision !== distinctDecision) {
    blockers.push('CANONICAL_SAME_KANA_REVIEW_REQUIRED');
  }
  return Object.freeze({headword: proposed?.headword || '', kana: proposed?.kana || '',
    exactMasterIds: Object.freeze(exactMasterIds), sameKanaMasterIds: Object.freeze(sameKanaMasterIds),
    blockers: Object.freeze(blockers), promotionPerformed: false});
}
function duplicateIndices(proposals) {
  if (!Array.isArray(proposals)) throw new TypeError('Proposals must be an array');
  const keys = proposals.map(record => identity(record)?.key || null);
  const counts = new Map();
  for (const identity of keys) if (identity) counts.set(identity, (counts.get(identity) || 0) + 1);
  return Object.freeze(keys.flatMap((identity, index) => identity && counts.get(identity) > 1 ? [index] : []));
}
module.exports = Object.freeze({inspect, duplicateIndices});
