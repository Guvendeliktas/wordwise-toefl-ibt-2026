// Recoverable draft reset; completed results and server audio are never deleted.
export function resetSpeakingDraft(speaking,id,now=Date.now(),resetId=crypto.randomUUID()){
 const draft=speaking.drafts[id];
 if(!draft)return null;
 const next=structuredClone(speaking);
 next.resetDrafts??=[];
 next.resetDrafts.push({id:resetId,date:now,draft:structuredClone(draft)});
 delete next.drafts[id];return next;
}
export function restoreSpeakingDraft(speaking,resetId){
 const archived=speaking.resetDrafts?.find(r=>r.id===resetId);
 if(!archived||speaking.drafts[archived.draft.id]||Object.values(speaking.drafts).some(d=>d.taskId===archived.draft.taskId&&d.kind===archived.draft.kind))return null;
 const next=structuredClone(speaking),draft=structuredClone(archived.draft);
 if(['recording','listening','context','cue','saving','preparing','transition'].includes(draft.phase))draft.interrupted=true;
 draft.phase='ready';delete draft.deadline;
 next.drafts[draft.id]=draft;next.resetDrafts=next.resetDrafts.filter(r=>r.id!==resetId);
 return next;
}
export function resetUndoHtml(speaking,esc){
 const entry=speaking.resetDrafts?.at(-1);
 if(!entry||Object.values(speaking.drafts).some(d=>d.taskId===entry.draft.taskId&&d.kind===entry.draft.kind))return '';
 return '<div class="notice speech-reset-notice" role="status">Son alıştırma başlangıcı sıfırlandı. <button class="btn small secondary" data-sp-restore-draft="'+esc(entry.id)+'">Geri al</button></div>';
}
