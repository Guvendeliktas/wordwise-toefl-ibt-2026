import {guideSentenceSets} from './sentence-guide-072-091.js';
import {pilotSentenceSets} from './sentence-pilot-067-071.js';
import {revisedSubjectSentenceSets} from './sentence-subjects-035-044.js';
import {challengeSentenceSets} from './sentence-challenge-045-054.js';
import {aquariumSentenceSet} from './sentence-original-055.js';
import {historyDisplaySentenceSet} from './sentence-original-056.js';
import {everydaySentenceSets} from './sentence-everyday-057-066.js';
import {sentenceLevelSets} from './sentence-levels-013-018.js';
import {originalSentenceSets} from './sentence-original-019-024.js';
import {novemberSentenceSets} from './sentence-original-025-034.js';
import {balancedSentencePilot} from './sentence-balanced-pilot-001-020.js';
import {balancedSentenceExpansion} from './sentence-balanced-003-012.js';
import {sentenceExpansionNextSets} from './sentence-expansion-026-040.js';
import {sentenceExpansionFurtherSets} from './sentence-expansion-041-060.js';
import {sentenceExpansionFinalSets} from './sentence-expansion-061-080.js';
import {sentenceExpansionSets} from './sentence-expansion-001-020.js';
import {sentenceExpansionExtraSets} from './sentence-expansion-021-040.js';
import {sentencePracticeV3} from './sentence-practice-v3.js';
import {sentenceSets as v2,legacySentenceSets as v1} from './sentence-sets-v2.js';
export const legacySentenceSets=[...v1,...v2];
// Removed from active practice at the user's request on 2026-11-03.
// Keep immutable content available to historical results, drafts and backups.
export const replacedSentencePracticeIds=new Set([45,47,49,50,51,52,53,54,55,56].map(n=>'writing-sentence-balanced-'+String(n).padStart(3,'0')));
export const archivedSentenceSets=[...sentencePracticeV3,...sentenceExpansionSets,...sentenceExpansionExtraSets,...sentenceExpansionNextSets,...sentenceExpansionFurtherSets,...sentenceExpansionFinalSets,...challengeSentenceSets.filter(t=>replacedSentencePracticeIds.has(t.id)),aquariumSentenceSet,historyDisplaySentenceSet];
export const sentenceSets=[...balancedSentencePilot,...balancedSentenceExpansion,...sentenceLevelSets,...originalSentenceSets,...novemberSentenceSets,...revisedSubjectSentenceSets,...challengeSentenceSets.filter(t=>!replacedSentencePracticeIds.has(t.id)),...everydaySentenceSets,...pilotSentenceSets,...guideSentenceSets];
