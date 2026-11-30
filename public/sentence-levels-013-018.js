import {q} from './sentence-authoring.js';
// Each exchange is individually authored. Levels are local practice labels, not ETS bands.
const make=(n,level,title,items)=>({
 id:'writing-sentence-balanced-'+String(n).padStart(3,'0'),title,topic:title,
 taskId:'writing.sentence',status:'published',contentVersion:1,seconds:360,timerSeconds:360,mixedStructure:true,
 practiceLevel:level,difficultyNote:'Uygulama içi göreli zorluk; ETS/CEFR kalibrasyonu değildir.',
 review:{formatChecked:true,keysChecked:true,distractorsChecked:true,originalityChecked:true,reviewedAt:'2026-11-08'},
 items:items.map((item,i)=>({...item,id:'writing-sentence-balanced-'+String(n).padStart(3,'0')+'-q'+String(i+1).padStart(2,'0'),contentVersion:1}))
});
export const sentenceLevelSets=[
 make(13,'Kolay','Everyday Arrangements',[
 q('The art class is moving to another building.','Which|room|will|we|use|next week','Wh sorusu','Which room nesnesi başa gelir; will we use soru sırasıdır. Next week başta da kullanılabilir.',{suffix:'?',alts:[[5,0,1,2,3,4]]}),
 q('I left my sunglasses on the kitchen table.','the glasses|that|you|left|at home','Nesne ilgi cümlesi','That you left at home, glasses sözcüğünü niteler.',{prefix:'These are'}),
 q('We need to invite Sam as well.','Do|you|have|his|new|number','Yes/no sorusu','Do you have soru sırasıdır; his new number nesnedir.',{suffix:'?'}),
 q('There is still a sign on the door.','The|shop|has|not|opened|yet','Perfect olumsuzluk','Has not opened yet ve has not yet opened sıraları kabul edilir; açılma henüz gerçekleşmemiştir.',{alts:[[0,1,2,3,5,4]]}),
 q('The bus timetable is difficult to read.','when|the last|bus|leaves','Dolaylı soru','When sonrasında the last bus leaves düz sırası kullanılır.',{prefix:'Please tell me'}),
 q('Is the spare key in this drawer?','I|cannot|find|the spare|key|anywhere','Olumsuz modal','Cannot sonrasında find yalın kalır; anywhere olumsuz cümleye uygundur.'),
 q('We should put the chairs somewhere else.','Could|you|help|move|these|chairs','Nesne ve yalın mastar','Help me move yapısı kullanılır; me ortada sabittir.',{suffix:'?',layout:[0,1,2,'me',3,4,5]}),
 q('The floor near the door is wet.','someone|is|cleaning|the entrance','Süregelen zaman','Is cleaning devam eden işi belirtir; someone tekildir.',{prefix:'I think'}),
 q('Can I leave this bag here?','There|is|enough|space|under|the bench','There is yapısı','Space sayılamaz; there is enough space yapısı kullanılır. Yer öbeği başa da alınabilir.',{alts:[[4,5,0,1,2,3]]}),
 q('Someone sent a parcel to our old address.','Who|sent|the parcel|to|that|address','Özne sorusu','Who özne olduğu için did eklenmez; sent geçmiş zamandır.',{suffix:'?'})
 ]),
 make(14,'Kolay','Small Problems and Messages',[
 q('I cannot open the shared folder.','Have|you|tried|a different|password','Perfect soru','Have you tried geçmiş denemeyi sorar; tried üçüncü hâldir.',{suffix:'?'}),
 q('Is this the right form for a refund?','the form|you|need|to fill|in','Nesne ilgi cümlesi','You need to fill in, form ismini niteler; ilgi zamiri kullanılmadan da kurulabilir.',{prefix:'That is'}),
 q('The parcel arrived while I was outside.','The|driver|left|it|with|our neighbor','Geçmiş zaman','Left it with our neighbor, paketin kime bırakıldığını belirtir.'),
 q('We must find the library before it closes.','Can|you|show|where|the library|is','Dolaylı yer sorusu','Where the library is düz yan cümle sırasıdır; me sabit nesnedir.',{suffix:'?',layout:[0,1,2,'me',3,4,5]}),
 q('The waiting room is already full.','We|may|have|to|stand|outside','Modal ve zorunluluk','May have to stand olası bir zorunluluğu ifade eder.'),
 q('You seem to know the woman at reception.','She|was|my|teacher|last|year','Geçmiş be cümlesi','She was geçmiş durumu, last year zamanı belirtir. Last year başa da gelebilir.',{alts:[[4,5,0,1,2,3]]}),
 q('I need to speak to the organizer.','whether|she|is|free|now','Whether yan cümlesi','Whether she is free now içinde soru devrikliği kullanılmaz.',{prefix:'Please ask',alts:[[4,0,1,2,3]]}),
 q('How can I get my money back?','You|need|to keep|the original|receipt','Need ve mastar','Need to keep yapısında receipt saklanacak nesnedir.'),
 q('This machine keeps making a strange noise.','It|should|not|be|used|without|a safety check','Modal edilgen','Should not be used edilgendir; without a safety check güvenlik kontrolü olmadan kullanılmamasını belirtir. Use uymaz.',{extra:'use'}),
 q('I heard that your appointment was cancelled.','Why|did|they|cancel|your|appointment','Why sorusu','Did they cancel soru sırasıdır; cancel yalın kalır.',{suffix:'?'})
 ]),
 make(15,'Orta','Changing Plans',[
 q('The workshop has been moved, but I do not know the details.','Could|you|find out|which building|we|are supposed|to go to','Dolaylı soru ve supposed to','Could you find out ana sorudur; which building we are supposed to go to düz yan cümledir.',{suffix:'?'}),
 q('We invited everyone before checking the room size.','We|should|have|checked|how many people|the room|could hold','Modal perfect ve dolaylı soru','Should have checked geçmişe dönük öneridir; how many people the room could hold düz sıralıdır.'),
 q('The office asked me to bring proof of payment.','the receipt|that|was sent|with|your booking|confirmation','Edilgen ilgi cümlesi','That was sent, receipt ismini edilgen biçimde niteler.',{prefix:'You can use'}),
 q('The speaker is asking for more time to prepare.','The talk|will|be|delayed|until|the slides|are ready','Gelecek edilgen ve until','Will be delayed edilgendir; until yan cümlesinde gelecek anlamı için are kullanılır. Until öbeği başta da olabilir.',{alts:[[4,5,6,0,1,2,3]]}),
 q('I cannot attend the early session.','Is|there|a later session|that|I|could|join','There sorusu ve ilgi cümlesi','Is there ana sorudur; that I could join, session ismini niteler.',{suffix:'?'}),
 q('I do not recognize the name on this message.','Do|you|remember|who|gave|the coordinator|my email address','Özne olan gömülü who','Who gave yan sorunun öznesidir; did eklenmez.',{suffix:'?'}),
 q('I only found out about the closure this morning.','would|have left|earlier|if|I|had known|about the closure','Geçmiş koşul','Would have left ve if I had known geçmişte gerçekleşmemiş koşulu anlatır.',{prefix:'I',alts:[[0,1,3,4,5,6,2],[0,1,3,4,5,2,6]]}),
 q('The laboratory is full for the rest of this week.','We|have|been asked|to move|our experiment|to|another room','Perfect edilgen ve mastar','Have been asked geçmişten bugüne geçerli edilgen istektir; to move onu tamamlar.'),
 q('I need someone who can fix the sound system.','the technician|whose|number|you|gave|me yesterday','Whose ilgi cümlesi','Whose number, technician ile numara arasındaki ilişkiyi kurar.',{prefix:'Try calling'}),
 q('I cannot submit the form until my supervisor signs it.','Please|let|me|know|as soon as|you|have signed|the form','Let ve zaman yan cümlesi','Let me know yalın mastarla kurulur; as soon as you have signed tamamlanmayı vurgular.')
 ]),
 make(16,'Orta','Requests and Explanations',[
 q('Why did the delivery take so long?','The package|was|sent|to|an address|that|no longer|exists','Edilgen ve ilgi cümlesi','Was sent edilgendir; that no longer exists, address ismini niteler.'),
 q('The tutor mentioned an extra reading list.','whether|we|are expected|to read|all the articles|before|our next meeting','Dolaylı soru ve edilgen','Whether we are expected to read düz yan cümle sırasıdır.',{prefix:'I wonder'}),
 q('Do you have everything you need for the application?','The only thing|I|still|need|is|a letter|from my supervisor','İlgi cümlesi ve tamamlayıcı','I still need, thing sözcüğünü niteler; ana yüklem is olur.'),
 q('You cannot see the exhibition without booking.','How far|in advance|do|we|need|to book|our tickets','Soru ve mastar','How far in advance zaman uzaklığını sorar; do we need to book ana soru sırasıdır.',{suffix:'?'}),
 q('I asked the receptionist about my appointment.','She|wanted|to know|whether|I|had received|the confirmation email','Aktarılan soru','Wanted to know sonrasında whether I had received düz sırası gelir.'),
 q('Are these the instructions you followed?','These|are|the instructions|we|were told|to follow|during the exercise','İlgi cümlesi ve edilgen mastar','We were told to follow, instructions ismini niteler; ana cümle These are ile kurulur.'),
 q('I have never borrowed a camera from the studio.','Could|you|explain|what|I|need to do|before borrowing one','Dolaylı soru ve -ing','What I need to do düz yan sorudur; before borrowing one aynı öznenin önceki işini anlatır.',{suffix:'?'}),
 q('Did the new equipment solve the problem?','It|has|made|the measurements|much easier|to check','Make ve sıfat tamamlayıcısı','Has made the measurements much easier to check, ölçümlerin kontrolünü kolaylaştırdığını söyler.'),
 q('The guide says we should avoid the main entrance.','because|the main entrance|is being repaired|at|the moment','Süregelen edilgen neden','Because the main entrance is being repaired neden yan cümlesidir.',{prefix:'We need another way in'}),
 q('Why did you keep a copy of the document?','I|kept|a copy|so that|I|could check|the details|later','Amaç yan cümlesi','So that I could check amacı açıklar; later son konumda kontrol zamanını belirtir. Amaç yan cümlesinin başında ya da kept önünde de doğal bir zaman öbeği olabilir.',{alts:[[0,1,2,3,7,4,5,6],[0,7,1,2,3,4,5,6]]})
 ]),
 make(17,'Zor','Decisions and Conditions',[
 q('The department changed the rule without telling us why.','Could|you|explain|why|students|who have|already registered|are still required|to complete|another form','İç içe dolaylı soru ve ilgi cümlesi','Why students ... are still required düz yan sorudur; who have already registered students öznesini niteler.',{suffix:'?'}),
 q('We found the missing file after the deadline.','the file|earlier,|we|would not have had|to repeat|the entire experiment','Geçmiş koşul ve zorunluluk','If we had found geçmiş koşuldur; would not have had to repeat gerçekleşmeyen zorunluluğu anlatır.',{prefix:'If we had found'}),
 q('I cannot approve this proposal until I get more details.','to know|whether|the changes|you suggested|can be made|without|increasing|the overall cost','Gömülü soru ve -ing','Whether the changes ... can be made düz edilgen sorudur; without sonrasında increasing gelir.',{prefix:'I need'}),
 q('Why did your group select this research question?','The main reason|we chose|this question|was|that|the earlier study|had left|several important issues|unresolved','Reason ve that tamamlayıcısı','We chose this question, reason ismini niteler; was that ... ana açıklamayı kurar.'),
 q('The information on the website may be out of date.','Has|anyone|checked|whether|the room|we were planning|to use|is still available','Perfect soru içinde yan soru','Has anyone checked ana sorudur; whether the room ... is still available düz sıradadır.',{suffix:'?'}),
 q('Do we need the supervisor at every stage?','We|were told|to contact her|only if|a problem|arose|that|we could not solve|ourselves','Only if ve ötelenmiş ilgi cümlesi','Only if koşulu sınırlar; that we could not solve ourselves, a problem ismini niteler.'),
 q('Why did you keep the old system as well as the new one?','We|kept|the old system|in case|the new software|failed|before|all the files|had been transferred','In case ve perfect edilgen','In case olası arıza için önlemi açıklar; had been transferred daha önce tamamlanmış aktarımdır. In case yan cümlesi başa da alınabilir.',{alts:[[3,4,5,6,7,8,0,1,2]]}),
 q('I thought the revised report was ready to send.','The report|cannot|be submitted|until|the errors|that|the reviewer identified|have been corrected','Edilgen ve iç içe zaman koşulu','Cannot be submitted ana edilgendir; errors öznesini that ... niteler; have been corrected tamamlanmayı belirtir. Until yan cümlesi başta da kullanılabilir.',{alts:[[3,4,5,6,7,0,1,2]]}),
 q('What did the committee ask about the survey?','They|asked|how many participants|we would need|if|we decided|to compare|the two age groups|separately','Aktarılan soru ve koşul','How many participants we would need düz gömülü sorudur; if we decided koşulunu taşır.'),
 q('The technician has agreed to help, but I do not know when.','Do|you|know|when|the technician|who checked|our equipment|will be able|to return','İlgi cümleli özne ve dolaylı soru','When the technician ... will be able düz yan sorudur; who checked our equipment özneyi niteler.',{suffix:'?'})
 ]),
 make(18,'Zor','Evidence and Responsibilities',[
 q('The organizers say they never received my request.','What|would|you|have done|if|you|had discovered|that your request|had not been recorded','Geçmiş koşullu soru ve that cümlesi','What would you have done ana sorudur; if ... had discovered koşuldur; had not been recorded edilgen bir alt cümledir.',{suffix:'?',alts:[[4,5,6,7,8,0,1,2,3]]}),
 q('Can we change the schedule before everyone replies?','We|cannot|make|a final decision|until|we know|whether|everyone affected|can attend','Until içinde whether','Until we know zaman koşuludur; whether everyone affected can attend, know fiilini tamamlar.'),
 q('The witness gave a different explanation later.','The explanation|he gave|was|not consistent|with|what|he had told|the investigators|earlier','What isim cümlesi','He gave, explanation ismini niteler; with what he had told ... edatın isim cümlesi tamamlayıcısıdır.'),
 q('The supervisor is concerned about the missing records.','She|wants|to find out|who|was responsible|for checking|that|every entry|had been saved correctly','Who özne sorusu ve that','Who was responsible gömülü soruda özneye yöneliktir; for checking that ... kontrolün içeriğidir.'),
 q('Why did you ask for a second opinion on the results?','because|I|was not sure|whether|the differences|we had observed|were caused|by the change|in temperature','Neden ve dolaylı edilgen soru','Whether the differences ... were caused düz yan sorudur; we had observed differences ismini niteler.',{prefix:'I asked'}),
 q('The archive manager wants a clearer description of the problem.','Can|you|describe|exactly|what happened|after|the files|that|had been recovered|were opened','Wh sorusu ve iç içe edilgen','What happened doğrudan özneye yöneliktir; after yan cümlesindeki files, that had been recovered ile nitelenir.',{suffix:'?'}),
 q('The old contract did not mention any extra fees.','We|would not have agreed|to the new terms|if|we|had known|how much|the additional service|would cost','Geçmiş koşul içinde dolaylı soru','How much the additional service would cost düz yan sorudur; had known gerçekleşmemiş geçmiş koşulunu taşır. If yan cümlesi başta da kullanılabilir.',{alts:[[3,4,5,6,7,8,0,1,2]]}),
 q('There is some doubt about who owns the photographs.','The photographs|should not|be published|until|the person|who took them|has given|written permission','Modal edilgen ve perfect zaman koşulu','Should not be published ana edilgendir; until ... has given iznin önce alınmasını şart koşar. Until yan cümlesi başa da gelebilir.',{alts:[[3,4,5,6,7,0,1,2]]}),
 q('The committee is worried that the timetable is unrealistic.','They|want|to know|how|we intend|to finish|the work|without|reducing the time allocated|to testing','Gömülü how ve azaltılmış edilgen','How we intend to finish düz yan sorudur; allocated to testing, time ismini niteler.'),
 q('Some of the students have already completed the training.','whether|students|who have completed|the training elsewhere|will still need|to attend|the session|we are organizing','İki ilgi cümleli dolaylı soru','Who have completed öğrencileri, we are organizing ise session ismini niteler; ana yan cümle will still need ile kurulur.',{prefix:'Please check'})
 ])
];
