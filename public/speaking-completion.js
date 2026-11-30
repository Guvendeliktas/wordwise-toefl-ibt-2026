// A shorter edition of the same exercise inherits completion, not rewritten scores.
// Unrelated new question sets deliberately have no completion alias.
export function speakingTaskAttempts(task,attempts){
 const ids=new Set([task.id,...(task.previousTaskIds||[])]);
 return attempts.filter(a=>ids.has(a.taskId)).sort((a,b)=>a.date-b.date);
}
