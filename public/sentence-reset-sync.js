const isSentence=a=>['sentence','sentence-set'].includes(a?.kind);
const stable=v=>Array.isArray(v)?v.map(stable):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,stable(v[k])])):v;
function otherProgress(state){const value=structuredClone(state);delete value.sentencePracticeReset;if(value.writing){value.writing.attempts=(value.writing.attempts||[]).filter(a=>!isSentence(a));value.writing.drafts=Object.fromEntries(Object.entries(value.writing.drafts||{}).filter(([,d])=>!isSentence(d)));}return stable(value);}
// An explicitly requested sentence reset can supersede a stale tab's sentence-only save.
// Any unrelated unsaved change still goes through the usual conflict/backup path.
export function sentenceResetSupersedes(local,disk){return !!local&&!!disk&&Number(disk.sentencePracticeReset)>Number(local.sentencePracticeReset||0)&&JSON.stringify(otherProgress(local))===JSON.stringify(otherProgress(disk));}
