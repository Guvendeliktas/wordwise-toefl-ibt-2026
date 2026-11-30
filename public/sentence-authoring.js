// Individually authored dialogue items. The helper assembles IDs/indices only; it generates no language.
export const sentenceExpansionSources=[
 'https://www.ets.org/pdfs/toefl/toefl-ibt-full-length-practice-test-2.pdf',
 'https://media.tstprep.com/freebies/2026/toefl-writing-100-questions-freebie-2026.pdf'
];
export const q=(context,pieces,skill,explanation,options={})=>{
 const chunks=pieces.split('|'),answer=chunks.map((_,i)=>i);
 if(options.extra)chunks.push(options.extra);
 const item={context,prefix:options.prefix||'',chunks,answer,suffix:options.suffix||'.',skill,explanation};
 if(options.alts)item.alternatives=options.alts;
 if(options.layout)item.layout=options.layout.map(p=>typeof p==='number'?{slot:p}:{fixed:p});
 return item;
};
export const set=(number,topic,items)=>({
 id:'writing-sentence-expansion-'+String(number).padStart(3,'0'),
 title:'Sentence Practice '+String(number).padStart(3,'0')+' · '+topic,topic,
 contentVersion:1,taskId:'writing.sentence',status:'published',seconds:360,timerSeconds:360,
 sourceUrls:sentenceExpansionSources,review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true,reviewedAt:'2026-10-29',method:'Model destekli editoryal inceleme; insan uzman veya ETS onayı değildir.'},
 difficultyNote:'Set içindeki yaklaşık çalışma sırası; ETS güçlük, CEFR veya puan kalibrasyonu değildir.',
 items:items.map((item,i)=>({...item,id:'writing-sentence-expansion-'+String(number).padStart(3,'0')+'-q'+String(i+1).padStart(2,'0'),contentVersion:1,difficulty:i+1}))
});
// Arrange independently authored items into mixed practice, without assigning a
// grammar type to a recurring question number. No language is generated here.
export function mixedSet(number,topic,items){
 const orders=[[3,8,0,6,2,9,4,1,7,5],[6,1,9,4,0,7,2,5,3,8],[8,5,2,0,7,3,9,6,4,1],[1,7,4,9,5,0,8,3,6,2],[4,2,6,1,8,5,0,9,3,7],[9,0,5,7,3,6,1,8,2,4],[2,6,8,3,1,4,7,0,5,9]];
 const result=set(number,topic,orders[number%orders.length].map(i=>items[i]));
 return {...result,review:{...result.review,reviewedAt:'2026-10-30'},mixedStructure:true,difficultyNote:'Karışık yapı çalışması; soru sırası bir güçlük veya gramer türü sıralaması değildir.',items:result.items.map(({difficulty,...item})=>item)};
}
