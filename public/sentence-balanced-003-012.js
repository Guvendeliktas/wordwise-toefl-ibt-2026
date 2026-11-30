import {q} from './sentence-authoring.js';

// Independently authored exchanges. No topic substitution or grammar templates.
const s=(n,title,items)=>({
 id:'writing-sentence-balanced-'+String(n).padStart(3,'0'),title:'Balanced Practice '+String(n).padStart(2,'0')+' · '+title,
 topic:title,taskId:'writing.sentence',contentVersion:1,status:'published',seconds:360,timerSeconds:360,mixedStructure:true,balancedPilot:true,
 difficultyNote:'Dengeli çalışma; ETS güçlük veya puan eşitlemesi değildir.',
 sourceUrls:['https://www.ets.org/content/dam/ets-org/pdfs/toefl/toefl-ibt-full-length-practice-test-1.pdf'],
 review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true,reviewedAt:'2026-11-07',method:'Model destekli editoryal inceleme; ETS veya insan uzman onayı değildir.'},
 items:items.map((item,i)=>({...item,id:'writing-sentence-balanced-'+String(n).padStart(3,'0')+'-q'+String(i+1).padStart(2,'0'),contentVersion:1}))
});

export const balancedSentenceExpansion=[
 s(3,'Campus Errands',[
 q('I found a card beside the library entrance.','Whose|card|did|you|find|outside','Wh sorusu','Whose card nesnedir; did you find soru sırası kullanılır.',{suffix:'?'}),
 q('The tutor sent a message about our appointment.','whether|the tutorial|is|still|on|Friday','Whether yan cümlesi','Whether sonrasında the tutorial is düz sırası korunur.',{prefix:'Please check'}),
 q('Why is the reading room so quiet?','Students|are|not|allowed|to talk|here','Edilgen olumsuzluk','Are not allowed izin verilmediğini belirtir; ardından to talk gelir.'),
 q('Which desk handles replacement cards?','the desk|where|you|can|get|a replacement','Yer ilgi cümlesi','Where you can get a replacement, desk ismini niteler.',{prefix:'This is'}),
 q('I have some forms for the registrar.','Have|you|filled|out|both|forms','Present perfect sorusu','Have you filled out tamamlanmış işlemi sorar; fill yalın biçimi burada uymaz.',{suffix:'?',extra:'fill'}),
 q('The handout mentions an online survey.','know|how|to|access|the survey','How + mastar','Sabit Do you ardından know gelir; how to access nasıl erişileceğini belirtir.',{prefix:'Do you',suffix:'?'}),
 q('Our presentation is ready to upload.','The|file|is|too|large|to upload','Too + sıfat + mastar','Too large to upload, dosyanın yüklenemeyecek kadar büyük olduğunu anlatır.'),
 q('The library has changed its weekend schedule.','What|time|does|it|close|on Saturdays','Zaman sorusu','Does it close soru sırasıdır; close yalın kalır. On Saturdays başa da alınabilir.',{suffix:'?',alts:[[5,0,1,2,3,4]]}),
 q('Will the library need this book back soon?','do|not|need|to|return|it yet','Olumsuz zorunluluk','You do not need to return, henüz iade zorunluluğu olmadığını belirtir.',{prefix:'You'}),
 q('I missed the announcement about the printer.','Can|you|tell|the printer|is|working','Dolaylı soru','Can you tell me ana sorudur; whether sonrasında the printer is düz sıra kullanılır.',{suffix:'?',layout:[0,1,2,'me whether',3,4,5]})
 ]),
 s(4,'Plans with Friends',[
 q('Are you joining us for lunch?','I|have|already|eaten|a|sandwich','Already konumu','Already have ile eaten arasında veya cümle sonunda olabilir.',{alts:[[0,1,3,4,5,2]]}),
 q('We need someone to drive us to the lake.','Who|can|give|us|a lift|tomorrow','Özne sorusu','Who öznedir; can give ardından us ve a lift gelir.',{suffix:'?'}),
 q('I cannot remember your cousin from the party.','the cousin|who|lives|next|door','Özne ilgi cümlesi','Who lives next door, cousin ismini niteler. He is sabit başlangıçtır.',{prefix:'He is'}),
 q('The restaurant has two outdoor tables.','Do|we|need|to|reserve|a table','Yes/no sorusu','Do we need ana soru, to reserve mastar tamamlayıcısıdır.',{suffix:'?'}),
 q('The bus stop is farther away than I expected.','We|could|walk|instead|of|waiting','Edat sonrası -ing','Instead of ardından waiting kullanılır; could sonrası walk yalındır.'),
 q('Nina may bring her roommate to dinner.','if|her roommate|has|any|food|allergies','If ile dolaylı soru','If sonrasında her roommate has düz sıradır; has any food allergies nesneyi tamamlar.',{prefix:'Ask Nina'}),
 q('Why are you carrying two jackets?','One|of|these|jackets|is|yours','Özne-fiil uyumu','Özne One olduğu için is kullanılır; jackets of öbeğinin içindedir.'),
 q('Did you decide on a film for tonight?','decided|which|film|we|should|watch','Gömülü soru','Sabit We have ardından decided gelir; which film we should watch düz yan cümle sırasıdır.',{prefix:'We have'}),
 q('This seat looks empty.','Is|anyone|sitting|in|this|seat','Süregelen zaman sorusu','Is anyone sitting şu anda süren durumu sorar.',{suffix:'?'}),
 q('The concert begins earlier than we thought.','Could|you|remind|to leave|before|six','Mastar tamamlayıcısı','Remind me to leave yapısında me sabit nesnedir; before six zamanı belirtir.',{suffix:'?',layout:[0,1,2,'me',3,4,5]})
 ]),
 s(5,'At Work and in Class',[
 q('Can we use the projector now?','has|not|been|connected|yet','Perfect edilgen','It has not been connected yet henüz bağlanmadığını belirtir; connect uymaz.',{prefix:'It',extra:'connect'}),
 q('I need to speak to someone about my timetable.','Which|office|should|I|go|to','Wh sorusu','Which office nesnedir; should I go soru sırası ve sondaki to korunur.',{suffix:'?'}),
 q('Please explain why the figures changed.','why|the figures|were|different|this|month','Gömülü why sorusu','Why the figures were düz sırasıdır; were çoğul figures ile uyumludur. This month yan cümlenin başında veya öznenin ardından da gelebilir.',{prefix:'I can explain',alts:[[0,4,5,1,2,3],[0,1,4,5,2,3]]}),
 q('Is the assistant available this afternoon?','The assistant|who|checks|applications|works|mornings','Özne ilgi cümlesi','Who checks applications assistant ismini niteler; works mornings çalışma zamanını belirtir. Who works mornings checks applications sırası da bağlama uygundur.',{alts:[[0,1,4,5,2,3]]}),
 q('We have enough copies of the report.','You|do|not|have|to print|another copy','Have to olumsuzluğu','Do not have to print yeniden çıktı almanın zorunlu olmadığını anlatır.'),
 q('The meeting invitation has no room number.','Can|you|find|where|it|will be','Dolaylı yer sorusu','Can you find out ana sorudur; where it will be düz sıralı yan cümledir.',{suffix:'?',layout:[0,1,2,'out',3,4,5]}),
 q('My supervisor asked for an update.','Have|you|sent|her|the final|version','Present perfect sorusu','Have you sent gönderimin tamamlanıp tamamlanmadığını sorar; her alıcıdır.',{suffix:'?'}),
 q('We must explain the new software to the team.','show|them|how|to|save|their work','How + mastar','How to save their work, gösterilecek işlemdir; them alıcı nesnesidir.',{prefix:'We can'}),
 q('Why did the receptionist call?','wanted|to|know|when|I|would arrive','Aktarılan soru','She wanted to know ardından when I would arrive düz sırası gelir.',{prefix:'She'}),
 q('What happened after the demonstration?','Everyone|started|asking|questions|about|the equipment','Fiil sonrası -ing','Started asking questions doğaldır; about the equipment soruların konusunu belirtir.')
 ]),
 s(6,'Getting Around',[
 q('The display says our train has been delayed.','How|long|will|we|have|to wait','Soru ve have to','How long süreyi sorar; will we have to wait ana soru sırasıdır.',{suffix:'?'}),
 q('Can we take this road to the station?','is|closed|because|of|the repairs','Edilgen durum','The road is closed durum bildirir; because of ardından isim öbeği gelir.',{prefix:'The road'}),
 q('I cannot find the email with our reservation number.','where|you|saved|the|booking|confirmation','Dolaylı soru','Where you saved düz sırasıdır; booking confirmation nesnedir.',{prefix:'Remember'}),
 q('There are two buses outside.','Which|bus|goes|directly|to|the airport','Özne sorusu','Which bus öznedir; does eklenmeden goes kullanılır. Directly, goes önünde veya yer öbeğinden sonra da kullanılabilir.',{suffix:'?',alts:[[0,1,3,2,4,5],[0,1,2,4,5,3]]}),
 q('Is this the ticket you bought yesterday?','the ticket|that|I|bought|online','Nesne ilgi cümlesi','That I bought online, ticket ismini niteler.',{prefix:'This is'}),
 q('I have never used this ticket machine.','Could|you|show|to buy|a return|ticket','How + mastar','Show me how to buy bir işlemin nasıl yapılacağını anlatır; me how ortada sabittir.',{suffix:'?',layout:[0,1,2,'me how',3,4,5]}),
 q('The bus has no more empty seats.','There|are|not|any|seats|left','There yapısında olumsuzluk','There are not any seats left, boş koltuk kalmadığını belirtir.'),
 q('We are almost at the station.','Have|you|got|your|ticket|ready','Present perfect sorusu','Have you got ... ready hazırlığın tamam olup olmadığını sorar.',{suffix:'?'}),
 q('Why did the driver ask for our address?','whether|we|were|staying|near|the harbor','Whether yan cümlesi','Whether we were staying düz sıralıdır; near the harbor konumu belirtir.',{prefix:'He asked'}),
 q('Does the evening ferry still accept bicycles?','Do|you|know|bicycles|are|allowed','Dolaylı soru','Do you know ana sorudur; if bicycles are allowed düz edilgen yan cümledir.',{suffix:'?',layout:[0,1,2,'if',3,4,5]})
 ]),
 s(7,'Shopping and Services',[
 q('I need a bag that will fit this box.','This|bag|is|not|big|enough','Enough konumu','Enough sıfattan sonra gelir: big enough; is not olumsuzluğu kurar.'),
 q('The package arrived without a receipt.','Can|you|tell|to get|another|receipt','Where + mastar','Can you tell me where to get another receipt doğal ricadır.',{suffix:'?',layout:[0,1,2,'me where',3,4,5]}),
 q('Why is the repair taking so long?','the part|that|we|ordered|last week','Nesne ilgi cümlesi','That we ordered last week, part ismini niteler.',{prefix:'They need'}),
 q('The shop has a new returns policy.','How|many|days|do|we|have','Miktar sorusu','How many days öne gelir; do we have soru sırasıdır.',{suffix:'?'}),
 q('Can I collect my coat now?','has|already|been|cleaned|and pressed','Perfect edilgen','Your coat has already been cleaned and pressed iki tamamlanmış edilgen işlemi anlatır. Already sonda da olabilir.',{prefix:'Your coat',alts:[[0,2,3,4,1]]}),
 q('I want to return these shoes.','Do|you|still|have|the original|box','Yes/no sorusu','Do you still have soru sırasıdır; still, have önünde veya cümle sonunda kullanılabilir.',{suffix:'?',alts:[[0,1,3,4,5,2]]}),
 q('The store may be open later tonight.','if|it|stays|open|after|eight','If ile dolaylı soru','If it stays open düz sırasıdır; tekil it ile stays kullanılır.',{prefix:'Please ask'}),
 q('The delivery instructions mention a side entrance.','the entrance|where|drivers|should|leave|packages','Yer ilgi cümlesi','Where drivers should leave packages, entrance ismini niteler.',{prefix:'That is'}),
 q('Do I need to pay the repair fee today?','You|can|pay|when|you|collect it','Zaman yan cümlesi','When you collect it gelecek anlamına rağmen geniş zamanla kurulur; can pay ana yüklemdir.'),
 q('This model comes in several colors.','Which|color|would|you|prefer|to order','Wh sorusu','Which color nesnedir; would you prefer to order soru sırası kullanılır.',{suffix:'?'})
 ]),
 s(8,'Study Projects',[
 q('The survey link does not seem to work.','Do|you|know|it|has|expired','Dolaylı soru','Do you know ana sorudur; whether it has expired düz sıralı perfect yan cümledir.',{suffix:'?',layout:[0,1,2,'whether',3,4,5]}),
 q('Who can explain the statistical results?','the student|who|analyzed|our|survey|data','Özne ilgi cümlesi','Who analyzed our survey data, student ismini niteler.',{prefix:'Ask'}),
 q('Our group needs a place to rehearse.','Where|can|we|practice|without|disturbing anyone','Wh sorusu ve -ing','Where can we practice soru sırasıdır; without ardından disturbing gelir.',{suffix:'?'}),
 q('Have you submitted your section of the report?','I|have|not|finished|the conclusion|yet','Perfect olumsuzluk','Have not finished henüz bitmemiş işi belirtir; yet sonda doğaldır.'),
 q('Is the instructor expecting printed copies?','whether|she|wants|a|paper|copy','Whether yan cümlesi','Whether she wants düz sırasıdır; she tekil olduğu için wants kullanılır.',{prefix:'Check'}),
 q('We used a different method for the second experiment.','Why|did|you|change|the|procedure','Geçmiş zaman sorusu','Did you change soru sırasıdır; did sonrası changed kullanılmaz.',{suffix:'?',extra:'changed'}),
 q('I do not understand the graph on this page.','Can|you|explain|the graph|shows|us','Dolaylı what sorusu','Can you explain ana sorudur; what the graph shows us yan cümledir.',{suffix:'?',layout:[0,1,2,'what',3,4,5]}),
 q('The deadline is Friday, but the report is ready.','We|can|submit|the report|before|Friday','Modal ve yalın fiil','Can submit kullanılır; before Friday son teslimden önceyi belirtir.'),
 q('Several people want to borrow this reference book.','the book|that|you|need|for|the assignment','Nesne ilgi cümlesi','That you need for the assignment, book ismini niteler.',{prefix:'Keep'}),
 q('Why did the librarian contact you?','asked|when|I|could|collect|the article','Aktarılan soru','She asked ardından when I could collect düz sırası kullanılır.',{prefix:'She'})
 ]),
 s(9,'Home and Neighbors',[
 q('The hallway light is still broken.','Has|anyone|reported|it|to|the landlord','Present perfect sorusu','Has anyone reported soru sırasıdır; anyone tekil kabul edilir.',{suffix:'?'}),
 q('I have never seen that person before.','the neighbor|who|moved|in|last|week','Özne ilgi cümlesi','Who moved in last week, neighbor ismini niteler.',{prefix:'She is'}),
 q('Why is the kitchen window open?','The|paint|has|not|dried|yet','Perfect olumsuzluk','Has not dried henüz tamamlanmamış kuruma sürecini belirtir.'),
 q('The notice mentions a water shutoff.','Do|you|know|the water|will be|off','Dolaylı zaman sorusu','Do you know ana sorudur; when the water will be off düz sıralı yan cümledir.',{suffix:'?',layout:[0,1,2,'when',3,4,5]}),
 q('Can we leave the spare key with someone?','could|ask|our|neighbor|to help','Mastar tamamlayıcısı','Ask our neighbor to help yardım isteğini anlatır; could sonrası ask yalındır.',{prefix:'We'}),
 q('What should we do with these bottles?','Which|bin|should|we|put|them in','Wh sorusu','Which bin öne gelir; should we put soru sırasıdır. Them in birlikte son parçadır.',{suffix:'?'}),
 q('I cannot get the washing machine to start.','show|me|how|to|turn|it on','How + mastar','Show me alıcıyı, how to turn it on işlemi belirtir.',{prefix:'Please'}),
 q('Is there a garden behind the building?','the place|where|everyone|grows|their|vegetables','Yer ilgi cümlesi','Where everyone grows their vegetables, place ismini niteler; everyone tekildir.',{prefix:'It is'}),
 q('The furniture delivery may be late.','whether|the driver|has|our|phone|number','Whether yan cümlesi','Whether the driver has düz sırasıdır; our phone number nesnedir.',{prefix:'Check'}),
 q('Are the bedrooms the same size?','This|room|is|slightly|larger|than mine','Karşılaştırma','Slightly larger than mine, küçük bir boyut farkını belirtir.')
 ]),
 s(10,'Clubs and Events',[
 q('The club is planning a trip next month.','How|much|will|the|trip|cost','Fiyat sorusu','How much fiyatı sorar; will the trip cost soru sırası kullanılır.',{suffix:'?'}),
 q('Can we buy tickets at the door?','All|the tickets|have|already|been|sold','Perfect edilgen','Have already been sold tamamlanmış satışı belirtir; already sonda da olabilir.',{alts:[[0,1,2,4,5,3]]}),
 q('Who should I ask about joining the team?','the person|who|organizes|our|weekly|games','Özne ilgi cümlesi','Who organizes our weekly games, person ismini niteler.',{prefix:'Contact'}),
 q('The invitation does not say whether guests can attend.','Can|you|check|guests|are|welcome','If ile dolaylı soru','Can you check ana sorudur; if guests are welcome düz sıra kullanılır.',{suffix:'?',layout:[0,1,2,'if',3,4,5]}),
 q('I did not recognize the speaker.','know|where|she|works|now','Dolaylı yer sorusu','Sabit Do you ardından know gelir; where she works düz yan cümledir. Now, works önünde/sonunda veya know sonrasında kullanılabilir; sonuncusu şu anda bilip bilmediğini vurgular.',{prefix:'Do you',suffix:'?',alts:[[0,1,2,4,3],[0,4,1,2,3]]}),
 q('May I take a picture during the talk?','Photography|is|not|permitted|during|the presentation','Edilgen olumsuzluk','Is not permitted izin verilmediğini anlatır; during ardından isim öbeği gelir.'),
 q('We need to send the invitations soon.','Have|you|chosen|a date|for|the event','Present perfect sorusu','Have you chosen soru sırasıdır; chosen üçüncü hâldir.',{suffix:'?'}),
 q('The guest speaker asked for directions.','wanted|to know|how|to reach|the main|hall','How + mastar','She wanted to know ana cümledir; how to reach güzergâh bilgisini belirtir.',{prefix:'She'}),
 q('Can we bring our own rackets?','do|not|need|to|borrow|any equipment','Olumsuz ihtiyaç','You do not need to borrow, ödünç almanın gerekli olmadığını belirtir.',{prefix:'You'}),
 q('The event was supposed to start at nine.','Why|has|the|opening|been|delayed','Perfect edilgen sorusu','Why has the opening been delayed soru sırasıdır; been delayed edilgendir.',{suffix:'?'})
 ]),
 s(11,'Appointments and Messages',[
 q('Did the receptionist give you any instructions?','told|me|to bring|my|membership|card','Tell + nesne + mastar','She told me to bring yapısında me nesne, to bring talimattır.',{prefix:'She'}),
 q('The message says the appointment has moved.','Do|you|know|time|it|starts','Dolaylı zaman sorusu','Do you know ana soru; what time it starts yan cümledir. Does it start sırası kullanılmaz.',{suffix:'?',layout:[0,1,2,'what',3,4,5]}),
 q('I am trying to reach the person who called me.','Which|number|did|they|call|from','Wh sorusu','Which number öne alınır; did they call ve sondaki from korunur.',{suffix:'?'}),
 q('Can we talk in the office now?','The|manager|is|speaking|with|a visitor','Süregelen zaman','Is speaking with a visitor şu anda süren görüşmeyi anlatır.'),
 q('My confirmation email has disappeared.','whether|you|deleted|it|by|mistake','Whether yan cümlesi','Whether you deleted düz sırasıdır; by mistake yanlışlıkla demektir.',{prefix:'Check'}),
 q('I need someone who can translate this letter.','the colleague|who|speaks|three|languages','Özne ilgi cümlesi','Who speaks three languages, colleague ismini niteler.',{prefix:'Ask'}),
 q('The form asks for a signature.','Does|it|need|to be|signed|today','Yes/no ve edilgen','Does it need ana sorudur; to be signed edilgen mastardır.',{suffix:'?',extra:'signing'}),
 q('Will the office charge me for another copy?','You|will|not|be|charged|again','Gelecek edilgen olumsuzluk','Will not be charged, ücret alınmayacağını belirtir.'),
 q('The adviser left a message about my application.','Has|she|said|when|I|should return','Perfect ve dolaylı soru','Has she said ana sorudur; when I should return düz sıralı yan cümledir.',{suffix:'?'}),
 q('I cannot open the attachment on my phone.','Can|you|send|a copy|to|my laptop','Çift nesne','Can you send me ana ricadır; a copy nesne, to my laptop hedef bildirir.',{suffix:'?',layout:[0,1,2,'me',3,4,5]})
 ]),
 s(12,'Everyday Decisions',[
 q('I need a quiet place for an online interview.','a room|where|you|can|work|alone','Yer ilgi cümlesi','Where you can work alone, room ismini niteler.',{prefix:'Choose'}),
 q('The forecast has changed since this morning.','Will|we|still|be able|to sit|outside','Gelecek soru','Will we still be able to sit outside soru sırasıdır; still cümle sonunda da kullanılabilir. Be able to bütünlüğü korunur.',{suffix:'?',alts:[[0,1,3,4,5,2]]}),
 q('I cannot decide between these two courses.','Have|you|compared|the|course|schedules','Present perfect sorusu','Have you compared tamamlanmış karşılaştırmayı sorar.',{suffix:'?'}),
 q('Why did you save the empty box?','might|need|it|to|return|the speaker','Amaç mastarı','I might need it ana cümledir; to return the speaker kutunun kullanım amacıdır.',{prefix:'I'}),
 q('The photographer asked about our plans.','asked|where|we|wanted|to take|the pictures','Aktarılan soru','He asked ardından where we wanted düz sırası gelir; to take mastardır.',{prefix:'He'}),
 q('Can everyone see the instructions clearly?','The|writing|is|not|large|enough','Enough ve olumsuzluk','Not large enough yeterince büyük olmadığını belirtir; enough sıfattan sonra gelir.'),
 q('This application needs access to my camera.','Can|you|explain|it|needs|permission','Dolaylı why sorusu','Can you explain ana soru; why it needs permission düz sıralı yan cümledir.',{suffix:'?',layout:[0,1,2,'why',3,4,5]}),
 q('My friend wants to learn a new sport.','She|is|interested|in|trying|badminton','Edat sonrası -ing','Interested in ardından trying gelir; try burada uygun biçim değildir.',{extra:'try'}),
 q('The label says this cup is reusable.','How|do|you|clean|it|properly','How sorusu','How do you clean it properly soru sırasıdır; properly clean fiilini niteler ve clean önünde de kullanılabilir.',{suffix:'?',alts:[[0,1,2,5,3,4]]}),
 q('Do I have to complete both pages?','do|not|need|to|fill in|the second page','Olumsuz ihtiyaç','You do not need to fill in, ikinci sayfanın gerekli olmadığını belirtir.',{prefix:'You'})
 ])
];
