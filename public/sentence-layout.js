// Slots are answer positions, not bank indices. Fixed text may appear anywhere.
// Remove sentence-initial capitalization clues only from ordinary function words.
// Proper names and I remain intact; stored text and answer keys are unchanged.
export function sentenceChipText(text){return String(text).replace(/^(The|A|An|This|That|These|Those|My|Your|His|Her|Our|Their|We|You|He|She|It|They|There|Here|What|Which|When|Where|Why|How|Who|Whose|Is|Are|Was|Were|Do|Does|Did|Have|Has|Had|Can|Could|Will|Would|Should|May|Might|Must|If|Although|Because|Unless|Whether|Each|Every|All|Both|Neither|Either|Not|Only|Never|Before|After|Since|Despite|Instead|To)\b/,s=>s.toLowerCase());}
export function validateSentenceLayout(item){
 if(!item.layout)return true;
 const slots=item.layout.filter(p=>Number.isInteger(p.slot)).map(p=>p.slot).sort((a,b)=>a-b);
 if(slots.length!==item.answer.length||slots.some((n,i)=>n!==i)||item.layout.some(p=>typeof p.fixed!=='string'&&!Number.isInteger(p.slot)))throw Error('Cümle yerleşimi geçersiz.');
 return true;
}
export function sentenceParts(item,order){
 validateSentenceLayout(item);
 const bank=(position)=>order[position]==null?{position,empty:true}:{position,chunk:order[position],text:item.chunks[order[position]]};
 const parts=item.layout?item.layout.map(p=>typeof p.fixed==='string'?{text:p.fixed,fixed:true}:bank(p.slot)):Array.from({length:Math.max(item.answer.length,order.length)},(_,i)=>bank(i));
 if(item.layout)for(let i=item.answer.length;i<order.length;i++)parts.push(bank(i));
 return [{text:item.prefix||'',fixed:true},...parts,{text:item.suffix||'',fixed:true}];
}
export function sentenceText(item,order){return sentenceParts(item,order).map(p=>p.text||'').filter(Boolean).join(' ').replace(/\s+([?.!,;:])/g,'$1');}
export function writeSentenceSlot(order,position,chunk){
 while(order.length<position)order.push(null);
 order[position]=chunk;
 while(order.length&&order.at(-1)==null)order.pop();
}
export function firstEmptySentenceSlot(order){
 const empty=order.indexOf(null);
 return empty<0?order.length:empty;
}
export function gradeSentence(item,order){
 if(!Array.isArray(order)||new Set(order).size!==order.length||order.some(i=>!Number.isInteger(i)||i<0||i>=item.chunks.length))return false;
 const normalize=s=>s.toLowerCase().replace(/\s+/g,' ').trim(),candidate=normalize(sentenceText(item,order));
 return [item.answer,...(item.alternatives||[])].some(key=>order.length===key.length&&candidate===normalize(sentenceText(item,key)));
}
