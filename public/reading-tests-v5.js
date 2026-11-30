import {compile} from './data.js';
import {compileSet} from './reading-data.js';
import {guideTestWords} from './reading-tests-v5-words.js';
import {academicPassages} from './reading-tests-v5-academic.js';
import {dailyPassages} from './reading-tests-v5-daily.js';

export const guideReadingForms = Array.from({length:5}, (_, index) => {
  const number = String(index + 1).padStart(2, '0');
  const id = 'reading-test-v5-' + number;
  const words = (position, scored = true) => ({
    kind:'words', scored, set:compile(guideTestWords[index * 3 + position])
  });
  const daily = position => {
    const raw = dailyPassages[index * 4 + position];
    return {kind:'mc',scored:true,set:compileSet({...raw,task:'daily-life',topic:raw.title,
      id:id+'-daily-life-'+(index*4+position+1),level:'Orta'})};
  };
  // Spread the three academic texts in each form across different editorial groups.
  const academic = (position, scored = true) => {
    const raw = academicPassages[index + position * 5];
    return {kind:'mc',scored,set:compileSet({...raw,task:'academic',topic:raw.title,
      id:id+'-academic-'+(index+position*5+1),level:'İleri'})};
  };
  const secondWords = words(2);
  return {id,title:'Reading Test '+number,topic:academicPassages[index].title,contentRevision:5,
    router:[words(0),words(1,false),daily(0),daily(1),academic(0),academic(1,false)],
    lower:[secondWords,daily(2),daily(3)],upper:[secondWords,academic(2)]};
});
