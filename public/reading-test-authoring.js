import {compile} from './data.js';
import {compileSet} from './reading-data.js';

// Assemble explicitly authored content. Only IDs, gap positions and option order
// are derived here; passages, questions and explanations are never templated.
export function compileReadingForm(raw){
 if(!Number.isInteger(raw.number)||raw.number<1||raw.number>15||raw.words.length!==3||raw.daily.length!==4||raw.academic.length!==3)throw Error('Reading form yapısı geçersiz.');
 const n=String(raw.number).padStart(2,'0'),id='reading-test-v2-'+n;
 const words=raw.words.map((s,i)=>{
  const tokens=s.body.match(/[A-Za-z]+/g)||[],answers=tokens.slice(0,20).filter((_,j)=>j%2===1);
  if(answers.length!==10||answers.some(w=>w.length<2)||s.notes.length!==10)throw Error(id+': boşluklar ve açıklamalar kontrol edilmeli.');
  return {...compile([id+'-words-'+i,s.title,s.topic,s.level,s.intro,s.body,answers.join('|'),s.notes.join('|')]),origin:'Özgün bağımsız deneme metni'};
 });
 const daily=raw.daily.map((s,i)=>compileSet({...s,id:id+'-daily-'+i,task:'daily-life',origin:'Özgün bağımsız deneme metni'}));
 const academic=raw.academic.map((s,i)=>compileSet({...s,id:id+'-academic-'+i,task:'academic',origin:'Özgün bağımsız deneme metni'}));
 if(daily.some((s,i)=>s.questions.length!==[2,3,2,3][i]))throw Error(id+': günlük yaşam soru dağılımı geçersiz.');
 const entry=(kind,set,scored=true)=>({kind,set,scored});
 return {id,title:'Reading Test '+n,topic:raw.topic,contentRevision:2,family:'independently-authored',
  router:[entry('words',words[0]),entry('words',words[1],false),entry('mc',daily[0]),entry('mc',daily[1]),entry('mc',academic[0]),entry('mc',academic[1],false)],
  lower:[entry('words',words[2]),entry('mc',daily[2]),entry('mc',daily[3])],
  upper:[entry('words',words[2]),entry('mc',academic[2])]};
}
