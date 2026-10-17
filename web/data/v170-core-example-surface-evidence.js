'use strict';
// The existing conjugation engine validates dictionary-to-surface transformations.
// POS classifications below are provisional evidence, not reviewer approval.
const conjugation=require('../conjugation-engine.js');
const verbPos=Object.freeze({
 'V170S005D000077':'V1','V170S005D000078':'V1',
 'V170S005D000093':'V1','V170S005D000094':'V1',
 'V170S005D000095':'V1','V170S005D000096':'V1',
 'V170S005D000102':'V1','V170S005D000104':'V1',
 'V170S005D000105':'V1','V170S005D000114':'V1',
 'V170S005D000138':'V2','V170S005D000146':'V1',
 'V170S005D000155':'V2'
});
// Orthography and semantic irregularities require explicit, traceable evidence.
const orthographicSurfaces=Object.freeze({
 'V170S005D000118':Object.freeze(['下がりました']),
 'V170S005D000147':Object.freeze(['会社']),
 // Modern teaching surfaces for historical Source005 headwords; no lexical approval implied.
 'V170S005D000064':Object.freeze(['以下']),
 'V170S005D000065':Object.freeze(['以上']),
 'V170S005D000072':Object.freeze(['椅子']),
 'V170S005D000084':Object.freeze(['医者']),
 'V170S005D000087':Object.freeze(['一緒']),
 'V170S005D000103':Object.freeze(['映画']),
 'V170S005D000107':Object.freeze(['駅']),
 'V170S005D000108':Object.freeze(['円']),
 'V170S005D000111':Object.freeze(['汚い']),
 'V170S005D000117':Object.freeze(['音楽']),
 'V170S005D000131':Object.freeze(['果物']),
 'V170S005D000001':Object.freeze(['彼処']),
 'V170S005D000002':Object.freeze(['彼の']),
 'V170S005D000003':Object.freeze(['彼']),
 'V170S005D000004':Object.freeze(['居らっしゃる']),
 'V170S005D000006':Object.freeze(['御菓子']),
 'V170S005D000007':Object.freeze(['御願いします']),
 'V170S005D000008':Object.freeze(['御金']),
 'V170S005D000009':Object.freeze(['御兄さん']),
 'V170S005D000010':Object.freeze(['お姐さん']),
 'V170S005D000011':Object.freeze(['御手洗']),
 'V170S005D000012':Object.freeze(['御巡りさん']),
 'V170S005D000013':Object.freeze(['御嬢さん']),
 'V170S005D000014':Object.freeze(['お祖父さん']),
 'V170S005D000015':Object.freeze(['お祖母さん']),
 'V170S005D000016':Object.freeze(['お早うございます']),
 'V170S005D000017':Object.freeze(['御宅']),
 'V170S005D000018':Object.freeze(['御茶']),
 'V170S005D000019':Object.freeze(['御土産']),
 'V170S005D000020':Object.freeze(['御父さん']),
 'V170S005D000021':Object.freeze(['お中']),
 'V170S005D000022':Object.freeze(['御母さん'])
});
function evidence(row){
 const example=row?.review?.coreExampleJapanese;
 const word=row?.japanese;
 if(typeof example!=='string'||typeof word!=='string'||!example||!word)return Object.freeze({valid:false,kind:'INVALID_INPUT'});
 if(example.includes(word))return Object.freeze({valid:true,kind:'DICTIONARY'});
 const pos=verbPos[row.selectionId];
 if(pos){
  const forms=conjugation.surfaces({id:row.selectionId,japanese:word,kana:row.kana,pos});
  const candidates=Object.values(forms).filter(x=>typeof x==='string'&&x.length>1&&x!==word);
  if(candidates.some(form=>example.includes(form)))return Object.freeze({valid:true,kind:'GENERATED_CONJUGATION'});
 }
 if((orthographicSurfaces[row.selectionId]||[]).some(s=>example.includes(s)))return Object.freeze({valid:true,kind:'ORTHOGRAPHIC_REVIEW'});
 return Object.freeze({valid:false,kind:'NO_EVIDENCE'});
}
function hasHeadwordEvidence(row){return evidence(row).valid;}
module.exports=Object.freeze({hasHeadwordEvidence,evidence,verbPos,orthographicSurfaces});
