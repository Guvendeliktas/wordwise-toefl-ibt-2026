import {compile} from './data.js';
import {compileSet} from './reading-data.js';

// Explicit brackets mark the ten authored gap words for an alignment check.
export function words(title, intro, marked, notes) {
 const answers = [...marked.matchAll(/\[([A-Za-z]+)\]/g)].map(match => match[1]);
 const body = marked.replaceAll(/[\[\]]/g, '');
 if(answers.length !== 10 || notes.split('|').length !== 10) throw Error(title + ': 10 gaps required');
 const targets = body.match(/[A-Za-z]+/g).slice(0,20).filter((_,i) => i % 2 === 1);
 if(targets.some((word,i) => word !== answers[i])) throw Error(title + ': misplaced gap: ' + targets.join(' '));
 return {title,intro,body,answers,notes};
}

// Each item supplies an exact evidence span and one explanation per choice.
export function passage(title, format, text, items) {
 return {title,format,text,questions:items.trim().split('\n').map(line => {
  const [skill,prompt,evidence,...choices] = line.split('|');
  const pairs = choices.map(choice => choice.split('~'));
  return {skill,prompt,evidence,options:pairs.map(p => p[0]),reasons:pairs.map(p => p[1]),answer:0};
 })};
}

export function compileNewReadingForm(number, topic, wordSets, daily, academic) {
 const serial = String(number).padStart(2,'0');
 const id = 'reading-test-v3-' + serial;
 const module = index => {
  const w = wordSets[index];
  const wordId = id + '-words-' + index;
  const set = compile([wordId,w.title,w.title,'İleri',w.intro,w.body,w.answers.join('|'),w.notes]);
  const mc = (raw,task) => ({
   kind:'mc',scored:true,
   set:compileSet({...raw,id:id+'-'+task+'-'+index,task,topic:raw.title,level:'İleri'})
  });
  return [{kind:'words',scored:true,set},mc(daily[index],'daily-life'),mc(academic[index],'academic')];
 };
 const router = module(0), second = module(1);
 if(router[1].set.questions.length !== 2 || second[1].set.questions.length !== 3) throw Error(id + ': invalid daily item count');
 // Keep the existing saved-session branch shape for the fixed second module.
 return {id,title:'Reading Test '+serial,topic,contentRevision:3,router,lower:second,upper:second,
  rules:{routerSeconds:720,moduleSeconds:720,fixed:true}};
}

export function expandReadingForm(base, supplement) {
 const id = base.id.replace('-v3-', '-v4-');
 const [words, academic, shortNotice, longNotice] = supplement;
 const [firstWords, shortDaily, firstAcademic] = base.router;
 const [secondWords, longDaily, secondAcademic] = base.upper;
 const extraWords = compile([id+'-words-pilot',words.title,words.title,'İleri',words.intro,words.body,words.answers.join('|'),words.notes]);
 const mc = (raw, task, suffix, scored) => ({
  kind:'mc',scored,
  set:compileSet({...raw,id:id+'-'+task+'-'+suffix,task,topic:raw.title,level:scored?'Orta':'İleri'})
 });
 const lowerShort = mc(shortNotice,'daily-life','lower-short',true);
 const lowerLong = mc(longNotice,'daily-life','lower-long',true);
 if(lowerShort.set.questions.length !== 2 || lowerLong.set.questions.length !== 3) throw Error(id+': invalid lower module');
 return {
  id,title:base.title,topic:base.topic,contentRevision:4,
  router:[firstWords,{kind:'words',set:extraWords,scored:false},shortDaily,longDaily,firstAcademic,mc(academic,'academic','pilot',false)],
  lower:[secondWords,lowerShort,lowerLong],
  upper:[secondWords,secondAcademic]
 };
}
