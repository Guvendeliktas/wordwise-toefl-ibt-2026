import {q} from './sentence-authoring.js';
import {tomorrowSentenceSets} from './sentence-tomorrow-035-044.js';

// Keys are the displayed question numbers. Retained items keep their original IDs.
const edits=[
 {
  2:q('Maya cannot find her reservation message.','suggested|searching|her inbox|for the museum’s name|instead of|the booking number','Suggest ve -ing','Suggested searching arama önerisini belirtir. Instead of the booking number sona geldiğinde karşılaştırma daha nettir. Bu bağlamda for the museum’s name önüne geldiğinde de aynı arama önerisi anlaşılır.',{prefix:'The guide',alts:[[0,1,2,4,5,3]]}),
  6:q('I left the map at the hotel.','Would|you mind|marking|the route back|to the hotel|on this street plan','Mind ve -ing','Would you mind marking kibar bir ricadır.',{suffix:'?'}),
 },
 {
  1:q('The lid keeps falling off this container.','The clips|no longer|hold|the lid|firmly enough|for safe transport','Enough yapısı','Firmly enough yeterli sağlamlığı, for safe transport ise amacını belirtir.'),
  5:q('I cannot lift the table with the drawer inside.','Taking|the drawer|out first|would make|the table|much easier|to lift','Make ve sıfat','Taking the drawer out first özne öbeğidir. Make the table easier sonucu belirtir.'),
 },
 {
  2:q('We need someone to explain the new schedule.','Would|you be willing|to speak|to the group|for two minutes|at the start','Willing to','Be willing to speak bir işi yapmaya istekli olmayı sorar.',{suffix:'?',alts:[[0,1,2,3,5,4]]}),
  3:q('The team cannot agree on a design.','Should|we rule out|the more expensive designs|before|comparing|the remaining options','Before ve -ing','Should we rule out ana sorudur. Before comparing sonraki eylemi belirtir. Bağlamda iki tasarım grubundan hangisinin önce eleneceği açık bırakılmıştır.',{suffix:'?',alts:[[0,1,5,3,4,2]]}),
  6:q('The draft has several comments in the margin.','Most|of these comments|can|be addressed|without|rewriting|the entire introduction','Modal edilgen','Can be addressed edilgendir. Without rewriting gerekmeyen işlemi belirtir.'),
  8:q('There are two different versions in the folder.','Which version|contains|the most recent changes|to|the opening paragraph|of the report','Özne sorusu','Which version öznedir, contains yüklemdir. Of the report hem version hem de opening paragraph öbeğini niteleyebilir.',{suffix:'?',alts:[[0,5,1,2,3,4]]}),
  9:q('I thought the task would take all afternoon.','We|finished|checking the figures|in|less than an hour|without|skipping any rows','Süre ve -ing','Finished checking işin tamamlandığını, without skipping ise nasıl yapıldığını belirtir.'),
 },
 {
  1:q('I lose my place whenever the teacher speaks quickly.','Have|you tried|writing down|a few key words|instead of|copying|each sentence','Try ve -ing','Tried writing down yöntem denemeyi anlatır. Instead of copying diğer yöntemi belirtir.',{suffix:'?'}),
  5:q('I am not sure my answer makes sense.','Would|you mind|looking|at my example|and|pointing out|any unclear steps','Paralel -ing','Looking ve pointing out, mind sonrasında paralel kullanılır.',{suffix:'?'}),
  7:q('Two students gave different explanations.','Neither of their answers|gives|a clear reason|for|including|the last step','Neither ve özne uyumu','Neither of their answers burada tekil gives alır. For sonrasında including gelir.'),
  9:q('The next course starts while I am still abroad.','Could|I arrange|to review|the first two lessons|at home|before returning','Arrange to','Arrange to review bir düzenleme yapmayı, before returning zaman sınırını belirtir.',{suffix:'?'}),
  10:q('My old notes are full of questions.','Reading|them again|helped me|spot|a gap|in my understanding|of the topic','Help ve yalın fiil','Reading them again özne öbeğidir. Helped me spot yapısında spot yalın fiildir.'),
 },
 {
  5:q('Our guests have not said what time they will arrive.','Could|you ask|the guests|to send us|an approximate|arrival time','Ask + nesne + mastar','Ask the guests to send yapısı ricayı misafirlere yöneltir.',{suffix:'?'}),
  8:q('This recipe needs an ingredient I cannot find.','Would|plain yogurt|work|as a substitute|for|the missing ingredient|in this recipe','Kipli soru','Would plain yogurt work bir malzemenin işe yarayıp yaramayacağını sorar.',{suffix:'?'}),
 },
 {
  3:q('The return journey costs more than I expected.','We|could have saved money|by|booking|both tickets|at the same time','Geçmiş olasılık','Could have saved gerçekleşmemiş tasarruf olasılığıdır. By booking yöntemi belirtir.'),
  7:q('The path from the station looks long on the map.','It|is|only|a short walk|from the station|to|the guesthouse','Mesafe ve yer','A short walk mesafeyi, from ... to ... iki ucu belirtir.'),
  8:q('All the seats beside the windows have been taken.','We|can still|find|two adjacent seats|near|the back|of the coach','Modal ve yer','Can still find kalan olanağı belirtir. Near the back yer öbeğidir.'),
  9:q('The hotel wants us to pay before arriving.','Have|you checked|the conditions|for getting|a refund|on|the deposit','Present perfect soru','Have you checked tamamlanıp tamamlanmadığı sorulan eylemdir. On the deposit iadenin kapsamını belirtir.',{suffix:'?'}),
  10:q('Our connection allows only ten minutes between trains.','Missing|the first train|would mean|waiting|another hour|for the next departure','Mean ve -ing','Missing the first train özne, would mean waiting sonuçtur.'),
 },
 {
  10:q('I bought the smaller lamp to save space.','I|should have|compared|the brightness|of both lamps|before|choosing|the smaller one','Geçmişe yönelik öneri','Should have compared geçmişte yapılması daha iyi olacak eylemdir. Before choosing zaman sırasını belirtir.'),
 },
 {
  7:q('The new member speaks very quietly.','Could|we move|our chairs|closer|to the speaker|without|blocking|the door','Kipli soru ve without','Could we move bir öneridir. Without blocking aşılmaması gereken sınırı belirtir.',{suffix:'?'}),
  9:q('The reply includes no explanation for the delay.','The reply|does not|give|any reason|for|sending|the invitations|so late','Olumsuzluk ve for','Does not give olumsuz yüklemdir. For sending gerekçesi sorulan eylemi belirtir.'),
 },
 {
  2:q('Several people have offered to help carry boxes.','Have|you chosen|two volunteers|to help|with moving|the heavier boxes|upstairs','Mastar ve amaç','To help gönüllülerin görevini, with moving yardımın konusunu belirtir.',{suffix:'?'}),
  3:q('The poster makes the event sound expensive.','We|should|mention|the free admission|near|the top|of the poster','Should ve yer','Should mention öneridir. Near the top of the poster duyurunun yeridir.'),
  6:q('The first workshop attracted very few people.','A clearer description|could encourage|more beginners|to try|the activities|at our next workshop','Encourage + nesne + mastar','Encourage more beginners to try, teşvik edilen kişileri ve eylemi belirtir.'),
  10:q('We promised to send the photographs after the event.','I|will send|a link|to the photographs|instead of|attaching|all the files','Instead of ve -ing','Instead of attaching, bağlantı göndermenin alternatifini belirtir.'),
 },
 {
  4:q('I cannot see the instructions under the label.','Could|you lift|one corner|of the sticker|without|tearing|the paper|underneath','Could ve without','Could you lift bir rica, without tearing ise kısıt belirtir.',{suffix:'?'}),
  6:q('I thought you were bringing the original documents.','should|be accepted|as proof|of identity|at|the front desk','Modal edilgen','Should be accepted modal edilgendir. As proof of identity kabul amacını belirtir.',{prefix:'Clear copies',alts:[[0,1,4,5,2,3]]}),
  8:q('The box has no indication of which side faces up.','the box|upright|during transport|to avoid|damaging|anything|inside','Amaç ve -ing','To avoid amaç, damaging ise avoid fiilinin -ing tamamlayıcısıdır.',{prefix:'Keep'}),
 },
];

