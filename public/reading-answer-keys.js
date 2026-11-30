// Revision 1 is the original key. Revision 2 applies only to newly started tests.
// Canonical stimuli/keys stay intact for saved results, drafts and retired IDs.
export const READING_KEY_REVISION=2;
export const readingAlternatives={
 'reading-test-v4-03-words-pilot':{8:['this']},
 'reading-test-v4-10-words-pilot':{7:['these']},
 'reading-test-v3-06-words-0':{8:['those']},
 'reading-test-v2-01-words-0':{6:['those']},
 'reading-test-v2-03-words-0':{7:['this']},
 'reading-test-v2-03-words-2':{7:['those']},
 'reading-test-v2-04-words-2':{1:['those']},
 'reading-test-v2-05-words-1':{6:['these','those']},
 'reading-test-v2-05-words-2':{6:['these']},
 'reading-test-v2-06-words-2':{4:['those']},
 'reading-test-v2-09-words-2':{4:['these','those']},
 'reading-test-v2-11-words-0':{7:['those']},
 'reading-test-v2-12-words-1':{8:['those']},
 'reading-test-v2-13-words-1':{7:['that']}
};
const normalize=value=>String(value??'').trim().toLowerCase();
export const matchesReadingGap=(gap,value)=>!!normalize(value)&&[gap.suffix,...(gap.acceptedSuffixes||[])].some(s=>normalize(s)===normalize(value));
export function applyReadingKey(form,revision=1){
 if(!form||revision===1)return form;
 if(revision!==READING_KEY_REVISION)throw Error('Bilinmeyen Reading cevap anahtarı sürümü.');
 const entry=e=>{
  const alternatives=readingAlternatives[e.set.id];if(e.kind!=='words'||!alternatives)return e;
  const gaps=e.set.gaps.map(g=>{
   const words=alternatives[g.index];if(!words)return g;
   if(words.some(w=>w.length!==g.word.length||!w.startsWith(g.prefix.toLowerCase())))throw Error('Alternatif kelime görünür harflerle uyuşmuyor.');
   return {...g,acceptedSuffixes:words.map(w=>w.slice(g.prefix.length)),alternativeWords:words};
  });
  return {...e,set:{...e.set,gaps}};
 };
 return {...form,answerKeyRevision:revision,router:form.router.map(entry),lower:form.lower.map(entry),upper:form.upper.map(entry)};
}
