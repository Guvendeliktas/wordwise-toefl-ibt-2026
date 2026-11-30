import {sentenceBankA} from './sentence-bank-a.js';
import {sentenceBankB} from './sentence-bank-b.js';
export {sentenceSets as legacySentenceSets} from './sentence-sets-legacy.js';
// Explicitly authored dialogue items, not a topic-substitution generator.
export const sentenceSets=[...sentenceBankA,...sentenceBankB];
