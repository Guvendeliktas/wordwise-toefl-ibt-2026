import {guideReadingForms} from './reading-tests-v5.js';
import {adaptiveSupplementsA} from './reading-tests-v4-a.js';
import {adaptiveSupplementsB} from './reading-tests-v4-b.js';
import {adaptiveSupplementsC} from './reading-tests-v4-c.js';
import {adaptiveSupplementsD} from './reading-tests-v4-d.js';
import {adaptiveSupplementsE} from './reading-tests-v4-e.js';
import {readingRefreshA} from './reading-tests-v3-a.js';
import {readingRefreshB} from './reading-tests-v3-b.js';
import {readingRefreshC} from './reading-tests-v3-c.js';
import {readingRefreshD} from './reading-tests-v3-d.js';
import {readingRefreshE} from './reading-tests-v3-e.js';
import {readingFormsA} from './reading-tests-v2-a.js';
import {readingFormsB} from './reading-tests-v2-b.js';
import {readingFormsC} from './reading-tests-v2-c.js';
import {expandReadingForm} from './reading-tests-v3-authoring.js';
import {compileReadingForm} from './reading-test-authoring.js';
import {testForms as legacyTestForms} from './test-data-legacy.js';
import {applyReadingKey,matchesReadingGap} from './reading-answer-keys.js';
export {TEST_RULES,countItems} from './test-data-legacy.js';
export {legacyTestForms};
export const archivedReadingForms=[...readingFormsA,...readingFormsB,...readingFormsC].sort((a,b)=>a.number-b.number).map(compileReadingForm);
export const fixedReadingForms=[...readingRefreshA,...readingRefreshB,...readingRefreshC,...readingRefreshD,...readingRefreshE];
const supplements=[...adaptiveSupplementsA,...adaptiveSupplementsB,...adaptiveSupplementsC,...adaptiveSupplementsD,...adaptiveSupplementsE];
export const archivedAdaptiveForms=fixedReadingForms.map((form,index)=>expandReadingForm(form,supplements[index]));
export const testForms=guideReadingForms;
const activeTestIds=new Set(testForms.map(form=>form.id));
export const isActiveReadingTest=id=>activeTestIds.has(id);
export const allTestForms=[...testForms,...archivedAdaptiveForms,...fixedReadingForms,...archivedReadingForms,...legacyTestForms];
export const READING_SCORING_REVISION=4;
// Positions are fixed before submission and balanced within each generation.
const scoredPositions=[[0,0],[1,0],[0,1],[1,1],[1,0],[0,1],[1,1],[0,0],[0,1],[1,0]];
const revisedForms=new Map([archivedAdaptiveForms,testForms].flatMap(forms=>forms.map((form,index)=>{
 const [words,academic]=scoredPositions[index];
 let wordPosition=0,academicPosition=0;
 const router=form.router.map(entry=>{
  if(entry.kind==='words')return {...entry,scored:wordPosition++===words};
  if(entry.set.task==='academic')return {...entry,scored:academicPosition++===academic};
  return entry;
 });
 return [form.id,{...form,router,scoringRevision:2}];
})));
export function findTestForm(id,keyRevision=1,scoringRevision=1){
 const base=[2,3,READING_SCORING_REVISION].includes(scoringRevision)?revisedForms.get(id):allTestForms.find(f=>f.id===id);
 return applyReadingKey(base&&scoringRevision>=3?{...base,scoringRevision}:base,keyRevision);
}
export const readingRoutingRule=form=>form.scoringRevision>=4?{threshold:21,total:35,scoredOnly:false}:{threshold:12,total:20,scoredOnly:true};
export const findAttemptTestForm=attempt=>findTestForm(attempt.formId,attempt.answerKeyRevision||1,attempt.scoringRevision||1);
export function gradeEntries(entries,answers,scoredOnly=false){
 let correct=0,total=0;
 for(const e of entries){if(scoredOnly&&!e.scored)continue;const aa=answers[e.set.id]||[],items=e.kind==='words'?e.set.gaps:e.set.questions;
  items.forEach((item,i)=>{total++;if(e.kind==='words'?matchesReadingGap(item,aa[i]):aa[i]===item.answer)correct++;});
 }return {correct,total};
}
