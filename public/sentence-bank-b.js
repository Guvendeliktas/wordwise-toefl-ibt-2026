// Explicit original dialogue items, informed by ETS task design rather than copied examples.
// Each row is context, fixed prefix, answer-order chunks, fixed suffix, skill, explanation,
// optional unused tile. The order within a set is instructional, not calibrated ETS difficulty.
const groups=[
['Everyday Exchanges',[
 ['Is the dining hall open yet?','It','is not|open|until|half past eleven','.','Olumsuz be cümlesi','It öznesinden sonra is not gelir; until açılış zamanının henüz gelmediğini gösterir.'],
 ['I take a notebook to every lecture.','','Do|you|write|all your notes|by hand','?','Do ile soru','Geniş zaman sorusunda Do öznenin önüne, write ise yalın biçimde öznenin arkasına gelir.'],
 ['Who is going to carry those boxes?','We','will bring|a trolley|to|your office','.','Etken gelecek zaman','Will bring etken yüklemdir; taşınacak nesne a trolley, teslim yeri ise to your office olur.'],
 ['Why do you cycle instead of taking a taxi?','I','enjoy|riding|along|the river path','.','Fiil ve gerund','Enjoy ardından to ride değil riding gelir. Along, izlenen güzergâhı belirtir.','to ride'],
 ['Was the second explanation helpful?','It','was|much clearer|than|the first one','.','Karşılaştırma','Much karşılaştırmayı güçlendirir ve clearer önüne gelir; karşılaştırmanın ikinci öğesi than ile bağlanır.'],
 ['What happened to the handwritten notices?','They','were replaced|with|printed signs|last week','.','Geçmiş zamanda edilgen','Notices eylemi yapan değil değiştirilen şeylerdir; were replaced geçmiş zaman edilgenidir.'],
 ['The seminar is in a different room today.','Could you check','which room|we|are supposed|to use','?','Dolaylı soru','Which room ile başlayan dolaylı soruda we are sırası korunur; are we kullanılmaz.','are we'],
 ['Why did you choose that adviser?','She','is|the person|who|understands|my research best','.','Özne ilgi cümlesi','Who, the person ifadesini açıklar ve understands fiilinin öznesidir; ayrı bir she eklenmez.'],
 ['The outdoor tables are still wet.','','If|the sun comes out,|we can|move|outside after lunch','.','Birinci koşul','Olası gelecek durum için if bölümünde present simple, sonuçta can kullanılır; if yanında will gerekmez.'],
 ['You finished the application despite the missing document.','','Although|one reference|had not arrived,|I was able|to submit|the form','.','Ödünleme ve past perfect','Although karşıtlığı kurar; had not arrived başvurudan önce tamamlanmamış durumu, was able to ise başarılan eylemi anlatır.']
]],
['Plans and Small Problems',[
 ['Can we sit anywhere in this room?','','There|are|two reserved seats|near|the door','.','There are','Çoğul two reserved seats ile there are kullanılır; near the door yer bilgisini tamamlar.'],
 ['The bakery sold out before I arrived.','','Did|you|find|another place|to buy lunch','?','Geçmiş zaman sorusu','Did geçmiş zamanı taşıdığı için find yalın kalır; to buy lunch place ifadesinin amacını açıklar.'],
 ['These handouts are difficult to read.','','Would|you|mind|printing|a larger version','?','Kibar rica ve gerund','Would you mind kalıbından sonra printing gelir; to print bu kalıbı tamamlamaz.','to print'],
 ['Is this your first time at a research conference?','No, I','have attended|several smaller events|in|my own department','.','Present perfect deneyim','Have attended, belirli bir geçmiş tarihe bağlanmayan deneyimi anlatır; several smaller events nesnedir.'],
 ['Why did the discussion end so quickly?','We','stopped|because|the next group|needed|the room','.','Neden yan cümlesi','Because ardından tam bir özne-yüklem yapısı gelir: the next group needed the room.'],
 ['Do you have any plans for tomorrow evening?','My flatmates and I','are meeting|some friends|at|the new cafe','.','Etken gelecek düzenlemesi','Are meeting burada önceden ayarlanmış gelecek buluşmasını anlatır; edilgen bir yapı değildir.'],
 ['Why did you miss the announcement?','I','was looking|for my ticket|when|the driver|called our stop','.','Geçmişte sürmekte olan eylem','Was looking arka plandaki sürmekte olan eylemdir; when ile kısa olay called bağlanır.'],
 ['Whose presentation should we watch first?','The student','whose|project|won|the design prize|is speaking now','.','Whose ile ilgi cümlesi','Whose, project isminin sahibini belirtir; who project bu anlamı kurmaz. Ana yüklem is speaking now olur.','who'],
 ['Did the interviewer ask about your previous job?','She','wanted to know|how long|I|had worked|there','.','Aktarılan soru','Wanted to know sonrasında how long I had worked düz sırası kullanılır; had I worked doğrudan soru sırasıdır.'],
 ['Could you have caught the earlier train?','I','would have|caught it|if|the meeting|had finished|on time','.','Üçüncü koşul','Gerçekleşmemiş geçmiş sonuç would have caught ile, koşul had finished ile kurulur.']
]],
['Choices and Explanations',[
 ['How does Leo get to his morning class?','He','usually walks|through|the park|opposite his apartment','.','Geniş zaman alışkanlığı','He üçüncü tekil kişi olduğu için walks kullanılır; through yürüyüş güzergâhını gösterir.'],
 ['I could not see the title on the screen.','','Was|the text|too small|for|you to read','?','Be ile soru ve too','Was öznenin önüne gelir; too small for you to read boyutun okumaya engel olduğunu anlatır.'],
 ['Why have you borrowed three different dictionaries?','I','need|to compare|the examples|before|choosing one','.','Infinitive ve amaç','Need ardından to compare gelir; before sonrasında choosing gerund biçimindedir.','compare to'],
 ['Did your sister enjoy the cooking course?','She','did not|expect|the lessons|to be|so practical','.','Olumsuz geçmiş ve nesne tamamlayıcısı','Did not ardından expect yalındır. Expect the lessons to be yapısında lessons nesne, to be tamamlayıcıdır.'],
 ['Do customers have to fill in paper forms?','All applications','are handled|through|the website|instead','.','Geniş zamanda edilgen','Applications işlemi yapan değildir; are handled genel işleyişi anlatan edilgendir.'],
 ['Why did you pick the smaller suitcase?','It','is|easier|to carry|than|the heavy one','.','Karşılaştırma ve infinitive','Easier karşılaştırması than ile tamamlanır; to carry hangi bakımdan daha kolay olduğunu açıklar.'],
 ['Someone moved the chairs while we were away.','Do you know','who|was using|the room|before|our meeting','?','Dolaylı özne sorusu','Who burada yan cümlenin öznesidir; who was using sırası doğrudur ve ek bir subject gerektirmez.'],
 ['Can the children reach the top shelf?','The shelf','is not|low enough|for them|to reach|safely','.','Enough ve infinitive','Enough sıfatın arkasına yerleşir: low enough. For them to reach, yeterliliğin kimin açısından değerlendirildiğini gösterir.'],
 ['Should I leave before the final activity?','You','will miss|the feedback|unless|you stay|until the end','.','Unless ile koşul','Unless you stay, if you do not stay anlamındadır; unless bölümünde will kullanılmaz.'],
 ['Did everyone understand the route after you explained it?','The map','that|I had drawn on the board|made|the directions|much clearer','.','İlgi cümlesi ve önceki geçmiş','That I had drawn, map ismini açıklar; had drawn çizimin anlamayı kolaylaştıran olaydan önce yapıldığını gösterir.']
]],
['Finding Better Solutions',[
 ['What do you think of the new noticeboard?','The colors','look|bright|against|the grey wall','.','Bağ fiili ve sıfat','Look görünüm bildiren bağ fiilidir; ardından bright sıfatı gelir, brightly zarfı değil.','brightly'],
 ['I cannot decide between these two courses.','','Which one|fits|your timetable|more|conveniently','?','Özne sorusu','Which one sorunun öznesidir; bu yüzden does eklenmeden fits kullanılır.'],
 ['I left my reading glasses at home.','You','can borrow|the spare pair|in|my desk drawer','.','Modal ve yalın fiil','Can ardından borrow yalın biçimdedir; nesne the spare pair olur.'],
 ['Have the organizers confirmed the venue?','They','are still|trying|to find|a suitable room','.','Try to ve süreklilik','Are trying sürmekte olan çabayı anlatır; to find çabanın hedefidir. Still yardımcı fiilden sonra gelir.'],
 ['Do you ever drive to the city center?','I','avoid|taking|the car|during|rush hour','.','Avoid ve gerund','Avoid fiilinden sonra taking kullanılır; to take seçeneği bu kalıpta yanlıştır.','to take'],
 ['Why is your bag so heavy?','I','have packed|more equipment|than|we actually need','.','Miktar karşılaştırması','More equipment than karşılaştırması nesne miktarını karşılaştırır; need fiilinin nesnesi karşılaştırılan ekipmandır.'],
 ['Who updated the instructions on the machine?','The instructions','were rewritten|by|a technician|who|works here','.','Edilgen ve ilgi cümlesi','Were rewritten değiştirilen instructions ile uyumludur; who works here teknisyeni tanımlar.'],
 ['Is the room booking necessary for every club meeting?','I','am not sure|whether|the rule|applies|to informal gatherings','.','Whether ile isim cümlesi','Whether bir belirsizliği tanıtır; ardından the rule applies düz cümle sırası gelir.'],
 ['Would you accept the job if it involved frequent travel?','I','would consider it|if|the company|covered|the travel costs','.','İkinci koşul','Varsayımsal koşul için if bölümünde covered, sonuçta would consider kullanılır.'],
 ['The proposal sounds expensive, but it could save time.','','Even though|the initial cost|is high,|the savings|may justify|the investment','.','Ödünleme ve modal olasılık','Even though yüksek maliyetle olası yararı karşılaştırır; may justify kesinlik değil olasılık bildirir.']
]],
['Messages and Arrangements',[
 ['Are these seats taken?','You','are welcome|to sit|beside|us','.','Sıfat ve infinitive','Welcome to sit kibar davettir; beside us oturulacak yeri belirtir.'],
 ['Mina is waiting near the stairs.','','Does|she|know|about|the room change','?','Does ile soru','Tekil she öznesi için does gerekir; know yalın kalır.'],
 ['Why did you turn back halfway to campus?','I','had left|my student card|on|the kitchen table','.','Past perfect neden','Had left, geri dönme kararından önce gerçekleşen unutmayı anlatır.'],
 ['Will the information session be useful for new staff?','It','should help|them|understand|the registration process','.','Help ve yalın infinitive','Help them understand yapısında understand yalın gelebilir; them nesnesi help ile understand arasındadır.'],
 ['What did you do after the talk?','We','stayed|to ask|the speaker|a few questions','.','Amaç infinitive ve iki nesne','To ask kalma amacını bildirir; ask the speaker a few questions kişi ve soru nesnelerini bu sırayla alır.'],
 ['Do you prefer the printed guide or the online one?','The online guide','is|not as detailed|as|the printed version','.','As karşılaştırması','Not as detailed as eşitlik bulunmadığını anlatır; ikinci as karşılaştırılan öğeyi bağlar.'],
 ['You said the keys would arrive this morning.','They','have not|been delivered|to|the reception desk|yet','.','Present perfect edilgen','Have not been delivered henüz tamamlanmamış teslimatı anlatır; yet olumsuz cümlenin sonunda doğaldır.'],
 ['Who can help us edit the video?','The classmate','I worked with|last semester|has offered|to help|us','.','Nesne ilgi cümlesi','The classmate I worked with yapısında nesne ilgi zamiri düşürülebilir; with kişinin bağlı olduğu edattır.'],
 ['What did the housing officer ask when you called?','He','asked|whether|I had received|the message|he sent yesterday','.','İç içe aktarılan soru','Asked whether ardından düz sıra gelir; he sent yesterday, message ismini açıklayan ilgi cümlesidir.'],
 ['We did not print enough copies for the visitors.','More copies','could have|been prepared|if|we had known|the final number','.','Geçmiş modal edilgen ve koşul','Could have been prepared gerçekleşmemiş olanağı edilgen kurar; if we had known bunun geçmiş koşuludur.']
]],
['Explaining What Happened',[
 ['How was the walk home?','It','was|longer|than|I expected','.','Geçmiş zaman karşılaştırması','Was yüklemin geçmiş zamanını taşır; longer than beklentiyle gerçek süreyi karşılaştırır.'],
 ['I have lost the receipt for my ticket.','','Can|the cashier|print|another copy|for you','?','Modal soru','Can öznenin önüne gelir; print yalın fiildir, for you yararlanan kişiyi belirtir.'],
 ['Did you get your assignment back?','The tutor','returned|it|with|some useful comments','.','Nesne ve edat tamlayıcısı','Returned ardından it nesnesi gelir; with some useful comments geri dönüşe eşlik eden bilgiyi açıklar.'],
 ['Why did you choose to travel by train?','I','was tired of|spending|so much time|in traffic','.','Edat sonrası gerund','Tired of ifadesindeki of edatından sonra spending gelir; to spend kullanılmaz.','to spend'],
 ['Your presentation is ready much earlier than mine.','I','started|working on it|as soon as|we received|the instructions','.','Zaman bağlacı','As soon as iki geçmiş olayı bağlar; working on it, started fiilinin gerund tamamlayıcısıdır.'],
 ['Is the next meeting going to be online?','Our supervisor','will let|everyone|know|by tomorrow','.','Etken gelecek ve let','Will let gelecekteki etken eylemdir; let everyone know yapısında know yalın olur.'],
 ['Can visitors use the new entrance?','It','has been|closed|while|the steps|are being repaired','.','İki edilgen zaman','Has been closed mevcut kapalı durumu, are being repaired şu an süren tamiri bildirir.'],
 ['How did you find someone to translate the survey?','I contacted','a colleague|whose family|speaks|both languages|at home','.','Whose ve isim uyumu','Whose family sahiplik ilişkisini kurar; family tek birim olarak speaks fiilini alır.'],
 ['Why does the form ask for an emergency contact?','The office','needs to know|whom|it should contact|if|an accident occurs','.','Dolaylı nesne sorusu ve koşul','Whom, contact fiilinin nesnesidir; it should contact düz sıradır. If an accident occurs olası durumu ekler.'],
 ['I thought the course would be too difficult for me.','It turned out','to be|less demanding|than|the description|had suggested','.','Sonuç infinitive ve önceki beklenti','Turned out to be gerçek sonucu tanıtır; had suggested bu sonuç anlaşılmadan önceki beklentiyi verir.']
]],
['People and Opportunities',[
 ['Where should the extra chairs go?','Please','put|them|against|the back wall','.','Emir cümlesi','Emir cümlesi yalın put ile başlar; them nesnesi yer bilgisinden önce gelir.'],
 ['We need a quiet place to record the interview.','','Is|there|an empty office|on|this floor','?','There is soru biçimi','Is there varlık sorusudur; an empty office tekil olduğu için is kullanılır.'],
 ['Why is everyone wearing a badge today?','The badges','identify|the students|taking part|in|the trial','.','Etken cümle ve kısalmış ilgi','Taking part, the students ifadesini açıklayan kısalmış etkin ilgi yapısıdır.'],
 ['How does Hana know the laboratory assistant?','They','used to|work|in|the same cafe','.','Used to alışkanlığı','Used to geçmişteki düzenli durumu bildirir ve ardından work yalın biçimi gelir.'],
 ['Why did your group select the shorter route?','We','wanted|to avoid|walking|across|the busy road','.','Infinitive ve gerund zinciri','Wanted ardından to avoid, avoid ardından walking gelir; iki fiil farklı tamamlayıcı ister.'],
 ['Would a smaller team make the decision faster?','Fewer people','might make|it|easier|to reach|an agreement','.','Nesne sıfat infinitive','Make it easier to reach kalıbında it nesne, easier sonuç sıfatı, to reach ise değerlendirilen eylemdir.'],
 ['The sign says photography is restricted.','Visitors','are asked|not to take|pictures|of|the original documents','.','Edilgen rica ve olumsuz infinitive','Are asked edilgendir; not, to take önüne gelerek yapılmaması istenen eylemi belirtir.'],
 ['Which candidate impressed the committee most?','They preferred','the applicant|who had organized|a similar event|without|any external funding','.','İlgi cümlesi ve past perfect','Who had organized, applicant ismini geçmiş deneyimiyle tanımlar; ana fiil preferred kalır.'],
 ['The afternoon session is full.','Could you find out','whether|any places|will become available|if|someone cancels','?','Dolaylı soru ve gelecek','Whether sorusu düz özne-yüklem sırasındadır; if bölümünde cancels kullanılır, will cancel değil.'],
 ['The invitation arrived too late for me to attend.','I','could have|joined you|if|the invitation|had reached me|earlier','.','Geçmiş koşul ve olasılık','Could have joined gerçekleşmemiş olanağı anlatır; if the invitation had reached me earlier bunun geçmişte gerçekleşmeyen koşuludur.']
]],
['Decisions Under Pressure',[
 ['Was the waiting room crowded?','Only','a few people|were|waiting|inside','.','Miktar ve çoğul uyumu','A few people çoğuldur ve were waiting ile eşleşir. Only kalabalığın az olduğunu vurgular.'],
 ['Someone has parked in my space.','','Have|you|spoken|to|the building manager','?','Present perfect soru','Have you spoken soru sırasıdır; speak to kişiye yönelen konuşmayı bağlar.'],
 ['Should I take a paper copy as well?','It','may be|useful|to have|a backup','.','Modal ve infinitive','May be useful olasılık bildirir; to have a backup neyin yararlı olabileceğini açıklar.'],
 ['You look familiar with this software.','My old job','involved|using|a similar program|every day','.','Involve ve gerund','Involved ardından using gelir; every day önceki işin düzenli etkinliğini belirtir.'],
 ['Why has the registration window been extended?','Too few students','had signed up|before|the original deadline|passed','.','Past perfect sıralaması','Had signed up, geçmişteki deadline passed anından önceki kayıt sayısını değerlendirir.'],
 ['When will your group make its final decision?','We','are going to|compare|the two offers|before deciding','.','Etken gelecek niyeti','Are going to compare planlanan etken eylemdir; before deciding karar öncesi aşamayı belirtir.'],
 ['Could we meet in the room beside the elevator?','That room','is|not nearly|as quiet|as|the one upstairs','.','As karşılaştırmasını güçlendirme','Not nearly as quiet as, sessizlik bakımından büyük farkı anlatır; as çiftinin iki öğesi korunur.'],
 ['How do we know which drawer contains the forms?','The drawer','that has|a blue label|contains|the forms|we need','.','İki ilgi cümlesi','That has a blue label drawer ismini; we need forms ismini açıklar. Ana yüklem contains olur.'],
 ['What was the technician trying to establish?','She','was checking|whether|the warning light|had been|reset','.','Dolaylı soru ve past perfect edilgen','Whether ardından the warning light had been reset düz sırası gelir; had been reset önceki işlemi edilgen anlatır.'],
 ['Did the delay stop the team from finishing?','','Despite|having lost|nearly an hour,|they managed|to complete|the demonstration','.','Despite ve perfect gerund','Despite ardından tam cümle değil having lost gelir; managed to complete başarıyla tamamlamayı bildirir.']
]],
['Service and Cooperation',[
 ['Do we have enough plates for everyone?','We','need|three more|than|we have','.','Miktar karşılaştırması','Three more than we have mevcut sayıdan üç fazlasını belirtir; more ile than eşleşir.'],
 ['The chairs arrived this morning.','','Who|brought|them|into|the meeting room','?','Geçmişte özne sorusu','Who eylemi yapanı sorar; brought geçmiş biçimdedir ve ek did gerekmez.'],
 ['I will not finish carrying these books alone.','Let me','help|you|take|them upstairs','.','Help ve nesne','Let me help ardından you nesnesi ve take yalın fiili gelir; them taşınan kitapları karşılar.'],
 ['The workshop starts very early tomorrow.','You','had better|set|an alarm|before|going to bed','.','Had better önerisi','Had better ardından yalın set gelir; before going to bed edattan sonra gerund kullanır.'],
 ['Was the public tour interesting?','I','found|the guide|surprisingly easy|to follow','.','Nesne ve sıfat tamamlayıcısı','Found the guide easy to follow kalıbında guide nesne, easy sıfat tamamlayıcısıdır; surprisingly easy önüne gelir.'],
 ['Are we still expected to submit a printed report?','No, the report','can be|submitted|as|a digital file','.','Modal edilgen','Can be submitted izin/olanak bildiren edilgendir; report gönderilen şeydir.'],
 ['Why did the adviser call you?','He','offered|to look over|my draft|before|I submitted it','.','Offer to ve zaman cümlesi','Offered ardından to look over gelir; before I submitted it kontrolün teslimden önce yapıldığını belirtir.'],
 ['Can we use any of the photos in the brochure?','Use only','the photos|for which|we have|written permission','.','Edatlı ilgi cümlesi','For which, izin verilen fotoğraflarla permission arasındaki for ilişkisini korur.'],
 ['Why did you not tell the coordinator about the mistake?','I','assumed|that someone else|had already|pointed|it out','.','Aktarılan düşünce ve past perfect','Assumed düşünceyi, that yan cümlesi içeriği verir; had already pointed it out daha önce bildirilmiş olma varsayımıdır.'],
 ['We may not be able to offer free transport.','Even if','the bus|is unavailable,|participants|will still be able|to attend|online','.','Even if ve gelecek olanağı','Even if olumsuz olasılığı kabul eder; will still be able to attend bu koşulda da süren olanağı belirtir.']
]],
['Learning from Experience',[
 ['Was the trail easy to follow?','The signs','were|clear enough|for|a first-time visitor','.','Enough sıfatı','Enough, clear sıfatından sonra gelir ve işaretlerin yeterince anlaşılır olduğunu bildirir.'],
 ['I am looking for someone who can repair my bike.','','Do|any of|your neighbors|repair|bicycles','?','Çoğul soru uyumu','Any of your neighbors çoğul anlamlıdır; do yardımcı fiili ve repair yalın biçimi gerekir.'],
 ['Why are you carrying an empty bottle?','I','am planning|to fill it|at|the water station','.','Plan to infinitive','Am planning sürmekte olan planı, to fill it amaçlanan eylemi gösterir.'],
 ['Is Amir still attending the evening class?','He','has stopped|going|because|his work hours|have changed','.','Stop ve gerund','Stopped going gitme eyleminin bırakıldığını anlatır; stopped to go başka bir işi gitmek amacıyla durdurmak olurdu.','to go'],
 ['Did you like the shorter version of the talk?','It','kept|my attention|more effectively|than|the longer one','.','Zarf karşılaştırması','More effectively, kept eyleminin nasıl yapıldığını karşılaştırır; than ikinci sürümü bağlar.'],
 ['Will you have the results before the meeting?','We','expect|to finish|the analysis|by|Thursday afternoon','.','Beklenti ve infinitive','Expect to finish etken bir beklentidir; by Thursday afternoon bitiş için son zamanı belirtir.'],
 ['Can the old photographs be displayed safely?','They','must be|kept|away from|direct sunlight','.','Zorunluluk bildiren edilgen','Must be kept fotoğraflarla ilgili koruma gereğini edilgen kurar; away from kaçınılacak ortamı belirtir.'],
 ['Did the lecturer mention another source?','She recommended','a book|whose final chapter|explains|the method|in detail','.','Whose ile nesne tanımı','Whose final chapter, book ile chapter arasındaki sahiplik ilişkisini kurar; chapter tekildir ve explains alır.'],
 ['Can you remember the advice you received before your first interview?','I was told','not to worry|about|questions|I could not|answer immediately','.','Aktarılan olumsuz infinitive','Was told not to worry olumsuz tavsiyeyi aktarır; I could not answer immediately, questions ismini açıklar.'],
 ['Would you make the same choice if you started again?','Knowing','what I know now,|I would choose|a course|that included|more practical work','.','Katılımcı yapı ve varsayımsal tercih','Knowing what I know now girişinin öznesi ana cümledeki I ile aynıdır; that included course ismini tanımlar.']
]],
['Unexpected Changes',[
 ['Does this ticket include lunch?','Lunch','is|not included|in|the ticket price','.','Olumsuz geniş zaman edilgen','Lunch dahil edilen şeydir; is not included edilgen yüklemidir.'],
 ['Our bus leaves before seven.','','How early|do|we|need|to arrive','?','Wh sorusu ve need to','How early soru ifadesidir; do we need sırası korunur ve need ardından to arrive gelir.'],
 ['The steps outside are covered in ice.','We','should use|the entrance|on|the other side','.','Modal öneri','Should use öneriyi verir; on the other side entrance ismini konumuyla açıklar.'],
 ['Why did you not answer the call?','My phone','was charging|in another room|while|I was|cooking','.','Eşzamanlı geçmiş süreklilik','While iki eşzamanlı sürmekte olan durumu bağlar: was charging ve was cooking.'],
 ['Will the lecturer let us choose a different topic?','She','has agreed|to consider|any proposal|we submit','.','Agree to ve nesne ilgi cümlesi','Has agreed to consider kararın alındığını anlatır; we submit proposal ismini açıklayan ilgi cümlesidir.'],
 ['Is your brother joining us for dinner?','He','will probably|stay|at work|until|the repairs are finished','.','Etken gelecek ve until','Will probably stay gelecek tahminidir; until yan cümlesinde are finished kullanılır, will be finished gerekmez.'],
 ['That suitcase is on sale, but it looks quite small.','It','does not|have|enough space|for|everything I need','.','Olumsuzluk ve enough isim','Does not ardından have yalın gelir; enough space yeterli alanı, everything I need ise taşınacakları belirtir.'],
 ['Who is presenting the report this afternoon?','The researcher','whose findings|we discussed|yesterday|will present|the report','.','Whose ile ilgi cümlesi','Whose findings, researcher ile bulguların sahipliğini kurar; we discussed yan cümlenin özne-yüklemidir.'],
 ['What did the organizer want to know about the venue?','He','asked|whether|there would be|enough seats|for everyone','.','Aktarılan varlık sorusu','Asked whether ardından there would be düz cümle sırası gelir; would there be soru sırası kullanılmaz.'],
 ['I would have helped if someone had explained the problem.','If someone','had told me|what was wrong,|I could have|suggested|a solution','.','Geçmiş koşul ve dolaylı soru','Had told me gerçekleşmeyen geçmiş koşuludur; what was wrong bilginin içeriğidir. Could have suggested bunun olası sonucunu verir.']
]],
['Working Things Out',[
 ['Which door should we use?','The one','next to|the lift|leads|to the courtyard','.','İsim tamlayıcısı ve etken fiil','Next to the lift, the one ifadesini tanımlar; ana yüklem leads olur.'],
 ['Did the students hand in their surveys?','Most of them','have|already|submitted|their responses','.','Present perfect ve zarf','Have already submitted, tamamlanmış yanıt gönderimini anlatır; already yardımcı fiil ile ana fiil arasında doğaldır.'],
 ['Is the equipment difficult to operate?','You','do not|need|any special training|to use it','.','Gereklilik bulunmaması','Do not need any special training eğitim zorunluluğu olmadığını söyler; to use it amaçlanan eylemi ekler.'],
 ['Can I make a change to my booking?','Try','calling|the reception desk|before|you cancel it','.','Try doing önerisi','Try calling bir çözüm olarak aramayı denemeyi önerir; before you cancel it, aramanın önce yapılacağını gösterir.'],
 ['Why do the instructions recommend a smaller sample?','A smaller sample','takes|less time|to examine|than|a larger one','.','Less karşılaştırması','Takes less time to examine inceleme süresini karşılaştırır; than larger one ikinci örneklemi bağlar.'],
 ['Has anybody reserved the room for Thursday?','The room','was booked|by|our study group|several weeks ago','.','Geçmiş edilgen ve zaman','Belirli geçmiş zaman several weeks ago ile was booked kullanılır; by eylemi yapan grubu gösterir.'],
 ['How are you planning to avoid another delay?','We','will check|each measurement|before|we begin|the final calculation','.','Etken gelecek ve zaman sırası','Will check gelecekte yapılacak etken eylemdir; before we begin bölümünde present simple kullanılır.'],
 ['Where should I put the form after signing it?','I cannot remember','which office|is responsible|for|processing|these applications','.','Dolaylı soru ve edat gerund','Which office is responsible dolaylı özne sorusudur; responsible for ardından processing gelir.'],
 ['Could the team finish without any extra funding?','They','might succeed|if|they found|a cheaper place|to test the equipment','.','Varsayımsal koşul','If they found varsayımsal koşuldur; might succeed kesin olmayan sonucu, to test ise place ifadesinin amacını belirtir.'],
 ['Why did the review take longer than expected?','The article','needed|to be checked|by someone|who understood|the statistical method','.','Edilgen infinitive ve ilgi cümlesi','Needed to be checked kontrol gereğini edilgen kurar; who understood kontrolü yapacak kişinin niteliğini belirtir.']
]],
['Ideas and Reactions',[
 ['What did you think of the waiting area?','There','was|plenty of room|for|everyone','.','There was ve miktar','Room burada sayılamayan alan anlamındadır; was ve plenty of room birlikte kullanılır.'],
 ['The parcel arrived without a label.','','Where|did|the courier|leave|it','?','Wh geçmiş sorusu','Where başta, did öznenin önünde yer alır; leave yalın kalır.'],
 ['Would you like to join the morning walk?','I','would rather|sleep|a little longer|tomorrow','.','Would rather tercihi','Would rather sonrasında yalın sleep gelir; tercih edilen eylem to sleep değildir.','to sleep'],
 ['Why are you reading two articles on the same experiment?','I','am interested|in comparing|how|the authors|explain their results','.','Edat ve isim cümlesi','Interested in ardından comparing gelir; how the authors explain their results karşılaştırmanın nesnesidir.'],
 ['Have you seen the new study room yet?','It','has been|fitted|with|adjustable lights','.','Present perfect edilgen','Has been fitted yapılan donatmanın mevcut sonucunu anlatır; with eklenen donanımı belirtir.'],
 ['How did your friends respond to the idea?','Some','liked|the lower price,|but others|preferred|a longer trip','.','Bağlaçla karşıtlık','But, aynı konuya verilen iki farklı tepkiyi bağlar; liked ve preferred paralel geçmiş yüklemlerdir.'],
 ['Which solution did the engineer recommend?','She chose','the design|that used|the least material|without|reducing strength','.','Üstünlük ve ilgi cümlesi','That used design ismini açıklar; the least material en az miktarı belirtir, without ardından reducing gelir.'],
 ['Do we need to send every draft to the adviser?','It depends','on|whether|the changes|affect|the main argument','.','Depend on whether','Depends on bir edat tamamlayıcısı ister; whether ile başlayan yan cümle belirsiz koşulu verir.'],
 ['Will the outdoor market go ahead in bad weather?','The stalls','will remain open|unless|the organizers|decide|it is unsafe','.','Unless ve isim cümlesi','Unless istisna koşuludur; decide it is unsafe ifadesinde it is unsafe kararın içeriğidir.'],
 ['Did anyone challenge the conclusion of the study?','The strongest objection','came from|a reader|who questioned|whether|the sample was representative','.','İlgi cümlesi ve whether','Who questioned reader ismini tanımlar; whether the sample was representative, sorgulanan düşünceyi düz sıra ile verir.']
]],
['Responsibilities and Boundaries',[
 ['Who is in charge of the room keys?','The receptionist','keeps|them|in|a locked drawer','.','Geniş zaman nesne sırası','Keeps fiilinden sonra them nesnesi, ardından in a locked drawer yer bilgisi gelir.'],
 ['I did not recognize the name on the notice.','','Was|the announcement|written|by|a new staff member','?','Geçmiş edilgen soru','Was öznenin önüne gelir; written by eylemin yazılmasını ve yazarı bağlar.'],
 ['Can visitors enter through the side gate?','They','must show|their passes|to|the guard','.','Modal zorunluluk','Must show gerekliliği belirtir; to the guard kimlik belgesinin gösterileceği kişiyi ekler.'],
 ['Why did your group start with such a small task?','We','wanted|everyone|to feel|comfortable|asking questions','.','Want nesne infinitive','Wanted everyone to feel yapısında everyone eylemin hedef kişisidir; comfortable ardından asking gerund tamamlayıcısı gelir.'],
 ['Is there anything I should do before signing?','Make sure','you|have read|all the conditions|carefully','.','Make sure ve present perfect','Make sure ardından tam cümle gelir; have read imzadan önce okumayı tamamlamayı vurgular.'],
 ['Can we expect a response this week?','The office','will send|an update|as soon as|it has|more information','.','Etken gelecek ve as soon as','Will send gelecekteki etken eylemdir; as soon as yan cümlesinde has present simple kalır.'],
 ['Why is this replacement part so expensive?','It','is|considerably more reliable|than|the cheaper version','.','Karşılaştırma zarfı','Considerably, more reliable karşılaştırmasını güçlendirir; cheaper version ile than kullanılarak karşılaştırılır.'],
 ['Whose advice should I follow about the software?','Ask','the technician|who installed|the program|we are using','.','İç içe ilgi cümleleri','Who installed technician ismini; we are using program ismini açıklar. Her iki ilgi cümlesi de ilgili ismin ardından gelir.'],
 ['What did the supervisor tell the new assistants?','She reminded them','that|all borrowed equipment|had to be|returned|before they left','.','Aktarılan zorunluluk ve edilgen','That yan cümlesi hatırlatılan kuralı verir; had to be returned geçmiş anlatıda edilgen zorunluluktur.'],
 ['I wish I had asked for permission first.','If I','had realized|the document was confidential,|I would not have|shared it|with the group','.','Olumsuz üçüncü koşul','If bölümünde had realized, gerçekleşmeyen geçmiş farkındalığı anlatır; would not have shared gerçekleşmeyecek sonucu verir.']
]],
['Connecting the Details',[
 ['How was the room after the painters left?','It','looked|much brighter|than|before','.','Bağ fiili ve karşılaştırma','Looked görünümü anlatır; much, brighter karşılaştırmasını güçlendirir.'],
 ['I have not heard from the organizer.','','Has|she|confirmed|the date|of the next meeting','?','Present perfect soru','Has she confirmed soru sırasıdır; of the next meeting date ismini tamamlar.'],
 ['What do you do while waiting for the train?','I','often use|the time|to review|my notes','.','Geniş zaman ve amaç','Often use düzenli alışkanlığı anlatır; to review zamanın hangi amaçla kullanıldığını belirtir.'],
 ['Why did the group postpone its visit?','They','were concerned|about travelling|during|the storm','.','Sıfat edat gerund','Concerned about ardından travelling gelir; during the storm olayın zamanını belirtir.'],
 ['Do the windows need cleaning every day?','They','are cleaned|only once|during|the working week','.','Geniş zaman edilgen ve sıklık','Are cleaned düzenli edilgen işlemdir; only once sıklığı sınırlar.'],
 ['Is a taxi the only way to reach the airport?','Taking the bus','would be|less expensive|than|sharing a taxi','.','Gerund özne ve karşılaştırma','Taking the bus isimleşmiş özne görevi görür; less expensive than maliyet karşılaştırmasıdır.'],
 ['What will happen if the speaker cannot join us?','The host','will invite|someone else|to lead|the discussion','.','Etken gelecek ve nesne infinitive','Will invite etken gelecektir; invite someone to lead kalıbında davet edilen kişi infinitive eyleminin de öznesidir.'],
 ['I cannot decide which dataset to use.','The one','that contains|the most recent figures|would probably|be|more useful','.','İlgi cümlesi ve modal','That contains the most recent figures, the one ifadesini tanımlar; would probably be değerlendirmeyi yumuşatır.'],
 ['What did the panel want to learn from the survey?','They','were interested in|finding out|why|some participants|had withdrawn','.','Gerund ve dolaylı why sorusu','Interested in ardından finding out gelir; why some participants had withdrawn düz soru içeriğidir.'],
 ['Did the two studies reach different conclusions?','The conclusions','were similar|even though|the researchers|had used|different methods','.','Ödünleme ve past perfect','Even though beklenmeyen benzerliği açıklar; had used sonuçların alınmasından önce kullanılan yöntemleri anlatır.']
]]
];
// Genuine English alternatives where a time/adverbial can move naturally as an intact unit.
// These are accepted answers, not additional display prompts or an ETS answer-key claim.
const alternatives={
 '16-6':[[0,3,1,2]],
 '18-5':[[0,3,1,2]],
 '20-7':[[0,4,1,2,3],[0,1,4,2,3]],
 '25-6':[[0,3,4,1,2]],
 '27-2':[[0,2,3,1]],
 '27-6':[[0,3,1,2]],
 '30-5':[[0,2,3,1]]
};
alternatives['25-8']=[[0,1,2,4,3]];
export const sentenceBankB=groups.map(([topic,rows],n)=>{const id='writing-sentence-v2-'+String(n+16).padStart(2,'0');return {id,title:'Sentence Practice '+String(n+16).padStart(2,'0')+' · '+topic,topic,items:rows.map(([context,prefix,parts,suffix,skill,explanation,unused],i)=>{const chunks=parts.split('|'),answer=chunks.map((_,j)=>j);if(unused)chunks.push(unused);const other=alternatives[(n+16)+'-'+(i+1)];return {id:id+'-q'+String(i+1).padStart(2,'0'),context,prefix,chunks,answer,suffix,skill,difficulty:i+1,explanation:explanation+(unused?' “'+unused+'” bu cümleye ait değildir; kullanılmaz.':''),...(other?{alternatives:other}:{})};})};});

// Mix the advanced band too: a question position must not predict a relative clause.
const advancedLayouts=[[7,8,9],[8,9,7],[9,7,8],[7,9,8],[8,7,9],[9,8,7],[8,9,7],[9,7,8],[7,8,9],[8,7,9],[9,8,7],[7,9,8],[9,7,8],[8,9,7],[7,8,9]];
for(const [n,set]of sentenceBankB.entries()){
 const order=[0,1,2,3,4,5,6,...advancedLayouts[n]];
 set.items=order.map((i,j)=>({...set.items[i],id:set.id+'-q'+String(j+1).padStart(2,'0'),difficulty:j+1}));
}
