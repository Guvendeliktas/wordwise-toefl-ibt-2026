const paths=['attempts','reading','tests','writing'];

// Copy only completed records. The primary snapshot keeps its drafts and settings.
export function mergeCompletedAttempts(primary, secondary) {
 if(!primary||!secondary||(primary.learning?.epoch||'initial')!==(secondary.learning?.epoch||'initial'))return primary;
 let merged=primary;
 for(const path of paths){
  const current=path==='attempts'?primary.attempts:primary[path]?.attempts;
  const previous=path==='attempts'?secondary.attempts:secondary[path]?.attempts;
  if(!Array.isArray(current)||!Array.isArray(previous))continue;
  const ids=new Map(current.map(record=>[record.id,record]));
  let changed=false;
  for(const record of previous){
   if(typeof record?.id!=='string'||!Number.isFinite(record.date))continue;
   const existing=ids.get(record.id);
   if(!existing){
    ids.set(record.id,record);
    changed=true;
   }else if(path==='writing'&&existing.taskId===record.taskId&&existing.kind===record.kind&&JSON.stringify(existing.answers)===JSON.stringify(record.answers)){
    // A feedback response can arrive after the submission snapshot was saved.
    const missing=Object.entries(record.evaluations||{}).filter(([kind])=>!existing.evaluations?.[kind]);
    const missingJobs=Object.entries(record.jobs||{}).filter(([kind,job])=>job.id&&!existing.jobs?.[kind]?.id);
    if(missing.length||missingJobs.length){
     ids.set(record.id,{...existing,evaluations:{...existing.evaluations,...Object.fromEntries(missing)},jobs:{...existing.jobs,...Object.fromEntries(missingJobs)}});
     changed=true;
    }
   }
  }
  if(!changed)continue;
  const attempts=[...ids.values()].sort((a,b)=>a.date-b.date);
  merged=path==='attempts'?{...merged,attempts}:{...merged,[path]:{...merged[path],attempts}};
 }
 return merged;
}
