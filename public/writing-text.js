// Same whitespace-based word count for submitted text and model rewrites.
export function writingWordCount(text){return String(text||'').trim().split(/\s+/).filter(Boolean).length;}
