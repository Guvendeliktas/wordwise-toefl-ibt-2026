// Capacity planning only: reserved slots are never rendered as published exercises.
export const TASKS=[
 ['reading.words','Reading','Complete the Words',10,10,'paragraph'],
 ['reading.daily','Reading','Read in Daily Life',2,3,'text'],
 ['reading.academic','Reading','Read an Academic Passage',5,5,'passage'],
 ['writing.sentence','Writing','Build a Sentence',10,10,'sentence-set'],
 ['writing.email','Writing','Write an Email',1,1,'email'],
 ['writing.discussion','Writing','Academic Discussion',1,1,'discussion'],
 ['speaking.repeat','Speaking','Listen and Repeat',8,10,'scenario'],
 ['speaking.interview','Speaking','Take an Interview',4,4,'interview'],
].map(([id,section,title,minItems,maxItems,unit])=>({id,section,title,minItems,maxItems,unit,targetExercises:100,questionCountPolicy:id.startsWith('listening')?'proposed-practice-package-review-before-publication':'existing-practice-unit'}));
export const EXAM_TARGETS={Reading:20,Writing:20,Speaking:20};
export const reservedSlots=taskId=>Array.from({length:100},(_,i)=>({id:'curriculum-v1-'+taskId.replaceAll('.','-')+'-'+String(i+1).padStart(3,'0'),taskId,status:'planned',contentVersion:1,items:[]}));
export function validatePublishedExercise(exercise){
 const task=TASKS.find(t=>t.id===exercise.taskId);
 if(!task||exercise.status!=='published'||!Array.isArray(exercise.items)||exercise.items.length<task.minItems||exercise.items.length>task.maxItems)throw Error('Yayımlanan egzersizin soru sayısı/görevi geçersiz.');
 if(!exercise.review?.formatChecked||!exercise.review?.keysChecked||!exercise.review?.distractorsChecked||!exercise.review?.originalityChecked)throw Error('İçerik incelemesi tamamlanmamış.');
 if(new Set(exercise.items.map(q=>q.id)).size!==exercise.items.length||exercise.items.some(q=>!q.id))throw Error('Soru kimlikleri benzersiz olmalı.');
 if(exercise.taskId.startsWith('listening')&&(!exercise.audio?.ready||!exercise.audio?.hash||!exercise.audio?.reviewed))throw Error('Listening sesi üretilip dinlenerek doğrulanmalı.');
 return exercise;
}
// Approved Listening content is populated during its own authoring session.
export const listeningExercises=[];
