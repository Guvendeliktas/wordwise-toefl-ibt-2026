import {q} from './sentence-authoring.js';

export function writingForm(number, sentences, email, discussion) {
 const serial=String(number).padStart(2,'0');
 const id='writing-test-refresh-'+serial;
 const items=sentences.trim().split('\n').map((line,index)=>{
  const [context,chunks,explanation,extra,alternatives]=line.split('~');
  const question=chunks.endsWith('?');
  const pieces=question?chunks.slice(0,-1):chunks;
  const alts=alternatives?.split(';').map(order=>order.split(',').map(Number));
  return {...q(context,pieces,'Bağlam ve cümle dizilişi',explanation,{suffix:question?'?':'.',extra,alts}),
   id:id+'-s'+String(index+1).padStart(2,'0')};
 });
 if(items.length!==10)throw Error(id+': 10 cümle gerekli.');
 const [emailTitle,scenario,recipient,subject,...requirements]=email;
 const [title,professor,question,firstName,first,secondName,second]=discussion;
 return {id,title:'Writing Test '+serial,topic:title,sentenceRevision:1,scoreMethod:'weighted-30',
  sentences:items,
  email:{id:id+'-email',title:emailTitle,scenario,recipient,subject,requirements,timerSeconds:420},
  discussion:{id:id+'-discussion',title,professor,question,posts:[{name:firstName,text:first},{name:secondName,text:second}],timerSeconds:600}};
}
