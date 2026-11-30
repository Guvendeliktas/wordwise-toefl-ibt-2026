export function restoreDiscussionAttempts(writing, recovered) {
 let changed=false;
 for(const attempt of recovered){
  const job=attempt.jobs.discussion;
  const match=writing.attempts.find(saved=>saved.kind==='discussion'&&saved.taskId===attempt.taskId&&(
   saved.id===attempt.id || saved.jobs?.discussion?.id===job.id ||
   (job.requestId&&saved.jobs?.discussion?.requestId===job.requestId) ||
   (saved.answers?.discussion===attempt.answers.discussion&&Math.abs(saved.date-attempt.date)<60000)
  ));
  if(!match){
   writing.attempts.push(attempt);
   changed=true;
  }else if(!match.evaluations?.discussion){
   (match.evaluations??={}).discussion=attempt.evaluations.discussion;
   (match.jobs??={}).discussion=job;
   changed=true;
  }
 }
 if(changed)writing.attempts.sort((a,b)=>a.date-b.date);
 return changed;
}
