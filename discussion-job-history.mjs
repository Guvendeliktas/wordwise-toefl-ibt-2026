import {november22Discussions} from './public/writing-discussion-original-20261122.js';
import {november23Discussions} from './public/writing-discussion-original-20261123.js';

const practiceIds = new Set([...november22Discussions,...november23Discussions].map(task=>task.id));

export function recoverableDiscussionAttempts(jobs, resetAt = 0) {
 return Array.from(jobs).filter(job =>
  job.type==='discussion' && practiceIds.has(job.task?.id) &&
  job.status==='completed' && Number.isFinite(job.created) && job.created>=resetAt &&
  typeof job.text==='string' && job.result && Number.isInteger(job.result.score)
 ).map(job => ({
  id:job.attemptId||job.id, kind:'discussion', taskId:job.task.id, started:job.created, date:job.created,
  answers:{discussion:job.text}, evaluations:{discussion:job.result},
  jobs:{discussion:{id:job.id,status:'completed',requestId:job.requestId}}
 }));
}
