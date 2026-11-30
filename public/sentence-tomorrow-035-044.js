import {q} from './sentence-authoring.js';
// All 100 dialogues authored separately. Medium anchor: sets019–021.
const rows=[
 ['Arranging a Visit',[
 q('The museum has changed its opening hours.','Do|you|know|when|the first guided tour|begins|on Saturday','Dolaylı soru','When yan sorusunda özne önce, begins sonra gelir.',{suffix:'?'}),
 q('Maya cannot find her reservation message.','The guide|asked|her|to check|the address|she had used','Nesne ve mastar','Asked her to check yapısında eylemi yapacak kişi her ile belirtilir.'),
 q('We arrived before the ticket office opened.','Although|the doors|were closed,|a member of staff|let|us|inside','Karşıtlık','Although yan cümlesi ile ana cümle birlikte tamamlanır; let us inside giriş iznini anlatır.'),
 q('That entrance has a very steep staircase.','Is|there|another entrance|that|people with large bags|can use','İlgi cümlesi','That people ... can use, entrance ismini niteler; can sonrası use yalındır.',{suffix:'?'}),
 q('The morning tour is almost full.','We|have|not|decided|whether|to join|the afternoon group','Whether ve mastar','Have not decided tamamlanmamış kararı; whether to join seçenekli kararı belirtir.'),
 q('I left the map at the hotel.','Could|you|show|me|where|we|are|on this street plan','Dolaylı where','Show me where we are düz yan cümle sırasını kullanır.',{suffix:'?'}),
 q('Did you manage to see the roof garden?','It|had|already|closed|by the time|we|reached|the top floor','Geçmişte önce oluş','Had closed, reached olayından daha önceki kapanışı gösterir. Üst katın kapandığını ve biz oraya vardığımızda çok geç olduğunu söyleyen diziliş de bağlama uyar.',{alts:[[7,1,2,3,4,5,6,0]]}),
 q('These bags look too big for the lockers.','They|are|small enough|to fit|under|the seats|on the bus','Enough yapısı','Small enough to fit yeterliliği; under the seats konumu belirtir.'),
 q('A few visitors want to stay longer.','Those|who wish|to explore|the gallery|can leave|with|the later group','Özne ilgi cümlesi','Those who wish grubun kim olduğunu belirtir; can leave ana yüklemdir.'),
 q('The guide needs the final number of guests.','Please|let|us|know|if|your plans|change|before Friday','Koşul ve let','Let us know bildirim isteğidir; if your plans change koşuldur.')
 ]],
 ['Small Practical Problems',[
 q('The lid keeps falling off this container.','I|wish|we|had bought|the box|with|the stronger clips','Wish yapısı','Wish ... had bought geçmişteki seçime ilişkin pişmanlığı anlatır.'),
 q('The shelf still tilts to one side.','Have|you|checked|whether|both legs|are resting|on|the floor','Dolaylı whether','Whether both legs are resting yan sorusunda soru devrikliği yapılmaz.',{suffix:'?'}),
 q('This glue has left a mark on the wood.','Try|rubbing|the surface|gently|with|a soft cloth|before|adding more water','Try ve -ing','Try rubbing bir yöntemi denemektir; gently, rubbing önüne veya nesneden sonraya gelebilir.',{alts:[[0,3,1,2,4,5,6,7]]}),
 q('Which cable belongs to the small lamp?','The one|whose plug|has|a red label|goes|through|the hole|behind the desk','Whose','Whose plug kablonun fişini niteler; ana yüklem goes olur.'),
 q('I cannot lift the table with the drawer inside.','It|would be|much easier|to move|if|we|removed|the drawer first','Koşullu öneri','Would be ... if we removed olası düzenlemeyi anlatır; easier sıfatını much niteler.'),
 q('The instructions show only the finished frame.','How|are|we|supposed|to attach|these two pieces|without|a diagram','Be supposed to','Are we supposed to attach beklenen yöntemi sorar; without a diagram koşulu belirtir.',{suffix:'?'}),
 q('The repair shop has not called yet.','They|may|still|be waiting|for|the part|that|we ordered','Modal ve devam eden eylem','May still be waiting olasılığı; that we ordered part ismini niteler.'),
 q('These small screws look like spare ones.','Do|not|throw|them|away|until|we|have finished|checking the instructions','Until','Do not throw ... away olumsuz emirdir; until tamamlanma sınırı kurar.'),
 q('Why did the handle come loose again?','Whoever|fixed|it|last time|forgot|to tighten|the screws|at the base','Whoever öznesi','Whoever ile başlayan bölüm ana cümlenin öznesidir. It, gevşeyen kolu ifade eder ve fixed veya tighten fiilinin nesnesi olabilir.',{alts:[[0,1,2,4,5,6,7,3],[0,1,6,7,3,4,5,2],[0,1,6,7,4,5,2,3]]}),
 q('The new wheels roll more smoothly.','Replacing|the old ones|has made|the cart|much easier|to pull|across the carpet','İsimleşmiş eylem','Replacing the old ones tekil özne gibi has made alır; easier to pull sonuç niteliğidir.')
 ]],
 ['Working With Other People',[
 q('Sam says he never received the meeting notes.','I|thought|you|had sent|them|to everyone|who attended|on Tuesday','Zaman ve ilgi cümlesi','Had sent önceki gönderimi anlatır; who attended alıcı grubunu niteler.'),
 q('We need someone to explain the new schedule.','Would|you|be willing|to speak|to the group|before|we|start','Willing to','Be willing to speak isteklilik bildirir; before we start tam zaman yan cümlesidir.',{suffix:'?'}),
 q('The team cannot agree on a design.','What|matters most|is|whether|the plan|will work|within|our budget','İsim cümleciği','What matters most özne; whether the plan will work tamamlayıcıdır.'),
 q('I keep interrupting while Jo is speaking.','You|could|write down|your questions|instead of|asking|them|straight away','Instead of ve -ing','Instead of asking edattan sonra -ing biçimini kullanır; them questions ismine döner.'),
 q('Only one of these reports includes the cost estimates.','Which|report|did|the manager|ask|us|to revise|before Monday','Soru ve nesne','Did ... ask yalın fiil kullanır; ask us to revise eylemi bize bağlar.',{suffix:'?'}),
 q('The draft has several comments in the margin.','Most|of the changes|were suggested|by someone|who|had not seen|the original plan','Edilgen ve ilgi','Were suggested edilgendir; who had not seen öneri yapan kişiyi niteler.'),
 q('Could we finish without another meeting?','Unless|a new problem|comes up,|we|should|be able|to finish|by email','Unless','Unless gerçekleşmedikçe anlamındadır; should be able to finish olasılığı belirtir.'),
 q('There are two different versions in the folder.','Can|you|tell|which one|contains|the changes|we agreed on|yesterday','Dolaylı which','Which one contains yan sorusunda does kullanılmaz; we agreed on changes ismini niteler.',{suffix:'?'}),
 q('I thought the task would take all afternoon.','It|took|us|less time|than|we|had expected|to check everything','Karşılaştırma','Took us less time süreyi; than we had expected beklentiyle farkı anlatır.',{alts:[[0,1,2,3,7,4,5,6]]}),
 q('The group chose a date when Lee is away.','They|should have asked|whether|everyone|was available|before|confirming|the date','Geçmişe yönelik öneri','Should have asked yapılması gereken geçmiş eylemdir; before confirming -ing kullanır.')
 ]],
 ['Learning Something New',[
 q('I lose my place whenever the teacher speaks quickly.','What|helps|me|most|is|taking short notes|while|I listen','İsimleşmiş eylem','What helps me most özne; taking short notes tamamlayıcıdır.'),
 q('This exercise has no example at the beginning.','Did|the teacher|explain|how|we|should approach|the first question|in class','Dolaylı how','Did explain ana sorudur; how we should approach yan cümlede düz sıra kullanır.',{suffix:'?'}),
 q('I finished the whole chapter without remembering much.','You|might|learn|more|by|reading|a shorter section|more carefully','By ve -ing','By reading yöntemi; more carefully, reading önüne veya nesnesinden sonraya gelebilir.',{alts:[[0,1,2,3,4,7,5,6]]}),
 q('The pronunciation guide has disappeared from the website.','The page|I used|last week|is|no longer|available|without|an account','Nesne ilgi cümlesi','I used last week, page ismini niteler. Without an account, ana cümlede şimdiki erişim koşulunu veya ilgi cümlesinde sayfayı geçen hafta nasıl kullandığını belirtebilir.',{alts:[[0,1,2,6,7,3,4,5]]}),
 q('I am not sure my answer makes sense.','Would|you|mind|looking|at|the example|I wrote|in my notebook','Mind ve -ing','Mind looking -ing alır; I wrote example ismine bağlı ilgi cümlesidir.',{suffix:'?'}),
 q('The first few lessons seemed very difficult.','Once|I|understood|the basic pattern,|the later examples|became|much easier|to follow','Zaman yan cümlesi','Once I understood dönüm noktasıdır; examples became ana yüklemdir.'),
 q('Two students gave different explanations.','Neither|of their answers|explains|why|the last step|is necessary|in|this case','Neither ve uyum','Neither tekil explains ile kullanılır; why yan sorusu düz sıradadır.'),
 q('I keep checking the answer before trying the problem.','Try|to work|it out|yourself|before|looking|at|the solution','Mastar ve -ing','Try to work çaba göstermeyi; before looking sonraki eylemi belirtir.'),
 q('The next course starts while I am still abroad.','Is|there|any way|to catch up|on|the lessons|I will miss','İlgi cümlesi','Lessons I will miss kaçırılacak dersleri niteler; catch up on kalıbı kullanılır.',{suffix:'?'}),
 q('My old notes are full of questions.','Reading|them again|reminded|me|how much|I|had learned|since then','Remind tamamlayıcısı','Reading them again özne; reminded me how much ... tamamlayıcılarıdır.')
 ]],
 ['Food and Shared Meals',[
 q('The sauce tastes different from last time.','Did|you|use|the same spices|that|we|bought|at the market','Nesne ilgi cümlesi','Did you use ana sorudur; that we bought spices ismini niteler.',{suffix:'?'}),
 q('We cannot find a table large enough for everyone.','We|could|push|these two tables|together|if|the owner|does not mind','Koşul','Could push öneriyi; if the owner does not mind koşulu ifade eder.'),
 q('The soup is still too hot to serve.','Leave|it|on the counter|until|it|has cooled|enough|to taste','Until ve enough','Until it has cooled tamamlanma sınırıdır; enough to taste yeterliliği belirtir.'),
 q('I thought the menu included a vegetarian main course.','The dish|that|used to come|with cheese|is|now served|with|beans instead','Used to ve edilgen','That used to come dish ismini niteler; is served ana edilgen yüklemdir.'),
 q('Our guests have not said what time they will arrive.','Could|you|ask|them|whether|they|expect|to be here|before dinner','Ask ve whether','Ask them whether muhatap ve dolaylı soruyu bağlar; expect to be mastar alır.',{suffix:'?'}),
 q('We have far more rice than we need.','There|is|no point|in|cooking|the whole bag|for|just three people','Point in ve -ing','There is no point in cooking gerek olmadığını anlatır; in sonrası -ing gelir.'),
 q('The bread was already sliced when I got home.','Someone|must have opened|the bag|before|I|put|the shopping|away','Must have','Must have opened geçmişe yönelik çıkarımdır; before I put zaman ilişkisi kurar.'),
 q('This recipe needs an ingredient I cannot find.','Do|you|know|what|we|can use|instead of|fresh cream','Dolaylı what','What we can use yan sorusunda can özneden sonra gelir.',{suffix:'?'}),
 q('The small plates looked crowded with food.','Using|slightly larger plates|would make|the portions|look|less crowded|on|the table','Make ve yalın fiil','Using ... özne öbeğidir; make the portions look yapısında look yalındır.'),
 q('Nora is allergic to nuts.','Please|check|that|none of the desserts|contains|nuts|before|ordering anything','None of ve denetim','Check that tüm yan cümleyi nesne alır; none of burada tekil contains ile kurulmuştur.')
 ]],
 ['Making Travel Arrangements',[
 q('The train company sent me a second ticket.','I|am|not sure|whether|it|replaces|the one|I already printed','Dolaylı whether','Whether it replaces düz yan cümledir; I already printed one sözcüğünü niteler.'),
 q('The coach leaves before the first local bus arrives.','How|are|we|going|to reach|the station|without|taking a taxi','Gelecek planı','Are we going to reach planı sorar; without taking edattan sonra -ing kullanır.',{suffix:'?'}),
 q('The return journey costs more than I expected.','It|would have been|cheaper|if|we|had booked|both tickets|together','Geçmiş koşul','Would have been ... if we had booked gerçekleşmemiş geçmiş seçeneği anlatır.'),
 q('The guesthouse has asked for an arrival time.','Tell|them|we|will call|as soon as|we|know|when the train arrives','Zaman ve yan soru','As soon as sonrasında gelecek anlamı için know kullanılır; when the train arrives düz sıradadır.'),
 q('Which platform do we need for the coastal train?','The screen|near the stairs|shows|where|each train|is due|to leave|from','Dolaylı where','Where each train is due to leave from çıkış yerini bildiren yan cümledir.'),
 q('I do not think this room has a private bathroom.','Was|that|mentioned|in|the description|you read|before|making the booking','Edilgen soru','Was that mentioned edilgen sorudur; you read description ismine bağlanır.',{suffix:'?'}),
 q('The path from the station looks long on the map.','It|is|not nearly|as far|as|we|thought|it would be','As ... as','Not nearly as far as beklenenden çok daha yakın olduğunu anlatır.'),
 q('All the seats beside the windows have been taken.','We|will have|to sit|wherever|there|are|two seats|next to each other','Wherever','Wherever there are yer seçiminin serbestliğini; will have to zorunluluğu belirtir.'),
 q('The hotel wants us to pay before arriving.','Have|you|found out|whether|the deposit|can be refunded|if|we cancel','Dolaylı ve edilgen','Whether ... can be refunded düz yan cümle içinde modal edilgendir.',{suffix:'?'}),
 q('Our connection allows only ten minutes between trains.','Missing|the first train|would mean|waiting|another hour|before|we|could leave','Mean ve -ing','Missing özne, would mean waiting sonuçtur; another hour bekleme süresidir.')
 ]],
 ['Choosing and Using Things',[
 q('The new kettle takes up half the counter.','I|had|not realized|how much space|it|would need|beside|the cooker','Dolaylı miktar','How much space it would need yan cümlesinde özne it, would önündedir.'),
 q('The shop will exchange the shoes if they are unworn.','Does|that|mean|I|cannot try|them|on|at home','Anlam tamamlayıcısı','Does that mean ana sorudur; I cannot try them on nesne yan cümlesidir.',{suffix:'?'}),
 q('These headphones hurt after a few minutes.','They|are|too tight|to wear|for long|without|taking|a break','Too ... to','Too tight to wear aşırı sıkılığı; without taking ara vermeme koşulunu anlatır.'),
 q('I cannot tell the two chargers apart.','The charger|with the flat plug|is|the one|that|came|with|my old camera','İlgi cümlesi','With the flat plug charger ismini, that came ise one sözcüğünü niteler.'),
 q('The online price does not include delivery.','Find out|how much|they|charge|before|you|decide|which one to order','Dolaylı miktar','How much they charge düz yan sorudur; which one to order kararın nesnesidir.'),
 q('I have not used this jacket since last winter.','Would|you|consider|giving|it|to someone|who|could use it','Consider ve -ing','Consider giving -ing alır; who could use it alacak kişiyi niteler.',{suffix:'?'}),
 q('The instructions say the cover can be removed.','You|should|be able|to wash|it separately|without|damaging|the cushion','Able to','Should be able to wash olasılığı; without damaging sonucu önleme koşulunu anlatır.'),
 q('The new desk looks exactly like your old one.','What|made|you|choose|this one|rather than|keeping|the original desk','Make ve yalın fiil','What made you choose yapısında choose yalındır; rather than keeping diğer seçeneği belirtir.',{suffix:'?'}),
 q('The warranty ends at the end of next month.','Any fault|that|appears|before then|should|be reported|to|the seller','Modal edilgen','That appears fault ismini niteler; should be reported bildirilmesi gereğini anlatır.'),
 q('I bought the smaller lamp to save space.','If|I|had known|how dim|it was,|I|would have chosen|the larger one','Geçmiş koşul','If I had known geçmişte gerçekleşmeyen bilgiyi; would have chosen farklı seçimi anlatır.')
 ]],
 ['Everyday Communication',[
 q('The message sounds as if I am blaming the whole group.','Could|you|suggest|a way|to explain|the problem|without|sounding rude','Mastar ve without','A way to explain amacı belirtir; without sounding edattan sonra -ing kullanır.',{suffix:'?'}),
 q('I cannot remember who offered to bring the chairs.','Ask|the person|who|sent|the first message|whether|they|still have the list','İlgi ve whether','Who sent person ismini niteler; whether they still have ayrı nesne yan cümlesidir.'),
 q('Some people have not seen the revised time.','We|need|to make sure|that|everyone|knows|when|the meeting starts','Make sure','Make sure that doğrulama ister; when the meeting starts düz yan sorudur.'),
 q('The instructions mention two doors but show only one.','Which|door|are|visitors|supposed|to use|when|they arrive','Supposed to','Are visitors supposed to use beklenen davranışı sorar; when they arrive zaman yan cümlesidir.',{suffix:'?'}),
 q('Your email reached me after I had left.','If|I|had seen|it earlier,|I|would have brought|the papers|with me','Geçmiş koşul','Had seen koşulu; would have brought gerçekleşmeyen sonucu anlatır.'),
 q('I thought Jo was going to contact the venue.','She|said|she|would do|it|once|the group|had chosen a date','Dolaylı aktarım','Said she would do geçmişteki gelecek planını; once had chosen önce tamamlanmayı anlatır.'),
 q('The new member speaks very quietly.','It|can be|difficult|to hear|what|she|is saying|from here','İt ve mastar','It can be difficult to hear değerlendirmedir; what she is saying nesne yan cümlesidir.'),
 q('I do not understand the last sentence in this note.','Do|you|think|the writer|meant|us|to call|before visiting','Mean ve mastar','Meant us to call dizilişinde arayacak kişi biziz. Meant to call us dizilişinde yazar bizi aramayı düşünüyordu. Bağlam iki anlama da izin verir.',{suffix:'?',alts:[[0,1,2,3,4,6,5,7]]}),
 q('The reply includes no explanation for the delay.','What|I|would like|to know|is|why|they|did not tell us sooner','What özne cümlesi','What I would like to know özne; why they did not tell us açıklama tamamlayıcısıdır.'),
 q('We were both talking about different appointments.','We|did not notice|the misunderstanding|until|we|compared|the dates|in our messages','Until ve olumsuzluk','Did not notice olumsuz ana cümledir; until we compared zaman sınırını belirtir.')
 ]],
 ['Planning an Activity',[
 q('The room is free only after six.','We|can|start|as soon as|the previous group|has finished|putting|their things away','As soon as','Has finished putting tamamlanan eylemi; as soon as başlangıç sınırını belirtir.'),
 q('Several people have offered to help carry boxes.','Have|you|decided|who|will be responsible|for|checking|that everything arrives','Dolaylı who','Who will be responsible özne sorusudur; responsible for checking edatlı kalıptır.',{suffix:'?'}),
 q('The poster makes the event sound expensive.','We|should|mention|that|there|is|no charge|for taking part','There yapısı','Mention that nesne yan cümlesini başlatır; no charge for taking part ücret olmadığını anlatır.'),
 q('I cannot tell whether the chairs are included.','The price|we were given|covers|everything|except|the equipment|we|need to borrow','İki ilgi cümlesi','We were given price ismini, we need to borrow equipment ismini niteler.'),
 q('The forecast says it may rain all evening.','Would|it|be better|to move|the whole activity|inside|rather than|cancel it','Karşılaştırmalı öneri','Would it be better to move öneri sorusudur; rather than cancel it ikinci eylem seçeneğidir.',{suffix:'?'}),
 q('The first workshop attracted very few people.','Having|a clearer description|might help|people|understand|what|they|will actually do','Help ve yalın fiil','Having ... özne; help people understand yapısında understand yalındır.'),
 q('We need permission to use the courtyard.','Nothing|can|be confirmed|until|the building manager|has approved|our request|in writing','Olumsuzluk ve edilgen','Nothing can be confirmed olumsuz anlamlı edilgendir; until onay sınırını kurar.'),
 q('The demonstration lasts longer than the opening session.','How much|extra time|should|we|allow|for|questions|at the end','Miktar sorusu','How much extra time nesnedir; should we allow soru sırasını kurar.',{suffix:'?'}),
 q('The instructor wants a list of participants beforehand.','Everyone|who signs up|must|tell us|whether|they|need|any special equipment','İlgi ve whether','Who signs up everyone ismini niteler; tell us whether yan soruyu bağlar.'),
 q('We promised to send the photographs after the event.','I|will|make sure|they|are sent|to everyone|whose address|we have','Edilgen ve whose','Are sent edilgen yüklemdir; whose address we have alıcıların adres bağını kurar.')
 ]],
 ['Details That Matter',[
 q('The coat I borrowed has someone else\u2019s keys inside.','Do|you|remember|whose coat|you|gave|me|after the concert','Dolaylı whose','Whose coat you gave me düz yan soru sırasıdır; whose sahiplik sorar.',{suffix:'?'}),
 q('The window has been open all night.','That|would explain|why|the room|felt|so cold|when|we arrived','Dolaylı why','Why the room felt so cold açıklama nesnesidir; when we arrived zaman verir.'),
 q('The path is narrow beside the old wall.','Please|leave|enough space|for|people with bags|to pass|without|stepping into the road','For ve mastar','Enough space for people to pass yeterli alanı; without stepping güvenlik koşulunu belirtir.'),
 q('I cannot see the instructions under the label.','Who|put|the sticker|over|the part|that|explains|how to open it','Özne sorusu','Who put doğrudan özne sorusudur; that explains part ismini niteler.',{suffix:'?'}),
 q('The parcel is lighter than the receipt suggests.','One|of the items|we ordered|may|have been packed|in|a separate box','Modal perfect edilgen','May have been packed geçmişteki paketleme olasılığıdır; one tekil özne başıdır.'),
 q('I thought you were bringing the original documents.','You|told|me|that|copies|would be accepted|as long as|they were clear','As long as','Would be accepted dolaylı aktarımda edilgendir; as long as koşulu belirtir.'),
 q('Both clocks show a different time from my phone.','Which|of them|are|we|supposed|to trust|for|the start time','Supposed to','Are we supposed to trust beklenen seçimi sorar; which of them nesnedir.',{suffix:'?'}),
 q('The box has no indication of which side faces up.','It|is worth|checking|whether|anything|inside|could be damaged|if we turn it over','Worth ve -ing','Worth checking -ing alır; whether ... could be damaged edilgen olasılık cümlesidir.'),
 q('The form lets me select only one address.','There|must|be|a place|where|we|can enter|a different billing address','Must ve yer ilgi','Must be çıkarımdır; where we can enter place ismini niteler.'),
 q('Our names are missing from the final list.','Perhaps|the person|who copied|it|did not realize|that|another page|was attached','İlgi ve nesne cümlesi','Who copied person ismini niteler; realize that nesne yan cümlesini bağlar.')
 ]]
];
// Remove entire chosen chunks into fixed layout text, retaining every accepted order.
function fixed(item,position){
 const ix=item.answer[position],remap=n=>n<ix?n:n-1;
 return {...item,chunks:item.chunks.filter((_,i)=>i!==ix),answer:item.answer.filter(n=>n!==ix).map(remap),layout:item.answer.map((n,i)=>i===position?{fixed:item.chunks[n]}:{slot:i<position?i:i-1}),...(item.alternatives?{alternatives:item.alternatives.map(a=>a.filter(n=>n!==ix).map(remap))}:{})};
}
export const tomorrowSentenceSets=rows.map(([title,items],i)=>{
 const n=i+35,id='writing-sentence-balanced-'+String(n).padStart(3,'0');
 return {id,title,topic:title,taskId:'writing.sentence',contentVersion:1,status:'published',seconds:360,timerSeconds:360,mixedStructure:true,practiceLevel:'Orta',originalBatch:'2026-11-18',difficultyNote:'019–021 orta düzey referansı; ETS güçlük kalibrasyonu değildir.',review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true,reviewedAt:'2026-11-17',method:'Bağımsız yazım; bağlam, anahtar ve gerçek alternatiflerin editoryal incelemesi.'},
 items:items.map((raw,j)=>({...((j+i)%2===0?fixed(raw,(i+j)%3===0?2:0):raw),id:id+'-q'+String(j+1).padStart(2,'0'),contentVersion:1}))};
});