// Unused bank entries are appended so saved chunk indices stay valid.
const unusedChunks={
 36:{2:'rests',8:'has finished'},
 37:{3:'compare',6:'been addressed'},
 38:{1:'copy',8:'looked'},
 39:{5:'to sending us',9:'looks'},
 40:{2:'take a taxi',10:'to wait'},
 41:{7:'can',9:'been reported'},
 42:{4:'is',9:'gives'},
 43:{1:'had finished',5:'cancels'},
 44:{3:'pass',5:'has been packed'},
};

// Orders use the rendered bank indices, after fixed text is removed.
const additionalOrders={
 36:{7:[[0,2,1,3,4,5,6,7]]},
 37:{
  1:[[0,1,2,3,6,4,5],[0,6,1,2,3,4,5]],
  4:[[0,1,2,3,4,7,5,6]],
  9:[[0,1,2,5,6,3,4]],
 },
 38:{2:[[0,1,6,2,3,4,5]],9:[[0,1,5,2,3,4]]},
 39:{
  2:[[5,6,7,0,1,2,3,4]],
  4:[[0,1,4,5,6,7,2,3]],
  8:[[0,1,2,6,3,4,5]],
 },
 40:{
  7:[[4,5,6,0,1,2,3]],
  8:[[4,5,6,0,1,2,3],[0,1,2,3,6,4,5]],
  9:[[0,1,2,5,6,3,4]],
 },
 41:{4:[[3,1,2,0,4,5,6,7],[3,4,5,6,7,2,0,1],[0,4,5,6,7,2,3,1],[7,5,6,0,4,2,3,1]]},
 43:{
  2:[[0,1,2,3,6,4,5]],
  3:[[4,5,6,0,1,2,3]],
  4:[[0,2,3,1,4,6,7,5]],
  6:[[5,0,1,2,3,4]],
  7:[[0,1,6,2,3,4,5]],
  8:[[0,1,2,3,4,7,5,6]],
 },
 44:{3:[[0,1,2,5,3,4,6,7]],5:[[5,6,0,1,2,3,4]],8:[[0,1,3,4,5,6,2]]},
};

export const revisedSubjectSentenceSets=tomorrowSentenceSets.map((set,i)=>({
 ...set,
 contentVersion:2,
 items:set.items.map((item,j)=>{
  const replacement=edits[i][j+1];
  const revised=replacement?{...replacement,id:item.id+'-r2',contentVersion:2}:item;
  const extra=unusedChunks[i+35]?.[j+1];
  const alternatives=additionalOrders[i+35]?.[j+1];
  if(!extra&&!alternatives)return revised;
  return {
   ...revised,
   chunks:extra?[...revised.chunks,extra]:revised.chunks,
   alternatives:[...(revised.alternatives||[]),...(alternatives||[])],
   ...(i===8&&j===3?{explanation:revised.explanation+' Konuşma dilinde except, except that anlamıyla tam bir cümleyi de bağlayabilir. Bu dizilişte we were given, everything sözcüğünü niteler.'}:{}),
  };
 }),
}));
