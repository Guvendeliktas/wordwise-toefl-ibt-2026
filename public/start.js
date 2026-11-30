import {startEnglishInterface} from './interface-language.js';
const response = await fetch('./english.json');
if (!response.ok) throw new Error('Could not load the English interface.');
startEnglishInterface(await response.json());
await import('./app.js');
